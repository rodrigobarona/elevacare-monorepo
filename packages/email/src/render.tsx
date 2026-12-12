import { render } from "react-email"
import {
  AuthTransactionalEmail,
  authEmailText,
  type AuthEmailKind,
  type AuthTransactionalProps,
} from "./components/auth-transactional"
import {
  PartnerDecisionEmail,
  type PartnerDecisionProps,
} from "./templates/partner-decision"
import {
  ClinicDecisionEmail,
  type ClinicDecisionProps,
} from "./templates/clinic-decision"
import {
  TeamMembershipEmail,
  type TeamMembershipProps,
} from "./templates/team-membership"
import {
  BookingConfirmedEmail,
  type BookingConfirmedProps,
} from "./templates/booking-confirmed"
import {
  BookingRescheduledEmail,
  type BookingRescheduledProps,
} from "./templates/booking-rescheduled"
import {
  BookingCancelledEmail,
  type BookingCancelledProps,
} from "./templates/booking-cancelled"
import {
  BookingReminderEmail,
  type BookingReminderProps,
} from "./templates/booking-reminder"
import {
  InvoiceClosedGateEmail,
  type InvoiceClosedGateProps,
} from "./templates/invoice-closed-gate"
import {
  PaymentPayoutNoticeEmail,
  type PaymentPayoutNoticeProps,
} from "./templates/payment-payout-notice"
import type { EmailLocale } from "./i18n"

export type AuthEmailContent = {
  subject: string
  html: string
  title: string
  body: string
}

export async function renderAuthEmail(
  input: AuthTransactionalProps & { kind: AuthEmailKind }
): Promise<AuthEmailContent> {
  const locale: EmailLocale = input.locale ?? "en"
  const text = authEmailText({ ...input, locale })
  const html = await render(
    <AuthTransactionalEmail
      kind={input.kind}
      url={input.url}
      code={input.code}
      name={input.name}
      locale={locale}
      organizationName={input.organizationName}
      inviterName={input.inviterName}
    />
  )
  return {
    subject: text.subject,
    html,
    title: text.title,
    body: text.body,
  }
}

export async function renderBookingConfirmed(
  props: BookingConfirmedProps
): Promise<string> {
  return render(<BookingConfirmedEmail {...props} />)
}

export async function renderBookingRescheduled(
  props: BookingRescheduledProps
): Promise<string> {
  return render(<BookingRescheduledEmail {...props} />)
}

export async function renderBookingCancelled(
  props: BookingCancelledProps
): Promise<string> {
  return render(<BookingCancelledEmail {...props} />)
}

export async function renderBookingReminder(
  props: BookingReminderProps
): Promise<string> {
  return render(<BookingReminderEmail {...props} />)
}

export async function renderInvoiceClosedGate(
  props: InvoiceClosedGateProps
): Promise<string> {
  return render(<InvoiceClosedGateEmail {...props} />)
}

export async function renderPartnerDecision(
  props: PartnerDecisionProps
): Promise<string> {
  return render(<PartnerDecisionEmail {...props} />)
}

export async function renderClinicDecision(
  props: ClinicDecisionProps
): Promise<string> {
  return render(<ClinicDecisionEmail {...props} />)
}

export async function renderTeamMembership(
  props: TeamMembershipProps
): Promise<string> {
  return render(<TeamMembershipEmail {...props} />)
}

export async function renderPaymentPayoutNotice(
  props: PaymentPayoutNoticeProps
): Promise<string> {
  return render(<PaymentPayoutNoticeEmail {...props} />)
}
