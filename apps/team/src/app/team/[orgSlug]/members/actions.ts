"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import {
  ApiClientError,
  ChangeTeamMemberRoleRequestSchema,
  InviteTeamMemberRequestSchema,
  TeamMemberErrorSchema,
} from "@eleva/api-client"
import { resolveTeamWorkspaceBase } from "@eleva/auth/org-routing"
import {
  getWorkspaceApiClient,
  requireWorkspaceSession,
} from "@eleva/dashboard/workspace-api"

/** The refusal code the API sent, when it sent one this page knows. */
function refusal(err: unknown) {
  if (!(err instanceof ApiClientError)) return null
  const parsed = TeamMemberErrorSchema.safeParse(err.body)
  return parsed.success ? parsed.data : null
}

function revalidateMembers(orgSlug: string | null): void {
  if (orgSlug) revalidatePath(`${resolveTeamWorkspaceBase(orgSlug)}/members`)
}

export type InviteError =
  | "validation"
  | "already-member"
  | "limit"
  | "recently-sent"
  | "declined"
  | "daily-limit"
  | "failed"

export type InviteResult =
  | { ok: true; email: string; resent: boolean; emailSent: boolean }
  | { ok: false; error: InviteError }

const INVITE_ERRORS: Partial<Record<string, InviteError>> = {
  ALREADY_MEMBER: "already-member",
  MEMBER_LIMIT_REACHED: "limit",
  INVITATION_RECENTLY_SENT: "recently-sent",
  INVITATION_DECLINED: "declined",
  INVITATION_DAILY_LIMIT: "daily-limit",
}

/** Invite by email, or send a pending invitation again. */
export async function inviteMember(input: {
  email: string
  role: string
}): Promise<InviteResult> {
  const parsed = InviteTeamMemberRequestSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: "validation" }
  try {
    const session = await requireWorkspaceSession("members:manage")
    const api = await getWorkspaceApiClient()
    const result = await api.teams.invite(session.orgId, parsed.data)
    revalidateMembers(session.orgSlug)
    return {
      ok: true,
      email: result.invitation.email,
      resent: result.resent,
      emailSent: result.emailSent,
    }
  } catch (err) {
    const known = INVITE_ERRORS[refusal(err)?.code ?? ""]
    if (known) return { ok: false, error: known }
    if (err instanceof ApiClientError && err.status === 422) {
      return { ok: false, error: "validation" }
    }
    console.error("[team] inviteMember failed", err)
    return { ok: false, error: "failed" }
  }
}

const IdSchema = z.string().uuid()

export type WithdrawResult =
  | { ok: true }
  | { ok: false; error: "gone" | "failed" }

/** Withdraw a pending invitation: its link stops working. */
export async function withdrawInvitation(
  invitationId: string
): Promise<WithdrawResult> {
  const id = IdSchema.safeParse(invitationId)
  if (!id.success) return { ok: false, error: "failed" }
  try {
    const session = await requireWorkspaceSession("members:manage")
    const api = await getWorkspaceApiClient()
    try {
      await api.teams.cancelInvitation(session.orgId, id.data)
    } catch (err) {
      if (refusal(err)?.code !== "INVITATION_NOT_FOUND") throw err
      // Answered or withdrawn meanwhile: refresh so the row goes away.
      revalidateMembers(session.orgSlug)
      return { ok: false, error: "gone" }
    }
    revalidateMembers(session.orgSlug)
    return { ok: true }
  } catch (err) {
    console.error("[team] withdrawInvitation failed", err)
    return { ok: false, error: "failed" }
  }
}

export type RemoveError =
  | "upcoming-sessions"
  | "pending-bookings"
  | "owner"
  | "self"
  | "failed"

export type RemoveResult =
  | { ok: true }
  | { ok: false; error: "gone" }
  | { ok: false; error: RemoveError; upcomingSessions?: number }

const REMOVE_ERRORS: Partial<Record<string, RemoveError>> = {
  MEMBER_HAS_UPCOMING_SESSIONS: "upcoming-sessions",
  CANNOT_REMOVE_OWNER: "owner",
  CANNOT_REMOVE_SELF: "self",
}

/** Remove someone from the clinic. */
export async function removeMember(memberId: string): Promise<RemoveResult> {
  const id = IdSchema.safeParse(memberId)
  if (!id.success) return { ok: false, error: "failed" }
  try {
    const session = await requireWorkspaceSession("members:manage")
    const api = await getWorkspaceApiClient()
    try {
      await api.teams.removeMember(session.orgId, id.data)
    } catch (err) {
      const refused = refusal(err)
      if (refused?.code === "MEMBER_NOT_FOUND") {
        // Removed meanwhile: refresh so the row goes away.
        revalidateMembers(session.orgSlug)
        return { ok: false, error: "gone" }
      }
      const known = REMOVE_ERRORS[refused?.code ?? ""]
      if (!known) throw err
      const upcomingSessions = refused?.upcomingSessions ?? 0
      // Only a slot being paid for is in the way: it clears in minutes.
      if (known === "upcoming-sessions" && upcomingSessions === 0) {
        return { ok: false, error: "pending-bookings" }
      }
      return { ok: false, error: known, upcomingSessions }
    }
    revalidateMembers(session.orgSlug)
    return { ok: true }
  } catch (err) {
    console.error("[team] removeMember failed", err)
    return { ok: false, error: "failed" }
  }
}

export type RoleError = "owner" | "self" | "practice" | "failed"

export type RoleResult =
  | { ok: true; changed: boolean }
  | { ok: false; error: "gone" | RoleError }

const ROLE_ERRORS: Partial<Record<string, RoleError>> = {
  CANNOT_CHANGE_OWNER: "owner",
  CANNOT_CHANGE_OWN_ROLE: "self",
  MEMBER_HAS_PRACTICE: "practice",
}

/** Make someone an admin, or an expert (`member`). */
export async function changeMemberRole(
  memberId: string,
  role: string
): Promise<RoleResult> {
  const id = IdSchema.safeParse(memberId)
  const body = ChangeTeamMemberRoleRequestSchema.safeParse({ role })
  if (!id.success || !body.success) return { ok: false, error: "failed" }
  try {
    const session = await requireWorkspaceSession("members:manage")
    const api = await getWorkspaceApiClient()
    try {
      const result = await api.teams.changeMemberRole(
        session.orgId,
        id.data,
        body.data
      )
      revalidateMembers(session.orgSlug)
      return { ok: true, changed: result.changed }
    } catch (err) {
      const refused = refusal(err)
      if (refused?.code === "MEMBER_NOT_FOUND") {
        // Removed or left meanwhile: refresh so the row goes away.
        revalidateMembers(session.orgSlug)
        return { ok: false, error: "gone" }
      }
      const known = ROLE_ERRORS[refused?.code ?? ""]
      if (!known) throw err
      return { ok: false, error: known }
    }
  } catch (err) {
    console.error("[team] changeMemberRole failed", err)
    return { ok: false, error: "failed" }
  }
}
