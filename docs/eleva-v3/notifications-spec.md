# Eleva.care v3 Notifications Spec

Status: Authoritative

## Purpose

This document defines the notification architecture for Eleva.care v3.

It should guide:

- email, SMS, in-app, and push messaging
- event-triggered lifecycle communication
- reminders and operational notifications
- marketing and CRM messaging
- preferences, consent, and channel ownership

## Notification Principles

- Notification intent must be modeled separately from channel delivery.
- Transactional (state-coupled, PHI-aware) and marketing (lifecycle, PHI-free) must be different lanes with different orchestration and different rules.
- All sends go through `packages/notifications` so vendor swaps are a single-file change.
- Sensitive data must never leak into vendor payloads that aren't strictly required for the send.
- Customer-facing and expert-facing notifications share a consistent event model.

## Two-Lane Architecture

```mermaid
flowchart TD
    domainEvent[DomainEvent booking session payment transcript] --> router[packages/notifications]

    subgraph lane1 [Lane 1 Transactional PHI-aware multi-channel]
      router --> vwf[Vercel Workflows DevKit]
      vwf --> resendTx[Resend transactional email]
      vwf --> twilio[Twilio EU SMS]
      vwf --> inbox[Neon in-app inbox]
      vwf --> expoPush[Expo push mobile later]
    end

    subgraph lane2 [Lane 2 Marketing lifecycle email only]
      router --> consent[marketing_consent gate]
      consent --> resendAuto[Resend Automations events.send]
      resendAuto --> resendAudience[Resend Audiences]
    end
```

### Lane 1 — Transactional (code-driven, multi-channel)

Orchestrated by Vercel Workflows DevKit. Sends through Resend email + Twilio EU SMS + Neon-backed in-app inbox + Expo push (mobile later).

**Entrypoint**:

```ts
sendNotification({
  kind,                 // Kind — closed union derived from NOTIFICATION_KINDS
  recipient,            // { userId } | { email, locale? } (email mode: email channel only)
  orgId?,               // REQUIRED when NOTIFICATION_KINDS[kind].scope === "org" (overload +
                        // Zod refine -> ORG_CONTEXT_REQUIRED before any write); absent for user kinds
  ctx,                  // typed per-kind context
  idempotencyKey,       // e.g. `booking_confirmed:${booking_id}`
  channelsOverride?     // may only narrow NOTIFICATION_KINDS[kind].channels
})
```

Urgency is a property of the kind (`NOTIFICATION_KINDS[kind].urgency`), never a call argument.
Delivery guarantees: e-mail = idempotent provider submission (Resend `Idempotency-Key` =
delivery row id, deduplicated by Resend for 24 h — not a recipient-delivery guarantee). The
accepted Resend message id is persisted on `notification_deliveries.provider_id` immediately
after the provider accepts, before the CAS complete, so a lost lease after 24 h does not
depend on listing the account. `emails.list` / `emails.get` tag adoption is the fallback for
rows that never stored the id. SMS = at-least-once (Twilio status callback + per-delivery `Ref`
body fingerprint reconciliation before any re-send) — see execution-plan Phase 8.

Responsibilities (`{ userId }` mode):

- resolve user preferences (`notification_preferences` unique on `(user_id, channel, category)`; see Preference Model)
- resolve locale + timezone
- render React Email template per channel
- fan out to channels whose `(user_id, channel, category).enabled` flag is true, in order: in-app, email, SMS, push. Required `payment` / `system` categories ignore a disabled flag at send time.

`{ email, locale? }` mode (recipient without an account — invitations to unknown addresses, guest
booking confirmations before activation) is the explicit exception: no preferences lookup, no
quiet hours, no in-app row, no SMS/push; the e-mail channel only, with the suppression list still
applied and `notification_deliveries.recipient_email` as the delivery key.

- write inbox row in Neon
- propagate correlation ID to Sentry + audit log + Resend/Twilio metadata
- enforce idempotency: same `idempotencyKey` must not fan out twice
- Resend delivery webhooks (`POST /webhooks/resend`, Svix-signed): `email.delivered` /
  `email.bounced` / `email.complained` update `notification_deliveries`; permanent bounce and
  complaint upsert `email_suppressions` so later sends short-circuit as `suppressed`

Workflow semantics:

- retries with exponential backoff
- dead-letter queue surfaced in `/admin/notifications`
- heartbeat to BetterStack for long-running reminder graphs

PHI rules (Lane 1):

- email/SMS bodies contain only minimum necessary context; session notes, transcripts, AI report bodies never appear
- links use session-aware signed URLs for sensitive resources
- templates reviewed for PHI exposure before shipping

### Lane 2 — Marketing lifecycle (Resend Automations, email-only)

Orchestrated inside Resend (dashboard or `resend.automations.create`); triggered by `resend.events.send({ event, contactId | email, payload })` from the app.

**Entrypoint**:

