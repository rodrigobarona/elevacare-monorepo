import { eq } from "drizzle-orm"
import { withAudit } from "@eleva/audit"
import { auth } from "@eleva/db"
import { _emitTeamMembershipEvent } from "@eleva/db/queries/team-membership-events"

/**
 * Records an invitation answer (Phase 11.1c). Joining a clinic gives access
 * to its workspace, so both answers are audited. Someone joining a clinic
 * also queues the notice to its owner and admins (11.11), in the same
 * transaction as the audit. Called from Better Auth's organization
 * `after*Invitation` hooks, after Better Auth's own write.
 */
export async function recordInvitationResponse(
  input: InvitationResponse
): Promise<void> {
  // The membership is already written (Better Auth's own transaction), so
  // a transient audit failure gets one retry before it is reported.
  try {
    await writeInvitationAudit(input)
  } catch {
    await writeInvitationAudit(input)
  }
}

type InvitationResponse = {
  orgId: string
  userId: string
  invitationId: string
  role: string
  outcome: "accepted" | "rejected"
  memberId?: string
}

async function writeInvitationAudit(input: InvitationResponse): Promise<void> {
  await withAudit(
    { orgId: input.orgId, actorUserId: input.userId },
    async (tx, ctx) => {
      if (input.outcome === "accepted" && input.memberId) {
        const [org] = await tx
          .select({ type: auth.organization.type })
          .from(auth.organization)
          .where(eq(auth.organization.id, input.orgId))
          .limit(1)
        // Clinics only: an expert's own practice has no team to tell.
        if (org?.type === "team") {
          await _emitTeamMembershipEvent(tx, {
            orgId: input.orgId,
            type: "clinic.member_joined",
            memberId: input.memberId,
            userId: input.userId,
            role: input.role === "admin" ? "admin" : "member",
            unpublishedServices: 0,
          })
        }
        await ctx.emit({
          entity: "membership",
          action: "created",
          entityId: input.memberId,
          payload: {
            via: "invitation",
            invitationId: input.invitationId,
            role: input.role,
          },
        })
        return
      }
      await ctx.emit({
        entity: "invitation",
        action: input.outcome === "accepted" ? "accepted" : "rejected",
        entityId: input.invitationId,
        payload: { role: input.role },
      })
    }
  )
}
