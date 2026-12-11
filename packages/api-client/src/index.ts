import { z } from "zod"
import { INSTANT_BOOK_LEAD_MINUTES_MAX } from "@eleva/config/booking-settings"
import {
  CALENDAR_REMINDER_MINUTES,
  isCalendarReminderMinutes,
} from "@eleva/config/calendar-reminder"
import {
  PRACTICE_CLOSURE_BLOCKER_CODES,
  PRACTICE_CLOSURE_ERROR_CODES,
} from "@eleva/config/practice-closure"
import {
  CANCELLATION_POLICY_VALUES,
  EXPERT_CANCEL_REASONS,
  EXPERT_DECLINE_REASONS,
} from "@eleva/config/cancellation-policy"
import {
  isAllowedSocialLinkUrl,
  isExpertPortraitUrl,
  PROFILE_CONTENT_LIMITS,
  SOCIAL_LINK_KINDS,
} from "@eleva/config/expert-profile-content"
import { LocaleSchema } from "@eleva/config/i18n"
import { MAX_PAGE, PAGE_PARAM_PATTERN } from "@eleva/config/pagination"
import {
  ERS_REGISTRATION_NUMBER_MAX_LENGTH,
  ERS_REGISTRATION_NUMBER_PATTERN,
  LICENCE_CHECKLIST_ITEMS,
  LICENCE_NUMBER_MAX_LENGTH,
  LICENCE_NUMBER_PATTERN,
  PROFESSIONAL_BODY_IDS,
  type LicenceChecklistItem,
} from "@eleva/config/professional-bodies"

// ---------------------------------------------------------------------------
// Shared Zod schemas (used by both client and server)
// ---------------------------------------------------------------------------

/** Body for action POSTs that take no input: omit it or send `{}`. */
export const EmptyRequestSchema = z.object({}).strict()

export const CompleteOnboardingRequestSchema = z.object({
  spaceName: z.string().min(2).max(100).trim(),
  locale: LocaleSchema.optional(),
})

export const SyncExistingOnboardingRequestSchema = z.object({}).optional()

export const CompleteOnboardingResponseSchema = z.object({
  ok: z.literal(true),
  userId: z.string().uuid(),
  orgId: z.string().uuid(),
  slug: z.string(),
})

export const SyncExistingOnboardingResponseSchema = z.discriminatedUnion(
  "hasMembership",
  [
    z.object({ hasMembership: z.literal(false) }),
    z.object({
      hasMembership: z.literal(true),
      userId: z.string().uuid(),
      orgId: z.string().uuid(),
      slug: z.string(),
    }),
  ]
)

export const OrgTypeSchema = z.enum([
  "personal",
  "expert",
  "team",
  "academy",
  "staff",
])

export const SelfServiceOrgTypeSchema = OrgTypeSchema.exclude(["staff"])

export const CreateOrganizationRequestSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  type: SelfServiceOrgTypeSchema.default("personal"),
})

/** Workspace create flow — deliberate work orgs only (not personal onboarding). */
export const CreateWorkspaceRequestSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  type: z.enum(["expert", "team", "academy"]),
})

export const OrganizationSwitcherItemSchema = z.object({
  orgId: z.string().uuid(),
  orgSlug: z.string(),
  orgType: OrgTypeSchema,
  name: z.string(),
  membershipRole: z.enum(["admin", "member"]),
  productLabel: z.string(),
  isCurrent: z.boolean(),
})

export const ListOrganizationsMineResponseSchema = z.object({
  organizations: z.array(OrganizationSwitcherItemSchema),
})

export const CreateOrganizationResponseSchema = z.object({
  orgId: z.string().uuid(),
  slug: z.string(),
  created: z.boolean(),
})

export const GetOrganizationResponseSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().nullable(),
  type: z.string(),
})

export const SessionUserSchema = z.object({
  id: z.string(),
  email: z.string(),
  name: z.string().nullable().optional(),
  image: z.string().nullable().optional(),
  emailVerified: z.boolean().optional(),
})

export const SessionRecordSchema = z.object({
  id: z.string(),
  userId: z.string(),
  activeOrganizationId: z.string().nullable().optional(),
  expiresAt: z.union([z.string(), z.date()]).optional(),
  /** When the person signed in. */
  createdAt: z.union([z.string(), z.date()]).optional(),
})

export const SessionResponseSchema = z
  .object({
    session: SessionRecordSchema.nullable(),
    user: SessionUserSchema.nullable(),
  })
  .nullable()

export const SetActiveOrganizationRequestSchema = z.object({
  organizationId: z.string().uuid(),
})

export const SetActiveOrganizationResponseSchema = z.object({
  ok: z.literal(true),
  organizationId: z.string().uuid(),
})

export const BillingTierSchema = z.enum([
  "expert_community",
  "expert_top",
  "clinic_starter",
  "clinic_growth",
])

export const BillingCheckoutRequestSchema = z.object({
  tier: BillingTierSchema,
  returnUrl: z.string().url().optional(),
})

export const BillingCheckoutResponseSchema = z.object({
  sessionId: z.string(),
  clientSecret: z.string(),
})

export const BillingPortalRequestSchema = z.object({
  returnUrl: z.string().url().optional(),
})

export const BillingPortalResponseSchema = z.object({
  id: z.string(),
  url: z.string().url(),
})

export const BillingSubscribeRequestSchema = z.object({
  tier: BillingTierSchema,
})

export const BillingSubscribeResponseSchema = z.object({
  subscriptionId: z.string(),
  status: z.string(),
  clientSecret: z.string().nullable(),
})

export const ConnectComponentNameSchema = z.enum([
  "account_onboarding",
  "account_management",
  "notification_banner",
  "balances",
  "payouts",
  "payments",
  "tax_settings",
  "tax_registrations",
])

export const CreateAccountSessionRequestSchema = z.object({
  components: z.array(ConnectComponentNameSchema).min(1),
})

export const CreateAccountSessionResponseSchema = z.object({
  clientSecret: z.string(),
  expiresAt: z.number(),
})

export const CreateIdentitySessionResponseSchema = z.object({
  id: z.string(),
  clientSecret: z.string(),
  status: z.string(),
})

export const CreateConnectAccountRequestSchema = z.object({
  businessType: z.enum(["individual", "company"]).optional(),
})

export const CreateConnectAccountResponseSchema = z.object({
  stripeAccountId: z.string(),
  created: z.boolean(),
  detailsSubmitted: z.boolean(),
  payoutsEnabled: z.boolean(),
})

export const ApiErrorSchema = z.object({
  error: z.string(),
  issues: z.array(z.unknown()).optional(),
  message: z.string().optional(),
  retryAfter: z.number().optional(),
  startsAt: z.string().datetime().optional(),
  opensAt: z.string().datetime().optional(),
  closesAt: z.string().datetime().optional(),
  now: z.string().datetime().optional(),
})

export type CompleteOnboardingRequest = z.infer<
  typeof CompleteOnboardingRequestSchema
>
export type SyncExistingOnboardingRequest = z.infer<
  typeof SyncExistingOnboardingRequestSchema
>
export type CompleteOnboardingResponse = z.infer<
  typeof CompleteOnboardingResponseSchema
>
export type SyncExistingOnboardingResponse = z.infer<
  typeof SyncExistingOnboardingResponseSchema
>
export type CreateOrganizationRequest = z.infer<
  typeof CreateOrganizationRequestSchema
>
export type CreateWorkspaceRequest = z.infer<
  typeof CreateWorkspaceRequestSchema
>
export type OrganizationSwitcherItem = z.infer<
  typeof OrganizationSwitcherItemSchema
>
export type ListOrganizationsMineResponse = z.infer<
  typeof ListOrganizationsMineResponseSchema
>
export type CreateOrganizationResponse = z.infer<
  typeof CreateOrganizationResponseSchema
>
export type GetOrganizationResponse = z.infer<
  typeof GetOrganizationResponseSchema
>
export type SessionResponse = z.infer<typeof SessionResponseSchema>
export type SetActiveOrganizationRequest = z.infer<
  typeof SetActiveOrganizationRequestSchema
>
export type SetActiveOrganizationResponse = z.infer<
  typeof SetActiveOrganizationResponseSchema
>
export type BillingTier = z.infer<typeof BillingTierSchema>
export type BillingCheckoutRequest = z.infer<
  typeof BillingCheckoutRequestSchema
>
export type BillingCheckoutResponse = z.infer<
  typeof BillingCheckoutResponseSchema
>
export type BillingPortalRequest = z.infer<typeof BillingPortalRequestSchema>
export type BillingPortalResponse = z.infer<typeof BillingPortalResponseSchema>
export type BillingSubscribeRequest = z.infer<
  typeof BillingSubscribeRequestSchema
>
export type BillingSubscribeResponse = z.infer<
  typeof BillingSubscribeResponseSchema
>
export type ConnectComponentName = z.infer<typeof ConnectComponentNameSchema>
export type CreateAccountSessionRequest = z.infer<
  typeof CreateAccountSessionRequestSchema
>
export type CreateAccountSessionResponse = z.infer<
  typeof CreateAccountSessionResponseSchema
>
export type CreateConnectAccountRequest = z.infer<
  typeof CreateConnectAccountRequestSchema
>
export type CreateConnectAccountResponse = z.infer<
  typeof CreateConnectAccountResponseSchema
>
export type CreateIdentitySessionResponse = z.infer<
  typeof CreateIdentitySessionResponseSchema
>
export type ApiError = z.infer<typeof ApiErrorSchema>

// ── Avatar ──────────────────────────────────────────────────────────

export const UpdateAvatarRequestSchema = z.object({
  url: z.string().url(),
})

export type UpdateAvatarRequest = z.infer<typeof UpdateAvatarRequestSchema>

// ── Language ────────────────────────────────────────────────────────

export const UpdateUserLocaleRequestSchema = z.object({
  locale: LocaleSchema,
})

export type UpdateUserLocaleRequest = z.infer<
  typeof UpdateUserLocaleRequestSchema
>

// ── Direct uploads (presigned PUT to R2, ADR-025) ───────────────────

export const CreateStorageUploadRequestSchema = z.object({
  pathname: z.string().min(1).max(500),
  contentType: z.string().min(1).max(128),
  size: z.number().int().positive(),
})

const PresignedUploadSchema = z.object({
  uploadUrl: z.string().url(),
  method: z.literal("PUT"),
  /** Send verbatim on the PUT: they are part of the signature. */
  headers: z.record(z.string(), z.string()),
  /** Final object key, with its random suffix. */
  pathname: z.string(),
  expiresAt: z.string().datetime(),
})

export const CreateStorageUploadResponseSchema = PresignedUploadSchema.extend({
  /** Public URL of the object. Record it through the owning route. */
  url: z.string().url(),
})

export const CreateSessionDocumentUploadRequestSchema =
  CreateStorageUploadRequestSchema

/** Private objects have no public URL; complete with `pathname`. */
export const CreateSessionDocumentUploadResponseSchema = PresignedUploadSchema

export type CreateStorageUploadRequest = z.infer<
  typeof CreateStorageUploadRequestSchema
>
export type CreateStorageUploadResponse = z.infer<
  typeof CreateStorageUploadResponseSchema
>
export type CreateSessionDocumentUploadRequest = z.infer<
  typeof CreateSessionDocumentUploadRequestSchema
>
export type CreateSessionDocumentUploadResponse = z.infer<
  typeof CreateSessionDocumentUploadResponseSchema
>

export function isIanaTimeZone(value: string): boolean {
  if (/^[+-]\d/.test(value)) return false
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value }).format()
    return true
  } catch {
    return false
  }
}

const IanaTimeZoneSchema = z
  .string()
  .min(1)
  .max(64)
  .refine(isIanaTimeZone, { message: "timezone must be a valid IANA name" })

const QuietHoursTimeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "quiet hours must be HH:MM")

export const NotificationChannelSchema = z.enum(["email", "sms", "in_app"])
export const NotificationCategorySchema = z.enum([
  "booking",
  "reminder",
  "payment",
  "marketing",
  "system",
])

export const MemberConsentKindSchema = z.enum([
  "terms",
  "privacy",
  "health_data_processing",
  "marketing",
  "ai_processing",
])

export const MemberNotificationPreferenceSchema = z.object({
  channel: NotificationChannelSchema,
  category: NotificationCategorySchema,
  enabled: z.boolean(),
  quietHoursStart: z.string().nullable(),
  quietHoursEnd: z.string().nullable(),
  timezone: z.string().nullable(),
})

export const MeProfileSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string(),
  timezone: z.string().nullable(),
  locale: LocaleSchema.nullable(),
  avatarUrl: z.string().nullable(),
  preferences: z.array(MemberNotificationPreferenceSchema),
})

export const PatchMeRequestSchema = z
  .object({
    name: z.string().min(1).max(200).trim().optional(),
    timezone: IanaTimeZoneSchema.nullable().optional(),
    locale: LocaleSchema.nullable().optional(),
    avatarUrl: z.string().url().nullable().optional(),
  })
  .refine(
    (body) =>
      body.name !== undefined ||
      body.timezone !== undefined ||
      body.locale !== undefined ||
      body.avatarUrl !== undefined,
    { message: "at least one field is required" }
  )

export const PutNotificationPreferencesRequestSchema = z
  .object({
    timezone: IanaTimeZoneSchema.nullable().optional(),
    quietHoursStart: QuietHoursTimeSchema.nullable().optional(),
    quietHoursEnd: QuietHoursTimeSchema.nullable().optional(),
    preferences: z
      .array(
        z.object({
          channel: NotificationChannelSchema,
          category: NotificationCategorySchema,
          enabled: z.boolean(),
        })
      )
      .min(1)
      .max(15),
  })
  .superRefine((body, ctx) => {
    const start = body.quietHoursStart
    const end = body.quietHoursEnd
    if ((start == null) !== (end == null)) {
      ctx.addIssue({
        code: "custom",
        message:
          "quietHoursStart and quietHoursEnd must both be set or both be null",
        path: ["quietHoursEnd"],
      })
    }
    const keys = new Set<string>()
    for (const [index, preference] of body.preferences.entries()) {
      const key = `${preference.channel}:${preference.category}`
      if (keys.has(key)) {
        ctx.addIssue({
          code: "custom",
          message: "duplicate channel and category",
          path: ["preferences", index],
        })
      }
      keys.add(key)
    }
  })

export const ListMeBookingsQuerySchema = z.object({
  range: z.enum(["upcoming", "past"]).default("upcoming"),
  cursor: z.string().min(1).max(200).optional(),
})

export const MemberBookingSchema = z.object({
  id: z.string().uuid(),
  orgId: z.string().uuid(),
  status: z.string(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  timezone: z.string(),
  sessionMode: z.enum(["online", "in_person", "phone"]),
  priceCents: z.number().int().nonnegative(),
  currency: z.literal("EUR"),
  expert: z.object({
    displayName: z.string(),
    username: z.string(),
  }),
  eventType: z.object({
    slug: z.string(),
    title: z.object({
      en: z.string(),
      pt: z.string().optional(),
      es: z.string().optional(),
    }),
  }),
})

export const ListMeBookingsResponseSchema = z.object({
  bookings: z.array(MemberBookingSchema),
  nextCursor: z.string().nullable(),
})

export const ExpertInvoiceStatusSchema = z.enum([
  "pending",
  "issued",
  "failed",
  "manual_pending",
  "manual_issued",
])
export type ExpertInvoiceStatus = z.infer<typeof ExpertInvoiceStatusSchema>

export const MemberInvoiceSchema = z.object({
  status: ExpertInvoiceStatusSchema,
  number: z.string().nullable(),
})

export const MemberPaymentSchema = z.object({
  id: z.string().uuid(),
  orgId: z.string().uuid(),
  bookingId: z.string().uuid(),
  status: z.string(),
  amountCents: z.number().int(),
  currency: z.literal("EUR"),
  paidAt: z.string().datetime().nullable(),
  refundedCents: z.number().int().nonnegative(),
  receiptUrl: z.string().url().nullable(),
  stripeChargeId: z.string().nullable(),
  invoice: MemberInvoiceSchema.nullable(),
  /** The session this payment is for; null when it cannot be named. */
  session: z
    .object({
      startsAt: z.string().datetime(),
      timezone: z.string(),
      expertName: z.string(),
      title: z.object({
        en: z.string(),
        pt: z.string().optional(),
        es: z.string().optional(),
      }),
    })
    .nullable(),
})

export const ListMePaymentsQuerySchema = z.object({
  cursor: z.string().min(1).max(200).optional(),
  bookingId: z.string().uuid().optional(),
  /**
   * `true` lists only payments where money moved: paid, or paid and then
   * refunded. Free sessions and checkouts never completed are left out.
   */
  charged: z.literal("true").optional(),
})

export const ListMePaymentsResponseSchema = z.object({
  payments: z.array(MemberPaymentSchema),
  nextCursor: z.string().nullable(),
})

export const MemberConsentSchema = z.object({
  kind: MemberConsentKindSchema,
  version: z.string(),
  grantedAt: z.string().datetime().nullable(),
  withdrawnAt: z.string().datetime().nullable(),
  source: z.enum(["funnel", "account", "import"]).nullable(),
})

export const MeNotificationPreferencesResponseSchema = z.object({
  preferences: z.array(MemberNotificationPreferenceSchema),
})

export const ListMeConsentsResponseSchema = z.object({
  consents: z.array(MemberConsentSchema),
})

export const PutMeConsentRequestSchema = z.object({
  kind: MemberConsentKindSchema,
  granted: z.boolean(),
  version: z.string().min(1).max(64).optional(),
  locale: LocaleSchema.optional(),
})

export const MemberRecordAccessChoiceSchema = z.object({
  orgId: z.string().uuid(),
  orgName: z.string(),
  clinicSharedRecords: z.boolean(),
  optedOut: z.boolean(),
})

export const ListMeRecordAccessOptoutsResponseSchema = z.object({
  choices: z.array(MemberRecordAccessChoiceSchema),
})

export const PutMeRecordAccessOptoutRequestSchema = z.object({
  orgId: z.string().uuid(),
  optedOut: z.boolean(),
})

export const CancellationPolicySchema = z.enum(CANCELLATION_POLICY_VALUES)
export type CancellationPolicy = z.infer<typeof CancellationPolicySchema>

export const CancellationQuoteSchema = z.object({
  policy: CancellationPolicySchema,
  refundPercent: z.number().int().min(0).max(100),
  refundCents: z.number().int().nonnegative(),
  currency: z.string().length(3),
  reason: z.enum(["grace_period", "policy_tier", "pending_request"]),
  fullRefundUntil: z.string().datetime().nullable(),
  nextChangeAt: z.string().datetime().nullable(),
  /**
   * Last moment the member can still reschedule; null when the session can
   * no longer be moved (the full-refund window or the service's reschedule
   * window has closed, or the status does not allow it).
   */
  rescheduleUntil: z.string().datetime().nullable(),
})

export const CancelMeBookingResponseSchema = z.object({
  ok: z.literal(true),
  bookingId: z.string().uuid(),
  refund: CancellationQuoteSchema,
})

export const RescheduleMeBookingRequestSchema = z.object({
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
})

export const RescheduleMeBookingResponseSchema = z.object({
  ok: z.literal(true),
  bookingId: z.string().uuid(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
})

export const CreateDsarRequestResponseSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["pending", "processing", "ready", "expired", "failed"]),
})

export const DsarRequestStatusResponseSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["pending", "processing", "ready", "expired", "failed"]),
  requestedAt: z.string().datetime(),
  expiresAt: z.string().datetime().nullable(),
  downloadUrl: z.string().url().optional(),
})