```ts
triggerAutomation({
  event, // e.g. 'welcome.expert', 'pack.expiring'
  userId, // Eleva user
  marketingPayload, // PHI-free: first_name, locale, plan_tier, generic_booking_count
})
```

Responsibilities:

- verify `marketing_consent = true` in Neon before calling Resend
- strip any PHI from the payload (schema-validated; strict whitelist)
- resolve Resend contact ID (upsert if needed via one-way sync)
- call `resend.events.send`
- log the trigger in audit stream

PHI rules (Lane 2):

- payload is **restricted to marketing-safe fields only**: first name, locale, product tier, generic booking count
- no patient data, no session data, no transcript content, no report content
- CI-enforced schema check on every `triggerAutomation` call

Managed Automations (seeded in Resend):

- `welcome.expert`
- `welcome.patient`
- `partner.approved`
- `pack.expiring` (14 days before pack expiry)
- `reengagement.90d` (no booking in 90 days)
- `abandoned_checkout`
- `newsletter.*` (broadcasts)

### Neon → Resend contact sync

One-way, consent-gated:

- trigger: `marketing_consent` toggles to `true` in Eleva
- action: upsert contact in Resend Audiences with marketing-safe fields
- no reverse sync — Neon is the source of truth
- on `marketing_consent = false`: delete contact from Resend and log the action

Phase 08 stub: `syncMarketingContact` + `triggerAutomation` live in
`@eleva/notifications`; consent toggle wires sync from `PUT /me/consents`.
Domain event fan-out into `triggerAutomation` is deferred.

## Channel Strategy

### Email (Resend)

Lane 1:

- account activation
- booking confirmation + receipt
- reschedule/cancel confirmations
- reminders (24h, 1h)
- session completed + report available
- payment succeeded/failed
- payout eligible/approved/transferred
- calendar disconnected
- expert-side operational alerts

Lane 2:

- welcome series (expert, patient)
- Become-Partner onboarding sequence
- pack-expiry nurture
- re-engagement (90-day dormant)
- abandoned-checkout recovery
- newsletter/broadcast

### SMS (Twilio EU)

Lane 1 only, opt-in, quiet-hours respected. Implementation is live for
verified phones (`auth.user.phone_e164` + `phone_verified_at`) via
Twilio `ie1`/`dublin`. StatusCallback and list-adopt reconciliation
are in `@eleva/notifications`. `invoice.issued` is not a send kind.

- booking confirmation
- 24h pre-appointment reminder
- 1h pre-appointment reminder (optional per user)
- day-of session prompt
- cancellation
- payment failed (urgent)

Preference model requires explicit SMS consent per category (`(user_id, channel, category)`).

### In-app (Neon-backed inbox)

Lane 1 fans out here when `in_app.enabled` is true for that category (required `payment` / `system` categories still send):

- all dashboard alerts
- expert follow-up tasks
- suggested appointments
- diary share notifications
- payout state changes
- admin action-required items

Schema: `notifications(id, user_id, org_id, kind, title, body, href, data, read_at, created_at)`. Bell + inbox poll via SWR (30s) on `GET /notifications`.

### Push (Expo, mobile later)

Lane 1, when the Diary mobile app ships:

- appointment reminders
- diary completion reminders
- expert recommendation prompts
- report available

## Event Catalog (Lane 1)

`NOTIFICATION_KINDS` in `@eleva/notifications` is the closed union.
A kind that is not in that const does not compile.

Registered kinds (schema + `NOTIFICATION_KINDS`; `sendNotification`
claims delivery rows before Resend / in-app insert. Closed-gate invoice
emails also still send via `sendClosedGateInvoiceNotification`):

- `booking.confirmed` (member + expert variants at send time)
- `booking.reminder_24h` (scheduled on `booking.confirmed` and
  `booking.rescheduled` via QStash `notBefore` at T-24h; see
  decision-log 2026-09-21 QStash exception to ADR-007. Handler
  `POST /workflows/booking-reminder` re-checks `confirmed` /
  `rescheduled` and matching `startsAt` at send time — cancel does
  not delete the QStash message)
- `booking.reminder_1h` (urgent; bypasses quiet hours; same schedule +
  re-check contract at T-1h)
- `booking.cancelled`
- `booking.rescheduled`
- `payment.failed` (urgent)
- `payment.receipt`
- `payout.paid`
- `payout.approval_required` (staff)
- `invoice.blocked` (platform-fee row recorded while v1 POST is closed;
  expert-org owner/admin email via `send-notification`)
- `invoice.skipped` (no fee / classifier skip — expert-org owner/admin email)
- `invoice.pending` (retryable lookup — expert-org owner/admin email)
- `auth.magic_link`
- `auth.verify_email`
- `auth.reset_password`
- `auth.two_factor_otp`
- `auth.org_invitation`

**Not in Lane 1 yet**: `invoice.issued` / `invoice.failed` wait on live FT
issuance (`issueInvoice()` remains closed). Closed-gate emails never include
a document number or PDF.

