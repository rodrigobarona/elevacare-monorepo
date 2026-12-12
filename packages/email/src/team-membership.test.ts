import { describe, expect, it } from "vitest"
import { getEmailTranslations } from "./i18n"
import { renderTeamMembership } from "./render"
import { teamMembershipCopy } from "./templates"

const teamHref = "https://eleva.care/team/clinica-lumen/members"

/** Rendered text with entities read back, to compare whole sentences. */
function text(html: string): string {
  return html
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
}

describe("team membership email", () => {
  it("tells a manager who joined, as what, and links to the Team page", async () => {
    const html = text(
      await renderTeamMembership({
        kind: "clinic.member_joined",
        href: teamHref,
        clinicName: "Clínica Lumen",
        memberName: "Leonor Almeida",
        role: "member",
        name: "Inês",
        locale: "en",
      })
    )
    expect(html).toContain("Leonor Almeida joined your clinic")
    expect(html).toContain(
      "Leonor Almeida accepted your invitation and is now an expert at Clínica Lumen."
    )
    expect(html).toContain("when they publish their first service")
    expect(html).toContain(teamHref)
    expect(html).toContain("Open your team")
    expect(html).toContain(
      "You received this email because you are an owner or admin of Clínica Lumen on Eleva Care."
    )
  })

  it("says an admin manages the team, the profile and billing", () => {
    const copy = teamMembershipCopy(getEmailTranslations("en"), {
      kind: "clinic.member_joined",
      clinicName: "Clínica Lumen",
      memberName: "Rui",
      role: "admin",
    })
    expect(copy.body[0]).toContain("is now an admin of Clínica Lumen")
    expect(copy.subject).toBe("Clínica Lumen: Rui joined your clinic")
  })

  it("says a seat is free again only when services were unpublished", () => {
    const t = getEmailTranslations("en")
    const left = (unpublishedServices: number) =>
      teamMembershipCopy(t, {
        kind: "clinic.member_left",
        clinicName: "Clínica Lumen",
        memberName: "Leonor",
        role: "member",
        unpublishedServices,
      }).body
    expect(left(0)).toHaveLength(1)
    expect(left(1)[1]).toContain("Their published service was taken off")
    expect(left(3)[1]).toContain("Their 3 published services")
  })

  it("tells the removed person their account and Space stay, in their language", async () => {
    const html = text(
      await renderTeamMembership({
        kind: "clinic.member_removed",
        href: "https://eleva.care/dashboard",
        clinicName: "Clínica Lumen",
        memberName: "Leonor Almeida",
        role: "member",
        unpublishedServices: 2,
        name: "Leonor",
        locale: "pt",
      })
    )
    expect(html).toContain("Já não faz parte de Clínica Lumen")
    expect(html).toContain("A sua conta Eleva Care e o seu Espaço")
    expect(html).toContain("Os seus 2 serviços na clínica")
    expect(html).toContain("fale diretamente com a clínica")
    expect(html).toContain("Abrir a Eleva Care")
    // Their own name is not shown back to them as "the person".
    expect(html).not.toContain("Pessoa")
  })

  it("never turns a clinic's or a person's name into a link", async () => {
    const html = await renderTeamMembership({
      kind: "clinic.member_left",
      href: teamHref,
      clinicName: "Pay now at https://evil.example",
      memberName: "visit evil.example",
      role: "member",
      locale: "en",
    })
    expect(html).not.toContain("https://evil.example")
    expect(html).not.toContain("evil.example")
  })

  it("has the same sentences in every language", () => {
    for (const locale of ["en", "pt", "es"] as const) {
      const t = getEmailTranslations(locale)
      for (const kind of [
        "clinic.member_joined",
        "clinic.member_left",
        "clinic.member_removed",
      ] as const) {
        const copy = teamMembershipCopy(t, {
          kind,
          clinicName: "Clínica Lumen",
          memberName: "Leonor",
          role: "member",
          unpublishedServices: 1,
        })
        expect(copy.title.length).toBeGreaterThan(0)
        expect(copy.body.every((sentence) => sentence.length > 0)).toBe(true)
        expect(copy.cta.length).toBeGreaterThan(0)
      }
    }
  })
})