export const DeleteAccountResponseSchema = z.object({
  requestId: z.string().uuid(),
  scheduledFor: z.string().datetime(),
})

export const CancelDeletionResponseSchema = z.object({
  requestId: z.string().uuid(),
})

export const JoinSessionRequestSchema = z.object({
  grant: z.string().min(1).max(4096).optional(),
})

export const JoinSessionResponseSchema = z.object({
  roomUrl: z.string().url(),
  token: z.string().min(1),
  expiresAt: z.string().datetime(),
  /** Booked end. The room stays open past it until `expiresAt`. */
  endsAt: z.string().datetime(),
  /** Live transcription needs the member's active ai_processing consent. */
  transcriptionAllowed: z.boolean(),
  /** Language the session was booked in (BCP 47); seeds the live transcript. */
  sessionLanguage: z.string().max(16).nullable(),
})

export const JoinSessionErrorSchema = z.object({
  error: z.string(),
  startsAt: z.string().datetime().optional(),
  opensAt: z.string().datetime().optional(),
  /** Joining stops here: 30 minutes after the booked end. */
  closesAt: z.string().datetime().optional(),
  /** Server time of this answer. */
  now: z.string().datetime().optional(),
})

export const AddSessionParticipantRequestSchema = z.object({
  userId: z.string().uuid(),
  role: z.enum(["delegate", "supervisor"]),
})

export const AddSessionParticipantResponseSchema = z.object({
  ok: z.literal(true),
  participant: z.object({
    id: z.string().uuid(),
    userId: z.string().uuid(),
    role: z.enum(["delegate", "supervisor"]),
  }),
  capacityPending: z.literal(true).optional(),
})

export const RemoveSessionParticipantResponseSchema = z.object({
  ok: z.literal(true),
  ejectionPending: z.literal(true).optional(),
})

export const DailyWebhookResponseSchema = z.object({
  status: z.enum(["processed", "duplicate", "ignored"]),
  type: z.string().optional(),
  reason: z.string().optional(),
})

export const BookingRecordKindSchema = z.enum([
  "intake",
  "note",
  "transcript",
  "ai_draft",
  "internal_report",
  "report",
])

export const BookingRecordSchema = z.object({
  id: z.string().uuid(),
  kind: BookingRecordKindSchema,
  title: z.string(),
  body: z.string(),
  version: z.number().int().positive(),
  updatedAt: z.string().datetime(),
  /** Set when the member can read it. Only `report` can be published. */
  publishedAt: z.string().datetime().nullable(),
})

export const ListSessionRecordsResponseSchema = z.object({
  records: z.array(BookingRecordSchema),
})

export const UpsertSessionRecordRequestSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("transcript"),
    body: z.string().max(500_000),
  }),
  z.object({
    kind: z.literal("note"),
    body: z.string().max(100_000),
  }),
  z.object({
    kind: z.literal("internal_report"),
    body: z.string().max(100_000),
  }),
  z.object({
    kind: z.literal("report"),
    body: z.string().max(100_000),
  }),
])

export const UpsertSessionRecordResponseSchema = BookingRecordSchema

export const PublishSessionRecordResponseSchema = BookingRecordSchema

export const MemberReportSchema = BookingRecordSchema.extend({
  bookingId: z.string().uuid(),
  sessionStartsAt: z.string().datetime(),
  expertDisplayName: z.string(),
})

export const ListMeReportsResponseSchema = z.object({
  reports: z.array(MemberReportSchema),
})

export const SessionReportDraftRequestSchema = z.object({
  bookingId: z.string().uuid(),
  noteRecordIds: z.array(z.string().uuid()).min(1),
})

export const SessionReportDraftResponseSchema = z.object({
  record: BookingRecordSchema,
})

export const SessionReportDraftStatusResponseSchema = z.object({
  bookingId: z.string().uuid(),
  aiDraft: BookingRecordSchema.nullable(),
  lastFailedAt: z.string().datetime().nullable(),
})

export const RecordTemplateKindSchema = z.enum([
  "note",
  "report",
  "consultation",
  "message",
])

export const RecordTemplateLocaleSchema = z.enum(["en", "pt", "es"])

export const RecordTemplateSchema = z.object({
  id: z.string().uuid(),
  kind: RecordTemplateKindSchema,
  locale: z.string(),
  title: z.string(),
  body: z.string(),
  tags: z.array(z.string()),
  isDefault: z.boolean(),
  version: z.number().int().positive(),
  archivedAt: z.string().datetime().nullable(),
  updatedAt: z.string().datetime(),
})

export const StarterRecordTemplateSchema = z.object({
  key: z.string(),
  kind: RecordTemplateKindSchema,
  specialty: z.string(),
  locale: RecordTemplateLocaleSchema,
  title: z.string(),
  body: z.string(),
})

export const ListRecordTemplatesResponseSchema = z.object({
  templates: z.array(RecordTemplateSchema),
  starters: z.array(StarterRecordTemplateSchema),
})

const TemplateTagsSchema = z.array(z.string().trim().min(1).max(40)).max(10)

export const CreateRecordTemplateRequestSchema = z.object({
  kind: RecordTemplateKindSchema,
  locale: RecordTemplateLocaleSchema,
  title: z.string().trim().min(1).max(200),
  body: z.string().min(1).max(20_000),
  tags: TemplateTagsSchema.optional(),
  isDefault: z.boolean().optional(),
  sourceBookingId: z.string().uuid().optional(),
})

export const UpdateRecordTemplateRequestSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    body: z.string().min(1).max(20_000).optional(),
    tags: TemplateTagsSchema.optional(),
    isDefault: z.boolean().optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), {
    message: "at least one field is required",
  })

export const ApplyRecordTemplateRequestSchema = z.object({
  bookingId: z.string().uuid(),
})

export const ApplyRecordTemplateResponseSchema = z.object({
  title: z.string(),
  body: z.string(),
})

export const TemplatePhiFindingSchema = z.object({
  field: z.enum(["title", "body"]),
  detector: z.enum([
    "member_identifier",
    "email",
    "phone",
    "national_id",
    "date",
    "source_text",
  ]),
  start: z.number().int().nonnegative(),
  end: z.number().int().nonnegative(),
})

export const RecordTemplatePhiErrorSchema = z.object({
  error: z.literal("PHI_DETECTED"),
  findings: z.array(TemplatePhiFindingSchema),
  /** The trimmed, tokenised text the finding offsets refer to. */
  scanned: z.object({ title: z.string(), body: z.string() }).optional(),
})

export const CrmLifecycleStageSchema = z.enum([
  "lead",
  "active",
  "dormant",
  "churned",
])

export const CrmFollowUpKindSchema = z.enum(["call", "message", "review"])

const CrmTagsSchema = z.array(z.string().trim().min(1).max(40)).max(10)
const CrmEmailSchema = z.string().trim().email().max(320)
const CrmPhoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9 ()-]{6,32}$/, "phone number")

export const CrmContactListItemSchema = z.object({
  /** Null until the expert first sets a stage, tag or follow-up. */
  id: z.string().uuid().nullable(),
  source: z.enum(["member", "guest", "lead"]),
  memberUserId: z.string().uuid().nullable(),
  name: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  lifecycleStage: CrmLifecycleStageSchema,
  tags: z.array(z.string()),
  sessionCount: z.number().int().nonnegative(),
  lastSessionAt: z.string().datetime().nullable(),
  nextSessionAt: z.string().datetime().nullable(),
  openFollowUps: z.number().int().nonnegative(),
})

// ---------------------------------------------------------------------------
// Teams (clinics) — Phase 11
// ---------------------------------------------------------------------------

/** ISO-3166-1 alpha-2, upper case ("PT"). */
const ClinicCountrySchema = z.string().regex(/^[A-Z]{2}$/)

export const ClinicBillingAddressSchema = z
  .object({
    line1: z.string().trim().max(200).optional(),
    line2: z.string().trim().max(200).optional(),
    postalCode: z.string().trim().max(20).optional(),
    city: z.string().trim().max(100).optional(),
    country: ClinicCountrySchema.optional(),
  })
  .strict()

export const ClinicProfileSchema = z.object({
  orgId: z.string().uuid(),
  slug: z.string(),
  displayName: z.string(),
  description: z.string().nullable(),
  logoUrl: z.string().nullable(),
  websiteUrl: z.string().nullable(),
  countryCode: z.string().nullable(),
  billingAddress: ClinicBillingAddressSchema,
  specialties: z.array(z.string()),
  payoutMode: z.enum(["expert", "clinic"]),
})

export const ClinicVerificationSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["pending", "approved", "rejected", "needs_changes"]),
  legalName: z.string(),
  taxId: z.string(),
  submittedAt: z.string(),
  reviewedAt: z.string().nullable(),
  /** Staff reason on `rejected` / `needs_changes`. */
  reason: z.string().nullable(),
})

export const TeamSummarySchema = z.object({
  profile: ClinicProfileSchema,
  /** The open filing if any, else the latest decided one. */
  verification: ClinicVerificationSchema.nullable(),
  /** Staff approved a filing: the clinic's public surface may go live. */
  verified: z.boolean(),
})