Appended since: Phase 10 `crm.follow_up_due`; Phase 12 `partner.approved` /
`needs_changes` / `rejected` (email to the expert); Phase 11.5
`clinic.verified` / `needs_changes` / `rejected` (email and inbox notice to
the clinic's owner and admins; the reason is in the email only, never in
the subject or the inbox line); Phase 11.11 `clinic.member_joined` and
`clinic.member_left` (email and inbox notice to the clinic's owner and
admins, without the person the notice is about) and `clinic.member_removed`
(email only, to the person removed: they have no inbox in the clinic any
more). Clinic invitations stay `auth.org_invitation` (the invitee may have no
account), so no `team.invitation` kind is added.

Still to be appended by their phase, in their own PR: Phase 14
`calendar.reconnect_required`, `migration.welcome`.

**Not in Lane 1**: anything Multibanco-voucher-related (feature excluded).

## Preference Model

Shipped in Phase 5 (`notification_preferences`). Phase 8 sending consumes this table; this phase only stores it.

Table: unique `(user_id, channel, category)`.

| Column                                  | Values                                                                              |
| --------------------------------------- | ----------------------------------------------------------------------------------- |
| `channel`                               | `email` \| `sms` \| `in_app` (Expo `push` is a later channel, not in this enum yet) |
| `category`                              | `booking` \| `reminder` \| `payment` \| `marketing` \| `system`                     |
| `enabled`                               | boolean                                                                             |
| `quiet_hours_start` / `quiet_hours_end` | `HH:MM` (Postgres `time`) or null                                                   |
| `timezone`                              | IANA tz, copied from the member profile when saving                                 |

API: `GET /me` returns the rows; `PUT /me/notification-preferences` upserts the matrix. Both require session/bearer and `RATE_LIMITS.authenticated`.

Rules:

- Member-facing product copy uses **members** and personal **Spaces**, not patients or workspaces.
- SMS is explicit opt-in; UI default is off.
- Marketing is explicit opt-in; UI default is off. Lane 2 still also requires `marketing` consent (`PUT /me/consents`); withdrawing marketing consent is immediate.
- Transactional categories that are operationally required (`payment` / `system` equivalents of payment_failed, `stripe_account_capability_changed`) cannot be turned off at send time in Phase 8 — the matrix still stores the member's choice. This applies to every channel, including `in_app.enabled`. Booking, reminder, and marketing use the stored `enabled` flag at send time, including in-app.
- Quiet hours are stored in the member's timezone. Phase 8 evaluates them in that TZ. Quiet hours apply to SMS (and later push); email and in-app still deliver immediately when the category is enabled (or required).
- Guest booking confirmation before activation is the explicit exception: no preferences lookup (see Lane 1 `{ email }` mode).

`apps/app` `/[orgSlug]/settings` is the member editor for this matrix. Playwright `e2e/member.spec.ts` persists one cell (email × marketing) and asserts `GET /me`.

## Package Boundaries

Everything in `packages/notifications`. CI enforces:

- no direct `resend` imports outside this package
- no direct `twilio` imports outside this package
- no direct `expo-server-sdk` imports outside this package
- every call from the app goes through `sendNotification` or `triggerAutomation`

Testing:

- `packages/notifications/testing` exposes `mockSend`, `mockTrigger`, and recorded inbox helpers for integration tests
- Playwright tests assert inbox rows + Resend/Twilio mock calls match expectations

## Security And Compliance

- notifications never expose transcript content, session note bodies, AI report bodies, or uploaded documents by value — always by secure link
- links are signed, session-aware, expire on use or age
- logs redact body payloads where sensitive fields are present
- every send creates an audit row in `eleva_v3_audit` (actor, kind, channel, status)
- marketing sends logged separately with consent snapshot at send time

## Rollout And Feature Flags

- `ff.sms_enabled` — gate SMS channel globally (launch = on for PT)
- `ff.mbway_enabled` — payment-method cohort toggle (informs checkout copy, not notifications)
- `ff.ai_reports_beta` — gates `report_available` notifications for draft AI reports
- `ff.diary_share` — gates `diary_share_visible_to_expert`

## Open Questions

- whether experts can create custom reminder templates (likely phase 2 with moderation)
- Lane 2 broadcast cadence and segmentation — product call per launch campaign

## Related Docs

- [`payments-payouts-spec.md`](./payments-payouts-spec.md)
- [`crm-spec.md`](./crm-spec.md)
- [`mobile-integration-spec.md`](./mobile-integration-spec.md)
- [`ops-observability-spec.md`](./ops-observability-spec.md)
- [`workflow-orchestration-spec.md`](./workflow-orchestration-spec.md)
- [`vendor-decision-matrix.md`](./vendor-decision-matrix.md)
- [`adrs/README.md`](./adrs/README.md) (ADR-006 Notifications Two-Lane)
