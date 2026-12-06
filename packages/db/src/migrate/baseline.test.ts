import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  BASELINE_TAGS,
  baselineJournalRows,
  baselineSql,
  journalInsertSql,
  withoutPsqlCommands,
} from "./baseline"
import { readPreparedMigrations } from "./journal"

const migrations = join(import.meta.dirname, "../migrations")
const baselines = join(migrations, "baseline")

describe("the baseline for an empty database", () => {
  for (const kind of ["main", "audit"] as const) {
    it(`${kind}: records every migration up to its tag, and none after`, () => {
      const all = readPreparedMigrations(join(migrations, kind))
      const rows = baselineJournalRows(all, kind)
      expect(rows.at(-1)?.tag).toBe(BASELINE_TAGS[kind])
      expect(rows.map((row) => row.hash)).toEqual(
        all.slice(0, rows.length).map((migration) => migration.hash)
      )
    })

    it(`${kind}: the snapshot is plain SQL, without Neon's own schema`, () => {
      const sql = baselineSql(baselines, kind)
      expect(sql).not.toMatch(/^\\/m)
      expect(sql).not.toMatch(/CREATE SCHEMA neon_auth/)
      expect(sql).toMatch(/CREATE TABLE drizzle\.__drizzle_migrations/)
    })
  }

  it("main: the snapshot has the last migration it claims (0079's clinic kinds)", () => {
    const sql = readFileSync(join(baselines, "main.sql"), "utf8")
    expect(sql).toContain("'clinic.")
  })

  it("refuses a tag that is not in the journal", () => {
    expect(() => baselineJournalRows([], "main")).toThrow(
      /not in the main journal/
    )
  })

  it("drops psql commands and keeps everything else", () => {
    expect(
      withoutPsqlCommands("\\restrict abc\nSELECT 1;\n\\unrestrict abc")
    ).toBe("SELECT 1;")
  })

  it("writes one insert, and refuses anything that is not a hash", () => {
    expect(journalInsertSql([{ hash: "a".repeat(64), createdAt: 1 }])).toBe(
      `INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES\n  ('${"a".repeat(64)}', 1);`
    )
    expect(() =>
      journalInsertSql([{ hash: "x'); DROP", createdAt: 1 }])
    ).toThrow()
  })
})
