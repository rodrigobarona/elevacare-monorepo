import { beforeEach, describe, expect, it, vi } from "vitest"

const { pingMainDb } = vi.hoisted(() => ({
  pingMainDb: vi.fn(async () => {}),
}))
vi.mock("@eleva/db", () => ({ pingMainDb }))

const ok = vi.fn(async (_request: Request) =>
  Response.json({ ok: true, done: 1 })
)
const broken = vi.fn(async () =>
  Response.json({ ok: false, error: "internal" }, { status: 500 })
)
const throws = vi.fn(async (): Promise<Response> => {
  throw new Error("boom")
})

vi.mock("@/lib/workflow-ticks", () => ({
  WORKFLOW_TICKS: {
    "one-fails": { "job-a": ok, "job-b": broken },
    "six-hourly": { "job-a": ok, "job-c": throws },
    "all-fine": { "job-a": ok },
  },
  isWorkflowTickCadence: (value: string) =>
    ["one-fails", "six-hourly", "all-fine"].includes(value),
}))

const authorize = vi.fn(async (): Promise<Response | null> => null)
vi.mock("@/lib/internal-workflow", () => ({
  authorizeInternalWorkflow: () => authorize(),
  internalWorkflowOptions: () => new Response(null, { status: 204 }),
}))

vi.mock("@eleva/config/env", () => ({
  env: () => ({ CRON_SECRET: process.env.CRON_SECRET }),
}))

const { GET, POST } = await import("./route")

function tick(cadence: string) {
  return POST(
    new Request(`https://api.eleva.care/workflows/tick/${cadence}`, {
      method: "POST",
      headers: { authorization: "Bearer outer" },
    }),
    { params: Promise.resolve({ cadence }) }
  )
}

describe("POST /workflows/tick/{cadence}", () => {
  beforeEach(() => {
    vi.stubEnv("WORKFLOWS_DRAIN_SECRET", "inner-secret")
    ok.mockClear()
    broken.mockClear()
    throws.mockClear()
    authorize.mockResolvedValue(null)
  })

  it("runs every job of the cadence with the server secret", async () => {
    const response = await tick("all-fine")
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({ ok: true, failed: 0 })
    const inner = ok.mock.calls[0]?.[0] as Request
    expect(inner.headers.get("authorization")).toBe("Bearer inner-secret")
    expect(new URL(inner.url).pathname).toBe("/workflows/job-a")
    // Each job is told the tick sent it: a job does not start a string
    // of runs of its own after the tick's run.
    expect(await inner.json()).toEqual({ tick: true })
  })

  it("wakes the database once before the jobs start, and runs them even if it does not answer", async () => {
    pingMainDb.mockClear()
    await tick("all-fine")
    expect(pingMainDb).toHaveBeenCalledTimes(1)
    expect(pingMainDb.mock.invocationCallOrder[0]).toBeLessThan(
      ok.mock.invocationCallOrder.at(-1)!
    )

    ok.mockClear()
    pingMainDb.mockRejectedValueOnce(new Error("still asleep"))
    const response = await tick("all-fine")
    expect(response.status).toBe(200)
    expect(ok).toHaveBeenCalledTimes(1)
  })

  it("reports a failing job without skipping the others", async () => {
    const response = await tick("one-fails")
    expect(response.status).toBe(500)
    const body = (await response.json()) as {
      failed: number
      results: Record<string, { status: number }>
    }
    expect(body.failed).toBe(1)
    expect(body.results["job-a"]?.status).toBe(200)
    expect(body.results["job-b"]?.status).toBe(500)
    expect(ok).toHaveBeenCalledOnce()
  })

  it("isolates a job that throws", async () => {
    const response = await tick("six-hourly")
    const body = (await response.json()) as {
      results: Record<string, { status: number }>
    }
    expect(body.results["job-a"]?.status).toBe(200)
    expect(body.results["job-c"]?.status).toBe(500)
  })

  it("404s an unknown cadence and enforces auth", async () => {
    expect((await tick("weekly")).status).toBe(404)
    authorize.mockResolvedValue(new Response(null, { status: 401 }))
    expect((await tick("one-fails")).status).toBe(401)
    expect(ok).not.toHaveBeenCalled()
  })
})

describe("GET /workflows/tick/{cadence} (Vercel Cron)", () => {
  function cron(authorization?: string) {
    return GET(
      new Request("https://api.eleva.care/workflows/tick/all-fine", {
        headers: authorization ? { authorization } : {},
      }),
      { params: Promise.resolve({ cadence: "all-fine" }) }
    )
  }

  beforeEach(() => {
    vi.stubEnv("WORKFLOWS_DRAIN_SECRET", "inner-secret")
    vi.stubEnv("CRON_SECRET", "cron-secret")
    ok.mockClear()
  })

  it("runs the tick for Vercel Cron's bearer", async () => {
    const response = await cron("Bearer cron-secret")
    expect(response.status).toBe(200)
    expect(ok).toHaveBeenCalledOnce()
  })

  it("refuses any other caller, and fails closed without CRON_SECRET", async () => {
    expect((await cron()).status).toBe(401)
    expect((await cron("Bearer inner-secret")).status).toBe(401)
    vi.stubEnv("CRON_SECRET", "")
    expect((await cron("Bearer ")).status).toBe(401)
    expect(ok).not.toHaveBeenCalled()
  })
})