export const UpdateTeamProfileRequestSchema = z
  .object({
    displayName: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().max(2000).nullable().optional(),
    websiteUrl: z
      .string()
      .url()
      .max(300)
      .regex(/^https?:\/\//)
      .nullable()
      .optional(),
    countryCode: ClinicCountrySchema.nullable().optional(),
    billingAddress: ClinicBillingAddressSchema.optional(),
    /** `@eleva/config` expert-category slugs. */
    specialties: z
      .array(z.string().regex(/^[a-z0-9-]{1,64}$/))
      .max(12)
      .optional(),
  })
  .strict()
  .refine((patch) => Object.keys(patch).length > 0, {
    message: "Send at least one field",
  })

export const FileClinicVerificationRequestSchema = z
  .object({
    legalName: z.string().trim().min(2).max(200),
    /** NIF or EU VAT number; spaces, dots and dashes are ignored. */
    taxId: z.string().trim().min(8).max(40),
  })
  .strict()

export const TeamMemberRoleSchema = z.enum(["owner", "admin", "member"])
/** Roles an invitation may grant. Ownership is never invited. */
export const TeamInviteRoleSchema = z.enum(["admin", "member"])

export const TeamMemberSchema = z.object({
  memberId: z.string().uuid(),
  userId: z.string().uuid(),
  name: z.string(),
  email: z.string(),
  image: z.string().nullable(),
  role: TeamMemberRoleSchema,
  joinedAt: z.string().datetime(),
  /** Published services in this clinic. One or more is a billable seat. */
  publishedServices: z.number().int().nonnegative(),
})

export const TeamInvitationSchema = z.object({
  id: z.string().uuid(),
  email: z.string(),
  role: TeamInviteRoleSchema,
  invitedAt: z.string().datetime(),
  expiresAt: z.string().datetime(),
  /** Past its 7 days: the link no longer works until it is sent again. */
  expired: z.boolean(),
  invitedByName: z.string().nullable(),
})

export const TeamMembersResponseSchema = z.object({
  members: z.array(TeamMemberSchema),
  invitations: z.array(TeamInvitationSchema),
  seats: z.object({
    /** Members with at least one published service. */
    billable: z.number().int().nonnegative(),
    /** Seats the clinic's plan includes (Starter 5, Growth 20). */
    cap: z.number().int().positive(),
    plan: z.enum(["clinic_starter", "clinic_growth"]),
  }),
})

export const InviteTeamMemberRequestSchema = z
  .object({
    email: z.string().trim().toLowerCase().email().max(254),
    role: TeamInviteRoleSchema,
  })
  .strict()

export const InviteTeamMemberResponseSchema = z.object({
  invitation: z.object({
    id: z.string().uuid(),
    email: z.string(),
    role: TeamInviteRoleSchema,
    expiresAt: z.string().datetime(),
  }),
  /** The address already had a pending invitation, which was renewed. */
  resent: z.boolean(),
  /** False when the email could not be sent: send the invitation again. */
  emailSent: z.boolean(),
})

/** A clinic's plan has no seat left for one more publishing member. */
export const SeatLimitReachedErrorSchema = z.object({
  error: z.literal("SEAT_LIMIT_REACHED"),
  code: z.literal("SEAT_LIMIT_REACHED"),
  message: z.string(),
  /** Members with a published service the plan includes. */
  cap: z.number().int().positive(),
  plan: z.enum(["clinic_starter", "clinic_growth"]),
})

/** Why a team change was refused (403, 404, 409, 429). */
export const TeamMemberErrorSchema = z.object({
  error: z.string(),
  code: z.enum([
    "ALREADY_MEMBER",
    "MEMBER_LIMIT_REACHED",
    "MEMBER_NOT_FOUND",
    "INVITATION_NOT_FOUND",
    "INVITATION_RECENTLY_SENT",
    "INVITATION_DECLINED",
    "INVITATION_DAILY_LIMIT",
    "MANAGER_REQUIRED",
    "CANNOT_REMOVE_OWNER",
    "CANNOT_REMOVE_SELF",
    "CANNOT_CHANGE_OWNER",
    "CANNOT_CHANGE_OWN_ROLE",
    "OWNER_CANNOT_LEAVE",
    "MEMBER_HAS_PRACTICE",
    "MEMBER_HAS_UPCOMING_SESSIONS",
  ]),
  /** MEMBER_HAS_UPCOMING_SESSIONS: sessions booked or running in the clinic. */
  upcomingSessions: z.number().int().nonnegative().optional(),
  /**
   * MEMBER_HAS_UPCOMING_SESSIONS: slots someone is paying for right now.
   * They become sessions or are released within minutes.
   */
  pendingBookings: z.number().int().nonnegative().optional(),
  /** MEMBER_HAS_PRACTICE: services the person has published in the clinic. */
  publishedServices: z.number().int().nonnegative().optional(),
  /** INVITATION_RECENTLY_SENT: seconds until it can be sent again. */
  retryAfterSeconds: z.number().int().positive().optional(),
})

export const RemoveTeamMemberResponseSchema = z.object({
  userId: z.string().uuid(),
  /** Services taken off the clinic's public pages with the removal. */
  unpublishedServices: z.number().int().nonnegative(),
})

/** admin manages the clinic; member is an expert working in it. */
export const ChangeTeamMemberRoleRequestSchema = z
  .object({ role: TeamInviteRoleSchema })
  .strict()

export const ChangeTeamMemberRoleResponseSchema = z.object({
  memberId: z.string().uuid(),
  userId: z.string().uuid(),
  role: TeamInviteRoleSchema,
  /** False when the person already had that role: nothing changed. */
  changed: z.boolean(),
})

/** The two clinic plans: Starter includes 5 seats, Growth 20. */
export const ClinicPlanTierSchema = z.enum(["clinic_starter", "clinic_growth"])

export const TeamBillingSchema = z.object({
  /** The clinic's current plan; otherwise an attempt still waiting for its first payment; null when there is neither. */
  subscription: z
    .object({
      tier: ClinicPlanTierSchema,
      /** Stripe's status: active, trialing, past_due, or incomplete while the first payment is pending. */
      status: z.string(),
      currentPeriodEnd: z.string().datetime().nullable(),
      cancelAtPeriodEnd: z.boolean(),
    })
    .nullable(),
  /** inUse: experts with a published service. included: what the current plan covers (Starter's 5 without a plan). */
  seats: z.object({
    inUse: z.number().int().nonnegative(),
    included: z.number().int().positive(),
  }),
  plans: z.array(
    z.object({
      tier: ClinicPlanTierSchema,
      includedSeats: z.number().int().positive(),
      currency: z.string(),
      /** Minor units (cents) per interval. */
      baseAmount: z.number().int().nonnegative(),
      seatAmount: z.number().int().nonnegative(),
      interval: z.string(),
    })
  ),
  /** The last twelve Stripe invoices, newest first, without drafts or voided ones. */
  invoices: z.array(
    z.object({
      id: z.string(),
      number: z.string().nullable(),
      createdAt: z.string().datetime(),
      status: z.enum(["paid", "open", "uncollectible"]),
      total: z.number().int(),
      currency: z.string(),
      url: z.string().url().nullable(),
    })
  ),
})

export const TeamBillingCheckoutRequestSchema = z
  .object({ tier: ClinicPlanTierSchema })
  .strict()

export const TeamBillingCheckoutResponseSchema = z.object({
  sessionId: z.string(),
  clientSecret: z.string(),
})

export const ChangeTeamPlanRequestSchema = z
  .object({ tier: ClinicPlanTierSchema })
  .strict()

export const ChangeTeamPlanResponseSchema = z.object({
  tier: ClinicPlanTierSchema,
  status: z.string(),
})

export const TeamBillingPortalResponseSchema = z.object({
  url: z.string().url(),
})

export const TeamBillingErrorSchema = z.object({
  error: z.string(),
  code: z.enum([
    "NO_STRIPE_CUSTOMER",
    "SUBSCRIPTION_EXISTS",
    "PAYMENT_PENDING",
    "NO_SUBSCRIPTION",
    "PLAN_UNCHANGED",
    "PLAN_NOT_FOUND",
    "PLAN_TOO_SMALL",
  ]),
  /** PLAN_TOO_SMALL: seats in use and what the asked plan includes. */
  seatsInUse: z.number().int().nonnegative().optional(),
  included: z.number().int().positive().optional(),
})

export type ClinicPlanTier = z.infer<typeof ClinicPlanTierSchema>
export type TeamBilling = z.infer<typeof TeamBillingSchema>
export type TeamBillingCheckoutRequest = z.infer<
  typeof TeamBillingCheckoutRequestSchema
>
export type ChangeTeamPlanRequest = z.infer<typeof ChangeTeamPlanRequestSchema>
export type TeamBillingError = z.infer<typeof TeamBillingErrorSchema>

export const CrmContactSchema = z.object({
  id: z.string().uuid(),
  source: z.enum(["member", "lead"]),
  memberUserId: z.string().uuid().nullable(),
  name: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  lifecycleStage: CrmLifecycleStageSchema,
  tags: z.array(z.string()),
  updatedAt: z.string().datetime(),
})

export const ListCrmContactsQuerySchema = z.object({
  stage: CrmLifecycleStageSchema.optional(),
})

export const ListCrmContactsResponseSchema = z.object({
  contacts: z.array(CrmContactListItemSchema),
})

export const CreateCrmContactRequestSchema = z.union([
  z
    .object({
      memberUserId: z.string().uuid(),
      lifecycleStage: CrmLifecycleStageSchema.optional(),
      tags: CrmTagsSchema.optional(),
    })
    .strict(),
  z
    .object({
      name: z.string().trim().min(1).max(200),
      email: CrmEmailSchema.optional(),
      phone: CrmPhoneSchema.optional(),
      lifecycleStage: CrmLifecycleStageSchema.optional(),
      tags: CrmTagsSchema.optional(),
    })
    .strict(),
])

export const UpdateCrmContactRequestSchema = z
  .object({
    lifecycleStage: CrmLifecycleStageSchema.optional(),
    tags: CrmTagsSchema.optional(),
    /** Leads only. */
    name: z.string().trim().min(1).max(200).optional(),
    email: CrmEmailSchema.nullable().optional(),
    phone: CrmPhoneSchema.nullable().optional(),
  })
  .strict()
  .refine((v) => Object.values(v).some((x) => x !== undefined), {
    message: "at least one field is required",
  })

export const CrmFollowUpSchema = z.object({
  id: z.string().uuid(),
  contactId: z.string().uuid(),
  contactName: z.string().nullable(),
  memberUserId: z.string().uuid().nullable(),
  dueAt: z.string().datetime(),
  kind: CrmFollowUpKindSchema,
  note: z.string().nullable(),
  doneAt: z.string().datetime().nullable(),
})

export const ListCrmFollowUpsQuerySchema = z.object({
  status: z.enum(["open", "done", "all"]).optional(),
  contactId: z.string().uuid().optional(),
})

export const ListCrmFollowUpsResponseSchema = z.object({
  followUps: z.array(CrmFollowUpSchema),
})

export const CreateCrmFollowUpRequestSchema = z
  .object({
    contactId: z.string().uuid(),
    dueAt: z.string().datetime({ offset: true }),
    kind: CrmFollowUpKindSchema,
    note: z.string().trim().max(2000).optional(),
  })
  .strict()

export const SessionDocumentScopeSchema = z.enum(["expert_only", "shared"])

export const SessionDocumentSchema = z.object({
  id: z.string().uuid(),
  scope: SessionDocumentScopeSchema,
  mime: z.enum(["application/pdf", "image/jpeg", "image/png", "image/webp"]),
  sizeBytes: z.number().int().positive(),
  originalName: z.string(),
  uploadedAt: z.string().datetime(),
})

export const ListSessionDocumentsResponseSchema = z.object({
  documents: z.array(SessionDocumentSchema),
})

export const CompleteSessionDocumentRequestSchema = z.object({
  pathname: z.string().min(1).max(500),
  scope: SessionDocumentScopeSchema,
  originalName: z.string().trim().min(1).max(200),
})

export const CompleteSessionDocumentResponseSchema = SessionDocumentSchema

export const SessionDocumentUrlResponseSchema = z.object({
  url: z.string().url(),
  expiresAt: z.string().datetime(),
})

export type MeProfile = z.infer<typeof MeProfileSchema>
export type PatchMeRequest = z.infer<typeof PatchMeRequestSchema>
export type PutNotificationPreferencesRequest = z.infer<
  typeof PutNotificationPreferencesRequestSchema
>
export type ListMeBookingsQuery = z.infer<typeof ListMeBookingsQuerySchema>
export type ListMeBookingsResponse = z.infer<
  typeof ListMeBookingsResponseSchema
>
export type ListMePaymentsQuery = z.infer<typeof ListMePaymentsQuerySchema>
export type ListMePaymentsResponse = z.infer<
  typeof ListMePaymentsResponseSchema
>
export type ListMeConsentsResponse = z.infer<
  typeof ListMeConsentsResponseSchema
>
export type MeNotificationPreferencesResponse = z.infer<
  typeof MeNotificationPreferencesResponseSchema
>
export type PutMeConsentRequest = z.infer<typeof PutMeConsentRequestSchema>
export type PutMeRecordAccessOptoutRequest = z.infer<
  typeof PutMeRecordAccessOptoutRequestSchema
>
export type ListMeRecordAccessOptoutsResponse = z.infer<
  typeof ListMeRecordAccessOptoutsResponseSchema
>
export type CancellationQuote = z.infer<typeof CancellationQuoteSchema>
export type CancelMeBookingResponse = z.infer<
  typeof CancelMeBookingResponseSchema
>
export type RescheduleMeBookingRequest = z.infer<
  typeof RescheduleMeBookingRequestSchema
>
export type RescheduleMeBookingResponse = z.infer<
  typeof RescheduleMeBookingResponseSchema
>
export type CreateDsarRequestResponse = z.infer<
  typeof CreateDsarRequestResponseSchema
>
export type DsarRequestStatusResponse = z.infer<
  typeof DsarRequestStatusResponseSchema
>
export type DeleteAccountResponse = z.infer<typeof DeleteAccountResponseSchema>
export type CancelDeletionResponse = z.infer<
  typeof CancelDeletionResponseSchema
>
export type JoinSessionRequest = z.infer<typeof JoinSessionRequestSchema>
export type JoinSessionResponse = z.infer<typeof JoinSessionResponseSchema>
export type JoinSessionError = z.infer<typeof JoinSessionErrorSchema>
export type AddSessionParticipantRequest = z.infer<
  typeof AddSessionParticipantRequestSchema
>
export type AddSessionParticipantResponse = z.infer<
  typeof AddSessionParticipantResponseSchema
>
export type RemoveSessionParticipantResponse = z.infer<
  typeof RemoveSessionParticipantResponseSchema
>
export type DailyWebhookResponse = z.infer<typeof DailyWebhookResponseSchema>
export type BookingRecordKind = z.infer<typeof BookingRecordKindSchema>
export type BookingRecord = z.infer<typeof BookingRecordSchema>
export type CrmLifecycleStage = z.infer<typeof CrmLifecycleStageSchema>
export type CrmFollowUpKind = z.infer<typeof CrmFollowUpKindSchema>
export type CrmContactListItem = z.infer<typeof CrmContactListItemSchema>
export type CrmContact = z.infer<typeof CrmContactSchema>
export type TeamSummary = z.infer<typeof TeamSummarySchema>
export type UpdateTeamProfileRequest = z.infer<
  typeof UpdateTeamProfileRequestSchema
>
export type FileClinicVerificationRequest = z.infer<
  typeof FileClinicVerificationRequestSchema
>
export type TeamMember = z.infer<typeof TeamMemberSchema>
export type TeamInvitation = z.infer<typeof TeamInvitationSchema>
export type TeamInviteRole = z.infer<typeof TeamInviteRoleSchema>
export type TeamMembersResponse = z.infer<typeof TeamMembersResponseSchema>
export type InviteTeamMemberRequest = z.infer<
  typeof InviteTeamMemberRequestSchema
>
export type InviteTeamMemberResponse = z.infer<
  typeof InviteTeamMemberResponseSchema
>
export type RemoveTeamMemberResponse = z.infer<
  typeof RemoveTeamMemberResponseSchema
>
export type ChangeTeamMemberRoleRequest = z.infer<
  typeof ChangeTeamMemberRoleRequestSchema
>
export type ChangeTeamMemberRoleResponse = z.infer<
  typeof ChangeTeamMemberRoleResponseSchema
>
export type TeamMemberError = z.infer<typeof TeamMemberErrorSchema>
export type CreateCrmContactRequest = z.infer<
  typeof CreateCrmContactRequestSchema
>
export type UpdateCrmContactRequest = z.infer<
  typeof UpdateCrmContactRequestSchema
>
export type CrmFollowUp = z.infer<typeof CrmFollowUpSchema>
export type CreateCrmFollowUpRequest = z.infer<
  typeof CreateCrmFollowUpRequestSchema
>
export type RecordTemplate = z.infer<typeof RecordTemplateSchema>
export type RecordTemplateKind = z.infer<typeof RecordTemplateKindSchema>
export type StarterRecordTemplate = z.infer<typeof StarterRecordTemplateSchema>
export type ListRecordTemplatesResponse = z.infer<
  typeof ListRecordTemplatesResponseSchema
>
export type CreateRecordTemplateRequest = z.infer<
  typeof CreateRecordTemplateRequestSchema
>
export type UpdateRecordTemplateRequest = z.infer<
  typeof UpdateRecordTemplateRequestSchema
>
export type ApplyRecordTemplateResponse = z.infer<
  typeof ApplyRecordTemplateResponseSchema
>
export type TemplatePhiFinding = z.infer<typeof TemplatePhiFindingSchema>
export type ListSessionRecordsResponse = z.infer<
  typeof ListSessionRecordsResponseSchema
>
export type UpsertSessionRecordRequest = z.infer<
  typeof UpsertSessionRecordRequestSchema
>
export type UpsertSessionRecordResponse = z.infer<
  typeof UpsertSessionRecordResponseSchema
>
export type MemberReport = z.infer<typeof MemberReportSchema>
export type ListMeReportsResponse = z.infer<typeof ListMeReportsResponseSchema>
export type SessionDocumentScope = z.infer<typeof SessionDocumentScopeSchema>
export type SessionDocument = z.infer<typeof SessionDocumentSchema>
export type ListSessionDocumentsResponse = z.infer<
  typeof ListSessionDocumentsResponseSchema
>
export type CompleteSessionDocumentRequest = z.infer<
  typeof CompleteSessionDocumentRequestSchema
>
export type CompleteSessionDocumentResponse = z.infer<
  typeof CompleteSessionDocumentResponseSchema
>
export type SessionDocumentUrlResponse = z.infer<
  typeof SessionDocumentUrlResponseSchema
>

// ── Expert Profile ──────────────────────────────────────────────────

const LocalizedTextSchema = z.object({
  en: z.string(),
  pt: z.string().optional(),
  es: z.string().optional(),
})

const RICH_TEXT_SOURCE_VALUES = ["human", "ai_draft"] as const

/**
 * Rich-text write payload (ADR-023): Plate JSON per locale, never HTML. The
 * API re-validates the node tree and derives sanitized HTML and plain text.
 */
const RichTextWriteEntrySchema = z.object({
  json: z.array(z.record(z.string(), z.unknown())),
  source: z.enum(RICH_TEXT_SOURCE_VALUES).optional(),
})

export const LocalizedRichTextWriteRequestSchema = z
  .object({
    sourceLocale: LocaleSchema,
    locales: z.object({
      en: RichTextWriteEntrySchema.optional(),
      pt: RichTextWriteEntrySchema.optional(),
      es: RichTextWriteEntrySchema.optional(),
    }),
  })
  .refine((value) => value.locales[value.sourceLocale] !== undefined, {
    message: "sourceLocale must exist in locales",
    path: ["sourceLocale"],
  })

export type LocalizedRichTextWriteRequest = z.infer<
  typeof LocalizedRichTextWriteRequestSchema
>

export const SocialLinkKindSchema = z.enum(SOCIAL_LINK_KINDS)

export const ExpertSocialLinkSchema = z
  .object({
    kind: SocialLinkKindSchema,
    url: z.string().trim().max(PROFILE_CONTENT_LIMITS.url),
  })
  .refine((link) => isAllowedSocialLinkUrl(link.kind, link.url), {
    message: "URL must be https and match the network",
    path: ["url"],
  })

export type ExpertSocialLink = z.infer<typeof ExpertSocialLinkSchema>

export const ExpertSocialLinksSchema = z
  .array(ExpertSocialLinkSchema)
  .max(PROFILE_CONTENT_LIMITS.socialLinks)
  .refine(
    (links) => new Set(links.map((link) => link.kind)).size === links.length,
    { message: "Each network can appear once" }
  )

export const ExpertCredentialSchema = z.object({
  title: z.string().trim().min(1).max(PROFILE_CONTENT_LIMITS.credentialText),
  institution: z
    .string()
    .trim()
    .min(1)
    .max(PROFILE_CONTENT_LIMITS.credentialText)
    .nullable()
    .default(null),
  year: z.number().int().min(1900).max(2100).nullable().default(null),
})

export type ExpertCredential = z.infer<typeof ExpertCredentialSchema>

const LocalizedListItemsSchema = z
  .array(z.string().trim().min(1).max(PROFILE_CONTENT_LIMITS.listItemText))
  .max(PROFILE_CONTENT_LIMITS.listItems)

/** Short per-locale bullet list (e.g. a service's "What's included"). */
export const LocalizedListSchema = z.object({
  en: LocalizedListItemsSchema.optional(),
  pt: LocalizedListItemsSchema.optional(),
  es: LocalizedListItemsSchema.optional(),
})

export type LocalizedList = z.infer<typeof LocalizedListSchema>

export const PatchExpertProfileRequestSchema = z.object({
  nif: z.string().nullish(),
  licenseScope: z.string().nullish(),
  languages: z.array(z.string()).optional(),
  practiceCountries: z.array(z.string()).optional(),
  worldwideMode: z.boolean().optional(),
  sessionModes: z.array(z.enum(["online", "in_person", "phone"])).optional(),
  displayName: z.string().min(1).optional(),
  headline: z.string().nullish(),
  bio: z.string().nullish(),
  /** Public portrait uploaded to `expert/portrait/<userId>/`; `null` removes it. */
  avatarUrl: z
    .string()
    .max(PROFILE_CONTENT_LIMITS.url)
    .refine((url) => isExpertPortraitUrl(url), {
      message: "Portrait must be uploaded through Eleva",
    })
    .nullish(),
  /** Rich bio; `null` clears it. Also refreshes the plain-text `bio`. */
  bioRich: LocalizedRichTextWriteRequestSchema.nullish(),
  socialLinks: ExpertSocialLinksSchema.optional(),
  credentials: z
    .array(ExpertCredentialSchema)
    .max(PROFILE_CONTENT_LIMITS.credentials)
    .optional(),
})

export type PatchExpertProfileRequest = z.infer<
  typeof PatchExpertProfileRequestSchema
>

export const InvoicingRequestSchema = z.discriminatedUnion("provider", [
  z.object({ provider: z.literal("toconline") }),
  z.object({ provider: z.literal("moloni") }),
  z.object({
    provider: z.literal("manual"),
    acknowledged: z.literal(true),
  }),
])

export type InvoicingRequest = z.infer<typeof InvoicingRequestSchema>

export const ConnectAccountingProviderSchema = z.enum(["toconline", "moloni"])
export type ConnectAccountingProvider = z.infer<
  typeof ConnectAccountingProviderSchema
>

export const ConnectAccountingResponseSchema = z.object({
  url: z.string().url(),
})

export type ConnectAccountingResponse = z.infer<
  typeof ConnectAccountingResponseSchema
>

export const ExpertInvoiceAdapterSchema = z.enum([
  "toconline",
  "moloni",
  "manual",
])
export type ExpertInvoiceAdapter = z.infer<typeof ExpertInvoiceAdapterSchema>

export const ExpertInvoiceSchema = z.object({
  id: z.string().uuid(),
  bookingId: z.string().uuid(),
  adapter: ExpertInvoiceAdapterSchema,
  status: ExpertInvoiceStatusSchema,
  amountCents: z.number().int().nonnegative(),
  number: z.string().nullable(),
  issuedAt: z.string().nullable(),
  error: z.string().nullable(),
  attempts: z.number().int().nonnegative(),
  pdfUrl: z.string().nullable(),
  /**
   * The session the invoice is for: when it takes place and the member's
   * first name. Sent by the list; absent on a single-invoice response.
   */
  session: z
    .object({
      startsAt: z.string().datetime(),
      memberName: z.string().nullable(),
    })
    .nullable()
    .optional(),
})
export type ExpertInvoice = z.infer<typeof ExpertInvoiceSchema>

export const ListExpertInvoicesQuerySchema = z.object({
  status: ExpertInvoiceStatusSchema.optional(),
  cursor: z.string().uuid().optional(),
})
export type ListExpertInvoicesQuery = z.infer<
  typeof ListExpertInvoicesQuerySchema
>

export const ListExpertInvoicesResponseSchema = z.object({
  invoices: z.array(ExpertInvoiceSchema),
  nextCursor: z.string().uuid().nullable(),
})
export type ListExpertInvoicesResponse = z.infer<
  typeof ListExpertInvoicesResponseSchema
>

export const ExpertInvoiceActionRequestSchema = EmptyRequestSchema
export type ExpertInvoiceActionRequest = z.infer<
  typeof ExpertInvoiceActionRequestSchema
>

export const ExpertInvoiceActionResponseSchema = ExpertInvoiceSchema
export type ExpertInvoiceActionResponse = z.infer<
  typeof ExpertInvoiceActionResponseSchema
>

export const SaftMonthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "month must be YYYY-MM")

export const ExportSaftQuerySchema = z.object({
  month: SaftMonthSchema,
})
export type ExportSaftQuery = z.infer<typeof ExportSaftQuerySchema>

export const ExportSaftResponseSchema = z.object({
  month: SaftMonthSchema,
  invoiceCount: z.number().int().nonnegative(),
  truncated: z.boolean(),
  expiresAt: z.string().datetime(),
  downloadUrl: z.string().url(),
})
export type ExportSaftResponse = z.infer<typeof ExportSaftResponseSchema>

export const ExportSaftFileQuerySchema = z.object({
  month: SaftMonthSchema,
  pathname: z.string().min(1).max(500),
  exp: z.coerce.number().int().positive(),
  sig: z.string().min(1).max(128),
})
export type ExportSaftFileQuery = z.infer<typeof ExportSaftFileQuerySchema>

export const AccountingReconciliationDetailsSchema = z.object({
  comparison: z.literal("expert_invoices"),
  issuanceGateClosed: z.literal(true),
  stripeGrossCents: z.number().int().nonnegative(),
  invoicedCents: z.number().int().nonnegative(),
  issuedExportCents: z.number().int().nonnegative(),
  missingInvoiceCount: z.number().int().nonnegative(),
  extraInvoiceCount: z.number().int().nonnegative(),
  amountMismatchCount: z.number().int().nonnegative(),
  failedInvoiceCount: z.number().int().nonnegative(),
  pendingInvoiceCount: z.number().int().nonnegative(),
  blockedInvoiceCount: z.number().int().nonnegative(),
  tier1Skipped: z.literal(true),
})

export const AccountingReconciliationRunSchema = z.object({
  id: z.string().uuid(),
  month: SaftMonthSchema,
  stripeFeeTotalCents: z.number().int().nonnegative(),
  invoicedTotalCents: z.number().int().nonnegative(),
  mismatchBps: z.number().int().nonnegative(),
  status: z.enum(["matched", "mismatch"]),
  details: AccountingReconciliationDetailsSchema,
  createdAt: z.string().datetime(),
})
export type AccountingReconciliationRun = z.infer<
  typeof AccountingReconciliationRunSchema
>

export const GetAccountingReconciliationQuerySchema = z.object({
  month: SaftMonthSchema.optional(),
})
export type GetAccountingReconciliationQuery = z.infer<
  typeof GetAccountingReconciliationQuerySchema
>

export const GetAccountingReconciliationResponseSchema = z.object({
  run: AccountingReconciliationRunSchema,
})
export type GetAccountingReconciliationResponse = z.infer<
  typeof GetAccountingReconciliationResponseSchema
>

export const PlatformFeeInvoiceStatusSchema = z.enum([
  "pending",
  "issued",
  "failed",
  "blocked",
  "skipped",
  "dead_lettered",
  "credited",
  "legacy",
  "legacy_missing",
])
export type PlatformFeeInvoiceStatus = z.infer<
  typeof PlatformFeeInvoiceStatusSchema
>

export const PlatformFeeIvaRegimeSchema = z.enum([
  "pending",
  "pt_territorial",
  "eu_reverse_charge",
  "eu_unclassified",
  "extra_eu_unclassified",
  "vies_unavailable",
])
export type PlatformFeeIvaRegime = z.infer<typeof PlatformFeeIvaRegimeSchema>

export const PlatformFeeAtStatusSchema = z.enum([
  "operator_gated",
  "not_applicable",
  "communicated",
  "failed",
])
export type PlatformFeeAtStatus = z.infer<typeof PlatformFeeAtStatusSchema>

export const PlatformFeeInvoiceSchema = z.object({
  id: z.string().uuid(),
  bookingPaymentId: z.string().uuid(),
  expertOrgId: z.string().uuid(),
  status: PlatformFeeInvoiceStatusSchema,
  ivaRegime: PlatformFeeIvaRegimeSchema,
  amountCents: z.number().int().nonnegative(),
  ivaRateBps: z.number().int().min(0).max(10_000),
  series: z.string().nullable(),
  number: z.string().nullable(),
  atStatus: PlatformFeeAtStatusSchema,
  issuedAt: z.string().nullable(),
  error: z.string().nullable(),
  attempts: z.number().int().nonnegative(),
})
export type PlatformFeeInvoice = z.infer<typeof PlatformFeeInvoiceSchema>

