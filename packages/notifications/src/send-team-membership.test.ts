import { describe, expect, it, vi } from "vitest"

vi.mock("@eleva/db", () => ({
  auth: { user: {}, organization: {}, member: {} },
  main: { clinicProfiles: {} },
  TEAM_MEMBERSHIP_EVENT_TYPES: [
    "clinic.member_joined",
    "clinic.member_left",
    "clinic.member_removed",
  ],
  withPlatformAdminContext: vi.fn(),
}))
vi.mock("./send-notification", () => ({ sendNotification: vi.fn() }))

import {
  isTeamMembershipKind,
  sendTeamMembershipNotification,
  type MembershipToNotify,
} from "./send-team-membership"

const ORG_ID = "00000000-0000-4000-8000-000000000001"
const MEMBER_ID = "00000000-0000-4000-8000-000000000002"
const OWNER = "00000000-0000-4000-8000-000000000003"
const ADMIN = "00000000-0000-4000-8000-000000000004"
const EXPERT = "00000000-0000-4000-8000-000000000005"

const found: MembershipToNotify = {
  orgSlug: "clinica-lumen",
  clinicName: "Clínica Lumen",
  managers: [
    { userId: OWNER, name: "Inês Mota", locale: "pt-PT" },
    { userId: ADMIN, name: "Luis Vega", locale: "es" },
  ],
  member: { userId: EXPERT, name: "Leonor Almeida", locale: "en" },
}

function event(type: string, unpublishedServices = 0) {
  return {
    id: "evt-1",
    type,
    orgId: ORG_ID,
    payload: {
      memberId: MEMBER_ID,
      userId: EXPERT,
      role: "member",
      unpublishedServices,
    },
  }
}

describe("sendTeamMembershipNotification", () => {
  it("tells the owner and each admin who joined, in their own language, with the Team page", async () => {
    const send = vi.fn().mockResolvedValue({})
    await sendTeamMembershipNotification(event("clinic.member_joined"), {
      send,
      load: vi.fn(async () => found),
    })

    expect(send).toHaveBeenCalledTimes(2)
    const [owner, admin] = send.mock.calls.map((call) => call[0])
    expect(owner).toMatchObject({
      kind: "clinic.member_joined",
      orgId: ORG_ID,
      recipient: { userId: OWNER },
      idempotencyKey: `team:evt-1:${OWNER}`,
    })
    expect(owner.ctx.title).toBe("Leonor Almeida juntou-se à sua clínica")
    expect(owner.ctx.href).toMatch(/\/team\/clinica-lumen\/members$/)
    expect(owner.ctx.body).toMatch(/^Clínica Lumen: /)
    expect(admin.ctx.title).toBe("Leonor Almeida se ha unido a tu clínica")
  })

  it("tells the managers who left and that a seat is free again", async () => {
    const send = vi.fn().mockResolvedValue({})
    await sendTeamMembershipNotification(event("clinic.member_left", 2), {
      send,
      load: vi.fn(async () => found),
    })
    expect(send).toHaveBeenCalledTimes(2)
    expect(send.mock.calls[0]![0].ctx.html).toContain(
      "Os 2 serviços publicados foram retirados"
    )
  })

  it("tells only the person removed, by email, with a link into Eleva", async () => {
    const send = vi.fn().mockResolvedValue({})
    await sendTeamMembershipNotification(event("clinic.member_removed", 1), {
      send,
      load: vi.fn(async () => found),
    })
    expect(send).toHaveBeenCalledTimes(1)
    const [notice] = send.mock.calls[0]!
    expect(notice).toMatchObject({
      kind: "clinic.member_removed",
      recipient: { userId: EXPERT },
    })
    expect(notice.ctx.href).toMatch(/\/dashboard$/)
    expect(notice.ctx.subject).toBe("You're no longer part of Clínica Lumen")
  })

  it("tells nobody, without failing, when the removed person was deleted", async () => {
    const send = vi.fn()
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    await sendTeamMembershipNotification(event("clinic.member_removed"), {
      send,
      load: vi.fn(async () => ({ ...found, member: null })),
    })
    expect(send).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it("keeps telling the others when one address fails, then fails for a retry", async () => {
    const send = vi
      .fn()
      .mockRejectedValueOnce(new Error("resend down"))
      .mockResolvedValueOnce({})
    await expect(
      sendTeamMembershipNotification(event("clinic.member_joined"), {
        send,
        load: vi.fn(async () => found),
      })
    ).rejects.toThrow("failed for 1 of 2: resend down")
    expect(send).toHaveBeenCalledTimes(2)
  })

  it("refuses a payload it cannot read and a kind it does not own", async () => {
    await expect(
      sendTeamMembershipNotification(
        { ...event("clinic.member_joined"), payload: { userId: "x" } },
        { send: vi.fn(), load: vi.fn() }
      )
    ).rejects.toThrow("payload is invalid")
    expect(isTeamMembershipKind("clinic.verified")).toBe(false)
    expect(isTeamMembershipKind("clinic.member_left")).toBe(true)
  })
})
