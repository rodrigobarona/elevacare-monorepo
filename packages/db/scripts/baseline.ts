/**
 * Build an empty database from the baseline, then let `db:migrate` add what
 * came after it. See `src/migrate/baseline.ts`.
 *
 *   pnpm --filter @eleva/db db:baseline           # main database
 *   pnpm --filter @eleva/db db:baseline --audit   # audit database
 *
 * Refuses a database that already has tables of its own (the local proxy's
 * `neon_control_plane` does not count): production and every branch of it
 * keep using `db:migrate` alone.
 */
// Before any connection: Neon's local proxy in CI, when one is named.
import "../src/neon-local"
import { resolve } from "node:path"
import { Pool } from "@neondatabase/serverless"
import { readPreparedMigrations } from "../src/migrate/journal"
import {
  baselineJournalRows,
  baselineSql,
  journalInsertSql,
  type BaselineKind,
} from "../src/migrate/baseline"

const kind: BaselineKind = process.argv.includes("--audit") ? "audit" : "main"

async function main() {
  const url =
    kind === "audit"
      ? (process.env.AUDIT_DATABASE_URL_UNPOOLED ??
        process.env.AUDIT_DATABASE_URL)
      : (process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL)
  if (!url) {
    throw new Error(
      kind === "audit"
        ? "AUDIT_DATABASE_URL is required"
        : "DATABASE_URL is required"
    )
  }
  const migrations = readPreparedMigrations(
    resolve(import.meta.dirname, `../src/migrations/${kind}`)
  )
  const rows = baselineJournalRows(migrations, kind)
  const pool = new Pool({ connectionString: url })
  try {
    const { rows: found } = await pool.query<{ tables: string }>(
      `SELECT count(*)::text AS tables FROM information_schema.tables
        WHERE table_schema NOT IN ('pg_catalog', 'information_schema', 'neon_control_plane')`
    )
    if (Number(found[0]?.tables ?? 0) > 0) {
      throw new Error(
        `[baseline] ${kind}: the database already has ${found[0]?.tables} tables; use db:migrate`
      )
    }
    // One simple query (no parameters), so the snapshot's statements and
    // function bodies run as written, in one transaction.
    await pool.query(
      `BEGIN;\n${baselineSql(resolve(import.meta.dirname, "../src/migrations/baseline"), kind)}\n${journalInsertSql(rows)}\nCOMMIT;`
    )
    console.info(
      `[baseline] ${kind}: built from the snapshot at ${rows.at(-1)?.tag} (${rows.length} migrations recorded). Run db:migrate for anything newer.`
    )
  } finally {
    await pool.end()
  }
}

main().catch((err: unknown) => {
  console.error(err)
  process.exitCode = 1
})