export const ListPlatformFeeInvoicesQuerySchema = z.object({
  month: SaftMonthSchema.optional(),
  status: PlatformFeeInvoiceStatusSchema.optional(),
  cursor: z.string().uuid().optional(),
})
export type ListPlatformFeeInvoicesQuery = z.infer<
  typeof ListPlatformFeeInvoicesQuerySchema
>

export const ListPlatformFeeInvoicesResponseSchema = z.object({
  month: SaftMonthSchema,
  invoices: z.array(PlatformFeeInvoiceSchema),
  nextCursor: z.string().uuid().nullable(),
})
export type ListPlatformFeeInvoicesResponse = z.infer<
  typeof ListPlatformFeeInvoicesResponseSchema
>

export const ClosedGateInvoiceEventTypeSchema = z.enum([
  "invoice.blocked",
  "invoice.skipped",
  "invoice.pending",
])
export type ClosedGateInvoiceEventType = z.infer<
  typeof ClosedGateInvoiceEventTypeSchema
>

export const ClosedGateInvoicePayloadSchema = z.object({
  invoiceKind: z.literal("platform_fee"),
  invoiceId: z.string().uuid(),
  bookingPaymentId: z.string().uuid(),
  expertOrgId: z.string().uuid(),
  status: z.enum(["blocked", "skipped", "pending"]),
  number: z.null(),
  pdfUrl: z.null(),
  error: z.string().nullable(),
})
export type ClosedGateInvoicePayload = z.infer<
  typeof ClosedGateInvoicePayloadSchema
>

export const ClosedGateInvoiceEventRefSchema = z.object({
  type: ClosedGateInvoiceEventTypeSchema,
  idempotencyKey: z.string().min(1),
})
export type ClosedGateInvoiceEventRef = z.infer<
  typeof ClosedGateInvoiceEventRefSchema
>

export const IssuePlatformFeeInvoiceRequestSchema = z.object({
  bookingPaymentId: z.string().uuid(),
})
export type IssuePlatformFeeInvoiceRequest = z.infer<
  typeof IssuePlatformFeeInvoiceRequestSchema
>

export const IssuePlatformFeeInvoiceResponseSchema = z.object({
  invoice: PlatformFeeInvoiceSchema.nullable(),
  outcome: z.enum(["skipped", "blocked", "pending", "already_recorded"]),
  reason: z.string().nullable(),
  domainEvent: ClosedGateInvoiceEventRefSchema.nullable(),
})
export type IssuePlatformFeeInvoiceResponse = z.infer<
  typeof IssuePlatformFeeInvoiceResponseSchema
>

export const DisconnectAccountingResponseSchema = z.object({
  disconnected: z.boolean(),
  provider: z.enum(["toconline", "moloni", "manual"]).nullable(),
})
export type DisconnectAccountingResponse = z.infer<
  typeof DisconnectAccountingResponseSchema
>

export const EnsureExpertProfileRequestSchema = z.object({
  orgSlug: z.string().min(1).max(30),
  displayName: z.string().min(1).max(200),
})

export type EnsureExpertProfileRequest = z.infer<
  typeof EnsureExpertProfileRequestSchema
>

export const EnsureExpertProfileResponseSchema = z.object({
  ok: z.literal(true),
  profile: z.object({
    id: z.string().uuid(),
    orgId: z.string().uuid(),
    userId: z.string().uuid(),
    username: z.string(),
    displayName: z.string(),
    status: z.string(),
    metadata: z.record(z.string(), z.unknown()).nullable().optional(),
  }),
})

export type EnsureExpertProfileResponse = z.infer<
  typeof EnsureExpertProfileResponseSchema
>

/** All completable expert onboarding / setup steps (API + metadata SSOT). */
export const ExpertOnboardingStepSchema = z.enum([
  "profile",
  "practice",
  "connect",
  "identity",
  "invoicing",
  "schedule",
  "event-types",
  "calendars",
  "review",
])

export type ExpertOnboardingStep = z.infer<typeof ExpertOnboardingStepSchema>

/** Ordered steps shown in the expert onboarding wizard UI. */
export const EXPERT_WIZARD_STEPS = [
  "profile",
  "practice",
  "connect",
  "identity",
  "invoicing",
  "schedule",
] as const satisfies readonly ExpertOnboardingStep[]

/** Setup is finished once the last wizard step (`schedule`) is recorded. */
export function hasFinishedExpertSetup(
  metadata: Record<string, unknown> | null | undefined
): boolean {
  const steps = metadata?.completedSteps
  return Array.isArray(steps) && steps.includes("schedule")
}

export const PartnerApplicationStatusSchema = z.enum([
  "pending",
  "approved",
  "rejected",
  "needs_changes",
])
export type PartnerApplicationStatusValue = z.infer<
  typeof PartnerApplicationStatusSchema
>

/** What the expert sees about their own licence verification. */
export const ExpertLicenceApplicationSchema = z.object({
  id: z.string().uuid(),
  status: PartnerApplicationStatusSchema,
  professionalBody: z.string(),
  licenceNumber: z.string(),
  ersRegistrationNumber: z.string(),
  submittedAt: z.string(),
  reviewedAt: z.string().nullable(),
  /** Staff reason, set on `rejected` and `needs_changes`. */
  reason: z.string().nullable(),
})
export type ExpertLicenceApplication = z.infer<
  typeof ExpertLicenceApplicationSchema
>

export const ExpertLicenceApplicationResponseSchema = z.object({
  application: ExpertLicenceApplicationSchema.nullable(),
})
export type ExpertLicenceApplicationResponse = z.infer<
  typeof ExpertLicenceApplicationResponseSchema
>

// ── Schedule ────────────────────────────────────────────────────────

export const SaveScheduleRequestSchema = z.object({
  timezone: z.string(),
  rules: z.array(
    z.object({
      dayOfWeek: z.number().int().min(0).max(6),
      startTime: z.string(),
      endTime: z.string(),
    })
  ),
})

export type SaveScheduleRequest = z.infer<typeof SaveScheduleRequestSchema>

export const DateOverrideRequestSchema = z.object({
  overrideDate: z.string(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  isBlocked: z.boolean(),
  timezone: z.string(),
})

export type DateOverrideRequest = z.infer<typeof DateOverrideRequestSchema>

// ── Expert practice / locations / multi-schedule (Phase 04B.1) ───────

const CountryCodeSchema = z
  .string()
  .length(2)
  .regex(/^[A-Za-z]{2}$/)
  .transform((v) => v.toUpperCase())

export const ProfessionalBodySchema = z.enum(PROFESSIONAL_BODY_IDS)
export type ProfessionalBodyValue = z.infer<typeof ProfessionalBodySchema>

export const LicenceNumberSchema = z
  .string()
  .trim()
  .min(1)
  .max(LICENCE_NUMBER_MAX_LENGTH)
  .regex(LICENCE_NUMBER_PATTERN, "letters, digits, '.', '/', '-' or spaces")

export const ErsRegistrationNumberSchema = z
  .string()
  .trim()
  .min(1)
  .max(ERS_REGISTRATION_NUMBER_MAX_LENGTH)
  .regex(ERS_REGISTRATION_NUMBER_PATTERN, "letters, digits, '.', '/' or '-'")

/** Licence an expert declares for staff verification (decision log 2026-10-29). */
export const ExpertLicenceSchema = z.object({
  professionalBody: ProfessionalBodySchema,
  licenceNumber: LicenceNumberSchema,
  ersRegistrationNumber: ErsRegistrationNumberSchema,
})
export type ExpertLicence = z.infer<typeof ExpertLicenceSchema>

export const LicenceReviewStateSchema = z.enum([
  "pending",
  "needs_changes",
  "needs_verification",
  "verified",
  "rejected",
  "not_submitted",
])
export type LicenceReviewStateValue = z.infer<typeof LicenceReviewStateSchema>

const ExpertProfileStatusSchema = z.enum([
  "draft",
  "approved",
  "active",
  "suspended",
])

/**
 * The query of a staff queue: `?page=`, a whole number from 1 written in
 * digits (the rule the console's addresses follow), and nothing else.
 */
export const StaffQueueQuerySchema = z
  .object({
    page: z
      .string()
      .regex(PAGE_PARAM_PATTERN)
      .transform(Number)
      .pipe(z.number().int().min(1).max(MAX_PAGE))
      .default(1)
      .describe(
        `The page to return, from 1 (the default) to ${MAX_PAGE}, 25 rows a page. A page past the end returns the last page; the response says which page it is.`
      ),
  })
  .strict()

/**
 * Where a page of a staff queue sits in the whole queue. `page` is the page
 * returned: the one asked for, or the last one when that was past the end.
 */
const StaffQueuePageFields = {
  total: z.number().int().min(0),
  page: z.number().int().min(1),
  pages: z.number().int().min(1),
  pageSize: z.number().int().min(1),
}

/**
 * One page of the staff licence review queue: licences to check first,
 * oldest first, then the rest, oldest first.
 */
export const AdminPartnerQueueResponseSchema = z.object({
  ...StaffQueuePageFields,
  items: z.array(
    z.object({
      expertProfileId: z.string().uuid(),
      displayName: z.string(),
      username: z.string(),
      profileStatus: ExpertProfileStatusSchema,
      reviewState: LicenceReviewStateSchema,
      professionalBody: z.string().nullable(),
      waitingSince: z.string(),
    })
  ),
})
export type AdminPartnerQueueResponse = z.infer<
  typeof AdminPartnerQueueResponseSchema
>

export const AdminPartnerReviewResponseSchema = z.object({
  expertProfileId: z.string().uuid(),
  displayName: z.string(),
  username: z.string(),
  email: z.string(),
  profileStatus: ExpertProfileStatusSchema,
  reviewState: LicenceReviewStateSchema,
  /** Latest application snapshot, or null when the expert never filed. */
  application: ExpertLicenceApplicationSchema.nullable(),
})
export type AdminPartnerReviewResponse = z.infer<
  typeof AdminPartnerReviewResponseSchema
>

/** Every `LICENCE_CHECKLIST_ITEMS` check, confirmed. */
const LicenceChecklistSchema = z.object(
  Object.fromEntries(
    LICENCE_CHECKLIST_ITEMS.map((item) => [item, z.literal(true)])
  ) as Record<LicenceChecklistItem, z.ZodLiteral<true>>
)

const LicenceDecisionReasonSchema = z.string().trim().min(1).max(1000)

const LicenceDecisionTargetSchema = z.object({
  applicationId: z.string().uuid(),
  /** The filing staff reviewed; a refile since then refuses with 409. */
  submittedAt: z.string().datetime({ offset: true }),
})

export const LicenceDecisionRequestSchema = z.discriminatedUnion("decision", [
  LicenceDecisionTargetSchema.extend({
    decision: z.literal("approve"),
    checklist: LicenceChecklistSchema,
  }),
  LicenceDecisionTargetSchema.extend({
    decision: z.literal("needs_changes"),
    reason: LicenceDecisionReasonSchema,
  }),
  LicenceDecisionTargetSchema.extend({
    decision: z.literal("reject"),
    reason: LicenceDecisionReasonSchema,
  }),
])
export type LicenceDecisionRequest = z.infer<
  typeof LicenceDecisionRequestSchema
>

export const LicenceDecisionResponseSchema = z.object({
  status: PartnerApplicationStatusSchema,
  profileStatus: ExpertProfileStatusSchema,
})
export type LicenceDecisionResponse = z.infer<
  typeof LicenceDecisionResponseSchema
>

const ClinicVerificationStatusSchema = z.enum([
  "pending",
  "approved",
  "rejected",
  "needs_changes",
])

/** A clinic's filing of its legal name and NIF, as staff see it. */
export const AdminClinicFilingSchema = z.object({
  id: z.string().uuid(),
  status: ClinicVerificationStatusSchema,
  legalName: z.string(),
  taxId: z.string(),
  submittedAt: z.string().datetime(),
  reviewedAt: z.string().datetime().nullable(),
  /** Staff reason on `rejected` / `needs_changes`. */
  reason: z.string().nullable(),
})

/**
 * One page of the staff clinic verification queue: filings to decide first,
 * oldest first.
 */
export const AdminClinicQueueResponseSchema = z.object({
  ...StaffQueuePageFields,
  items: z.array(
    z.object({
      verificationId: z.string().uuid(),
      orgId: z.string().uuid(),
      clinicName: z.string(),
      legalName: z.string(),
      countryCode: z.string().nullable(),
      /** `pending` waits on staff; `needs_changes` waits on the clinic. */
      status: z.enum(["pending", "needs_changes"]),
      /** Another filing of this clinic is already approved. */
      verified: z.boolean(),
      waitingSince: z.string().datetime(),
    })
  ),
})
export type AdminClinicQueueResponse = z.infer<
  typeof AdminClinicQueueResponseSchema
>

export const AdminClinicReviewResponseSchema = z.object({
  verification: AdminClinicFilingSchema,
  clinic: z.object({
    orgId: z.string().uuid(),
    displayName: z.string(),
    slug: z.string(),
    websiteUrl: z.string().nullable(),
    countryCode: z.string().nullable(),
    billingAddress: ClinicBillingAddressSchema,
  }),
  /** The clinic's owner, by name. Eleva notifies the clinic itself. */
  owner: z.object({ name: z.string() }).strict().nullable(),
  people: z.number().int().nonnegative(),
  /** An approved filing exists (this one or another one). */
  verified: z.boolean(),
  /** Filings of the same clinic sent before this one, newest first. */
  history: z.array(AdminClinicFilingSchema),
})
export type AdminClinicReviewResponse = z.infer<
  typeof AdminClinicReviewResponseSchema
>

/**
 * Kept with the filing and in the audit log, which is never edited: it is
 * about the company, so an email address is refused.
 */
const ClinicDecisionReasonSchema = LicenceDecisionReasonSchema.refine(
  (reason) => !/[^\s@]+@[^\s@]+\.[^\s@]+/.test(reason),
  { message: "Leave email addresses out of the reason" }
)

const ClinicDecisionTargetSchema = z.object({
  /** The filing staff reviewed; a refile since then refuses with 409. */
  submittedAt: z.string().datetime({ offset: true }),
})

export const ClinicDecisionRequestSchema = z.discriminatedUnion("decision", [
  ClinicDecisionTargetSchema.extend({
    decision: z.literal("approve"),
    /** Both checks, confirmed. */
    checklist: z
      .object({
        legal_entity_checked: z.literal(true),
        tax_id_checked: z.literal(true),
      })
      .strict(),
  }),
  ClinicDecisionTargetSchema.extend({
    decision: z.literal("needs_changes"),
    reason: ClinicDecisionReasonSchema,
  }),
  ClinicDecisionTargetSchema.extend({
    decision: z.literal("reject"),
    reason: ClinicDecisionReasonSchema,
  }),
])
export type ClinicDecisionRequest = z.infer<typeof ClinicDecisionRequestSchema>

export const ClinicDecisionResponseSchema = z.object({
  status: ClinicVerificationStatusSchema,
  /** The clinic has an approved filing after this decision. */
  verified: z.boolean(),
})
export type ClinicDecisionResponse = z.infer<
  typeof ClinicDecisionResponseSchema
>

/** Closing an expert practice (ADR-026 decision 10). */
export const PracticeClosureBlockerSchema = z.object({
  code: z.enum(PRACTICE_CLOSURE_BLOCKER_CODES),
  count: z.number().int().positive(),
})

export const PracticeClosureStateResponseSchema = z.object({
  practice: z.object({
    slug: z.string(),
    closedAt: z.string().datetime().nullable(),
    canClose: z.boolean(),
    blockers: z.array(PracticeClosureBlockerSchema),
  }),
})
export type PracticeClosureStateResponse = z.infer<
  typeof PracticeClosureStateResponseSchema
>

export const CloseExpertPracticeRequestSchema = z.object({
  /** The practice's username, typed by the person to confirm. */
  confirmSlug: z.string().trim().min(1).max(64),
})
export type CloseExpertPracticeRequest = z.infer<
  typeof CloseExpertPracticeRequestSchema
>

export const CloseExpertPracticeResponseSchema = z.object({
  practice: z.object({
    slug: z.string(),
    closedAt: z.string().datetime(),
    removedMembers: z.number().int().nonnegative(),
    cancelledInvitations: z.number().int().nonnegative(),
  }),
})

/** Reopening takes no options; an empty JSON object (or no body). */
export const ReopenExpertPracticeRequestSchema = z.object({}).strict()

export const ReopenExpertPracticeResponseSchema = z.object({
  practice: z.object({ slug: z.string(), closedAt: z.null() }),
})

export const PracticeClosureErrorSchema = z.object({
  error: z.enum(PRACTICE_CLOSURE_ERROR_CODES),
  code: z.enum(PRACTICE_CLOSURE_ERROR_CODES),
  message: z.string(),
  blockers: z.array(PracticeClosureBlockerSchema).optional(),
})

export const PatchPracticeRequestSchema = z.object({
  practiceCountry: CountryCodeSchema.optional(),
  serviceCountries: z.array(CountryCodeSchema).min(1).optional(),
  languages: z.array(z.string().min(2).max(16)).min(1).optional(),
  licenseScope: z.string().max(500).nullish(),
  professionalBody: ProfessionalBodySchema.optional(),
  licenceNumber: LicenceNumberSchema.optional(),
  ersRegistrationNumber: ErsRegistrationNumberSchema.optional(),
  worldwideRemote: z.boolean().optional(),
  acceptingBookings: z.boolean().optional(),
})
export type PatchPracticeRequest = z.infer<typeof PatchPracticeRequestSchema>

export const PracticeResponseSchema = z.object({
  practice: z.object({
    id: z.string().uuid(),
    practiceCountry: z.string(),
    serviceCountries: z.array(z.string()),
    languages: z.array(z.string()),
    licenseScope: z.string().nullable(),
    professionalBody: z.string().nullable(),
    licenceNumber: z.string().nullable(),
    ersRegistrationNumber: z.string().nullable(),
    worldwideRemote: z.boolean(),
    acceptingBookings: z.boolean(),
  }),
})
export type PracticeResponse = z.infer<typeof PracticeResponseSchema>

export const CreatePracticeLocationRequestSchema = z.object({
  name: z.string().min(1).max(200),
  address: z.string().min(1).max(500),
  line2: z.string().max(200).nullish(),
  city: z.string().min(1).max(100),
  region: z.string().max(100).nullish(),
  country: CountryCodeSchema,
  postalCode: z.string().max(20).nullish(),
  timezone: z.string().nullish(),
  instructions: LocalizedTextSchema.nullish(),
  isPrimary: z.boolean().optional(),
  latitude: z.number().min(-90).max(90).nullish(),
  longitude: z.number().min(-180).max(180).nullish(),
})
export type CreatePracticeLocationRequest = z.infer<
  typeof CreatePracticeLocationRequestSchema
>

export const PatchPracticeLocationRequestSchema =
  CreatePracticeLocationRequestSchema.partial().extend({
    active: z.boolean().optional(),
  })
export type PatchPracticeLocationRequest = z.infer<
  typeof PatchPracticeLocationRequestSchema
>

export const CreateNamedScheduleRequestSchema = z.object({
  name: z.string().min(1).max(100),
  timezone: z.string(),
  isDefault: z.boolean().optional(),
})
export type CreateNamedScheduleRequest = z.infer<
  typeof CreateNamedScheduleRequestSchema
>

export const PatchNamedScheduleRequestSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  timezone: z.string().optional(),
  isDefault: z.boolean().optional(),
})
export type PatchNamedScheduleRequest = z.infer<
  typeof PatchNamedScheduleRequestSchema
