/**
 * A baseline for an empty database.
 *
 * The migrations in `src/migrations/{main,audit}` cannot build a database
 * from nothing: some of the early ones assume objects that an earlier file
 * never created under that name (`0003` drops a constraint `0002` named
 * differently). Production, its branches and every CI branch never hit
 * this, because they all descend from a database that already had the
 * schema. The files cannot be corrected either: a migration is recorded by
 * the hash of its text, so an edited file would run again on production.
 *
 * So an empty database starts from a snapshot instead: the schema of
 * production at the migration named in `BASELINE_TAGS`, then a journal row
 * for every migration up to and including it. `db:migrate` then applies
 * whatever came after, as it does everywhere else.
 *
 * The snapshot is `src/migrations/baseline/{main,audit}.sql`, made by
 * `scripts/baseline-snapshot.sh`. Move it forward when the migrations
 * after it get long, never by hand.
 */
import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { PreparedMigration } from "./journal"

export type BaselineKind = "main" | "audit"

/** The last migration each snapshot already contains. */
export const BASELINE_TAGS: Record<BaselineKind, string> = {
  main: "0079_clinic_decision_kinds",
  audit: "0000_watery_cardiac",
}

/**
 * The snapshot's SQL, ready for a simple query: lines that only `psql`
 * understands (`\restrict`, `\unrestrict`, any other backslash command)
 * are dropped.
 */
export function baselineSql(baselineFolder: string, kind: BaselineKind) {
  const raw = readFileSync(join(baselineFolder, `${kind}.sql`), "utf8")
  return withoutPsqlCommands(raw)
}

export function withoutPsqlCommands(sql: string): string {
  return sql
    .split("\n")
    .filter((line) => !line.startsWith("\\"))
    .join("\n")
}

/**
 * The journal rows the snapshot stands for: every migration up to and
 * including the baseline tag, with the hash `db:migrate` compares. Throws
 * when the tag is not in the journal, so a renamed file cannot leave a
 * database that runs everything again.
 */
export function baselineJournalRows(
  migrations: PreparedMigration[],
  kind: BaselineKind
): { tag: string; hash: string; createdAt: number }[] {
  const tag = BASELINE_TAGS[kind]
  const end = migrations.findIndex((migration) => migration.tag === tag)
  if (end === -1) {
    throw new Error(`[baseline] ${tag} is not in the ${kind} journal`)
  }
  return migrations.slice(0, end + 1).map((migration) => ({
    tag: migration.tag,
    hash: migration.hash,
    createdAt: migration.folderMillis,
  }))
}

/** The statement that records those rows, in one insert. */
export function journalInsertSql(
  rows: { hash: string; createdAt: number }[]
): string {
  const values = rows
    .map((row) => {
      if (!/^[0-9a-f]{64}$/.test(row.hash)) {
        throw new Error(`[baseline] not a migration hash: ${row.hash}`)
      }
      if (!Number.isSafeInteger(row.createdAt)) {
        throw new Error(`[baseline] not a timestamp: ${row.createdAt}`)
      }
      return `('${row.hash}', ${row.createdAt})`
    })
    .join(",\n  ")
  return `INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES\n  ${values};`
}
