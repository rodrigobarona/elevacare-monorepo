type StoredSession = {
  token: string
  activeOrganizationId?: string | null
}

/** The part of a Better Auth instance this needs: its internal adapter. */
export type SessionStore = {
  $context: Promise<{
    internalAdapter: {
      listSessions(userId: string): Promise<StoredSession[]>
      updateSession(
        token: string,
        data: { activeOrganizationId: string | null }
      ): Promise<unknown>
    }
  }>
}

/**
 * Moves every session of someone who is no longer part of a workspace off
 * it (11.11): each session whose active workspace is that one opens their
 * default workspace next (their Space, or the oldest one they belong to),
 * not a workspace that now refuses them.
 *
 * Their API keys need nothing: a key names no workspace, and each request
 * checks membership again. A browser may hold the old choice in its signed
 * session cookie for up to five minutes (the cookie cache); every request
 * in that time is still refused, as the membership is gone.
 *
 * Returns how many sessions were moved.
 */
export async function clearActiveWorkspaceWith(
  store: SessionStore,
  input: {
    userId: string
    orgId: string
    /** Where a session goes next; null leaves it with none chosen. */
    fallbackOrgId: (userId: string) => Promise<string | null>
  }
): Promise<number> {
  const { internalAdapter } = await store.$context
  const sessions = await internalAdapter.listSessions(input.userId)
  const affected = sessions.filter(
    (session) => session.activeOrganizationId === input.orgId
  )
  if (affected.length === 0) return 0
  const next = await input.fallbackOrgId(input.userId)
  // Never back to the workspace being left, even if a read raced the delete.
  const activeOrganizationId = next === input.orgId ? null : next
  for (const session of affected) {
    await internalAdapter.updateSession(session.token, {
      activeOrganizationId,
    })
  }
  return affected.length
}