>

export const PutScheduleRulesRequestSchema = z.object({
  rules: z.array(
    z.object({
      dayOfWeek: z.number().int().min(0).max(6),
      startTime: z.string(),
      endTime: z.string(),
    })
  ),
})
export type PutScheduleRulesRequest = z.infer<
  typeof PutScheduleRulesRequestSchema
>

export const PutScheduleOverridesRequestSchema = z.object({
  overrides: z.array(
    z.object({
      overrideDate: z.string(),
      startTime: z.string().nullish(),
      endTime: z.string().nullish(),
      isBlocked: z.boolean(),
    })
  ),
})
export type PutScheduleOverridesRequest = z.infer<
  typeof PutScheduleOverridesRequestSchema
>

// ── Event Types ─────────────────────────────────────────────────────

export const EventTypeKindSchema = z.enum(["clinical", "non_clinical"])
export type EventTypeKind = z.infer<typeof EventTypeKindSchema>

export const EventTypeVisibilitySchema = z.enum([
  "public",
  "unlisted",
  "private",
])
export type EventTypeVisibility = z.infer<typeof EventTypeVisibilitySchema>

export const CreateEventTypeRequestSchema = z.object({
  slug: z.string().optional(),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema.nullish(),
  whatsIncluded: LocalizedListSchema.optional(),
  whatToExpect: LocalizedListSchema.optional(),
  exampleQuestions: LocalizedListSchema.optional(),
  durationMinutes: z.number().int().positive(),
  priceAmount: z.number().int().nonnegative(),
  currency: z.literal("EUR"),
  languages: z.array(z.string()),
  sessionMode: z.enum(["online", "in_person", "phone"]),
  kind: EventTypeKindSchema.optional(),
  visibility: EventTypeVisibilitySchema.optional(),
  bookingWindowDays: z.number().int().positive().nullish(),
  minimumNoticeMinutes: z.number().int().nonnegative(),
  bufferBeforeMinutes: z.number().int().nonnegative(),
  bufferAfterMinutes: z.number().int().nonnegative(),
  cancellationPolicy: CancellationPolicySchema.optional(),
  rescheduleWindowHours: z.number().int().positive().nullish(),
  requiresApproval: z.boolean(),
  /** Instant Book only: slots sooner than this need expert confirmation. */
  instantBookLeadMinutes: z
    .number()
    .int()
    .positive()
    .max(INSTANT_BOOK_LEAD_MINUTES_MAX)
    .nullish(),
  worldwideMode: z.boolean(),
})

export type CreateEventTypeRequest = z.infer<
  typeof CreateEventTypeRequestSchema
>

/** Strict so `published` gets a 422: publishing goes through `/publish`. */
export const UpdateEventTypeRequestSchema =
  CreateEventTypeRequestSchema.partial().strict()

export type UpdateEventTypeRequest = z.infer<
  typeof UpdateEventTypeRequestSchema
>

export const BookingLinkStatusSchema = z.enum([
  "active",
  "used",
  "expired",
  "revoked",
])
export type BookingLinkStatus = z.infer<typeof BookingLinkStatusSchema>

export const CreateBookingLinkRequestSchema = z.object({
  eventTypeId: z.string().uuid(),
  eventTypeModeId: z.string().uuid().nullish(),
  scheduleId: z.string().uuid().nullish(),
  recipientEmail: z.string().email().max(320).nullish(),
  priceCents: z.number().int().nonnegative().nullish(),
  note: z.string().max(2000).nullish(),
  expiresAt: z.string().datetime(),
  maxUses: z.number().int().positive().max(100).default(1),
})
export type CreateBookingLinkRequest = z.infer<
  typeof CreateBookingLinkRequestSchema
>

export const BookingLinkListItemSchema = z.object({
  id: z.string().uuid(),
  eventTypeId: z.string().uuid(),
  eventTypeModeId: z.string().uuid().nullable(),
  scheduleId: z.string().uuid().nullable(),
  recipientEmail: z.string().nullable(),
  priceCents: z.number().int().nonnegative().nullable(),
  note: z.string().nullable(),
  expiresAt: z.string().datetime(),
  maxUses: z.number().int().positive(),
  useCount: z.number().int().nonnegative(),
  status: BookingLinkStatusSchema,
  createdAt: z.string().datetime(),
  revokedAt: z.string().datetime().nullable(),
})
export type BookingLinkListItem = z.infer<typeof BookingLinkListItemSchema>

export const CreateBookingLinkResponseSchema = z.object({
  id: z.string().uuid(),
  token: z.string().min(16),
  urlPath: z.string().min(1),
  link: BookingLinkListItemSchema,
})
export type CreateBookingLinkResponse = z.infer<
  typeof CreateBookingLinkResponseSchema
>

export const CreateEventTypeModeRequestSchema = z
  .object({
    mode: z.enum(["online", "phone", "in_person"]),
    locationId: z.string().uuid().nullish(),
    scheduleId: z.string().uuid(),
    priceCents: z.number().int().nonnegative().nullish(),
    currency: z.literal("EUR").nullish(),
    durationMinutes: z.number().int().positive().nullish(),
    countryScopeType: z.enum(["worldwide", "list"]),
    countryScopeCodes: z.array(CountryCodeSchema).default([]),
    languages: z.array(z.string().min(2).max(16)).min(1),
    label: z
      .object({
        en: z.string().min(1).max(200),
        pt: z.string().min(1).max(200).optional(),
        es: z.string().min(1).max(200).optional(),
      })
      .nullish(),
    sortOrder: z.number().int().nonnegative().optional(),
    active: z.boolean().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.mode === "in_person" && !value.locationId) {
      ctx.addIssue({
        code: "custom",
        message: "In-person modes need a practice location.",
        path: ["locationId"],
      })
    }
    if (value.mode !== "in_person" && value.locationId) {
      ctx.addIssue({
        code: "custom",
        message: "Only in-person modes may set a location.",
        path: ["locationId"],
      })
    }
    if (
      value.countryScopeType === "worldwide" &&
      value.countryScopeCodes.length > 0
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Worldwide scope cannot also list specific countries.",
        path: ["countryScopeCodes"],
      })
    }
    if (
      value.countryScopeType === "list" &&
      value.countryScopeCodes.length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        message: "List scope needs at least one country.",
        path: ["countryScopeCodes"],
      })
    }
    if ((value.priceCents == null) !== (value.currency == null)) {
      ctx.addIssue({
        code: "custom",
        message: "priceCents and currency must both be set or both omitted.",
        path: ["priceCents"],
      })
    }
  })

export type CreateEventTypeModeRequest = z.infer<
  typeof CreateEventTypeModeRequestSchema
>

export const PatchEventTypeModeRequestSchema = z
  .object({
    locationId: z.string().uuid().nullish(),
    scheduleId: z.string().uuid().optional(),
    priceCents: z.number().int().nonnegative().nullish(),
    currency: z.literal("EUR").nullish(),
    durationMinutes: z.number().int().positive().nullish(),
    countryScopeType: z.enum(["worldwide", "list"]).optional(),
    countryScopeCodes: z.array(CountryCodeSchema).optional(),
    languages: z.array(z.string().min(2).max(16)).min(1).optional(),
    label: z
      .object({
        en: z.string().min(1).max(200),
        pt: z.string().min(1).max(200).optional(),
        es: z.string().min(1).max(200).optional(),
      })
      .nullish(),
    sortOrder: z.number().int().nonnegative().optional(),
    active: z.boolean().optional(),
  })
  .superRefine((value, ctx) => {
    if (
      value.countryScopeType === "worldwide" &&
      value.countryScopeCodes &&
      value.countryScopeCodes.length > 0
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Worldwide scope cannot also list specific countries.",
        path: ["countryScopeCodes"],
      })
    }
    if (
      value.countryScopeType === "list" &&
      value.countryScopeCodes &&
      value.countryScopeCodes.length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        message: "List scope needs at least one country.",
        path: ["countryScopeCodes"],
      })
    }
    if (
      value.priceCents !== undefined &&
      value.currency !== undefined &&
      (value.priceCents == null) !== (value.currency == null)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "priceCents and currency must both be set or both omitted.",
        path: ["priceCents"],
      })
    }
  })

export type PatchEventTypeModeRequest = z.infer<
  typeof PatchEventTypeModeRequestSchema
>

// ── Calendar Integrations ───────────────────────────────────────────

export const BusySourcesRequestSchema = z.object({
  sources: z.array(
    z.object({
      externalCalendarId: z.string(),
      displayName: z.string(),
    })
  ),
})

export type BusySourcesRequest = z.infer<typeof BusySourcesRequestSchema>

export const DestinationCalendarRequestSchema = z.object({
  externalCalendarId: z.string(),
})

/**
 * Reminder on sessions Eleva adds to the expert's calendar: minutes before
 * the start, or null for the calendar app's usual reminder.
 */
export const CalendarReminderMinutesSchema = z
  .union([
    z
      .number()
      .int()
      .refine(isCalendarReminderMinutes, {
        message: `Must be one of ${CALENDAR_REMINDER_MINUTES.join(", ")}`,
      }),
    z.null(),
  ])
  .describe(
    "Minutes before a session that the expert's calendar shows a reminder. null keeps the calendar's usual reminder."
  )

export const CalendarReminderRequestSchema = z.object({
  reminderMinutes: CalendarReminderMinutesSchema,
})

export type CalendarReminderRequest = z.infer<
  typeof CalendarReminderRequestSchema
>

export const CalendarReminderResponseSchema = z.object({
  reminderMinutes: CalendarReminderMinutesSchema,
  hasDestination: z
    .boolean()
    .describe("False until the expert chooses where new sessions go."),
})

export type CalendarReminderResponse = z.infer<
  typeof CalendarReminderResponseSchema
>

export type DestinationCalendarRequest = z.infer<
  typeof DestinationCalendarRequestSchema
>

/**
 * Set or clear a destination override on an event type or mode.
 * Both fields null = inherit (mode → event type → expert default → ICS).
 * Both set = override; must be a connected calendar owned by the expert.
 */
export const EventTypeDestinationOverrideSchema = z
  .object({
    destinationIntegrationId: z.string().uuid().nullable(),
    destinationExternalCalendarId: z.string().min(1).max(512).nullable(),
  })
  .superRefine((value, ctx) => {
    const a = value.destinationIntegrationId == null
    const b = value.destinationExternalCalendarId == null
    if (a !== b) {
      ctx.addIssue({
        code: "custom",
        message:
          "destinationIntegrationId and destinationExternalCalendarId must both be set or both null.",
        path: ["destinationIntegrationId"],
      })
    }
  })

export type EventTypeDestinationOverride = z.infer<
  typeof EventTypeDestinationOverrideSchema
>

export const CalendarFeedTokenStatusSchema = z.object({
  hasToken: z.boolean(),
  createdAt: z.string().datetime().nullable(),
})

export type CalendarFeedTokenStatus = z.infer<
  typeof CalendarFeedTokenStatusSchema
>

export const RotateCalendarFeedTokenResponseSchema = z.object({
  token: z.string().min(16).max(128),
  createdAt: z.string().datetime(),
})

export type RotateCalendarFeedTokenResponse = z.infer<
  typeof RotateCalendarFeedTokenResponseSchema
>

export const ListExpertBookingsQuerySchema = z.object({
  from: z.string().datetime(),
  to: z.string().datetime(),
})

export type ListExpertBookingsQuery = z.infer<
  typeof ListExpertBookingsQuerySchema
>

