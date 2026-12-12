import { Section } from "react-email"
import { DetailRow } from "../components/detail-row"
import { EmailButton } from "../components/email-button"
import { EmailCard } from "../components/email-card"
import { EmailBodyText, EmailHeading } from "../components/email-heading"
import { EmailLayout } from "../components/layout"
import { emailSafeName } from "../safe-name"
import {
  getEmailTranslations,
  type EmailLocale,
  type EmailTranslations,
} from "../i18n"

export type TeamMembershipKind =
  | "clinic.member_joined"
  | "clinic.member_left"
  | "clinic.member_removed"

export interface TeamMembershipProps {
  kind: TeamMembershipKind
  /** The clinic's Team page, or Eleva for the person who was removed. */
  href: string
  clinicName: string
  /** Who joined, left or was removed. */
  memberName?: string
  role: "admin" | "member"
  /** Their services in the clinic taken off its pages with the change. */
  unpublishedServices?: number
  /** The first name of whoever reads this email. */
  name?: string
  locale?: EmailLocale
}

export interface TeamMembershipCopy {
  title: string
  /** The sentences of the email, in order: the inbox shows the first. */
  body: string[]
  subject: string
  cta: string
  why: string
}

/**
 * The words of a membership notice. Names are made safe for an email (no
 * links, one line) before they are put into any sentence.
 */
export function teamMembershipCopy(
  t: EmailTranslations,
  input: Pick<
    TeamMembershipProps,
    "kind" | "clinicName" | "memberName" | "role" | "unpublishedServices"
  >
): TeamMembershipCopy {
  const clinic = emailSafeName(input.clinicName) ?? t.team.theClinic
  const person = emailSafeName(input.memberName) ?? t.team.someone
  const services = input.unpublishedServices ?? 0
  switch (input.kind) {
    case "clinic.member_joined": {
      const title = t.team.joinedTitle(person)
      return {
        title,
        body: [
          input.role === "admin"
            ? t.team.joinedAdmin(person, clinic)
            : t.team.joinedExpert(person, clinic),
        ],
        // Someone who manages two clinics sees which one it is.
        subject: `${clinic}: ${title}`,
        cta: t.team.ctaTeam,
        why: t.clinic.why(clinic),
      }
    }
    case "clinic.member_left": {
      const title = t.team.leftTitle(person)
      return {
        title,
        body: [
          t.team.leftBody(person, clinic),
          ...(services > 0 ? [t.team.leftServices(services)] : []),
        ],
        subject: `${clinic}: ${title}`,
        cta: t.team.ctaTeam,
        why: t.clinic.why(clinic),
      }
    }
    case "clinic.member_removed": {
      const title = t.team.removedTitle(clinic)
      return {
        title,
        body: [
          t.team.removedBody(clinic),
          ...(services > 0 ? [t.team.removedServices(services)] : []),
          t.team.removedHelp,
        ],
        subject: title,
        cta: t.team.ctaEleva,
        why: t.team.removedWhy(clinic),
      }
    }
    default: {
      const _exhaustive: never = input.kind
      return _exhaustive
    }
  }
}

export function TeamMembershipEmail({
  kind,
  href,
  clinicName,
  memberName,
  role,
  unpublishedServices = 0,
  name,
  locale = "en",
}: TeamMembershipProps) {
  const t = getEmailTranslations(locale)
  const copy = teamMembershipCopy(t, {
    kind,
    clinicName,
    memberName,
    role,
    unpublishedServices,
  })
  const greetingName = emailSafeName(name)
  const clinic = emailSafeName(clinicName)
  const person = emailSafeName(memberName)
  // The removed person knows who they are, and the title names the clinic.
  const aboutSomeoneElse = kind !== "clinic.member_removed"

  return (
    <EmailLayout
      preview={copy.body[0] ?? copy.title}
      locale={locale}
      accountFooter={false}
    >
      <EmailHeading>{copy.title}</EmailHeading>
      {greetingName ? (
        <EmailBodyText className="mb-[8px]">
          {t.invoice.greeting(greetingName)}
        </EmailBodyText>
      ) : null}
      {copy.body.map((sentence, index) => (
        <EmailBodyText
          key={sentence}
          className={index === copy.body.length - 1 ? "mb-[24px]" : "mb-[12px]"}
        >
          {sentence}
        </EmailBodyText>
      ))}
      {/* The removed person's title already names the clinic: no card. */}
      {aboutSomeoneElse && (clinic || person) ? (
        <EmailCard>
          {clinic ? (
            <DetailRow label={t.clinic.clinicLabel} value={clinic} />
          ) : null}
          {person ? (
            <>
              <DetailRow label={t.team.personLabel} value={person} />
              <DetailRow
                label={t.team.roleLabel}
                value={role === "admin" ? t.team.roleAdmin : t.team.roleExpert}
              />
            </>
          ) : null}
        </EmailCard>
      ) : null}
      <Section className="mt-[24px]">
        <EmailButton href={href}>{copy.cta}</EmailButton>
      </Section>
      <EmailBodyText className="mt-[24px] mb-0 text-[13px] leading-[20px]">
        {copy.why}
      </EmailBodyText>
    </EmailLayout>
  )
}

TeamMembershipEmail.PreviewProps = {
  kind: "clinic.member_joined",
  href: "https://eleva.care/team/clinica-lumen/members",
  clinicName: "Clínica Lumen",
  memberName: "Leonor Almeida",
  role: "member",
  name: "Inês",
  locale: "en",
} satisfies TeamMembershipProps

export default TeamMembershipEmail
