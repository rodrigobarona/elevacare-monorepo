import {
  sweepExpiredSessionRooms,
  sweepMissingSessionRooms,
} from "@eleva/workflows/video"
import type { RoutePolicy } from "@/lib/route-policy"
import {
  internalWorkflowOptions,
  runInternalWorkflow,
} from "@/lib/internal-workflow"
import { reportedJob } from "@/lib/reported-job"

export const ROUTE_POLICY = {
  auth: "internal",
  rateLimit: false,
  botId: false,
} as const satisfies RoutePolicy

/**
 * POST /workflows/video-room-sweep
 *
 * In the six-hourly tick: create Daily rooms for confirmed/rescheduled online
 * bookings that start within 2 hours and still have no room name.
 * Phone and in-person bookings are excluded by the sweep query.
 * Also deletes rooms whose join window closed over an hour ago (AUD-036).
 *
 * Authz: Bearer `WORKFLOWS_DRAIN_SECRET`.
 */
export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export const POST = reportedJob(
  "video-room-sweep",
  async (request: Request) => {
    return runInternalWorkflow(request, async () => {
      const now = new Date()
      const missing = await sweepMissingSessionRooms(now)
      const expired = await sweepExpiredSessionRooms(now)
      return { ...missing, expired }
    })
  }
)

export async function OPTIONS(request: Request) {
  return internalWorkflowOptions(request)
}