export const ExpertBookingSchema = z.object({
  id: z.string().uuid(),
  status: z.string(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  timezone: z.string(),
  sessionMode: z.enum(["online", "in_person", "phone"]),
  memberFirstName: z.string().nullable(),
  approvalDeadlineAt: z.string().datetime().nullable().optional(),
  eventTypeTitle: z.object({
    en: z.string(),
    pt: z.string().optional(),
    es: z.string().optional(),
  }),
  eventTypeSlug: z.string(),
  modeLabel: z
    .object({
      en: z.string(),
      pt: z.string().optional(),
      es: z.string().optional(),
    })
    .nullable(),
  locationName: z.string().nullable(),
  locationCity: z.string().nullable(),
  locationCountry: z.string().nullable(),
  locationAddress: z.string().nullable(),
})

export type ExpertBooking = z.infer<typeof ExpertBookingSchema>

export const AcceptExpertBookingResponseSchema = z.object({
  bookingId: z.string().uuid(),
  status: z.literal("confirmed"),
})

export type AcceptExpertBookingResponse = z.infer<
  typeof AcceptExpertBookingResponseSchema
>

export const DeclineExpertBookingRequestSchema = z.object({
  /** One of a fixed list, kept on the booking record; not sent to the member. */
  reason: z.enum(EXPERT_DECLINE_REASONS).optional(),
})

export type DeclineExpertBookingRequest = z.infer<
  typeof DeclineExpertBookingRequestSchema
>

export const DeclineExpertBookingResponseSchema = z.object({
  bookingId: z.string().uuid(),
  status: z.literal("cancelled"),
  refundCents: z.number().int().nonnegative(),
})

export type DeclineExpertBookingResponse = z.infer<
  typeof DeclineExpertBookingResponseSchema
>

export const CancelExpertBookingRequestSchema = z.object({
  /** One of a fixed list, kept on the booking record; not sent to the member. */
  reason: z.enum(EXPERT_CANCEL_REASONS).optional(),
  /**
   * The start time the caller saw. When given and the session has been
   * moved since, nothing is cancelled and the answer is 409 SESSION_CHANGED.
   */
  expectedStartsAt: z.string().datetime().optional(),
})

export type CancelExpertBookingRequest = z.infer<
  typeof CancelExpertBookingRequestSchema
>

export const CancelExpertBookingResponseSchema = z.object({
  bookingId: z.string().uuid(),
  status: z.literal("cancelled"),
  /** What the member is refunded: everything not refunded before. */
  refundCents: z.number().int().nonnegative(),
  /** True when it was cancelled before this call; nothing was done. */
  alreadyCancelled: z.boolean(),
})

export type CancelExpertBookingResponse = z.infer<
  typeof CancelExpertBookingResponseSchema
>

export const ListExpertBookingsResponseSchema = z.object({
  bookings: z.array(ExpertBookingSchema),
})

export type ListExpertBookingsResponse = z.infer<
  typeof ListExpertBookingsResponseSchema
>

export const PublicLocalizedTextSchema = z.object({
  en: z.string(),
  pt: z.string().optional(),
  es: z.string().optional(),
})

export const ListPublicExpertsQuerySchema = z
  .object({
    category: z.string().min(1).max(80).optional(),
    language: z
      .string()
      .regex(/^[a-z]{2}$/)
      .optional(),
    minPrice: z.coerce.number().int().min(0).max(100_000_000).optional(),
    maxPrice: z.coerce.number().int().min(0).max(100_000_000).optional(),
    sort: z.enum(["relevance", "price", "rating"]).optional(),
    cursor: z.string().min(1).max(200).optional(),
  })
  .refine(
    (query) =>
      query.minPrice == null ||
      query.maxPrice == null ||
      query.minPrice <= query.maxPrice,
    {
      message: "minPrice must be less than or equal to maxPrice",
      path: ["minPrice"],
    }
  )

export const PublicExpertCardSchema = z.object({
  username: z.string(),
  displayName: z.string(),
  headline: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  languages: z.array(z.string()),
  serviceCountries: z.array(z.string()),
  categorySlugs: z.array(z.string()),
  minPriceCents: z.number().int().nullable(),
  topExpertActive: z.boolean(),
})

export const ListPublicExpertsResponseSchema = z.object({
  experts: z.array(PublicExpertCardSchema),
  nextCursor: z.string().nullable(),
})

export const PublicEventTypeModeSchema = z.object({
  id: z.string().uuid(),
  mode: z.enum(["online", "in_person", "phone"]),
  priceCents: z.number().int().nonnegative(),
  currency: z.literal("EUR"),
  durationMinutes: z.number().int().positive(),
  countryScopeType: z.enum(["worldwide", "list"]),
  countryScopeCodes: z.array(z.string()),
  languages: z.array(z.string()),
  label: PublicLocalizedTextSchema.nullable(),
  location: z
    .object({
      id: z.string().uuid(),
      name: z.string(),
      /** Street address of the place of care (in-person modes). */
      address: z.string(),
      line2: z.string().nullable(),
      postalCode: z.string().nullable(),
      city: z.string(),
      country: z.string(),
    })
    .nullable(),
})

export const PublicEventTypeSchema = z.object({
  slug: z.string(),
  title: PublicLocalizedTextSchema,
  description: PublicLocalizedTextSchema.nullable(),
  durationMinutes: z.number().int().positive(),
  priceAmount: z.number().int().nonnegative(),
  currency: z.literal("EUR"),
  languages: z.array(z.string()),
  sessionMode: z.enum(["online", "in_person", "phone"]),
  cancellationPolicy: CancellationPolicySchema,
  requiresApproval: z.boolean(),
  instantBookLeadMinutes: z.number().int().positive().nullable().default(null),
  whatsIncluded: LocalizedListSchema.default({}),
  whatToExpect: LocalizedListSchema.default({}),
  exampleQuestions: LocalizedListSchema.default({}),
  modes: z.array(PublicEventTypeModeSchema),
})

/** Public rich text: sanitized HTML and plain text only, never editor JSON. */
const PublicRichTextEntrySchema = z.object({
  html: z.string(),
  text: z.string(),
})

export const PublicLocalizedRichTextSchema = z.object({
  en: PublicRichTextEntrySchema.optional(),
  pt: PublicRichTextEntrySchema.optional(),
  es: PublicRichTextEntrySchema.optional(),
})

export const PublicExpertProfileSchema = z.object({
  username: z.string(),
  displayName: z.string(),
  headline: z.string().nullable(),
  bio: z.string().nullable(),
  bioRich: PublicLocalizedRichTextSchema.nullable(),
  avatarUrl: z.string().nullable(),
  socialLinks: z.array(
    z.object({ kind: SocialLinkKindSchema, url: z.string() })
  ),
  credentials: z.array(ExpertCredentialSchema),
  /** Professional registration Eleva staff checked before the profile went live. */
  registration: z
    .object({
      professionalBody: ProfessionalBodySchema,
      licenceNumber: z.string(),
      ersRegistrationNumber: z.string().nullable(),
      /** Month Eleva staff approved the registration, "YYYY-MM". */
      checkedAt: z.string().nullable(),
    })
    .nullable(),
  languages: z.array(z.string()),
  serviceCountries: z.array(z.string()),
  categorySlugs: z.array(z.string()),
  eventTypes: z.array(PublicEventTypeSchema),
})

export const PublicEventTypeDetailSchema = PublicEventTypeSchema.extend({
  username: z.string(),
})

export const PublicSlotsQuerySchema = z.object({
  modeId: z.string().uuid(),
  from: z.string().datetime(),
  to: z.string().datetime(),
  tz: z.string().min(1).max(64),
  linkToken: z.string().min(8).max(256).optional(),
})

export const PublicSlotSchema = z.object({
  start: z.string().datetime(),
  end: z.string().datetime(),
  startLocal: z.string(),
  endLocal: z.string(),
})

export const PublicSlotsResponseSchema = z.object({
  slots: z.array(PublicSlotSchema),
  priceCents: z.number().int().nonnegative(),
  durationMinutes: z.number().int().positive(),
  scheduleId: z.string().uuid(),
})

export const PublicBookingLinkResponseSchema = z.object({
  eventTypeId: z.string().uuid(),
  eventTypeModeId: z.string().uuid().nullable(),
  priceCents: z.number().int().nonnegative().nullable(),
  expiresAt: z.string().datetime(),
  note: z.string().max(2000).nullable(),
  username: z.string().min(3).max(30),
  eventSlug: z.string().min(1).max(80),
  expertDisplayName: z.string().min(1).max(200),
  eventTitle: PublicLocalizedTextSchema,
  cancellationPolicy: CancellationPolicySchema,
  requiresApproval: z.boolean(),
  instantBookLeadMinutes: z.number().int().positive().nullable().default(null),
  modes: z.array(PublicEventTypeModeSchema).min(1),
})

/** Every booking records these four; `adult_confirmation` = 18+ booking for oneself. */
export const ReserveBookingConsentSchema = z.object({
  kind: z.enum([
    "terms",
    "privacy",
    "health_data_processing",
    "adult_confirmation",
  ]),
  version: z.string().min(1).max(64),
})

export const ReserveBookingGuestSchema = z.object({
  email: z.string().email().max(320),
  name: z.string().min(1).max(200).trim(),
  phone: z.string().min(8).max(32).optional(),
  taxId: z
    .string()
    .trim()
    .min(8)
    .max(32)
    .regex(/^[A-Za-z0-9]+$/)
    .optional(),
})

export const ReserveBookingRequestSchema = z.object({
  username: z.string().min(1).max(64).trim(),
  eventTypeModeId: z.string().uuid(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  timezone: z.string().min(1).max(64),
  language: LocaleSchema,
  memberCountry: z
    .string()
    .length(2)
    .regex(/^[A-Za-z]{2}$/),
  linkToken: z.string().min(8).max(256).optional(),
  guest: ReserveBookingGuestSchema.optional(),
  phone: z.string().min(8).max(32).optional(),
  consents: z
    .array(ReserveBookingConsentSchema)
    .length(4)
    .refine((grants) => new Set(grants.map((grant) => grant.kind)).size === 4, {
      message: "consents must cover each kind exactly once",
    }),
  /** Policy shown to the member; 409 POLICY_CHANGED when it no longer matches. */
  cancellationPolicy: CancellationPolicySchema.optional(),
  promoCode: z.string().trim().min(2).max(32).optional(),
  intakeNotes: z.string().trim().max(8000).optional(),
  /** Optional ai_processing grant scoped to this booking (live transcript). */
  aiProcessing: z.boolean().optional(),
})

export const ReserveBookingResponseSchema = z.object({
  reservationId: z.string().uuid(),
  reservationToken: z.string().min(16).max(128),
  expiresAt: z.string().datetime(),
  /** True when this hold is Request to Book (snapshotted at reserve). */
  requiresApproval: z.boolean(),
})

export type ListPublicExpertsQuery = z.infer<
  typeof ListPublicExpertsQuerySchema
>
export type ListPublicExpertsResponse = z.infer<
  typeof ListPublicExpertsResponseSchema
>
export type PublicExpertProfile = z.infer<typeof PublicExpertProfileSchema>
export type PublicEventTypeMode = z.infer<typeof PublicEventTypeModeSchema>
export type PublicEventType = z.infer<typeof PublicEventTypeSchema>
export type PublicEventTypeDetail = z.infer<typeof PublicEventTypeDetailSchema>
export type PublicSlotsQuery = z.infer<typeof PublicSlotsQuerySchema>
export type PublicSlot = z.infer<typeof PublicSlotSchema>
export type PublicSlotsResponse = z.infer<typeof PublicSlotsResponseSchema>
export type PublicBookingLinkResponse = z.infer<
  typeof PublicBookingLinkResponseSchema
>
export const CreatePaymentIntentRequestSchema = z.object({
  reservationId: z.string().uuid(),
  reservationToken: z.string().min(16).max(128),
})

export const CreatePaymentIntentResponseSchema = z.object({
  clientSecret: z.string().min(1),
  paymentIntentId: z.string().min(1),
  bookingId: z.string().uuid(),
  publishableKey: z.string().min(1),
})

/**
 * Relative path on the Eleva gateway the member returns to after a
 * redirect-based payment method. Absolute URLs are rejected (no open
 * redirect); the API prefixes the gateway origin.
 */
export const CheckoutReturnPathSchema = z
  .string()
  .min(1)
  .max(512)
  .regex(/^\/(?!\/)[^\s\\]*$/, "must be a relative path starting with /")

export const CreateCheckoutSessionRequestSchema = z.object({
  reservationId: z.string().uuid(),
  reservationToken: z.string().min(16).max(128),
  returnPath: CheckoutReturnPathSchema,
  /**
   * Optional booking promotion code. Validated server-side (booking-scoped,
   * EUR, never 100% off); a different code replaces the open session and
   * returns a new client secret. 422 `PROMO_INVALID` when it does not apply.
   */
  promoCode: z
    .string()
    .trim()
    .min(2)
    .max(32)
    .regex(/^[A-Za-z0-9_-]+$/)
    .optional(),
})

export const CreateCheckoutSessionResponseSchema = z.object({
  clientSecret: z.string().min(1),
  checkoutSessionId: z.string().min(1),
  bookingId: z.string().uuid(),
  publishableKey: z.string().min(1),
})

export const RefundBookingPaymentRequestSchema = z.object({
  amountCents: z.number().int().positive().optional(),
  reason: z.string().trim().min(1).max(2000),
  idempotencyKey: z.string().trim().min(8).max(255).optional(),
})

export const RefundBookingPaymentResponseSchema = z.object({
  refundId: z.string().uuid(),
  status: z.enum(["succeeded", "pending"]),
})

export const PayoutStatusSchema = z.enum([
  "pending",
  "scheduled",
  "approval_required",
  "transferred",
  "paid_out",
  "failed",
  "held",
  "reversal_pending",
  "reversed",
])

export const ListPayoutsQuerySchema = z.object({
  status: PayoutStatusSchema.optional(),
  orgId: z.string().uuid().optional(),
})

export const PayoutRowSchema = z.object({
  id: z.string().uuid(),
  orgId: z.string().uuid(),
  bookingPaymentId: z.string().uuid(),
  status: PayoutStatusSchema,
  amountCents: z.number().int(),
  reversedCents: z.number().int(),
  eligibleAt: z.string(),
  holdReasons: z.array(z.enum(["dispute", "manual"])),
  stripeTransferId: z.string().nullable(),
})

export const ListPayoutsResponseSchema = z.object({
  payouts: z.array(PayoutRowSchema),
})

export const PayoutActionRequestSchema = z.object({
  reason: z.string().trim().min(1).max(2000),
})

export const PayoutActionResponseSchema = z.object({
  id: z.string().uuid(),
  status: PayoutStatusSchema,
  holdReasons: z.array(z.enum(["dispute", "manual"])),
})

export const FinanceSummaryResponseSchema = z.object({
  summary: z.object({
    grossCents: z.number().int(),
    feesCents: z.number().int(),
    netCents: z.number().int(),
    pendingCents: z.number().int(),
    paidCents: z.number().int(),
  }),
  bookings: z.array(
    z.object({
      bookingId: z.string().uuid(),
      bookingPaymentId: z.string().uuid(),
      amountCents: z.number().int(),
      feeCents: z.number().int(),
      netCents: z.number().int(),
      payoutStatus: PayoutStatusSchema.nullable(),
      eligibleAt: z.string().nullable(),
    })
  ),
})

/** Give an active booking hold 5 more minutes (capped 60 min after it started). */
export const ExtendBookingHoldRequestSchema = z
  .object({
    reservationId: z.string().uuid(),
    reservationToken: z.string().min(16).max(256),
  })
  .strict()
export type ExtendBookingHoldRequest = z.infer<
  typeof ExtendBookingHoldRequestSchema
>

export const ExtendBookingHoldResponseSchema = z.object({
  expiresAt: z.string().datetime(),
})
export type ExtendBookingHoldResponse = z.infer<
  typeof ExtendBookingHoldResponseSchema
>

export const ConfirmBookingRequestSchema = z
  .object({
    reservationId: z.string().uuid(),
    reservationToken: z.string().min(16).max(128),
    paymentIntentId: z.string().min(1).optional(),
    /** Checkout Sessions path: the browser never sees the PaymentIntent id. */
    checkoutSessionId: z.string().startsWith("cs_").max(255).optional(),
  })
  .refine((v) => !(v.paymentIntentId && v.checkoutSessionId), {
    message: "send paymentIntentId or checkoutSessionId, not both",
  })

export const ConfirmBookingResponseSchema = z.object({
  bookingId: z.string().uuid(),
  alreadyConfirmed: z.boolean(),
  status: z.enum(["confirmed", "awaiting_confirmation"]),
  approvalDeadlineAt: z.string().datetime().optional(),
  /**
   * The guest's own name, email and phone, returned to the reservation-token
   * holder on the paid path, only on the confirmation itself or within 30
   * minutes of payment, so the thank-you page after a payment redirect
   * needs no copy in browser storage. Absent for signed-in members.
   */
  contact: z
    .object({
      name: z.string(),
      email: z.string(),
      phone: z.string().optional(),
    })
    .optional(),
})

export const BookingReminderKindSchema = z.enum([
  "booking.reminder_24h",
  "booking.reminder_1h",
])

export const BookingReminderRequestSchema = z.object({
  bookingId: z.string().uuid(),
  orgId: z.string().uuid(),
  kind: BookingReminderKindSchema,
  startsAt: z.string().datetime(),
})

export const DsarExportWorkflowRequestSchema = z.object({
  dsarId: z.string().uuid(),
  userId: z.string().uuid(),
  orgId: z.string().uuid(),
})

export const ReconciliationWorkflowRequestSchema = z
  .object({
    month: SaftMonthSchema.optional(),
  })
  .strict()

/** Dry run unless `apply: true`. */
export const KekRotationWorkflowRequestSchema = z
  .object({
    apply: z.boolean().optional(),
    maxOrgs: z.number().int().min(1).max(5000).optional(),
  })
  .strict()

export const BookingReminderResponseSchema = z.discriminatedUnion("status", [
  z.object({
    ok: z.literal(true),
    status: z.literal("sent"),
  }),
  z.object({
    ok: z.literal(true),
    status: z.literal("skipped"),
    reason: z.enum(["not_found", "not_active", "starts_at_mismatch"]),
  }),
])

export type ReserveBookingRequest = z.infer<typeof ReserveBookingRequestSchema>
export type ReserveBookingResponse = z.infer<
  typeof ReserveBookingResponseSchema
>
export type CreatePaymentIntentRequest = z.infer<
  typeof CreatePaymentIntentRequestSchema
>
export type CreatePaymentIntentResponse = z.infer<
  typeof CreatePaymentIntentResponseSchema
>
export type ConfirmBookingRequest = z.infer<typeof ConfirmBookingRequestSchema>
export type CreateCheckoutSessionRequest = z.infer<
  typeof CreateCheckoutSessionRequestSchema
>
export type CreateCheckoutSessionResponse = z.infer<
  typeof CreateCheckoutSessionResponseSchema
>
export type ConfirmBookingResponse = z.infer<
  typeof ConfirmBookingResponseSchema
>
export type BookingReminderRequest = z.infer<
  typeof BookingReminderRequestSchema
>
export type BookingReminderResponse = z.infer<
  typeof BookingReminderResponseSchema
>

export const PhoneE164Schema = z
  .string()
  .regex(/^\+[1-9][0-9]{7,14}$/, "phoneE164 must be E.164")

export const VerifyPhoneStartRequestSchema = z.object({
  phoneE164: PhoneE164Schema,
})

export const VerifyPhoneStartResponseSchema = z.discriminatedUnion("status", [
  z.object({
    status: z.literal("started"),
    phoneE164: PhoneE164Schema,
  }),
  z.object({
    status: z.literal("already_verified"),
    phoneE164: PhoneE164Schema,
  }),
])

export const VerifyPhoneConfirmRequestSchema = z.object({
  phoneE164: PhoneE164Schema,
  code: z.string().regex(/^\d{6}$/, "code must be 6 digits"),
})

export const VerifyPhoneConfirmResponseSchema = z.object({
  status: z.literal("verified"),
  phoneE164: PhoneE164Schema,
})

export type VerifyPhoneStartRequest = z.infer<
  typeof VerifyPhoneStartRequestSchema
>
export type VerifyPhoneStartResponse = z.infer<
  typeof VerifyPhoneStartResponseSchema
>
export type VerifyPhoneConfirmRequest = z.infer<
  typeof VerifyPhoneConfirmRequestSchema
>
export type VerifyPhoneConfirmResponse = z.infer<
  typeof VerifyPhoneConfirmResponseSchema
>

export const InboxNotificationIdSchema = z.string().uuid()

export const InboxItemSchema = z.object({
  id: z.string().uuid(),
  kind: z.string(),
  title: z.string(),
  body: z.string(),
  href: z.string().nullable(),
  readAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
})

export const ListInboxQuerySchema = z.object({
  unread: z
    .enum(["true", "1", "false", "0"])
    .optional()
    .transform((value) => value === "true" || value === "1"),
  limit: z.coerce.number().int().min(1).max(100).optional(),
})

export const ListInboxResponseSchema = z.object({
  items: z.array(InboxItemSchema),
  unreadCount: z.number().int().nonnegative(),
})

export const MarkInboxReadResponseSchema = z.object({
  id: z.string().uuid(),
  readAt: z.string().datetime(),
})

export const MarkInboxReadAllResponseSchema = z.object({
  updated: z.number().int().nonnegative(),
})

export type InboxItem = z.infer<typeof InboxItemSchema>
export type ListInboxQuery = z.infer<typeof ListInboxQuerySchema>
export type ListInboxResponse = z.infer<typeof ListInboxResponseSchema>
export type MarkInboxReadResponse = z.infer<typeof MarkInboxReadResponseSchema>
export type MarkInboxReadAllResponse = z.infer<
  typeof MarkInboxReadAllResponseSchema
>

// ---------------------------------------------------------------------------
// AI editor assist (ADR-023 / Phase 04B)
// ---------------------------------------------------------------------------

export const EditorAssistCommandSchema = z.enum([
  "improve",
  "shorten",
  "fix_grammar",
  "translate",
])

export const EditorAssistContextSchema = z.enum(["marketing", "clinical"])

export const EditorAssistResourceSchema = z.enum([
  "expert_profile",
  "event_type",
  "location",
])

export const EditorAssistRequestSchema = z
  .object({
    command: EditorAssistCommandSchema,
    text: z.string().min(1).max(20_000),
    sourceLocale: LocaleSchema.optional(),
    targetLocale: LocaleSchema.optional(),
    context: EditorAssistContextSchema.default("marketing"),
    resource: EditorAssistResourceSchema,
    resourceId: z.string().uuid(),
  })
  .superRefine((value, ctx) => {
    if (value.command === "translate") {
      if (!value.sourceLocale) {
        ctx.addIssue({
          code: "custom",
          message: "sourceLocale is required for translate",
          path: ["sourceLocale"],
        })
      }
      if (!value.targetLocale) {
        ctx.addIssue({
          code: "custom",
          message: "targetLocale is required for translate",
          path: ["targetLocale"],
        })
      }
    }
  })

export type EditorAssistCommand = z.infer<typeof EditorAssistCommandSchema>
export type EditorAssistContext = z.infer<typeof EditorAssistContextSchema>
export type EditorAssistResource = z.infer<typeof EditorAssistResourceSchema>
export type EditorAssistRequest = z.infer<typeof EditorAssistRequestSchema>

export type RefundBookingPaymentRequest = z.infer<
  typeof RefundBookingPaymentRequestSchema
>
export type RefundBookingPaymentResponse = z.infer<
  typeof RefundBookingPaymentResponseSchema
>
export type ListPayoutsQuery = z.infer<typeof ListPayoutsQuerySchema>
export type ListPayoutsResponse = z.infer<typeof ListPayoutsResponseSchema>
export type PayoutActionRequest = z.infer<typeof PayoutActionRequestSchema>
export type PayoutActionResponse = z.infer<typeof PayoutActionResponseSchema>
export type PayoutStatus = z.infer<typeof PayoutStatusSchema>
export type FinanceSummaryResponse = z.infer<
  typeof FinanceSummaryResponseSchema
>

export interface SubCalendar {
  id: string
  name: string
  primary: boolean
  /** Eleva can add session events to this calendar. */
  writable: boolean
  email?: string
}

// ---------------------------------------------------------------------------
// Client
// ---------------------------------------------------------------------------

/**
 * Server-rendered public pages call the API from a shared Vercel egress IP.
 * They forward the visitor IP in this header, authenticated by
 * `PUBLIC_SSR_SHARED_SECRET`, so the API rate-limits per visitor.
 */
export const PUBLIC_SSR_CLIENT_IP_HEADER = "x-eleva-ssr-client-ip"
export const PUBLIC_SSR_SECRET_HEADER = "x-eleva-ssr-secret"

export class ApiClientError extends Error {
  readonly status: number
  readonly body: ApiError

  constructor(status: number, body: ApiError) {
    super(body.error)
    this.name = "ApiClientError"
    this.status = status
    this.body = body
  }
}

export interface ApiClientOptions {
  baseUrl: string
  /** Bearer token for agent/M2M auth. Omit for cookie-based session auth. */
  bearerToken?: string
  /** Extra headers for server-side proxies that forward cookies or tracing. */
  headers?: Record<string, string>
  /** Custom fetch implementation (for testing or Node.js). */
  fetch?: typeof globalThis.fetch
  /** Optional abort signal applied to every request. */
  signal?: AbortSignal
  /** Override fetch credentials. Defaults to omit with a bearer token, else include. */
  credentials?: RequestCredentials
}

export function createApiClient(options: ApiClientOptions) {
  const { baseUrl, bearerToken } = options
  const fetchFn = options.fetch ?? globalThis.fetch
  const credentials: RequestCredentials =
    options.credentials ?? (bearerToken ? "omit" : "include")

  async function request<T>(
    method: string,
    path: string,
    body?: unknown
  ): Promise<T> {
    const url = `${baseUrl.replace(/\/$/, "")}${path}`
    const headers: Record<string, string> = {
      "content-type": "application/json",
      ...(options.headers ?? {}),
    }
    if (bearerToken) {
      headers["authorization"] = `Bearer ${bearerToken}`
    }

    const response = await fetchFn(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      credentials,
      signal: options.signal,
    })

    const text = await response.text()

    if (!response.ok) {
      let error: ApiError
      try {
        error = JSON.parse(text) as ApiError
      } catch {
        error = { error: "unknown", message: text || `HTTP ${response.status}` }
      }
      throw new ApiClientError(response.status, error)
    }

    if (!text) return undefined as unknown as T
    return JSON.parse(text) as T
  }

  async function requestStream(
    method: string,
    path: string,
    body?: unknown
  ): Promise<Response> {
    const url = `${baseUrl.replace(/\/$/, "")}${path}`
    const headers: Record<string, string> = {
      "content-type": "application/json",
      accept: "text/plain",
      ...(options.headers ?? {}),
    }
    if (bearerToken) {
      headers["authorization"] = `Bearer ${bearerToken}`
    }

    const response = await fetchFn(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      credentials,
      signal: options.signal,
    })

    if (!response.ok) {
      const text = await response.text()
      let error: ApiError
      try {
        error = JSON.parse(text) as ApiError
      } catch {
        error = { error: "unknown", message: text || `HTTP ${response.status}` }
      }
      throw new ApiClientError(response.status, error)
    }

    return response
  }

  return {
    onboarding: {
      complete(data: CompleteOnboardingRequest) {
        return request<CompleteOnboardingResponse>(
          "POST",
          "/onboarding/complete",
          data
        )
      },
      syncExisting(data?: SyncExistingOnboardingRequest) {
        return request<SyncExistingOnboardingResponse>(
          "POST",
          "/onboarding/sync-existing",
          data
        )
      },
    },

    auth: {
      async getSession() {
        try {
          const raw = await request<unknown>("GET", "/auth/get-session")
          const parsed = SessionResponseSchema.safeParse(raw)
          if (!parsed.success) {
            console.error(
              "api-client: unexpected /auth/get-session payload",
              parsed.error.issues
            )
            return null
          }
          return parsed.data
        } catch (err) {
          if (
            err instanceof ApiClientError &&
            (err.status === 401 || err.status === 403)
          ) {
            return null
          }
          throw err
        }
      },
    },

    organizations: {
      listMine() {
        return request<ListOrganizationsMineResponse>(
          "GET",
          "/organizations/mine"
        )
      },
      create(data: CreateOrganizationRequest) {
        return request<CreateOrganizationResponse>(
          "POST",
          "/organizations",
          data
        )
      },
      getBySlug(slug: string) {
        return request<GetOrganizationResponse>(
          "GET",
          `/organizations?slug=${encodeURIComponent(slug)}`
        )
      },
      async setActive(data: SetActiveOrganizationRequest) {
        const raw = await request<unknown>(
          "POST",
          "/organizations/active",
          data
        )
        return SetActiveOrganizationResponseSchema.parse(raw)
      },
    },

    billing: {
      checkout(data: BillingCheckoutRequest) {
        return request<BillingCheckoutResponse>(
          "POST",
          "/billing/checkout",
          data
        )
      },
      portal(data: BillingPortalRequest = {}) {
        return request<BillingPortalResponse>("POST", "/billing/portal", data)
      },
      subscribe(data: BillingSubscribeRequest) {
        return request<BillingSubscribeResponse>(
          "POST",
          "/billing/subscribe",
          data
        )
      },
    },

    stripe: {
      identity: {
        createSession() {
          return request<CreateIdentitySessionResponse>(
            "POST",
            "/stripe/identity"
          )
        },
      },
      connectAccount: {
        create(data: CreateConnectAccountRequest = {}) {
          return request("POST", "/stripe/connect-account", data).then((raw) =>
            CreateConnectAccountResponseSchema.parse(raw)
          )
        },
      },
      accountSession: {
        create(data: CreateAccountSessionRequest) {
          return request<CreateAccountSessionResponse>(
            "POST",
            "/stripe/account-session",
            data
          )
        },
      },
    },

    users: {
      avatar: {
        get() {
          return request<{ avatarUrl: string | null }>("GET", "/users/avatar")
        },
        update(data: UpdateAvatarRequest) {
          return request<{ ok: true }>("PUT", "/users/avatar", data)
        },
        remove() {
          return request<{ ok: true }>("DELETE", "/users/avatar")
        },
      },
      locale: {
        update(data: UpdateUserLocaleRequest) {
          return request<{ ok: true }>("PUT", "/users/locale", data)
        },
      },
    },

    me: {
      async get() {
        const raw = await request<unknown>("GET", "/me")
        return MeProfileSchema.parse(raw)
      },
      async patch(data: PatchMeRequest) {
        const raw = await request<unknown>("PATCH", "/me", data)
        return MeProfileSchema.parse(raw)
      },
      async listBookings(query: ListMeBookingsQuery = { range: "upcoming" }) {
        const params = new URLSearchParams({ range: query.range })
        if (query.cursor) params.set("cursor", query.cursor)
        const raw = await request<unknown>(
          "GET",
          `/me/bookings?${params.toString()}`
        )
        return ListMeBookingsResponseSchema.parse(raw)
      },
      async listPayments(query: ListMePaymentsQuery = {}) {
        const params = new URLSearchParams()
        if (query.cursor) params.set("cursor", query.cursor)
        if (query.bookingId) params.set("bookingId", query.bookingId)
        if (query.charged) params.set("charged", query.charged)
        const qs = params.toString()
        const raw = await request<unknown>(
          "GET",
          qs ? `/me/payments?${qs}` : "/me/payments"
        )
        return ListMePaymentsResponseSchema.parse(raw)
      },
      async putNotificationPreferences(
        data: PutNotificationPreferencesRequest
      ) {
        const raw = await request<unknown>(
          "PUT",
          "/me/notification-preferences",
          data
        )
        return MeNotificationPreferencesResponseSchema.parse(raw)
      },
      async verifyPhoneStart(data: VerifyPhoneStartRequest) {
        const raw = await request<unknown>(
          "POST",
          "/me/phone/verify-start",
          data
        )
        return VerifyPhoneStartResponseSchema.parse(raw)
      },
      async verifyPhoneConfirm(data: VerifyPhoneConfirmRequest) {
        const raw = await request<unknown>(
          "POST",
          "/me/phone/verify-confirm",
          data
        )
        return VerifyPhoneConfirmResponseSchema.parse(raw)
      },
      async listReports() {
        const raw = await request<unknown>("GET", "/me/reports")
        return ListMeReportsResponseSchema.parse(raw)
      },
      async listConsents() {
        const raw = await request<unknown>("GET", "/me/consents")
        return ListMeConsentsResponseSchema.parse(raw)
      },
      async putConsent(data: PutMeConsentRequest) {
        const raw = await request<unknown>("PUT", "/me/consents", data)
        return ListMeConsentsResponseSchema.parse(raw)
      },
      async listRecordAccessOptouts() {
        const raw = await request<unknown>("GET", "/me/record-access-optouts")
        return ListMeRecordAccessOptoutsResponseSchema.parse(raw)
      },
      async putRecordAccessOptout(data: PutMeRecordAccessOptoutRequest) {
        const raw = await request<unknown>(
          "PUT",
          "/me/record-access-optouts",
          data
        )
        return ListMeRecordAccessOptoutsResponseSchema.parse(raw)
      },
      async cancellationQuote(bookingId: string) {
        const raw = await request<unknown>(
          "GET",
          `/me/bookings/${encodeURIComponent(bookingId)}/cancellation-quote`
        )
        return CancellationQuoteSchema.parse(raw)
      },
      async cancelBooking(bookingId: string) {
        const raw = await request<unknown>(
          "POST",
          `/me/bookings/${encodeURIComponent(bookingId)}/cancel`
        )
        return CancelMeBookingResponseSchema.parse(raw)
      },
      async rescheduleBooking(
        bookingId: string,
        data: RescheduleMeBookingRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/me/bookings/${encodeURIComponent(bookingId)}/reschedule`,
          data
        )
        return RescheduleMeBookingResponseSchema.parse(raw)
      },
      async financeSummary() {
        const raw = await request<unknown>("GET", "/me/finance/summary")
        return FinanceSummaryResponseSchema.parse(raw)
      },
    },

    privacy: {
      async requestDsar() {
        const raw = await request<unknown>("POST", "/privacy/dsar")
        return CreateDsarRequestResponseSchema.parse(raw)
      },
      async getDsar(id: string) {
        const raw = await request<unknown>(
          "GET",
          `/privacy/dsar/${encodeURIComponent(id)}`
        )
        return DsarRequestStatusResponseSchema.parse(raw)
      },
      async deleteAccount() {
        const raw = await request<unknown>("POST", "/privacy/delete-account")
        return DeleteAccountResponseSchema.parse(raw)
      },
      async cancelDeletion() {
        const raw = await request<unknown>("POST", "/privacy/cancel-deletion")
        return CancelDeletionResponseSchema.parse(raw)
      },
    },

    /** Singular authenticated `/expert/*` surface (Phase 04B). Public reads stay under `/public/experts/*`. */
    expert: {
      profile: {
        ensure(data: EnsureExpertProfileRequest) {
          return request<EnsureExpertProfileResponse>(
            "POST",
            "/expert/profile/ensure",
            data
          )
        },
        patch(data: PatchExpertProfileRequest) {
          return request<{ ok: true }>("PATCH", "/expert/profile", data)
        },
        completeStep(step: string) {
          return request<{ ok: true }>(
            "POST",
            `/expert/profile/steps/${encodeURIComponent(step)}/complete`
          )
        },
        setInvoicing(data: InvoicingRequest) {
          return request<{ ok: true }>("PUT", "/expert/profile/invoicing", data)
        },
        async licenceApplication() {
          const raw = await request<unknown>(
            "GET",
            "/expert/profile/licence-application"
          )
          return ExpertLicenceApplicationResponseSchema.parse(raw)
        },
        async submitLicence(data: ExpertLicence) {
          const raw = await request<unknown>(
            "POST",
            "/expert/profile/licence-application",
            data
          )
          return ExpertLicenceApplicationResponseSchema.parse(raw)
        },
      },
      schedule: {
        get() {
          return request<{ schedule: unknown }>("GET", "/expert/schedule")
        },
        save(data: SaveScheduleRequest) {
          return request<{ ok: true }>("PUT", "/expert/schedule", data)
        },
        addOverride(data: DateOverrideRequest) {
          return request<{ ok: true }>(
            "POST",
            "/expert/schedule/overrides",
            data
          )
        },
        removeOverride(overrideId: string) {
          return request<{ ok: true }>(
            "DELETE",
            `/expert/schedule/overrides/${encodeURIComponent(overrideId)}`
          )
        },
      },
      eventTypes: {
        create(data: CreateEventTypeRequest) {
          return request<{ ok: true; id: string }>(
            "POST",
            "/expert/event-types",
            data
          )
        },
        update(id: string, data: UpdateEventTypeRequest) {
          return request<{ ok: true }>(
            "PATCH",
            `/expert/event-types/${encodeURIComponent(id)}`,
            data
          )
        },
        publish(id: string) {
          return request<{ ok: true }>(
            "POST",
            `/expert/event-types/${encodeURIComponent(id)}/publish`
          )
        },
        unpublish(id: string) {
          return request<{ ok: true }>(
            "POST",
            `/expert/event-types/${encodeURIComponent(id)}/unpublish`
          )
        },
        remove(id: string) {
          return request<{ ok: true }>(
            "DELETE",
            `/expert/event-types/${encodeURIComponent(id)}`
          )
        },
        listModes(id: string, includeInactive = false) {
          const qs = includeInactive ? "?includeInactive=true" : ""
          return request<{ modes: unknown[] }>(
            "GET",
            `/expert/event-types/${encodeURIComponent(id)}/modes${qs}`
          )
        },
        createMode(id: string, data: CreateEventTypeModeRequest) {
          return request<{ mode: unknown }>(
            "POST",
            `/expert/event-types/${encodeURIComponent(id)}/modes`,
            data
          )
        },
        getMode(id: string, modeId: string) {
          return request<{ mode: unknown }>(
            "GET",
            `/expert/event-types/${encodeURIComponent(id)}/modes/${encodeURIComponent(modeId)}`
          )
        },
        patchMode(id: string, modeId: string, data: PatchEventTypeModeRequest) {
          return request<{ mode: unknown }>(
            "PATCH",
            `/expert/event-types/${encodeURIComponent(id)}/modes/${encodeURIComponent(modeId)}`,
            data
          )
        },
        removeMode(id: string, modeId: string) {
          return request<{ ok: true }>(
            "DELETE",
            `/expert/event-types/${encodeURIComponent(id)}/modes/${encodeURIComponent(modeId)}`
          )
        },
        setDestination(id: string, data: EventTypeDestinationOverride) {
          return request<{
            ok: true
            destination: EventTypeDestinationOverride
          }>(
            "PATCH",
            `/expert/event-types/${encodeURIComponent(id)}/destination`,
            data
          )
        },
        setModeDestination(
          id: string,
          modeId: string,
          data: EventTypeDestinationOverride
        ) {
          return request<{
            ok: true
            destination: EventTypeDestinationOverride
          }>(
            "PATCH",
            `/expert/event-types/${encodeURIComponent(id)}/modes/${encodeURIComponent(modeId)}/destination`,
            data
          )
        },
      },
      bookingLinks: {
        list(eventTypeId: string) {
          const qs = new URLSearchParams({ eventTypeId })
          return request<{ links: BookingLinkListItem[] }>(
            "GET",
            `/expert/booking-links?${qs.toString()}`
          )
        },
        create(data: CreateBookingLinkRequest) {
          return request<CreateBookingLinkResponse>(
            "POST",
            "/expert/booking-links",
            data
          )
        },
        revoke(id: string) {
          return request<{ ok: true; link: BookingLinkListItem }>(
            "POST",
            `/expert/booking-links/${encodeURIComponent(id)}/revoke`
          )
        },
      },
      integrations: {
        disconnect(integrationId: string) {
          return request<{ ok: true }>(
            "DELETE",
            `/expert/integrations/${encodeURIComponent(integrationId)}`
          )
        },
        listCalendars(integrationId: string) {
          return request<{ calendars: SubCalendar[] }>(
            "GET",
            `/expert/integrations/${encodeURIComponent(integrationId)}/calendars`
          )
        },
        setBusySources(integrationId: string, data: BusySourcesRequest) {
          return request<{ ok: true }>(
            "PUT",
            `/expert/integrations/${encodeURIComponent(integrationId)}/busy-sources`,
            data
          )
        },
        setDestination(
          integrationId: string,
          data: DestinationCalendarRequest
        ) {
          return request<{ ok: true }>(
            "PUT",
            `/expert/integrations/${encodeURIComponent(integrationId)}/destination`,
            data
          )
        },
      },
      bookings: {
        list(query: ListExpertBookingsQuery) {
          const qs = new URLSearchParams({
            from: query.from,
            to: query.to,
          })
          return request<ListExpertBookingsResponse>(
            "GET",
            `/expert/bookings?${qs.toString()}`
          ).then((raw) => ListExpertBookingsResponseSchema.parse(raw))
        },
        accept(bookingId: string) {
          return request<AcceptExpertBookingResponse>(
            "POST",
            `/expert/bookings/${encodeURIComponent(bookingId)}/accept`
          ).then((raw) => AcceptExpertBookingResponseSchema.parse(raw))
        },
        decline(bookingId: string, data: DeclineExpertBookingRequest = {}) {
          return request<DeclineExpertBookingResponse>(
            "POST",
            `/expert/bookings/${encodeURIComponent(bookingId)}/decline`,
            data
          ).then((raw) => DeclineExpertBookingResponseSchema.parse(raw))
        },
        cancel(bookingId: string, data: CancelExpertBookingRequest = {}) {
          return request<CancelExpertBookingResponse>(
            "POST",
            `/expert/bookings/${encodeURIComponent(bookingId)}/cancel`,
            data
          ).then((raw) => CancelExpertBookingResponseSchema.parse(raw))
        },
      },
      calendar: {
        getFeedTokenStatus() {
          return request<CalendarFeedTokenStatus>(
            "GET",
            "/expert/calendar/feed-token"
          ).then((raw) => CalendarFeedTokenStatusSchema.parse(raw))
        },
        rotateFeedToken() {
          return request<RotateCalendarFeedTokenResponse>(
            "POST",
            "/expert/calendar/feed-token"
          ).then((raw) => RotateCalendarFeedTokenResponseSchema.parse(raw))
        },
        revokeFeedToken() {
          return request<{ ok: true }>("DELETE", "/expert/calendar/feed-token")
        },
        getReminder() {
          return request<CalendarReminderResponse>(
            "GET",
            "/expert/calendar/reminder"
          ).then((raw) => CalendarReminderResponseSchema.parse(raw))
        },
        setReminder(data: CalendarReminderRequest) {
          return request<{ ok: true }>("PUT", "/expert/calendar/reminder", data)
        },
      },

      practice: {
        get() {
          return request<PracticeResponse>("GET", "/expert/practice")
        },
        patch(data: PatchPracticeRequest) {
          return request<PracticeResponse>("PATCH", "/expert/practice", data)
        },
      },
      locations: {
        list(includeInactive = false) {
          const qs = includeInactive ? "?includeInactive=true" : ""
          return request<{ locations: unknown[] }>(
            "GET",
            `/expert/locations${qs}`
          )
        },
        create(data: CreatePracticeLocationRequest) {
          return request<{ location: unknown }>(
            "POST",
            "/expert/locations",
            data
          )
        },
        get(id: string) {
          return request<{ location: unknown }>(
            "GET",
            `/expert/locations/${encodeURIComponent(id)}`
          )
        },
        patch(id: string, data: PatchPracticeLocationRequest) {
          return request<{ location: unknown }>(
            "PATCH",
            `/expert/locations/${encodeURIComponent(id)}`,
            data
          )
        },
        remove(id: string) {
          return request<{ location: unknown; archived: true }>(
            "DELETE",
            `/expert/locations/${encodeURIComponent(id)}`
          )
        },
      },
      schedules: {
        list() {
          return request<{ schedules: unknown[] }>("GET", "/expert/schedules")
        },
        create(data: CreateNamedScheduleRequest) {
          return request<{ schedule: unknown }>(
            "POST",
            "/expert/schedules",
            data
          )
        },
        get(id: string) {
          return request<{ schedule: unknown }>(
            "GET",
            `/expert/schedules/${encodeURIComponent(id)}`
          )
        },
        patch(id: string, data: PatchNamedScheduleRequest) {
          return request<{ schedule: unknown }>(
            "PATCH",
            `/expert/schedules/${encodeURIComponent(id)}`,
            data
          )
        },
        remove(id: string) {
          return request<{ ok: true }>(
            "DELETE",
            `/expert/schedules/${encodeURIComponent(id)}`
          )
        },
        putRules(id: string, data: PutScheduleRulesRequest) {
          return request<{ rules: unknown[] }>(
            "PUT",
            `/expert/schedules/${encodeURIComponent(id)}/rules`,
            data
          )
        },
        putOverrides(id: string, data: PutScheduleOverridesRequest) {
          return request<{ overrides: unknown[] }>(
            "PUT",
            `/expert/schedules/${encodeURIComponent(id)}/overrides`,
            data
          )
        },
      },
    },

    public: {
      listExperts(query: ListPublicExpertsQuery = {}) {
        const params = new URLSearchParams()
        if (query.category) params.set("category", query.category)
        if (query.language) params.set("language", query.language)
        if (query.minPrice != null)
          params.set("minPrice", String(query.minPrice))
        if (query.maxPrice != null)
          params.set("maxPrice", String(query.maxPrice))
        if (query.sort) params.set("sort", query.sort)
        if (query.cursor) params.set("cursor", query.cursor)
        const qs = params.toString()
        return request<ListPublicExpertsResponse>(
          "GET",
          qs ? `/public/experts?${qs}` : "/public/experts"
        )
      },
      getExpert(username: string) {
        return request<PublicExpertProfile>(
          "GET",
          `/public/experts/${encodeURIComponent(username)}`
        )
      },
      getEventType(username: string, slug: string) {
        return request<PublicEventTypeDetail>(
          "GET",
          `/public/experts/${encodeURIComponent(username)}/event-types/${encodeURIComponent(slug)}`
        )
      },
      getSlots(username: string, slug: string, query: PublicSlotsQuery) {
        const params = new URLSearchParams({
          modeId: query.modeId,
          from: query.from,
          to: query.to,
          tz: query.tz,
        })
        if (query.linkToken) params.set("linkToken", query.linkToken)
        return request<PublicSlotsResponse>(
          "GET",
          `/public/experts/${encodeURIComponent(username)}/event-types/${encodeURIComponent(slug)}/slots?${params}`
        )
      },
      getBookingLink(token: string) {
        return request<PublicBookingLinkResponse>(
          "GET",
          `/public/booking-links/${encodeURIComponent(token)}`
        )
      },
    },

    bookings: {
      async reserve(data: ReserveBookingRequest) {
        const raw = await request<unknown>("POST", "/bookings/reserve", data)
        return ReserveBookingResponseSchema.parse(raw)
      },
      async confirm(data: ConfirmBookingRequest) {
        const raw = await request<unknown>("POST", "/bookings/confirm", data)
        return ConfirmBookingResponseSchema.parse(raw)
      },
      async extendHold(data: ExtendBookingHoldRequest) {
        const raw = await request<unknown>(
          "POST",
          "/bookings/hold/extend",
          data
        )
        return ExtendBookingHoldResponseSchema.parse(raw)
      },
    },

    payments: {
      async intent(data: CreatePaymentIntentRequest) {
        const raw = await request<unknown>("POST", "/payments/intent", data)
        return CreatePaymentIntentResponseSchema.parse(raw)
      },
      async checkoutSession(data: CreateCheckoutSessionRequest) {
        const raw = await request<unknown>(
          "POST",
          "/payments/checkout-session",
          data
        )
        return CreateCheckoutSessionResponseSchema.parse(raw)
      },
      async refund(
        bookingPaymentId: string,
        data: RefundBookingPaymentRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/payments/${encodeURIComponent(bookingPaymentId)}/refund`,
          data
        )
        return RefundBookingPaymentResponseSchema.parse(raw)
      },
    },

    /** Staff console surface (`applications:review`). */
    admin: {
      partners: {
        /** One page of the queue (25 rows); `page` counts from 1. */
        async list(input: { page?: number } = {}) {
          const raw = await request<unknown>(
            "GET",
            `/admin/partners${input.page && input.page > 1 ? `?page=${input.page}` : ""}`
          )
          return AdminPartnerQueueResponseSchema.parse(raw)
        },
        async get(expertProfileId: string) {
          const raw = await request<unknown>(
            "GET",
            `/admin/partners/${encodeURIComponent(expertProfileId)}`
          )
          return AdminPartnerReviewResponseSchema.parse(raw)
        },
        async decide(expertProfileId: string, data: LicenceDecisionRequest) {
          const raw = await request<unknown>(
            "POST",
            `/admin/partners/${encodeURIComponent(expertProfileId)}/decision`,
            data
          )
          return LicenceDecisionResponseSchema.parse(raw)
        },
      },
      clinics: {
        /** One page of the queue (25 rows); `page` counts from 1. */
        async list(input: { page?: number } = {}) {
          const raw = await request<unknown>(
            "GET",
            `/admin/clinics${input.page && input.page > 1 ? `?page=${input.page}` : ""}`
          )
          return AdminClinicQueueResponseSchema.parse(raw)
        },
        async get(verificationId: string) {
          const raw = await request<unknown>(
            "GET",
            `/admin/clinics/${encodeURIComponent(verificationId)}`
          )
          return AdminClinicReviewResponseSchema.parse(raw)
        },
        async decide(verificationId: string, data: ClinicDecisionRequest) {
          const raw = await request<unknown>(
            "POST",
            `/admin/clinics/${encodeURIComponent(verificationId)}/decision`,
            data
          )
          return ClinicDecisionResponseSchema.parse(raw)
        },
      },
    },

    payouts: {
      async list(query: ListPayoutsQuery = {}) {
        const params = new URLSearchParams()
        if (query.status) params.set("status", query.status)
        if (query.orgId) params.set("orgId", query.orgId)
        const qs = params.toString()
        const raw = await request<unknown>(
          "GET",
          qs ? `/payouts?${qs}` : "/payouts"
        )
        return ListPayoutsResponseSchema.parse(raw)
      },
      async approve(id: string, data: PayoutActionRequest) {
        const raw = await request<unknown>(
          "POST",
          `/payouts/${encodeURIComponent(id)}/approve`,
          data
        )
        return PayoutActionResponseSchema.parse(raw)
      },
      async hold(id: string, data: PayoutActionRequest) {
        const raw = await request<unknown>(
          "POST",
          `/payouts/${encodeURIComponent(id)}/hold`,
          data
        )
        return PayoutActionResponseSchema.parse(raw)
      },
      async release(id: string, data: PayoutActionRequest) {
        const raw = await request<unknown>(
          "POST",
          `/payouts/${encodeURIComponent(id)}/release`,
          data
        )
        return PayoutActionResponseSchema.parse(raw)
      },
    },

    accounting: {
      async connect(provider: ConnectAccountingProvider) {
        const raw = await request<unknown>(
          "POST",
          `/accounting/connect/${encodeURIComponent(provider)}`
        )
        return ConnectAccountingResponseSchema.parse(raw)
      },
      async disconnect() {
        const raw = await request<unknown>("POST", "/accounting/disconnect", {})
        return DisconnectAccountingResponseSchema.parse(raw)
      },
      async reconciliation(query: GetAccountingReconciliationQuery = {}) {
        const params = new URLSearchParams()
        if (query.month) params.set("month", query.month)
        const qs = params.toString()
        const raw = await request<unknown>(
          "GET",
          qs ? `/accounting/reconciliation?${qs}` : "/accounting/reconciliation"
        )
        return GetAccountingReconciliationResponseSchema.parse(raw)
      },
    },

    invoicing: {
      async listPlatformFee(query: ListPlatformFeeInvoicesQuery = {}) {
        const params = new URLSearchParams()
        if (query.month) params.set("month", query.month)
        if (query.status) params.set("status", query.status)
        if (query.cursor) params.set("cursor", query.cursor)
        const qs = params.toString()
        const raw = await request<unknown>(
          "GET",
          qs ? `/invoicing/platform-fee?${qs}` : "/invoicing/platform-fee"
        )
        return ListPlatformFeeInvoicesResponseSchema.parse(raw)
      },
      async issuePlatformFee(data: IssuePlatformFeeInvoiceRequest) {
        const raw = await request<unknown>(
          "POST",
          "/invoicing/platform-fee",
          data
        )
        return IssuePlatformFeeInvoiceResponseSchema.parse(raw)
      },
      async retryPlatformFee(invoiceId: string) {
        const raw = await request<unknown>(
          "POST",
          `/invoicing/platform-fee/${encodeURIComponent(invoiceId)}/retry`,
          {}
        )
        return IssuePlatformFeeInvoiceResponseSchema.parse(raw)
      },
      async listExpert(query: ListExpertInvoicesQuery = {}) {
        const params = new URLSearchParams()
        if (query.status) params.set("status", query.status)
        if (query.cursor) params.set("cursor", query.cursor)
        const qs = params.toString()
        const raw = await request<unknown>(
          "GET",
          qs ? `/invoicing/expert?${qs}` : "/invoicing/expert"
        )
        return ListExpertInvoicesResponseSchema.parse(raw)
      },
      async retryExpert(
        bookingId: string,
        data: ExpertInvoiceActionRequest = {}
      ) {
        const raw = await request<unknown>(
          "POST",
          `/invoicing/expert/${encodeURIComponent(bookingId)}/retry`,
          data
        )
        return ExpertInvoiceActionResponseSchema.parse(raw)
      },
      async markExpertManual(
        bookingId: string,
        data: ExpertInvoiceActionRequest = {}
      ) {
        const raw = await request<unknown>(
          "POST",
          `/invoicing/expert/${encodeURIComponent(bookingId)}/mark-manual`,
          data
        )
        return ExpertInvoiceActionResponseSchema.parse(raw)
      },
      async exportSaft(query: ExportSaftQuery) {
        const params = new URLSearchParams({ month: query.month })
        const raw = await request<unknown>(
          "GET",
          `/invoicing/exports/saft?${params.toString()}`
        )
        return ExportSaftResponseSchema.parse(raw)
      },
    },

    notifications: {
      async list(query?: { unread?: boolean; limit?: number }) {
        const params = new URLSearchParams()
        if (query?.unread) params.set("unread", "true")
        if (query?.limit != null) params.set("limit", String(query.limit))
        const qs = params.toString()
        const raw = await request<unknown>(
          "GET",
          `/notifications${qs ? `?${qs}` : ""}`
        )
        return ListInboxResponseSchema.parse(raw)
      },
      async markRead(notificationId: string) {
        const raw = await request<unknown>(
          "POST",
          `/notifications/${encodeURIComponent(notificationId)}/read`
        )
        return MarkInboxReadResponseSchema.parse(raw)
      },
      async markReadAll() {
        const raw = await request<unknown>("POST", "/notifications/read-all")
        return MarkInboxReadAllResponseSchema.parse(raw)
      },
    },

    sessions: {
      async join(bookingId: string, body?: JoinSessionRequest) {
        const raw = await request<unknown>(
          "POST",
          `/sessions/${encodeURIComponent(bookingId)}/join`,
          body
        )
        return JoinSessionResponseSchema.parse(raw)
      },
      async addParticipant(
        bookingId: string,
        data: AddSessionParticipantRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/sessions/${encodeURIComponent(bookingId)}/participants`,
          data
        )
        return AddSessionParticipantResponseSchema.parse(raw)
      },
      async removeParticipant(bookingId: string, userId: string) {
        const raw = await request<unknown>(
          "DELETE",
          `/sessions/${encodeURIComponent(bookingId)}/participants/${encodeURIComponent(userId)}`
        )
        return RemoveSessionParticipantResponseSchema.parse(raw)
      },
      async listRecords(bookingId: string) {
        const raw = await request<unknown>(
          "GET",
          `/sessions/${encodeURIComponent(bookingId)}/records`
        )
        return ListSessionRecordsResponseSchema.parse(raw)
      },
      async upsertRecord(bookingId: string, data: UpsertSessionRecordRequest) {
        const raw = await request<unknown>(
          "PUT",
          `/sessions/${encodeURIComponent(bookingId)}/records`,
          data
        )
        return UpsertSessionRecordResponseSchema.parse(raw)
      },
      async publishRecord(bookingId: string, recordId: string) {
        const raw = await request<unknown>(
          "POST",
          `/sessions/${encodeURIComponent(bookingId)}/records/${encodeURIComponent(recordId)}/publish`
        )
        return PublishSessionRecordResponseSchema.parse(raw)
      },
      async unpublishRecord(bookingId: string, recordId: string) {
        const raw = await request<unknown>(
          "POST",
          `/sessions/${encodeURIComponent(bookingId)}/records/${encodeURIComponent(recordId)}/unpublish`
        )
        return PublishSessionRecordResponseSchema.parse(raw)
      },
      async listDocuments(bookingId: string) {
        const raw = await request<unknown>(
          "GET",
          `/sessions/${encodeURIComponent(bookingId)}/documents`
        )
        return ListSessionDocumentsResponseSchema.parse(raw)
      },
      async createDocumentUpload(
        bookingId: string,
        data: CreateSessionDocumentUploadRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/sessions/${encodeURIComponent(bookingId)}/documents/upload-token`,
          data
        )
        return CreateSessionDocumentUploadResponseSchema.parse(raw)
      },
      async completeDocument(
        bookingId: string,
        data: CompleteSessionDocumentRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/sessions/${encodeURIComponent(bookingId)}/documents`,
          data
        )
        return CompleteSessionDocumentResponseSchema.parse(raw)
      },
      async documentUrl(bookingId: string, documentId: string) {
        const raw = await request<unknown>(
          "GET",
          `/sessions/${encodeURIComponent(bookingId)}/documents/${encodeURIComponent(documentId)}/url`
        )
        return SessionDocumentUrlResponseSchema.parse(raw)
      },
      async deleteDocument(bookingId: string, documentId: string) {
        await request<unknown>(
          "DELETE",
          `/sessions/${encodeURIComponent(bookingId)}/documents/${encodeURIComponent(documentId)}`
        )
      },
    },

    recordTemplates: {
      async list(query?: { kind?: RecordTemplateKind }) {
        const qs = query?.kind ? `?kind=${encodeURIComponent(query.kind)}` : ""
        const raw = await request<unknown>("GET", `/records/templates${qs}`)
        return ListRecordTemplatesResponseSchema.parse(raw)
      },
      async create(data: CreateRecordTemplateRequest) {
        const raw = await request<unknown>("POST", "/records/templates", data)
        return RecordTemplateSchema.parse(raw)
      },
      async update(id: string, data: UpdateRecordTemplateRequest) {
        const raw = await request<unknown>(
          "PATCH",
          `/records/templates/${encodeURIComponent(id)}`,
          data
        )
        return RecordTemplateSchema.parse(raw)
      },
      async archive(id: string) {
        await request<unknown>(
          "DELETE",
          `/records/templates/${encodeURIComponent(id)}`
        )
      },
      async apply(id: string, bookingId: string) {
        const raw = await request<unknown>(
          "POST",
          `/records/templates/${encodeURIComponent(id)}/apply`,
          { bookingId }
        )
        return ApplyRecordTemplateResponseSchema.parse(raw)
      },
    },

    teams: {
      async get(teamId: string) {
        const raw = await request<unknown>(
          "GET",
          `/teams/${encodeURIComponent(teamId)}`
        )
        return TeamSummarySchema.parse(raw)
      },
      async update(teamId: string, data: UpdateTeamProfileRequest) {
        const raw = await request<unknown>(
          "PATCH",
          `/teams/${encodeURIComponent(teamId)}`,
          data
        )
        return TeamSummarySchema.parse(raw)
      },
      async fileVerification(
        teamId: string,
        data: FileClinicVerificationRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/teams/${encodeURIComponent(teamId)}/verification`,
          data
        )
        return TeamSummarySchema.parse(raw)
      },
      async listMembers(teamId: string) {
        const raw = await request<unknown>(
          "GET",
          `/teams/${encodeURIComponent(teamId)}/members`
        )
        return TeamMembersResponseSchema.parse(raw)
      },
      /** Invites by email, or renews the pending invitation for it. */
      async invite(teamId: string, data: InviteTeamMemberRequest) {
        const raw = await request<unknown>(
          "POST",
          `/teams/${encodeURIComponent(teamId)}/invitations`,
          data
        )
        return InviteTeamMemberResponseSchema.parse(raw)
      },
      async cancelInvitation(teamId: string, invitationId: string) {
        await request<unknown>(
          "DELETE",
          `/teams/${encodeURIComponent(teamId)}/invitations/${encodeURIComponent(invitationId)}`
        )
      },
      async removeMember(teamId: string, memberId: string) {
        const raw = await request<unknown>(
          "DELETE",
          `/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(memberId)}`
        )
        return RemoveTeamMemberResponseSchema.parse(raw)
      },
      async changeMemberRole(
        teamId: string,
        memberId: string,
        data: ChangeTeamMemberRoleRequest
      ) {
        const raw = await request<unknown>(
          "PATCH",
          `/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(memberId)}`,
          data
        )
        return ChangeTeamMemberRoleResponseSchema.parse(raw)
      },
      /** The caller leaves the clinic. */
      async leave(teamId: string) {
        const raw = await request<unknown>(
          "POST",
          `/teams/${encodeURIComponent(teamId)}/leave`
        )
        return RemoveTeamMemberResponseSchema.parse(raw)
      },
      /** Plan, seats in use, plans to choose from and past invoices. */
      async getBilling(teamId: string) {
        const raw = await request<unknown>(
          "GET",
          `/teams/${encodeURIComponent(teamId)}/billing`
        )
        return TeamBillingSchema.parse(raw)
      },
      /** Embedded Checkout for the clinic's first plan. */
      async startBillingCheckout(
        teamId: string,
        data: TeamBillingCheckoutRequest
      ) {
        const raw = await request<unknown>(
          "POST",
          `/teams/${encodeURIComponent(teamId)}/billing/checkout`,
          data
        )
        return TeamBillingCheckoutResponseSchema.parse(raw)
      },
      /** Moves the current plan; the difference is prorated. */
      async changePlan(teamId: string, data: ChangeTeamPlanRequest) {
        const raw = await request<unknown>(
          "POST",
          `/teams/${encodeURIComponent(teamId)}/billing/plan`,
          data
        )
        return ChangeTeamPlanResponseSchema.parse(raw)
      },
      /** A Stripe portal link for the card and billing details. */
      async openBillingPortal(teamId: string) {
        const raw = await request<unknown>(
          "POST",
          `/teams/${encodeURIComponent(teamId)}/billing/portal`
        )
        return TeamBillingPortalResponseSchema.parse(raw)
      },
    },
    crm: {
      async listContacts(query?: { stage?: CrmLifecycleStage }) {
        const qs = query?.stage
          ? `?stage=${encodeURIComponent(query.stage)}`
          : ""
        const raw = await request<unknown>("GET", `/crm/contacts${qs}`)
        return ListCrmContactsResponseSchema.parse(raw)
      },
      async createContact(data: CreateCrmContactRequest) {
        const raw = await request<unknown>("POST", "/crm/contacts", data)
        return CrmContactSchema.parse(raw)
      },
      async updateContact(id: string, data: UpdateCrmContactRequest) {
        const raw = await request<unknown>(
          "PATCH",
          `/crm/contacts/${encodeURIComponent(id)}`,
          data
        )
        return CrmContactSchema.parse(raw)
      },
      async listFollowUps(query?: {
        status?: "open" | "done" | "all"
        contactId?: string
      }) {
        const params = new URLSearchParams()
        if (query?.status) params.set("status", query.status)
        if (query?.contactId) params.set("contactId", query.contactId)
        const qs = params.size ? `?${params.toString()}` : ""
        const raw = await request<unknown>("GET", `/crm/follow-ups${qs}`)
        return ListCrmFollowUpsResponseSchema.parse(raw)
      },
      async createFollowUp(data: CreateCrmFollowUpRequest) {
        const raw = await request<unknown>("POST", "/crm/follow-ups", data)
        return CrmFollowUpSchema.parse(raw)
      },
      async completeFollowUp(id: string) {
        const raw = await request<unknown>(
          "POST",
          `/crm/follow-ups/${encodeURIComponent(id)}/done`
        )
        return CrmFollowUpSchema.parse(raw)
      },
    },

    workflows: {
      async bookingReminder(data: BookingReminderRequest) {
        const raw = await request<unknown>(
          "POST",
          "/workflows/booking-reminder",
          data
        )
        return BookingReminderResponseSchema.parse(raw)
      },
    },

    ai: {
      /**
       * Streams plain-text editor assist. Caller consumes `response.body`.
       * Errors before the stream starts throw `ApiClientError`.
       */
      editorAssist(data: EditorAssistRequest) {
        return requestStream("POST", "/ai/editor", data)
      },
      async draftSessionReport(
        data: z.infer<typeof SessionReportDraftRequestSchema>
      ) {
        const raw = await request<unknown>("POST", "/ai/session-report", data)
        return SessionReportDraftResponseSchema.parse(raw)
      },
      async sessionReportStatus(bookingId: string) {
        const raw = await request<unknown>(
          "GET",
          `/ai/session-report?bookingId=${encodeURIComponent(bookingId)}`
        )
        return SessionReportDraftStatusResponseSchema.parse(raw)
      },
    },
  }
}

export type ApiClient = ReturnType<typeof createApiClient>
