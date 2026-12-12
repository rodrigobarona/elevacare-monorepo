import { createDocument, type ZodOpenApiPathItemObject } from "zod-openapi"
import { z } from "zod"
import {
  BillingCheckoutRequestSchema,
  BillingCheckoutResponseSchema,
  BillingPortalRequestSchema,
  BillingPortalResponseSchema,
  BillingSubscribeRequestSchema,
  BillingSubscribeResponseSchema,
  CreateAccountSessionRequestSchema,
  CreateAccountSessionResponseSchema,
  CreateConnectAccountRequestSchema,
  CreateConnectAccountResponseSchema,
  CreateIdentitySessionResponseSchema,
  SyncExistingOnboardingResponseSchema,
  CreateEventTypeRequestSchema,
  PatchExpertProfileRequestSchema,
  UpdateEventTypeRequestSchema,
  CreateEventTypeModeRequestSchema,
  PatchEventTypeModeRequestSchema,
  EventTypeDestinationOverrideSchema,
  CreateBookingLinkRequestSchema,
  BookingLinkListItemSchema,
  CreateBookingLinkResponseSchema,
  CalendarFeedTokenStatusSchema,
  RotateCalendarFeedTokenResponseSchema,
  ListExpertBookingsQuerySchema,
  ListExpertBookingsResponseSchema,
  AcceptExpertBookingResponseSchema,
  CancelExpertBookingRequestSchema,
  CancelExpertBookingResponseSchema,
  DeclineExpertBookingRequestSchema,
  DeclineExpertBookingResponseSchema,
  CreateOrganizationRequestSchema,
  CreateOrganizationResponseSchema,
  ExpertOnboardingStepSchema,
  ListOrganizationsMineResponseSchema,
  ListPublicExpertsQuerySchema,
  ListPublicExpertsResponseSchema,
  PublicBookingLinkResponseSchema,
  PublicEventTypeDetailSchema,
  PublicExpertProfileSchema,
  PublicSlotsQuerySchema,
  PublicSlotsResponseSchema,
  ReserveBookingRequestSchema,
  ReserveBookingResponseSchema,
  ConfirmBookingRequestSchema,
  ExtendBookingHoldRequestSchema,
  ExtendBookingHoldResponseSchema,
  ConfirmBookingResponseSchema,
  BookingReminderRequestSchema,
  BookingReminderResponseSchema,
  ListInboxResponseSchema,
  MarkInboxReadResponseSchema,
  MarkInboxReadAllResponseSchema,
  VerifyPhoneStartRequestSchema,
  VerifyPhoneStartResponseSchema,
  VerifyPhoneConfirmRequestSchema,
  VerifyPhoneConfirmResponseSchema,
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  CreatePaymentIntentRequestSchema,
  CreatePaymentIntentResponseSchema,
  RefundBookingPaymentRequestSchema,
  RefundBookingPaymentResponseSchema,
  ListPayoutsQuerySchema,
  ListPayoutsResponseSchema,
  PayoutActionRequestSchema,
  PayoutActionResponseSchema,
  AdminClinicQueueResponseSchema,
  AdminClinicReviewResponseSchema,
  ClinicDecisionRequestSchema,
  ClinicDecisionResponseSchema,
  AdminPartnerQueueResponseSchema,
  AdminPartnerReviewResponseSchema,
  LicenceDecisionRequestSchema,
  LicenceDecisionResponseSchema,
  FinanceSummaryResponseSchema,
  SetActiveOrganizationRequestSchema,
  SetActiveOrganizationResponseSchema,
  MeProfileSchema,
  PatchMeRequestSchema,
  ListMeBookingsQuerySchema,
  ListMeBookingsResponseSchema,
  ListMePaymentsQuerySchema,
  ListMePaymentsResponseSchema,
  PutNotificationPreferencesRequestSchema,
  MeNotificationPreferencesResponseSchema,
  ListMeConsentsResponseSchema,
  PutMeConsentRequestSchema,
  ListMeRecordAccessOptoutsResponseSchema,
  PutMeRecordAccessOptoutRequestSchema,
  CancelMeBookingResponseSchema,
  CancellationQuoteSchema,
  RescheduleMeBookingRequestSchema,
  RescheduleMeBookingResponseSchema,
  CreateDsarRequestResponseSchema,
  DsarRequestStatusResponseSchema,
  DeleteAccountResponseSchema,
  CancelDeletionResponseSchema,
  ConnectAccountingResponseSchema,
  InvoicingRequestSchema,
  ListExpertInvoicesQuerySchema,
  ListExpertInvoicesResponseSchema,
  ExpertInvoiceActionRequestSchema,
  EmptyRequestSchema,
  ExpertInvoiceActionResponseSchema,
  ExportSaftQuerySchema,
  ExportSaftResponseSchema,
  ExportSaftFileQuerySchema,
  GetAccountingReconciliationQuerySchema,
  GetAccountingReconciliationResponseSchema,
  ListPlatformFeeInvoicesQuerySchema,
  ListPlatformFeeInvoicesResponseSchema,
  IssuePlatformFeeInvoiceRequestSchema,
  IssuePlatformFeeInvoiceResponseSchema,
  DisconnectAccountingResponseSchema,
  ClosedGateInvoicePayloadSchema,
  EditorAssistRequestSchema,
  DsarExportWorkflowRequestSchema,
  ReconciliationWorkflowRequestSchema,
  KekRotationWorkflowRequestSchema,
  JoinSessionRequestSchema,
  JoinSessionResponseSchema,
  JoinSessionErrorSchema,
  AddSessionParticipantRequestSchema,
  AddSessionParticipantResponseSchema,
  RemoveSessionParticipantResponseSchema,
  DailyWebhookResponseSchema,
  ListMeReportsResponseSchema,
  ListSessionRecordsResponseSchema,
  PublishSessionRecordResponseSchema,
  UpsertSessionRecordRequestSchema,
  UpsertSessionRecordResponseSchema,
  SessionReportDraftRequestSchema,
  SessionReportDraftResponseSchema,
  SessionReportDraftStatusResponseSchema,
  ListSessionDocumentsResponseSchema,
  CompleteSessionDocumentRequestSchema,
  CompleteSessionDocumentResponseSchema,
  CreateSessionDocumentUploadRequestSchema,
  CreateSessionDocumentUploadResponseSchema,
  CreateStorageUploadRequestSchema,
  CreateStorageUploadResponseSchema,
  UpdateAvatarRequestSchema,
  UpdateUserLocaleRequestSchema,
  SessionDocumentUrlResponseSchema,
  ListRecordTemplatesResponseSchema,
  CreateRecordTemplateRequestSchema,
  UpdateRecordTemplateRequestSchema,
  RecordTemplateSchema,
  RecordTemplateKindSchema,
  RecordTemplatePhiErrorSchema,
  ApplyRecordTemplateRequestSchema,
  ApplyRecordTemplateResponseSchema,
  CreateCrmContactRequestSchema,
  CreateCrmFollowUpRequestSchema,
  CrmContactSchema,
  CrmFollowUpSchema,
  FileClinicVerificationRequestSchema,
  InviteTeamMemberRequestSchema,
  InviteTeamMemberResponseSchema,
  RemoveTeamMemberResponseSchema,
  ChangeTeamMemberRoleRequestSchema,
  ChangeTeamMemberRoleResponseSchema,
  ChangeTeamPlanRequestSchema,
  ChangeTeamPlanResponseSchema,
  TeamBillingCheckoutRequestSchema,
  TeamBillingCheckoutResponseSchema,
  TeamBillingErrorSchema,
  TeamBillingPortalResponseSchema,
  TeamBillingSchema,
  SeatLimitReachedErrorSchema,
  TeamMemberErrorSchema,
  TeamMembersResponseSchema,
  TeamSummarySchema,
  UpdateTeamProfileRequestSchema,
  ListCrmContactsQuerySchema,
  ListCrmContactsResponseSchema,
  ListCrmFollowUpsQuerySchema,
  ListCrmFollowUpsResponseSchema,
  UpdateCrmContactRequestSchema,
  ExpertLicenceApplicationResponseSchema,
  ExpertLicenceSchema,
  PatchPracticeRequestSchema,
  PracticeResponseSchema,
  CloseExpertPracticeRequestSchema,
  CloseExpertPracticeResponseSchema,
  PracticeClosureErrorSchema,
  PracticeClosureStateResponseSchema,
  ReopenExpertPracticeRequestSchema,
  ReopenExpertPracticeResponseSchema,
  CalendarReminderRequestSchema,
  CalendarReminderResponseSchema,
  StaffQueueQuerySchema,
} from "@eleva/api-client"

const ErrorSchema = z.object({
  error: z.string(),
  issues: z.array(z.unknown()).optional(),
  message: z.string().optional(),
  code: z.string().optional(),
})

const ConnectIncompleteErrorSchema = z.object({
  error: z.literal("CONNECT_INCOMPLETE"),
  code: z.literal("CONNECT_INCOMPLETE"),
  message: z.string(),
})

const ExpertPracticeExistsErrorSchema = z.object({
  error: z.literal("EXPERT_PRACTICE_EXISTS"),
  code: z.literal("EXPERT_PRACTICE_EXISTS"),
  message: z.string(),
  slug: z.string(),
  path: z.string(),
})

const IdentityDisabledErrorSchema = z.object({
  error: z.literal("IDENTITY_DISABLED"),
  code: z.literal("IDENTITY_DISABLED"),
  message: z.string(),
})

const StripeWebhookAcceptedSchema = z.object({
  received: z.literal(true),
  status: z.enum(["processed", "ignored", "duplicate", "failed_terminal"]),
  eventType: z.string().optional(),
  error: z.string().optional(),
})

// `/webhooks/stripe` returns this richer payload on retryable handler
// failures so operators can correlate Stripe redelivery attempts with the
// original event id and dispatcher reason.
const StripeWebhookErrorSchema = z.object({
  received: z.literal(false),
  status: z.literal("failed"),
  eventType: z.string(),
  error: z.string(),
})

const StripeWebhookInitErrorSchema = z.union([
  StripeWebhookErrorSchema,
  z.object({ error: z.literal("webhook_not_configured") }),
  z.object({
    error: z.literal("stripe_init_failed"),
    message: z.string(),
  }),
])

const RateLimitErrorSchema = z.object({
  error: z.literal("rate_limit_exceeded"),
  retryAfter: z.number(),
})

const RateLimitUnavailableErrorSchema = z.object({
  error: z.literal("rate_limit_unavailable"),
})

/**
 * 503 of a public or webhook route. Those classes refuse a request when the
 * rate limiter's store cannot be reached, so every one of them can answer
 * `rate_limit_unavailable` with `Retry-After`. `own` is what else the route
 * itself answers 503 for.
 */
function limiterUnavailable(own?: string) {
  const limiter =
    "`rate_limit_unavailable` when the rate limiter cannot be reached (retry after `Retry-After`)"
  return {
    description: own ? `${own}; or ${limiter}` : limiter,
    content: {
      "application/json": {
        schema: own
          ? z.union([ErrorSchema, RateLimitUnavailableErrorSchema])
          : RateLimitUnavailableErrorSchema,
      },
    },
  }
}

const OkSchema = z.object({ ok: z.literal(true) })

const emptyRequestBody = {
  required: false,
  content: { "application/json": { schema: EmptyRequestSchema } },
}

const stdErrors = {
  "401": {
    description: "Unauthorized",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "422": {
    description: "Validation error",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "429": {
    description: "Rate limit exceeded",
    content: { "application/json": { schema: RateLimitErrorSchema } },
  },
} as const

const stdPublicErrors = {
  "422": {
    description: "Validation error",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "429": {
    description: "Rate limit exceeded",
    content: { "application/json": { schema: RateLimitErrorSchema } },
  },
} as const

/** Optional `Idempotency-Key` header (see `lib/idempotency.ts`). */
const IdempotencyKeyHeaderSchema = z.object({
  "Idempotency-Key": z
    .string()
    .regex(/^[A-Za-z0-9_:.-]{8,128}$/)
    .optional()
    .describe(
      "Client-generated unique key (8-128 chars of A-Z a-z 0-9 _ : . -). A retry with the same key and body replays the first 2xx response (`Idempotent-Replayed: true`) for one hour; the same key with a different body returns 422 IDEMPOTENCY_KEY_REUSED; a duplicate while the first request is running returns 409 IDEMPOTENCY_IN_PROGRESS."
    ),
})

/**
 * For routes read through `handlePublicGet` or limited by the `public`
 * class. A route with a 503 of its own puts it AFTER this spread, as
 * `limiterUnavailable("…")`: before it, this one would replace it.
 */
const stdPublicWithNotFound = {
  ...stdPublicErrors,
  "503": limiterUnavailable(),
  "404": {
    description: "Not found",
    content: { "application/json": { schema: ErrorSchema } },
  },
} as const

const stdWithNotFound = {
  ...stdErrors,
  "404": {
    description: "Not found",
    content: { "application/json": { schema: ErrorSchema } },
  },
} as const

const stdRefundErrors = {
  ...stdErrors,
  "403": {
    description:
      "Missing refund capability, organization mismatch, or a clinic clinician refunding a colleague's booking",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "404": {
    description: "Booking payment not found",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "409": {
    description: "Policy or payout-state conflict",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "502": {
    description: "Stripe refund failed",
    content: { "application/json": { schema: ErrorSchema } },
  },
} as const

const stdStaffReview = {
  ...stdWithNotFound,
  "403": {
    description: "Missing applications:review capability",
    content: { "application/json": { schema: ErrorSchema } },
  },
} as const

const stdWithPayoutMutation = {
  ...stdErrors,
  "400": {
    description: "Reason required",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "403": {
    description: "Staff finance or platform_admin required",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "404": {
    description: "Payout not found",
    content: { "application/json": { schema: ErrorSchema } },
  },
  "409": {
    description: "DISPUTE_OPEN or illegal payout state",
    content: { "application/json": { schema: ErrorSchema } },
  },
} as const

const WorkflowResultSchema = z
  .object({ ok: z.literal(true) })
  .catchall(z.unknown())

const WorkflowFailureSchema = z.union([
  z
    .object({
      ok: z.literal(false),
      error: z.string(),
      message: z.string().optional(),
    })
    .catchall(z.unknown()),
  ErrorSchema,
])

const TickResultSchema = z.object({
  ok: z.boolean(),
  cadence: z.enum(["six-hourly"]),
  failed: z.number().int().nonnegative(),
  results: z.record(
    z.string(),
    z.object({
      status: z.number().int(),
      body: z.unknown().optional(),
      error: z.string().optional(),
    })
  ),
})

const ProbeReportSchema = z.object({
  status: z.enum(["healthy", "degraded"]),
  ranAt: z.string().datetime(),
  durationMs: z.number().int(),
  checks: z.unknown(),
})

function internalWorkflow(op: {
  operationId: string
  summary: string
  description: string
  requestSchema?: z.ZodType
  requestRequired?: boolean
}): ZodOpenApiPathItemObject {
  return {
    post: {
      operationId: op.operationId,
      summary: op.summary,
      description: `${op.description} Auth: QStash signature or Bearer WORKFLOWS_DRAIN_SECRET.`,
      tags: ["Workflows"],
      ...(op.requestSchema
        ? {
            requestBody: {
              required: op.requestRequired ?? false,
              content: { "application/json": { schema: op.requestSchema } },
            },
          }
        : {}),
      responses: {
        "200": {
          description: "Run finished; counters vary per workflow",
          content: { "application/json": { schema: WorkflowResultSchema } },
        },
        "401": {
          description: "Unauthorized",
          content: { "application/json": { schema: ErrorSchema } },
        },
        ...(op.requestSchema
          ? {
              "422": {
                description: "Validation error",
                content: { "application/json": { schema: ErrorSchema } },
              },
            }
          : {}),
        "500": {
          description:
            "Run failed (safe to retry) or WORKFLOWS_DRAIN_SECRET missing",
          content: { "application/json": { schema: WorkflowFailureSchema } },
        },
      },
    },
  }
}

function cronProbe(op: {
  operationId: string
  summary: string
  description: string
}): ZodOpenApiPathItemObject {
  return {
    get: {
      operationId: op.operationId,
      summary: op.summary,
      description: `${op.description} Auth: Bearer CRON_SECRET (Vercel Cron).`,
      tags: ["System"],
      security: [{ bearerAuth: [] }],
      responses: {
        "200": {
          description: "All checks healthy",
          content: { "application/json": { schema: ProbeReportSchema } },
        },
        "401": {
          description: "Unauthorized",
          content: { "application/json": { schema: ErrorSchema } },
        },
        "500": {
          description: "Degraded checks (same body) or CRON_SECRET missing",
          content: {
            "application/json": {
              schema: z.union([ProbeReportSchema, ErrorSchema]),
            },
          },
        },
      },
    },
  }
}

export function generateOpenApiSpec(): ReturnType<typeof createDocument> {
  return createDocument({
    openapi: "3.1.0",
    info: {
      title: "Eleva Care API",
      version: "1.0.0",
      description:
        "API-first platform for Eleva Care. A browser signs in with a session cookie. An agent or a service sends a session token or a short-lived JWT as a Bearer token, or an API key in `x-api-key`.",
    },
    servers: [
      {
        url: "https://api.eleva.care",
        description: "Production",
      },
      {
        url: "http://localhost:3002",
        description: "Local development",
      },
    ],
    security: [{ bearerAuth: [] }, { apiKeyAuth: [] }, { cookieAuth: [] }],
    paths: {
      "/onboarding/complete": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "completeOnboarding",
          summary: "Complete user onboarding",
          description:
            "Creates a personal Space and membership in auth.*, then confirms onboarding. Protected by BotID on browser sessions.",
          tags: ["Onboarding"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  spaceName: z.string().min(2).max(100),
                  locale: z.string().min(2).max(10).optional(),
                }),
              },
            },
          },
          responses: {
            "201": {
              description: "Onboarding completed successfully",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(true),
                    userId: z.string().uuid(),
                    orgId: z.string().uuid(),
                    slug: z.string(),
                  }),
                },
              },
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "403": {
              description: "Forbidden (bot detected or missing capability)",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "422": {
              description: "Validation error",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "429": {
              description: "Rate limit exceeded",
              content: {
                "application/json": { schema: RateLimitErrorSchema },
              },
            },
          },
        },
      },
      "/onboarding/sync-existing": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "syncExistingOnboardingMembership",
          summary: "Confirm an existing organization membership",
          description:
            "Used by account onboarding when a user already has an organization membership. Confirms auth.* membership through the API boundary.",
          tags: ["Onboarding"],
          responses: {
            "200": {
              description: "Existing membership sync result",
              content: {
                "application/json": {
                  schema: SyncExistingOnboardingResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/organizations": {
        post: {
          operationId: "createOrganization",
          summary: "Create an organization",
          tags: ["Organizations"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateOrganizationRequestSchema,
              },
            },
          },
          responses: {
            "201": {
              description: "Organization created",
              content: {
                "application/json": {
                  schema: CreateOrganizationResponseSchema,
                },
              },
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "409": {
              description:
                "EXPERT_PRACTICE_EXISTS: the person already has an expert practice (one per person). The body names its slug and path.",
              content: {
                "application/json": {
                  schema: ExpertPracticeExistsErrorSchema,
                },
              },
            },
            "422": {
              description: "Validation error",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "429": {
              description: "Rate limit exceeded",
              content: {
                "application/json": { schema: RateLimitErrorSchema },
              },
            },
          },
        },
        get: {
          operationId: "getOrganizationBySlug",
          summary: "Get organization by slug",
          tags: ["Organizations"],
          parameters: [
            {
              name: "slug",
              in: "query",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Organization found",
              content: {
                "application/json": {
                  schema: z.object({
                    id: z.string().uuid(),
                    slug: z.string().nullable(),
                    type: z.string(),
                  }),
                },
              },
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "404": {
              description: "Not found",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
          },
        },
      },
      "/organizations/active": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "setActiveOrganization",
          summary: "Set the active organization on the current session",
          tags: ["Organizations"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: SetActiveOrganizationRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Active organization updated",
              content: {
                "application/json": {
                  schema: SetActiveOrganizationResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/organizations/mine": {
        get: {
          operationId: "listMyOrganizations",
          summary: "List current user's workspaces",
          description:
            "Returns all organizations the authenticated user belongs to, enriched for the workspace switcher UI and agent clients.",
          tags: ["Organizations"],
          responses: {
            "200": {
              description: "Workspace list",
              content: {
                "application/json": {
                  schema: ListOrganizationsMineResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/users/avatar": {
        get: {
          operationId: "getAvatar",
          summary: "Get current user avatar URL",
          tags: ["Users"],
          responses: {
            "200": {
              description: "Avatar URL",
              content: {
                "application/json": {
                  schema: z.object({ avatarUrl: z.string().nullable() }),
                },
              },
            },
            ...stdErrors,
          },
        },
        put: {
          operationId: "updateAvatar",
          summary: "Set user avatar URL",
          description:
            "url must come from POST /storage/upload under avatar/profile/. The API checks the stored object's size and type first; an object that breaks the limits is deleted and answered 422.",
          tags: ["Users"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: UpdateAvatarRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Avatar updated",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdErrors,
          },
        },
        delete: {
          operationId: "removeAvatar",
          summary: "Remove user avatar",
          tags: ["Users"],
          responses: {
            "200": {
              description: "Avatar removed",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/users/locale": {
        put: {
          operationId: "updateUserLocale",
          summary: "Set the signed-in person's language",
          description:
            "Saves the language on the user, for any workspace (member, expert, clinic). Emails and notifications use it. Browser apps also set the ELEVA_LOCALE cookie for the interface. PATCH /me takes a locale too but is member-only.",
          tags: ["Users"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: UpdateUserLocaleRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Language saved",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/expert/profile": {
        patch: {
          operationId: "patchExpertProfile",
          summary: "Update expert profile fields",
          tags: ["Expert Profile"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: PatchExpertProfileRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Profile updated",
              content: { "application/json": { schema: OkSchema } },
            },
            "409": {
              description:
                "SESSION_MODE_IN_USE: a published service still offers a way of meeting (online, in person, phone) the request removes. The body names the `modes` and the `services`.",
            },
            ...stdWithNotFound,
            "422": {
              description:
                "Validation error. `code: INVALID_TAX_ID` when `nif` is not a valid tax number for the practice country (PT NIF, ES DNI/NIE/CIF, BR CPF/CNPJ).",
            },
          },
        },
      },
      "/expert/profile/ensure": {
        post: {
          operationId: "ensureExpertProfile",
          summary: "Create the expert profile for a practice if missing",
          description:
            "Uses the practice named by `orgSlug` (the caller must be an expert there), not the session's active workspace. 403 `NOT_AN_EXPERT_WORKSPACE` otherwise.",
          tags: ["Expert Profile"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  orgSlug: z.string().min(1).max(30),
                  displayName: z.string().min(1).max(200),
                }),
              },
            },
          },
          responses: {
            "200": {
              description: "Profile ensured",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(true),
                    profile: z.object({
                      id: z.string().uuid(),
                      orgId: z.string().uuid(),
                      userId: z.string().uuid(),
                      username: z.string(),
                      displayName: z.string(),
                      status: z.string(),
                      metadata: z
                        .record(z.string(), z.unknown())
                        .nullable()
                        .optional(),
                    }),
                  }),
                },
              },
            },
            "403": {
              description:
                "Not an expert in that workspace (NOT_AN_EXPERT_WORKSPACE), or the request failed the cross-site check",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/profile/steps/{step}/complete": {
        post: {
          operationId: "completeOnboardingStep",
          summary: "Mark an onboarding step as complete",
          tags: ["Expert Profile"],
          parameters: [
            {
              name: "step",
              in: "path",
              required: true,
              schema: {
                type: "string",
                enum: [...ExpertOnboardingStepSchema.options],
              },
            },
          ],
          description:
            "Completing `schedule` on an `approved` profile files the declared licence as a `pending` become-partner application; the profile is listed only after staff approve it.",
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Step completed",
              content: { "application/json": { schema: OkSchema } },
            },
            "409": {
              description:
                "PRACTICE_INCOMPLETE, invoicing_required, IDENTITY_REQUIRED or LICENCE_REQUIRED",
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/profile/licence-application": {
        get: {
          operationId: "getExpertLicenceApplication",
          summary: "Get the expert's latest licence verification application",
          tags: ["Expert Profile"],
          responses: {
            "200": {
              description: "Latest application, or null when none was filed",
              content: {
                "application/json": {
                  schema: ExpertLicenceApplicationResponseSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        post: {
          operationId: "submitExpertLicence",
          summary: "Submit or resubmit the licence for staff verification",
          description:
            "For a finished `approved` profile (after needs_changes or rejected) or an `active` profile that was never verified. Saves the licence on the profile and files a `pending` application. The profile status does not change.",
          tags: ["Expert Profile"],
          requestBody: {
            required: true,
            content: { "application/json": { schema: ExpertLicenceSchema } },
          },
          responses: {
            "201": {
              description: "Application filed as pending",
              content: {
                "application/json": {
                  schema: ExpertLicenceApplicationResponseSchema,
                },
              },
            },
            "409": {
              description:
                "LICENCE_LOCKED (already verified), SETUP_INCOMPLETE or PROFILE_NOT_ELIGIBLE",
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/profile/invoicing": {
        put: {
          operationId: "setInvoicingChoice",
          summary: "Set expert invoicing provider",
          tags: ["Expert Profile"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: InvoicingRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Invoicing choice saved",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedule": {
        get: {
          operationId: "getSchedule",
          summary: "Get expert schedule with rules and overrides",
          tags: ["Expert Schedule"],
          responses: {
            "200": {
              description: "Schedule data",
              content: {
                "application/json": {
                  schema: z.object({ schedule: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        put: {
          operationId: "saveSchedule",
          summary: "Save full schedule (timezone + availability rules)",
          tags: ["Expert Schedule"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  timezone: z.string(),
                  rules: z.array(
                    z.object({
                      dayOfWeek: z.number().int().min(0).max(6),
                      startTime: z.string(),
                      endTime: z.string(),
                    })
                  ),
                }),
              },
            },
          },
          responses: {
            "200": {
              description: "Schedule saved",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedule/overrides": {
        post: {
          operationId: "addDateOverride",
          summary: "Add or update a date override",
          tags: ["Expert Schedule"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  overrideDate: z.string(),
                  startTime: z.string().optional(),
                  endTime: z.string().optional(),
                  isBlocked: z.boolean(),
                  timezone: z.string(),
                }),
              },
            },
          },
          responses: {
            "201": {
              description: "Override created/updated",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedule/overrides/{id}": {
        delete: {
          operationId: "removeDateOverride",
          summary: "Delete a date override",
          tags: ["Expert Schedule"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Override removed",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/practice": {
        get: {
          operationId: "getExpertPractice",
          summary: "Get expert practice scope",
          tags: ["Expert Practice"],
          responses: {
            "200": {
              description: "Practice scope",
              content: {
                "application/json": {
                  schema: z.object({ practice: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        patch: {
          operationId: "patchExpertPractice",
          summary: "Update expert practice scope",
          tags: ["Expert Practice"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: PatchPracticeRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Practice updated",
              content: {
                "application/json": {
                  schema: PracticeResponseSchema,
                },
              },
            },
            "409": {
              description:
                "OFFER_INVARIANT_VIOLATION (published modes would break), LICENCE_LOCKED (licence on a listed or filed profile) or PRACTICE_COUNTRY_LOCKED (the practice country follows a listed or filed licence)",
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/closure/readiness": {
        get: {
          operationId: "getExpertPracticeClosureReadiness",
          summary:
            "Closure dry run: can this practice close, and what blocks it",
          description:
            "For the expert practice in the session's workspace. Blocker codes: FUTURE_BOOKINGS, PENDING_REFUNDS, OPEN_DISPUTES, UNSETTLED_PAYOUTS, UNPAID_SUBSCRIPTION. Nothing is changed.",
          tags: ["Expert Practice"],
          responses: {
            "200": {
              description: "Closure state and open blockers",
              content: {
                "application/json": {
                  schema: PracticeClosureStateResponseSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/closure": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "closeExpertPractice",
          summary: "Close the expert practice",
          description:
            "Owner only, with a session signed in within the last 15 minutes (cookie or opaque bearer; API keys and JWTs are refused). Hides the profile, services and new bookings, ends delegate access and cancels pending invitations; invoices, payouts, the audit trail and session records are kept and the username stays held. Refused with the open blockers while anything must finish.",
          tags: ["Expert Practice"],
          requestParams: { header: IdempotencyKeyHeaderSchema },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CloseExpertPracticeRequestSchema,
              },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Practice closed",
              content: {
                "application/json": {
                  schema: CloseExpertPracticeResponseSchema,
                },
              },
            },
            "403": {
              description:
                "PRACTICE_OWNER_REQUIRED, or STEP_UP_REQUIRED (sign in again)",
              content: {
                "application/json": { schema: PracticeClosureErrorSchema },
              },
            },
            "409": {
              description:
                "PRACTICE_CLOSURE_BLOCKED (with `blockers`), PRACTICE_ALREADY_CLOSED or IDEMPOTENCY_IN_PROGRESS",
              content: {
                "application/json": { schema: PracticeClosureErrorSchema },
              },
            },
            "422": {
              description:
                "CLOSURE_CONFIRMATION_MISMATCH (username typed wrong), validation, or an invalid Idempotency-Key",
              content: {
                "application/json": {
                  schema: z.union([PracticeClosureErrorSchema, ErrorSchema]),
                },
              },
            },
          },
        },
      },
      "/expert/closure/reopen": {
        post: {
          operationId: "reopenExpertPractice",
          summary: "Reopen a closed expert practice",
          description:
            "Owner only. The profile shows again only if it still passes the public checks; delegates must be invited again.",
          tags: ["Expert Practice"],
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: ReopenExpertPracticeRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Practice reopened",
              content: {
                "application/json": {
                  schema: ReopenExpertPracticeResponseSchema,
                },
              },
            },
            "403": {
              description: "PRACTICE_OWNER_REQUIRED",
              content: {
                "application/json": { schema: PracticeClosureErrorSchema },
              },
            },
            "409": {
              description: "PRACTICE_NOT_CLOSED",
              content: {
                "application/json": { schema: PracticeClosureErrorSchema },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/locations": {
        get: {
          operationId: "listExpertLocations",
          summary: "List practice locations",
          tags: ["Expert Locations"],
          responses: {
            "200": {
              description: "Locations",
              content: {
                "application/json": {
                  schema: z.object({ locations: z.array(z.unknown()) }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        post: {
          operationId: "createExpertLocation",
          summary: "Create a practice location",
          tags: ["Expert Locations"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  name: z.string(),
                  address: z.string(),
                  city: z.string(),
                  country: z.string().length(2),
                }),
              },
            },
          },
          responses: {
            "201": {
              description: "Location created",
              content: {
                "application/json": {
                  schema: z.object({ location: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/locations/{id}": {
        get: {
          operationId: "getExpertLocation",
          summary: "Get a practice location",
          tags: ["Expert Locations"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Location",
              content: {
                "application/json": {
                  schema: z.object({ location: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        patch: {
          operationId: "patchExpertLocation",
          summary: "Update a practice location",
          tags: ["Expert Locations"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: z.object({}).passthrough() },
            },
          },
          responses: {
            "200": {
              description: "Location updated",
              content: {
                "application/json": {
                  schema: z.object({ location: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        delete: {
          operationId: "deleteExpertLocation",
          summary: "Archive a practice location",
          tags: ["Expert Locations"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Location archived",
              content: {
                "application/json": {
                  schema: z.object({
                    location: z.unknown(),
                    archived: z.literal(true),
                  }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedules": {
        get: {
          operationId: "listExpertSchedules",
          summary: "List named schedules",
          tags: ["Expert Schedules"],
          responses: {
            "200": {
              description: "Schedules",
              content: {
                "application/json": {
                  schema: z.object({ schedules: z.array(z.unknown()) }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        post: {
          operationId: "createExpertSchedule",
          summary: "Create a named schedule",
          tags: ["Expert Schedules"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  name: z.string(),
                  timezone: z.string(),
                  isDefault: z.boolean().optional(),
                }),
              },
            },
          },
          responses: {
            "201": {
              description: "Schedule created",
              content: {
                "application/json": {
                  schema: z.object({ schedule: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedules/{id}": {
        get: {
          operationId: "getExpertSchedule",
          summary: "Get a schedule with rules and overrides",
          tags: ["Expert Schedules"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Schedule",
              content: {
                "application/json": {
                  schema: z.object({ schedule: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        patch: {
          operationId: "patchExpertSchedule",
          summary: "Update schedule metadata",
          tags: ["Expert Schedules"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  name: z.string().optional(),
                  timezone: z.string().optional(),
                  isDefault: z.boolean().optional(),
                }),
              },
            },
          },
          responses: {
            "200": {
              description: "Schedule updated",
              content: {
                "application/json": {
                  schema: z.object({ schedule: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        delete: {
          operationId: "deleteExpertSchedule",
          summary: "Soft-delete a non-default schedule",
          tags: ["Expert Schedules"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Schedule deleted",
              content: { "application/json": { schema: OkSchema } },
            },
            "409": { description: "Schedule still referenced by modes" },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedules/{id}/rules": {
        put: {
          operationId: "putExpertScheduleRules",
          summary: "Replace weekly availability rules",
          tags: ["Expert Schedules"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  rules: z.array(
                    z.object({
                      dayOfWeek: z.number().int(),
                      startTime: z.string(),
                      endTime: z.string(),
                    })
                  ),
                }),
              },
            },
          },
          responses: {
            "200": {
              description: "Rules replaced",
              content: {
                "application/json": {
                  schema: z.object({ rules: z.array(z.unknown()) }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/schedules/{id}/overrides": {
        put: {
          operationId: "putExpertScheduleOverrides",
          summary: "Replace date overrides for a schedule",
          tags: ["Expert Schedules"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  overrides: z.array(
                    z.object({
                      overrideDate: z.string(),
                      startTime: z.string().nullable().optional(),
                      endTime: z.string().nullable().optional(),
                      isBlocked: z.boolean(),
                    })
                  ),
                }),
              },
            },
          },
          responses: {
            "200": {
              description: "Overrides replaced",
              content: {
                "application/json": {
                  schema: z.object({ overrides: z.array(z.unknown()) }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types": {
        post: {
          operationId: "createEventType",
          summary: "Create an event type",
          tags: ["Expert Event Types"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateEventTypeRequestSchema,
              },
            },
          },
          responses: {
            "201": {
              description: "Event type created",
              content: {
                "application/json": {
                  schema: z.object({ ok: z.literal(true), id: z.string() }),
                },
              },
            },
            "409": {
              description: "Slug conflict",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types/{id}": {
        patch: {
          operationId: "updateEventType",
          summary: "Update an event type",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: UpdateEventTypeRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Event type updated",
              content: { "application/json": { schema: OkSchema } },
            },
            "409": {
              description:
                "Slug conflict, or CONNECT_INCOMPLETE when a published free service gets a price before Payments onboarding is ready",
              content: {
                "application/json": {
                  schema: z.union([ErrorSchema, ConnectIncompleteErrorSchema]),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        delete: {
          operationId: "deleteEventType",
          summary: "Soft-delete an event type",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Event type deleted",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types/{id}/publish": {
        post: {
          operationId: "publishEventType",
          summary: "Publish an event type after offer-invariant checks",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Event type published",
              content: { "application/json": { schema: OkSchema } },
            },
            "409": {
              description:
                "CONNECT_INCOMPLETE — a paid service (base price or any active mode price above zero) needs Payments onboarding ready (details submitted, payouts enabled, transfers active, and Identity verified when required). Free services publish without it. SEAT_LIMIT_REACHED — in a clinic, a member's first published service takes a seat and the plan has none left (Starter 5, Growth 20; cap and plan are in the body). Publishing another service for a member who already has one never takes a seat.",
              content: {
                "application/json": {
                  schema: z.union([
                    ErrorSchema,
                    ConnectIncompleteErrorSchema,
                    SeatLimitReachedErrorSchema,
                  ]),
                },
              },
            },
            ...stdWithNotFound,
            "422": {
              description:
                "Validation error (unexpected body), or OFFER_INVARIANT_VIOLATION — active modes fail publishEventType gates (handle, modes, country/language scope)",
              content: {
                "application/json": {
                  schema: z.union([
                    ErrorSchema,
                    z.object({
                      error: z.literal("OFFER_INVARIANT_VIOLATION"),
                      code: z.literal("OFFER_INVARIANT_VIOLATION"),
                      message: z.string(),
                      violations: z.array(
                        z.object({
                          modeId: z.string().nullable(),
                          code: z.string(),
                          message: z.string(),
                        })
                      ),
                    }),
                  ]),
                },
              },
            },
          },
        },
      },
      "/expert/event-types/{id}/unpublish": {
        post: {
          operationId: "unpublishEventType",
          summary: "Unpublish an event type",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Event type unpublished",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types/{id}/modes": {
        get: {
          operationId: "listEventTypeModes",
          summary: "List delivery modes for an event type",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "includeInactive",
              in: "query",
              required: false,
              schema: { type: "boolean" },
            },
          ],
          responses: {
            "200": {
              description: "Modes listed",
              content: {
                "application/json": {
                  schema: z.object({ modes: z.array(z.unknown()) }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        post: {
          operationId: "createEventTypeMode",
          summary: "Create a delivery mode (offer-invariants enforced)",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateEventTypeModeRequestSchema,
              },
            },
          },
          responses: {
            "201": {
              description: "Mode created",
              content: {
                "application/json": {
                  schema: z.object({ mode: z.unknown() }),
                },
              },
            },
            "409": {
              description:
                "conflict — this way to meet already exists on the service; or CONNECT_INCOMPLETE — a published service gains an active paid mode before Payments onboarding is ready",
              content: {
                "application/json": {
                  schema: z.union([ErrorSchema, ConnectIncompleteErrorSchema]),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types/{id}/modes/{modeId}": {
        get: {
          operationId: "getEventTypeMode",
          summary: "Get a delivery mode",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "modeId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Mode returned",
              content: {
                "application/json": {
                  schema: z.object({ mode: z.unknown() }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        patch: {
          operationId: "patchEventTypeMode",
          summary: "Update a delivery mode (offer-invariants enforced)",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "modeId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: PatchEventTypeModeRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Mode updated",
              content: {
                "application/json": {
                  schema: z.object({ mode: z.unknown() }),
                },
              },
            },
            "409": {
              description:
                "conflict — the change duplicates another way to meet, or deactivates the last active mode of a published service; or CONNECT_INCOMPLETE — a mode on a published service becomes paid or a paid mode is reactivated before Payments onboarding is ready",
              content: {
                "application/json": {
                  schema: z.union([ErrorSchema, ConnectIncompleteErrorSchema]),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        delete: {
          operationId: "deactivateEventTypeMode",
          summary: "Soft-deactivate a delivery mode",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "modeId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Mode deactivated",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types/{id}/destination": {
        patch: {
          operationId: "setEventTypeDestination",
          summary: "Set or clear the event-type destination calendar override",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: EventTypeDestinationOverrideSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Destination override updated",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(true),
                    destination: EventTypeDestinationOverrideSchema,
                  }),
                },
              },
            },
            "403": {
              description: "Calendar integration not owned by this expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Failed to fetch calendars from provider",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/event-types/{id}/modes/{modeId}/destination": {
        patch: {
          operationId: "setEventTypeModeDestination",
          summary:
            "Set or clear the per-mode destination calendar override (highest priority)",
          tags: ["Expert Event Types"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "modeId",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: EventTypeDestinationOverrideSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Mode destination override updated",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(true),
                    destination: EventTypeDestinationOverrideSchema,
                  }),
                },
              },
            },
            "403": {
              description: "Calendar integration not owned by this expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Failed to fetch calendars from provider",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/booking-links": {
        get: {
          operationId: "listExpertBookingLinks",
          summary: "List private booking links for an event type",
          tags: ["Expert Booking Links"],
          requestParams: {
            query: z.object({ eventTypeId: z.string().uuid() }),
          },
          responses: {
            "200": {
              description: "Booking links",
              content: {
                "application/json": {
                  schema: z.object({
                    links: z.array(BookingLinkListItemSchema),
                  }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        post: {
          operationId: "createExpertBookingLink",
          summary: "Create a private booking link (raw token returned once)",
          tags: ["Expert Booking Links"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateBookingLinkRequestSchema,
              },
            },
          },
          responses: {
            "201": {
              description: "Booking link created",
              content: {
                "application/json": {
                  schema: CreateBookingLinkResponseSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/booking-links/{id}/revoke": {
        post: {
          operationId: "revokeExpertBookingLink",
          summary: "Revoke a private booking link",
          tags: ["Expert Booking Links"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Booking link revoked",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(true),
                    link: BookingLinkListItemSchema,
                  }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/integrations/{id}": {
        delete: {
          operationId: "disconnectIntegration",
          summary: "Disconnect a calendar integration",
          tags: ["Expert Calendars"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Integration disconnected",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/integrations/{id}/calendars": {
        get: {
          operationId: "listSubCalendars",
          summary: "List sub-calendars from external provider",
          tags: ["Expert Calendars"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Sub-calendar list",
              content: {
                "application/json": {
                  schema: z.object({
                    calendars: z.array(
                      z.object({
                        id: z.string(),
                        name: z.string(),
                        primary: z.boolean(),
                        writable: z
                          .boolean()
                          .describe(
                            "Eleva can add session events to this calendar"
                          ),
                        email: z.string().optional(),
                      })
                    ),
                  }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/integrations/{id}/busy-sources": {
        put: {
          operationId: "setBusySources",
          summary: "Replace busy calendar sources",
          tags: ["Expert Calendars"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({
                  sources: z.array(
                    z.object({
                      externalCalendarId: z.string(),
                      displayName: z.string(),
                    })
                  ),
                }),
              },
            },
          },
          responses: {
            "200": {
              description: "Busy sources updated",
              content: { "application/json": { schema: OkSchema } },
            },
            "403": {
              description: "Calendar not owned by this account",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/integrations/{id}/destination": {
        put: {
          operationId: "setDestinationCalendar",
          summary: "Set destination calendar for new bookings",
          tags: ["Expert Calendars"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({ externalCalendarId: z.string() }),
              },
            },
          },
          responses: {
            "200": {
              description: "Destination calendar set",
              content: { "application/json": { schema: OkSchema } },
            },
            "403": {
              description: "Calendar not owned by this account",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/bookings": {
        get: {
          operationId: "listExpertBookings",
          summary: "List expert bookings in a date range",
          tags: ["Expert Calendar"],
          requestParams: {
            query: ListExpertBookingsQuerySchema,
          },
          responses: {
            "200": {
              description: "Bookings in range",
              content: {
                "application/json": {
                  schema: ListExpertBookingsResponseSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/bookings/{id}/accept": {
        post: {
          operationId: "acceptExpertBookingRequest",
          summary: "Accept a Request to book",
          description:
            "Flips awaiting_confirmation to confirmed, creates the session and guest activation, and emits booking.request_accepted. Idempotent if already confirmed.",
          tags: ["Expert Calendar"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Request accepted",
              content: {
                "application/json": {
                  schema: AcceptExpertBookingResponseSchema,
                },
              },
            },
            "409": {
              description:
                "Not awaiting confirmation, or the response window ended",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/bookings/{id}/decline": {
        post: {
          operationId: "declineExpertBookingRequest",
          summary: "Decline a Request to book",
          description:
            "Cancels an awaiting_confirmation booking, refunds 100%, and releases the slot. The optional reason is one of a fixed list, kept on the booking and not sent to the member. Needs a session or an API key; short-lived tokens are refused.",
          tags: ["Expert Calendar"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: DeclineExpertBookingRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Request declined",
              content: {
                "application/json": {
                  schema: DeclineExpertBookingResponseSchema,
                },
              },
            },
            "409": {
              description: "Not awaiting confirmation",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/bookings/{id}/cancel": {
        post: {
          operationId: "cancelExpertBooking",
          summary: "Cancel a confirmed session as the expert",
          description:
            "Cancels a confirmed or rescheduled booking that has not started. The member is refunded everything they paid, whatever the service's cancellation policy, and both people are told. The time becomes bookable again. A booking already cancelled (a repeated call, or the member cancelled first) answers 200 with alreadyCancelled true and refundCents 0. Send expectedStartsAt to refuse a session that was moved since the caller read it; without it the session is cancelled at whatever time it now has. Needs a session or an API key; short-lived tokens are refused.",
          tags: ["Expert Calendar"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: CancelExpertBookingRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Session cancelled",
              content: {
                "application/json": {
                  schema: CancelExpertBookingResponseSchema,
                },
              },
            },
            "400": {
              description: "The body is not valid JSON or fails validation",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "INVALID_STATUS: not a confirmed session (or it changed meanwhile). SESSION_CHANGED: it is no longer at expectedStartsAt. TOO_LATE: the session has started.",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/calendar/reminder": {
        get: {
          operationId: "getCalendarReminder",
          summary: "Reminder on sessions added to the expert's own calendar",
          tags: ["Expert Calendars"],
          responses: {
            "200": {
              description:
                "Minutes before a session (null: the calendar's usual reminder)",
              content: {
                "application/json": { schema: CalendarReminderResponseSchema },
              },
            },
            ...stdWithNotFound,
          },
        },
        put: {
          operationId: "setCalendarReminder",
          summary:
            "Set the reminder on sessions added to the expert's calendar",
          description:
            "Applies to new sessions Eleva writes to Google or Outlook. Members are reminded by Eleva separately. Needs a destination calendar first.",
          tags: ["Expert Calendars"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: CalendarReminderRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Reminder saved",
              content: { "application/json": { schema: OkSchema } },
            },
            "409": {
              description:
                "No destination calendar yet (error: destination_required)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/expert/calendar/feed-token": {
        get: {
          operationId: "getCalendarFeedTokenStatus",
          summary: "Whether an active ICS feed token exists",
          tags: ["Expert Calendar"],
          responses: {
            "200": {
              description: "Feed token status (raw token never returned)",
              content: {
                "application/json": {
                  schema: CalendarFeedTokenStatusSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        post: {
          operationId: "rotateCalendarFeedToken",
          summary: "Create or rotate the ICS feed token (raw token once)",
          tags: ["Expert Calendar"],
          requestBody: emptyRequestBody,
          responses: {
            "201": {
              description: "New feed token",
              content: {
                "application/json": {
                  schema: RotateCalendarFeedTokenResponseSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
        delete: {
          operationId: "revokeCalendarFeedToken",
          summary: "Revoke the active ICS feed token",
          tags: ["Expert Calendar"],
          responses: {
            "200": {
              description: "Feed token revoked",
              content: { "application/json": { schema: OkSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/calendar/feed/{token}": {
        get: {
          operationId: "getCalendarIcsFeed",
          summary: "Public read-only ICS feed (append .ics to the token)",
          tags: ["Public Calendar"],
          parameters: [
            {
              name: "token",
              in: "path",
              required: true,
              schema: { type: "string" },
              description: "Raw feed token, optionally with .ics suffix",
            },
          ],
          responses: {
            "200": {
              description: "text/calendar VCALENDAR body",
              content: {
                "text/calendar": {
                  schema: z.string(),
                },
              },
            },
            "304": {
              description: "Not modified (ETag match)",
            },
            "404": {
              description: "Unknown or revoked token",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdPublicErrors,
          },
        },
      },
      "/billing/checkout": {
        post: {
          operationId: "createBillingCheckoutSession",
          summary: "Create an embedded subscription Checkout Session",
          description:
            "Creates a Stripe Checkout Session with `ui_mode=embedded_page` for the authenticated user's current organization. For a clinic plan the session has a second line, the seats: one for each member of the clinic with a published service, counted by Eleva at the time of the request. The request never names a quantity, and the line is left out while the clinic has no such member (the seat item is then added once the subscription is active).",
          tags: ["Billing"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: BillingCheckoutRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Checkout Session created",
              content: {
                "application/json": { schema: BillingCheckoutResponseSchema },
              },
            },
            "403": {
              description: "Missing billing management capability",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "Org has no Stripe Customer (run provisioning backfill), or use_team_billing: clinic plans are bought with POST /teams/{teamId}/billing/checkout",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Stripe API error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/billing/portal": {
        post: {
          operationId: "createBillingPortalSession",
          summary: "Create a Stripe Customer Portal session",
          description:
            "Mints a Stripe Customer Portal session and audits the mint for multi-admin billing attribution.",
          tags: ["Billing"],
          requestBody: {
            required: false,
            content: {
              "application/json": { schema: BillingPortalRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Portal session created",
              content: {
                "application/json": { schema: BillingPortalResponseSchema },
              },
            },
            "403": {
              description: "Missing billing management capability",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "Org has no Stripe Customer (run provisioning backfill), or PLAN_TOO_SMALL: more seats in use than the clinic plan includes",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Stripe API error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/billing/subscribe": {
        post: {
          operationId: "billingSubscribe",
          summary: "Create or upgrade an org subscription",
          description:
            "Compatibility endpoint for the legacy Payment Element subscription flow. Prefer POST /billing/checkout for new clients. For a clinic plan Eleva counts the seats (members with a published service); the request never names a quantity.",
          tags: ["Billing"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: BillingSubscribeRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Subscription created or updated",
              content: {
                "application/json": { schema: BillingSubscribeResponseSchema },
              },
            },
            "403": {
              description: "Missing billing:manage_org capability",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "Tier not found in Stripe (run seed-products)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "Org has no Stripe Customer; run provisioning backfill",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Stripe API error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/stripe/identity": {
        post: {
          operationId: "createIdentitySession",
          summary: "Create a Stripe Identity verification session",
          description:
            "Creates a Stripe Identity verification session for the authenticated expert. Returns the client_secret to mount the embedded Identity modal. Webhook updates `expert_profiles.stripe_identity_status`.",
          tags: ["Stripe"],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Identity session created",
              content: {
                "application/json": {
                  schema: CreateIdentitySessionResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing expert:onboard capability",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "No expert profile for this user",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "ff.expert_identity_verification is off (IDENTITY_DISABLED)",
              content: {
                "application/json": { schema: IdentityDisabledErrorSchema },
              },
            },
            "502": {
              description: "Stripe API error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/stripe/connect-account": {
        post: {
          operationId: "createConnectAccount",
          summary: "Provision a Stripe Connect Express account",
          description:
            "Creates a Connect Express account for the authenticated expert when Payments onboarding has no stripeAccountId. Idempotent: returns the existing account when already provisioned. Stripe create runs outside the DB transaction.",
          tags: ["Stripe"],
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: CreateConnectAccountRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Connect account provisioned or reused",
              content: {
                "application/json": {
                  schema: CreateConnectAccountResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing expert:onboard capability",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "No expert profile for this user",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Stripe API error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/stripe/account-session": {
        post: {
          operationId: "createAccountSession",
          summary: "Mint a Stripe Connect AccountSession",
          description:
            "Mints a short-lived Stripe Connect AccountSession scoped to a per-page allow-list of components. The returned client_secret is consumed by `@stripe/connect-js` + `@stripe/react-connect-js` to render embedded Connect components.",
          tags: ["Stripe"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateAccountSessionRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "AccountSession minted",
              content: {
                "application/json": {
                  schema: CreateAccountSessionResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing payouts:view_own capability",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "No expert profile for this user",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Expert has no Connect account linked",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description: "Stripe API error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/webhooks/stripe": {
        post: {
          operationId: "stripeWebhook",
          summary: "Stripe webhook receiver",
          description:
            "Stripe-signed webhook receiver. Verifies the `stripe-signature` header against `STRIPE_WEBHOOK_SECRET` and dispatches the event through `processStripeEvent`. Persists each `event.id` in `stripe_webhook_events` for idempotency. Returns 200 for processed, ignored, duplicate, or failed_terminal; 500 for retryable handler failures, missing signing secret, or Stripe SDK init failure (so Stripe redelivers retryable cases).",
          tags: ["Webhooks"],
          security: [],
          parameters: [
            {
              name: "stripe-signature",
              in: "header",
              required: true,
              description: "Stripe signature header (`v1=...,t=...`).",
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            description: "Raw Stripe event body.",
            content: {
              "application/json": {
                schema: z.object({}).passthrough(),
              },
            },
          },
          responses: {
            "200": {
              description:
                "Event accepted (processed | ignored | duplicate | failed_terminal)",
              content: {
                "application/json": {
                  schema: StripeWebhookAcceptedSchema,
                },
              },
            },
            "400": {
              description: "Missing or invalid signature",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "500": {
              description:
                "Retryable handler failure, missing signing secret, or Stripe SDK init failure",
              content: {
                "application/json": { schema: StripeWebhookInitErrorSchema },
              },
            },
          },
        },
      },
      "/webhooks/stripe/connect": {
        post: {
          operationId: "stripeConnectWebhook",
          summary: "Stripe Connect webhook receiver",
          description:
            "Connected-account Stripe webhook receiver. Verifies `stripe-signature` against `STRIPE_CONNECT_WEBHOOK_SECRET` and dispatches through the same `processStripeEvent` as `/webhooks/stripe`. Returns 200 for processed, ignored, duplicate, or failed_terminal; 500 for retryable handler failures, missing signing secret, or Stripe SDK init failure.",
          tags: ["Webhooks"],
          security: [],
          parameters: [
            {
              name: "stripe-signature",
              in: "header",
              required: true,
              description: "Stripe signature header (`v1=...,t=...`).",
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            description: "Raw Stripe event body.",
            content: {
              "application/json": {
                schema: z.object({}).passthrough(),
              },
            },
          },
          responses: {
            "200": {
              description:
                "Event accepted (processed | ignored | duplicate | failed_terminal)",
              content: {
                "application/json": {
                  schema: StripeWebhookAcceptedSchema,
                },
              },
            },
            "400": {
              description: "Missing or invalid signature",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "500": {
              description:
                "Retryable handler failure, missing signing secret, or Stripe SDK init failure",
              content: {
                "application/json": { schema: StripeWebhookInitErrorSchema },
              },
            },
          },
        },
      },
      "/public/experts": {
        get: {
          operationId: "listPublicExperts",
          summary: "List public experts",
          tags: ["Public"],
          security: [],
          requestParams: {
            query: ListPublicExpertsQuerySchema,
          },
          responses: {
            "200": {
              description: "Paginated public expert cards",
              content: {
                "application/json": {
                  schema: ListPublicExpertsResponseSchema,
                },
              },
            },
            ...stdPublicErrors,
            "503": limiterUnavailable(),
          },
        },
      },
      "/public/experts/{username}": {
        get: {
          operationId: "getPublicExpert",
          summary: "Get a public expert profile",
          tags: ["Public"],
          security: [],
          requestParams: {
            path: z.object({ username: z.string() }),
          },
          responses: {
            "200": {
              description: "Public expert profile with bookable event types",
              content: {
                "application/json": { schema: PublicExpertProfileSchema },
              },
            },
            "410": {
              description:
                "PRACTICE_CLOSED: the expert closed this practice; the username stays held",
              content: {
                "application/json": {
                  schema: z.object({
                    error: z.literal("practice_closed"),
                    code: z.literal("PRACTICE_CLOSED"),
                  }),
                },
              },
            },
            ...stdPublicWithNotFound,
          },
        },
      },
      "/public/experts/{username}/event-types/{slug}": {
        get: {
          operationId: "getPublicEventType",
          summary: "Get a public event type and its modes",
          tags: ["Public"],
          security: [],
          requestParams: {
            path: z.object({ username: z.string(), slug: z.string() }),
          },
          responses: {
            "200": {
              description: "Public event type with bookable modes",
              content: {
                "application/json": { schema: PublicEventTypeDetailSchema },
              },
            },
            ...stdPublicWithNotFound,
          },
        },
      },
      "/public/experts/{username}/event-types/{slug}/slots": {
        get: {
          operationId: "getPublicEventTypeSlots",
          summary: "List available slots for an event-type mode",
          tags: ["Public"],
          security: [],
          requestParams: {
            path: z.object({ username: z.string(), slug: z.string() }),
            query: PublicSlotsQuerySchema,
          },
          responses: {
            "200": {
              description: "Available slots in UTC and the viewer timezone",
              content: {
                "application/json": { schema: PublicSlotsResponseSchema },
              },
            },
            ...stdPublicWithNotFound,
          },
        },
      },
      "/bookings/reserve": {
        post: {
          operationId: "reserveBooking",
          summary: "Reserve a booking slot",
          description:
            "Holds a public or private-link slot for 5 minutes after consent, mode, and availability checks. Optional session; guests send email and name. Returns a one-time reservationToken that is never logged. Send the cancellationPolicy the member was shown; it is stored on the hold and snapshotted onto the booking.",
          tags: ["Bookings"],
          security: [],
          requestParams: { header: IdempotencyKeyHeaderSchema },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ReserveBookingRequestSchema },
            },
          },
          responses: {
            "201": {
              description: "Slot reserved",
              content: {
                "application/json": { schema: ReserveBookingResponseSchema },
              },
            },
            "403": {
              description: "Bot detected",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "Slot already taken, member cannot book (deletion scheduled / banned), or POLICY_CHANGED when the sent cancellationPolicy no longer matches the service",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "500": {
              description: "Reservation write failed",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdPublicWithNotFound,
            "503": limiterUnavailable(
              "Reservation lock unavailable, or `calendar_unavailable` when a connected external calendar could not be checked (retry after `Retry-After`)"
            ),
            "422": {
              description:
                "Consent, mode, guest, phone, or unpublished/unavailable slot",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/payments/checkout-session": {
        post: {
          operationId: "createBookingCheckoutSession",
          summary: "Create a Stripe Checkout Session for a reserved slot",
          description:
            "Authorizes the reservationToken, inserts a pending_payment booking, then creates a Checkout Session (ui_mode elements) with an optional, server-validated booking promotion code (Eleva-funded; it never reduces the expert's share). returnPath is relative to the Eleva origin and may carry Stripe's {CHECKOUT_SESSION_ID} template. Token or user mismatches return 404.",
          tags: ["Payments"],
          security: [],
          requestParams: { header: IdempotencyKeyHeaderSchema },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateCheckoutSessionRequestSchema,
              },
            },
          },
          responses: {
            "201": {
              description: "Checkout Session created (or the open one reused)",
              content: {
                "application/json": {
                  schema: CreateCheckoutSessionResponseSchema,
                },
              },
            },
            "403": {
              description: "Bot detected",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "Reservation not found or token mismatch",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Member cannot book (deletion scheduled or banned)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "422": {
              description:
                "Validation error, or PROMO_INVALID when the promotion code does not apply to bookings",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "429": {
              description: "Rate limited",
              content: { "application/json": { schema: RateLimitErrorSchema } },
            },
            "500": {
              description: "Internal error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "503": limiterUnavailable("Stripe or snapshot unavailable"),
          },
        },
      },
      "/payments/intent": {
        post: {
          operationId: "createBookingPaymentIntent",
          summary: "Create a PaymentIntent for a reserved slot",
          description:
            "Authorizes the reservationToken, inserts a pending_payment booking, then creates a platform PaymentIntent (no Stripe calls inside a DB transaction). Token or user mismatches return 404.",
          tags: ["Payments"],
          security: [],
          requestParams: { header: IdempotencyKeyHeaderSchema },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: CreatePaymentIntentRequestSchema },
            },
          },
          responses: {
            "201": {
              description: "PaymentIntent created",
              content: {
                "application/json": {
                  schema: CreatePaymentIntentResponseSchema,
                },
              },
            },
            "403": {
              description: "Bot detected",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Member cannot book (deletion scheduled or banned)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "500": {
              description: "Intent write failed",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdPublicWithNotFound,
            "503": limiterUnavailable("Stripe or snapshot unavailable"),
            "422": {
              description: "Invalid reservationId or reservationToken",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/payments/{bookingPaymentId}/refund": {
        post: {
          operationId: "refundBookingPayment",
          summary: "Refund a booking payment (full or partial)",
          description:
            "Creates a Stripe refund then, when a transfer exists, a transfer reversal. Expert `billing:refund` on the owning org, or staff `admin_payouts:refund`. A clinic clinician (team member) may refund only bookings where they are the expert (`EXPERT_MISMATCH` otherwise).",
          tags: ["Payments"],
          requestParams: {
            path: z.object({ bookingPaymentId: z.string().uuid() }),
            header: IdempotencyKeyHeaderSchema,
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: RefundBookingPaymentRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Refund accepted",
              content: {
                "application/json": {
                  schema: RefundBookingPaymentResponseSchema,
                },
              },
            },
            ...stdRefundErrors,
          },
        },
      },
      "/payouts": {
        get: {
          operationId: "listPayouts",
          summary: "List payout ledger rows",
          description:
            "Experts see their active org only (`orgId` must match or is implied). A clinic clinician (team member) sees only payouts for bookings where they are the expert. Staff with `admin_payouts:read` may filter by org. A clinician without an expert profile in the clinic gets 403 `missing-expert-profile`.",
          tags: ["Payouts"],
          requestParams: {
            query: ListPayoutsQuerySchema,
          },
          responses: {
            "200": {
              description: "Payout list",
              content: {
                "application/json": { schema: ListPayoutsResponseSchema },
              },
            },
            ...stdWithNotFound,
            "403": {
              description: "Missing payouts:view_own or admin_payouts:read",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/admin/clinics": {
        get: {
          operationId: "listClinicVerifications",
          summary: "List the staff clinic verification queue",
          description:
            "Staff-only (`applications:review`). One page (25 rows) of the filings of a clinic's legal name and NIF: `pending` first, oldest first (they wait on staff), then `needs_changes` (they wait on the clinic). `verified` says an earlier filing of the same clinic is already approved. `total`, `page` and `pages` say where the page sits; a `page` past the end returns the last page. Each read is audited as clinic_verification.listed with the reader, the page, the number of rows and how the read was authenticated, never the names.",
          tags: ["Admin"],
          requestParams: { query: StaffQueueQuerySchema },
          responses: {
            "200": {
              description: "Clinic verification queue",
              content: {
                "application/json": { schema: AdminClinicQueueResponseSchema },
              },
            },
            ...stdStaffReview,
          },
        },
      },
      "/admin/clinics/{verificationId}": {
        get: {
          operationId: "getClinicVerification",
          summary: "Get one clinic filing for review",
          description:
            "Staff-only (`applications:review`). The filing (legal name, NIF), the clinic's public profile and billing address, its owner's name, how many people it has, and its earlier filings. Each read is audited as clinic_verification.opened with the reader.",
          tags: ["Admin"],
          requestParams: {
            path: z.object({ verificationId: z.string().uuid() }),
          },
          responses: {
            "200": {
              description: "Clinic filing",
              content: {
                "application/json": { schema: AdminClinicReviewResponseSchema },
              },
            },
            ...stdStaffReview,
            "404": {
              description: "VERIFICATION_NOT_FOUND",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/admin/clinics/{verificationId}/decision": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "decideClinicVerification",
          summary: "Decide a pending clinic filing",
          description:
            "Staff-only (`applications:review`, a signed-in session that started in the last 12 hours, 403 STEP_UP_REQUIRED otherwise; an API key or a JWT cannot decide). `approve` needs both checks (legal entity and NIF found in the public register) and is the clinic's verification record. `needs_changes` and `reject` need a reason the clinic reads; after `needs_changes` the clinic files again. `submittedAt` is the filing staff reviewed: a refile since then answers 409 VERIFICATION_CHANGED. 409 VERIFICATION_ALREADY_DECIDED when the filing is not pending. 403 SELF_REVIEW for a member of that clinic. A clinic already verified under an earlier filing stays verified. Each decision queues a notice (clinic.verified, clinic.needs_changes or clinic.rejected) in the same transaction: the clinic's owner and admins get an email with the reason and an inbox notice. Audited as clinic_verification.approved, .changes_requested or .rejected.",
          tags: ["Admin"],
          requestParams: {
            path: z.object({ verificationId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ClinicDecisionRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Decision recorded",
              content: {
                "application/json": { schema: ClinicDecisionResponseSchema },
              },
            },
            ...stdStaffReview,
            "404": {
              description: "VERIFICATION_NOT_FOUND",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "VERIFICATION_ALREADY_DECIDED or VERIFICATION_CHANGED",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/admin/partners": {
        get: {
          operationId: "listPartnerReviews",
          summary: "List the staff licence review queue",
          description:
            "Staff-only (`applications:review`). One page (25 rows) of open applications (`pending`, `needs_changes`) plus `active` profiles with no approved application (`needs_verification`): the licences that wait on staff (`pending`) first, oldest first, then the rest, oldest first. `total`, `page` and `pages` say where the page sits; a `page` past the end returns the last page. Each read is audited as partner_application.listed with the reader, the page, the number of rows and how the read was authenticated, never the names.",
          tags: ["Admin"],
          requestParams: { query: StaffQueueQuerySchema },
          responses: {
            "200": {
              description: "Licence review queue",
              content: {
                "application/json": {
                  schema: AdminPartnerQueueResponseSchema,
                },
              },
            },
            ...stdStaffReview,
          },
        },
      },
      "/admin/partners/{expertProfileId}": {
        get: {
          operationId: "getPartnerReview",
          summary: "Get one profile's licence review",
          description:
            "Staff-only (`applications:review`). Returns the latest application snapshot, or null when the expert never filed. Each read is audited as partner_application.opened with the reader; the record holds the review state, never the licence or regulator number.",
          tags: ["Admin"],
          requestParams: {
            path: z.object({ expertProfileId: z.string().uuid() }),
          },
          responses: {
            "200": {
              description: "Licence review",
              content: {
                "application/json": {
                  schema: AdminPartnerReviewResponseSchema,
                },
              },
            },
            ...stdStaffReview,
          },
        },
      },
      "/admin/partners/{expertProfileId}/decision": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "decidePartnerReview",
          summary: "Decide an open licence application",
          description:
            "Staff-only (`applications:review`, a signed-in session that started in the last 12 hours, 403 STEP_UP_REQUIRED otherwise; an API key or a JWT cannot decide). `approve` needs every checklist item and is the licence verification record: an `approved` profile becomes `active`, an `active` profile stays active. `needs_changes` and `reject` need a reason and leave the profile status alone. The expert gets an email on each decision.",
          tags: ["Admin"],
          requestParams: {
            path: z.object({ expertProfileId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: LicenceDecisionRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Decision recorded",
              content: {
                "application/json": { schema: LicenceDecisionResponseSchema },
              },
            },
            ...stdErrors,
            "403": {
              description:
                "Missing applications:review, SELF_REVIEW when staff decide their own application, or STEP_UP_REQUIRED when the session started more than 12 hours ago or the request used an API key",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "APPLICATION_NOT_FOUND",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "APPLICATION_ALREADY_DECIDED, or APPLICATION_CHANGED when the expert refiled after staff loaded it",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/payouts/{id}/approve": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "approvePayout",
          summary: "Approve an approval_required payout",
          description:
            "Staff-only (`platform_admin` or `staff_finance`) with `admin_payouts:approve`. Refused with 409 DISPUTE_OPEN while a dispute is open.",
          tags: ["Payouts"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: PayoutActionRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Payout approved",
              content: {
                "application/json": { schema: PayoutActionResponseSchema },
              },
            },
            ...stdWithPayoutMutation,
          },
        },
      },
      "/payouts/{id}/hold": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "holdPayout",
          summary: "Add a manual hold to a payout",
          tags: ["Payouts"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: PayoutActionRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Hold applied",
              content: {
                "application/json": { schema: PayoutActionResponseSchema },
              },
            },
            ...stdWithPayoutMutation,
          },
        },
      },
      "/payouts/{id}/release": {
        post: {
          security: [{ bearerAuth: [] }, { cookieAuth: [] }],
          operationId: "releasePayoutHold",
          summary: "Remove a manual hold from a payout",
          tags: ["Payouts"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: PayoutActionRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Hold released (or remaining dispute hold)",
              content: {
                "application/json": { schema: PayoutActionResponseSchema },
              },
            },
            ...stdWithPayoutMutation,
          },
        },
      },
      "/me/finance/summary": {
        get: {
          operationId: "getExpertFinanceSummary",
          summary: "Expert earnings summary and booking payout table",
          description:
            "Covers the active org. A clinic clinician (team member) sees only bookings where they are the expert.",
          tags: ["Finance"],
          responses: {
            "200": {
              description: "Summary cards plus per-booking rows",
              content: {
                "application/json": { schema: FinanceSummaryResponseSchema },
              },
            },
            ...stdErrors,
            "403": {
              description:
                "Missing payouts:view_own, or a clinic clinician without an expert profile there",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/bookings/hold/extend": {
        post: {
          operationId: "extendBookingHold",
          summary: "Give an active booking hold more time",
          description:
            "Authorizes reservationToken like /bookings/confirm. Moves expiresAt to now + 5 minutes, never past 60 minutes after the hold was created (WCAG 2.2.1: at least ten extensions). 404 for an unknown token or another user's hold, 409 HOLD_EXPIRED when the hold already ended or was paid, 409 HOLD_LIMIT_REACHED at the cap.",
          tags: ["Bookings"],
          security: [],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ExtendBookingHoldRequestSchema },
            },
          },
          responses: {
            ...stdPublicWithNotFound,
            "200": {
              description: "Hold extended",
              content: {
                "application/json": {
                  schema: ExtendBookingHoldResponseSchema,
                },
              },
            },
            "400": {
              description: "Invalid body",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "HOLD_EXPIRED or HOLD_LIMIT_REACHED",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "403": {
              description: "Bot detected",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/bookings/confirm": {
        post: {
          operationId: "confirmBookingPayment",
          summary: "Confirm a paid booking reservation",
          description:
            "Authorizes reservationToken like /payments/intent, retrieves the PaymentIntent from Stripe (send paymentIntentId, or checkoutSessionId on the Checkout Sessions path), and flips pending_payment → confirmed. First flip returns 201; retries return 200 with alreadyConfirmed. Mismatched intents return 409 PAYMENT_MISMATCH.",
          tags: ["Bookings"],
          security: [],
          requestParams: { header: IdempotencyKeyHeaderSchema },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ConfirmBookingRequestSchema },
            },
          },
          responses: {
            ...stdPublicWithNotFound,
            "201": {
              description: "Booking confirmed",
              content: {
                "application/json": { schema: ConfirmBookingResponseSchema },
              },
            },
            "200": {
              description: "Already confirmed",
              content: {
                "application/json": { schema: ConfirmBookingResponseSchema },
              },
            },
            "400": {
              description: "Missing reservationToken or invalid body",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "PAYMENT_MISMATCH (intent does not match the hold), PAYMENT_PENDING (Checkout Session path: the payment is still settling, e.g. MB WAY approval; retry or wait for the webhook), or PAYMENT_FAILED (the payment was declined or cancelled; the member can retry)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "403": {
              description: "Bot detected",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "503": limiterUnavailable("Stripe retrieve unavailable"),
            "500": {
              description: "Confirmation write failed",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/public/booking-links/{token}": {
        get: {
          operationId: "getPublicBookingLink",
          summary: "Resolve a private booking link",
          tags: ["Public"],
          security: [],
          requestParams: {
            path: z.object({ token: z.string() }),
          },
          responses: {
            "200": {
              description: "Usable booking link",
              content: {
                "application/json": {
                  schema: PublicBookingLinkResponseSchema,
                },
              },
            },
            ...stdPublicWithNotFound,
          },
        },
      },
      "/me": {
        get: {
          operationId: "getMe",
          summary: "Get the authenticated member profile and preferences",
          tags: ["Me"],
          responses: {
            "200": {
              description: "Member profile",
              content: { "application/json": { schema: MeProfileSchema } },
            },
            ...stdWithNotFound,
          },
        },
        patch: {
          operationId: "patchMe",
          summary: "Update the authenticated member profile",
          description:
            "Updates name, timezone, locale, and/or avatarUrl. At least one field is required. Avatar bytes stay on PUT /users/avatar.",
          tags: ["Me"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: PatchMeRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Updated profile",
              content: { "application/json": { schema: MeProfileSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/me/bookings": {
        get: {
          operationId: "listMeBookings",
          summary: "List the authenticated member's bookings",
          description:
            "Reads via withOrgContext(session.orgId) plus member_user_id. Expert and event-type joins run in the expert org.",
          tags: ["Me"],
          requestParams: { query: ListMeBookingsQuerySchema },
          responses: {
            "200": {
              description: "Upcoming or past bookings",
              content: {
                "application/json": { schema: ListMeBookingsResponseSchema },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/me/payments": {
        get: {
          operationId: "listMePayments",
          summary: "List the authenticated member's booking payments",
          description:
            "Joins booking_payments. receipt_url is served from cache or retrieved via @eleva/billing and then cached. charged=true lists only payments where money moved (paid, or paid and then refunded). Each payment names its session.",
          tags: ["Me"],
          requestParams: { query: ListMePaymentsQuerySchema },
          responses: {
            "200": {
              description: "Member payments",
              content: {
                "application/json": { schema: ListMePaymentsResponseSchema },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/me/phone/verify-start": {
        post: {
          operationId: "verifyPhoneStart",
          summary: "Start SMS phone verification",
          description:
            "Sends a 6-digit OTP (10-minute TTL, hashed) via Twilio EU. Rate-limited at the public 10/min cap to prevent SMS bombing. Does not return the code.",
          tags: ["Me"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: VerifyPhoneStartRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "OTP sent or phone already verified for this user",
              content: {
                "application/json": {
                  schema: VerifyPhoneStartResponseSchema,
                },
              },
            },
            ...stdErrors,
            "503": limiterUnavailable(),
          },
        },
      },
      "/me/phone/verify-confirm": {
        post: {
          operationId: "verifyPhoneConfirm",
          summary: "Confirm SMS phone verification",
          description:
            "Checks the hashed OTP, writes auth.user.phone_e164 + phone_verified_at, and emits phone.verified. SMS reminders stay off until this succeeds.",
          tags: ["Me"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: VerifyPhoneConfirmRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Phone verified",
              content: {
                "application/json": {
                  schema: VerifyPhoneConfirmResponseSchema,
                },
              },
            },
            "409": {
              description: "Phone already verified on another account",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/webhooks/twilio/status": {
        post: {
          operationId: "twilioStatusWebhook",
          summary: "Twilio SMS StatusCallback",
          description:
            "Validates X-Twilio-Signature against API_URL origin + path + the raw query string (never re-encoded). Marks the sms notification_deliveries row sent or failed.",
          tags: ["Webhooks"],
          security: [],
          parameters: [
            {
              name: "deliveryId",
              in: "query",
              required: true,
              schema: { type: "string", format: "uuid" },
            },
            {
              name: "x-twilio-signature",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/x-www-form-urlencoded": {
                schema: z
                  .object({
                    MessageSid: z.string(),
                    MessageStatus: z.string(),
                    ErrorMessage: z.string().optional(),
                  })
                  .passthrough(),
              },
            },
          },
          responses: {
            "200": {
              description: "Callback accepted",
              content: {
                "application/json": {
                  schema: z.object({ ok: z.literal(true) }),
                },
              },
            },
            ...stdErrors,
            "401": {
              description: "Missing or invalid Twilio signature",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/webhooks/resend": {
        post: {
          operationId: "resendWebhook",
          summary: "Resend delivery-events webhook",
          description:
            "Verifies Svix headers (`svix-id`, `svix-timestamp`, `svix-signature`) against `RESEND_WEBHOOK_SECRET`. Handles `email.delivered`, `email.bounced`, and `email.complained`: updates `notification_deliveries` (matched by `tags.deliveryId` or `provider_id`) and upserts `email_suppressions` on permanent bounce or complaint. Soft/transient bounces update the delivery row only.",
          tags: ["Webhooks"],
          security: [],
          parameters: [
            {
              name: "svix-id",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "svix-timestamp",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "svix-signature",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z
                  .object({
                    type: z.string(),
                    created_at: z.string(),
                    data: z.record(z.string(), z.unknown()),
                  })
                  .passthrough(),
              },
            },
          },
          responses: {
            "200": {
              description: "Event accepted (handled or ignored)",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(true),
                    handled: z.boolean().optional(),
                  }),
                },
              },
            },
            ...stdErrors,
            "401": {
              description: "Missing or invalid Svix signature",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "500": {
              description:
                "Missing RESEND_WEBHOOK_SECRET or unexpected handler failure",
              content: {
                "application/json": {
                  schema: z.object({
                    ok: z.literal(false),
                    error: z.string(),
                  }),
                },
              },
            },
            "503": limiterUnavailable(),
          },
        },
      },
      "/sessions/{bookingId}/join": {
        post: {
          operationId: "joinSession",
          summary: "Mint a Daily meeting token for a session",
          description:
            "Assigned expert, booking member, or an active delegate can join with a session cookie or bearer token. A signed Eleva join grant (`grant`) joins as that role without a cookie or bearer token and ignores any session. Window is [start-15m, end+30m]. Token exp is min(now+2h, end+30m). Audit payload carries userId and roomName only. Never put a Daily meeting token in a URL.",
          tags: ["Sessions"],
          security: [{}, { bearerAuth: [] }, { cookieAuth: [] }],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          requestBody: {
            required: false,
            content: {
              "application/json": { schema: JoinSessionRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Meeting token minted",
              content: {
                "application/json": { schema: JoinSessionResponseSchema },
              },
            },
            "401": {
              description:
                "Missing session, or the join grant is invalid or for another schedule revision (INVALID_GRANT). A genuine grant past its end answers 410 SESSION_ENDED instead.",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "422": {
              description: "Request body failed validation (invalid_body)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "403": {
              description:
                "Not a participant (NOT_A_PARTICIPANT), or joining has not opened yet (SESSION_NOT_OPEN). SESSION_NOT_OPEN includes startsAt, opensAt, closesAt and the server time (now), so a waiting room can name the session time and count down on the server clock.",
              content: {
                "application/json": { schema: JoinSessionErrorSchema },
              },
            },
            "409": {
              description: "Daily room is not ready",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "410": {
              description:
                "SESSION_ENDED: joining has closed (30 minutes after the booked end), the session was completed, or the join grant is genuine but past its end. SESSION_NOT_ACTIVE: the session was cancelled or is otherwise not joinable.",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "503": limiterUnavailable(),
          },
        },
      },
      "/sessions/{bookingId}/participants": {
        post: {
          operationId: "addSessionParticipant",
          summary: "Delegate another user onto a session",
          description:
            "Assigned expert only. Raises Daily max_participants. Revoked rows can be re-activated.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: AddSessionParticipantRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Delegate added",
              content: {
                "application/json": {
                  schema: AddSessionParticipantResponseSchema,
                },
              },
            },
            "202": {
              description:
                "Delegate added; Daily room capacity is not yet synced",
              content: {
                "application/json": {
                  schema: AddSessionParticipantResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller is not the assigned expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "User is already an active participant",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "410": {
              description: "Session is not active",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/sessions/{bookingId}/participants/{userId}": {
        delete: {
          operationId: "removeSessionParticipant",
          summary: "Revoke a delegated participant",
          description:
            "Two-phase revoke: set revoked_at (join 403), then Daily eject+ban. Returns 202 when eject is pending retry.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
              userId: z.string().uuid(),
            }),
          },
          responses: {
            "200": {
              description: "Revoked and ejected",
              content: {
                "application/json": {
                  schema: RemoveSessionParticipantResponseSchema,
                },
              },
            },
            "202": {
              description: "Revoked; Daily eject will retry",
              content: {
                "application/json": {
                  schema: RemoveSessionParticipantResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller is not the assigned expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "410": {
              description: "Session is not active",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/sessions/{bookingId}/records": {
        get: {
          operationId: "listSessionRecords",
          summary: "List encrypted session records for a booking",
          description:
            "Assigned expert reads intake, in-call notes, live transcript, unpublished internal report, and AI draft for this booking. Member reads only published rows and never the internal report. Bodies are decrypted in the expert org.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Session records",
              content: {
                "application/json": {
                  schema: ListSessionRecordsResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller is not the assigned expert or member",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
        put: {
          operationId: "upsertSessionRecord",
          summary: "Save in-call notes, transcript, or internal report",
          description:
            "Assigned expert only. Upserts records.kind note|transcript|internal_report. Internal report stays unpublished (expert-only). Intake is copied from the booking form at confirm and is read-only. AI drafts are written only by POST /ai/session-report. A transcript needs the member's active ai_processing consent (403 AI_CONSENT_REQUIRED). Audit payload is kind + bookingId (no PHI).",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: UpsertSessionRecordRequestSchema,
              },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Saved record",
              content: {
                "application/json": {
                  schema: UpsertSessionRecordResponseSchema,
                },
              },
            },
            "403": {
              description:
                "Caller is not the assigned expert, or AI_CONSENT_REQUIRED for a transcript",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Intake is read-only",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "422": {
              description: "Request body failed validation",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/sessions/{bookingId}/records/{recordId}/publish": {
        post: {
          operationId: "publishSessionRecord",
          summary: "Publish a session report to the member",
          description:
            "Assigned expert who wrote the report only. The member can then read it under GET /me/reports. Audited as record.published.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
              recordId: z.string().uuid(),
            }),
          },
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "The report with its new publishedAt",
              content: {
                "application/json": {
                  schema: PublishSessionRecordResponseSchema,
                },
              },
            },
            "409": {
              description:
                "NOT_PUBLISHABLE: only kind report on a booking with a member account",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "403": {
              description: "Caller is not the assigned expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/sessions/{bookingId}/records/{recordId}/unpublish": {
        post: {
          operationId: "unpublishSessionRecord",
          summary: "Hide a published session report from the member",
          description:
            "Assigned expert who wrote the report only. Audited as record.unpublished.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
              recordId: z.string().uuid(),
            }),
          },
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "The report with its new publishedAt",
              content: {
                "application/json": {
                  schema: PublishSessionRecordResponseSchema,
                },
              },
            },
            "409": {
              description:
                "NOT_PUBLISHABLE: only kind report on a booking with a member account",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "403": {
              description: "Caller is not the assigned expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/records/templates": {
        get: {
          operationId: "listRecordTemplates",
          summary: "List the expert org's record templates and Eleva starters",
          description:
            "Requires events:manage in the active expert org. Returns non-archived org templates plus the Eleva starter set (structure only, en/pt/es). Templates are not PHI.",
          tags: ["Records"],
          requestParams: {
            query: z.object({ kind: RecordTemplateKindSchema.optional() }),
          },
          responses: {
            ...stdErrors,
            "200": {
              description: "Templates and starters",
              content: {
                "application/json": {
                  schema: ListRecordTemplatesResponseSchema,
                },
              },
            },
          },
        },
        post: {
          operationId: "createRecordTemplate",
          summary: "Create a record template",
          description:
            "Runs the template PHI scrubber (member identifiers, e-mails, phones, NIF/DNI/NIE, dates, sentences copied from the source record) before any write. With sourceBookingId (Save as template), filled placeholders are tokenised first and the scrubber checks that booking's member. Refuses with 422 PHI_DETECTED and the offending spans. Audited as record_template.created.",
          tags: ["Records"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: CreateRecordTemplateRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "201": {
              description: "Template created",
              content: { "application/json": { schema: RecordTemplateSchema } },
            },
            "422": {
              description:
                "Validation failed or the scrubber found member data",
              content: {
                "application/json": {
                  schema: z.union([RecordTemplatePhiErrorSchema, ErrorSchema]),
                },
              },
            },
          },
        },
      },
      "/records/templates/{templateId}": {
        patch: {
          operationId: "updateRecordTemplate",
          summary: "Edit a record template",
          description:
            "Same PHI scrubber as create. Bumps version. Audited as record_template.updated.",
          tags: ["Records"],
          requestParams: {
            path: z.object({ templateId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: UpdateRecordTemplateRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Template updated",
              content: { "application/json": { schema: RecordTemplateSchema } },
            },
            "422": {
              description:
                "Validation failed or the scrubber found member data",
              content: {
                "application/json": {
                  schema: z.union([RecordTemplatePhiErrorSchema, ErrorSchema]),
                },
              },
            },
          },
        },
        delete: {
          operationId: "archiveRecordTemplate",
          summary: "Archive a record template",
          description:
            "Soft-archives the template. Audited as record_template.archived.",
          tags: ["Records"],
          requestParams: {
            path: z.object({ templateId: z.string().uuid() }),
          },
          responses: {
            ...stdWithNotFound,
            "204": { description: "Archived" },
          },
        },
      },
      "/records/templates/{templateId}/apply": {
        post: {
          operationId: "applyRecordTemplate",
          summary: "Fill a template for one booking",
          description:
            "Assigned expert only. Fills {{member.firstName}}, {{session.date}} and {{expert.name}} for the booking and returns the text for the editor. Nothing is stored.",
          tags: ["Records"],
          requestParams: {
            path: z.object({ templateId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ApplyRecordTemplateRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Filled template",
              content: {
                "application/json": {
                  schema: ApplyRecordTemplateResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller is not the booking's assigned expert",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/teams/{teamId}": {
        get: {
          operationId: "getTeam",
          summary: "Get the clinic's profile and verification state",
          description:
            "Requires clinic:manage, and teamId must be the caller's active team org (403 TEAM_NOT_ACTIVE otherwise). Returns the public profile, the open verification filing (or the latest decided one) and whether a filing is approved. The clinic's public surface goes live only once verified.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Team summary",
              content: { "application/json": { schema: TeamSummarySchema } },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
        patch: {
          operationId: "updateTeam",
          summary: "Edit the clinic's public profile",
          description:
            "Requires clinic:manage in the active team org. Edits display name, description, website, country, billing address and specialties. The legal name and NIF are not here: they are filed with POST /teams/{teamId}/verification so a profile edit never changes the verified identity. Audited as team.updated.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: UpdateTeamProfileRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Updated team summary",
              content: { "application/json": { schema: TeamSummarySchema } },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/teams/{teamId}/verification": {
        post: {
          operationId: "fileTeamVerification",
          summary: "File the clinic's legal name and NIF for review",
          description:
            "Requires clinic:manage in the active team org. Creates a pending filing, or refiles the open one (pending or needs changes). Eleva staff check the legal entity and the NIF; a clinic already verified stays verified under its approved filing until staff decide. 422 INVALID_TAX_ID for a malformed NIF/VAT. 409 VERIFICATION_UNCHANGED while the open filing is pending and already holds these details: nothing is written, so the filing keeps its place in the staff queue. After needs changes, or after a rejection, the same details are accepted. Audited as clinic_verification.submitted.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: FileClinicVerificationRequestSchema,
              },
            },
          },
          responses: {
            ...stdWithNotFound,
            "201": {
              description: "Team summary with the filing",
              content: { "application/json": { schema: TeamSummarySchema } },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "VERIFICATION_LOCKED: the open filing changed while refiling. VERIFICATION_UNCHANGED: the open filing is pending and already holds these details.",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/teams/{teamId}/members": {
        get: {
          operationId: "listTeamMembers",
          summary: "List the clinic's members and pending invitations",
          description:
            "Requires members:manage, and teamId must be the caller's active team org (403 TEAM_NOT_ACTIVE otherwise). Returns every member with their role and how many services they have published in this clinic, the pending invitations (expired ones are flagged and can be sent again) and seats: billable is the members with at least one published service (what the clinic's plan charges for), cap is how many the plan includes (Starter 5, Growth 20; publishing answers 409 SEAT_LIMIT_REACHED beyond it).",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Members, invitations and seat count",
              content: {
                "application/json": { schema: TeamMembersResponseSchema },
              },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/teams/{teamId}/members/{memberId}": {
        delete: {
          operationId: "removeTeamMember",
          summary: "Remove someone from the clinic",
          description:
            "Requires members:manage in the active team org and a revocable credential. The person loses access to the clinic, their services in it are unpublished in the same transaction and they take no new booking there; the Stripe seat count is then synced. The owner and the admins may remove an admin. 409 CANNOT_REMOVE_OWNER, 409 CANNOT_REMOVE_SELF (to go yourself, POST /teams/{teamId}/leave), and 409 MEMBER_HAS_UPCOMING_SESSIONS while the member has sessions booked (upcomingSessions: they have to be done or cancelled first) or a slot someone is paying for right now (pendingBookings: try again in a few minutes). The removed person is told by email (clinic.member_removed), and their sessions that had the clinic open move to their default workspace. Audited as membership.removed.",
          tags: ["Teams"],
          requestParams: {
            path: z.object({
              teamId: z.string().uuid(),
              memberId: z.string().uuid(),
            }),
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Removed",
              content: {
                "application/json": { schema: RemoveTeamMemberResponseSchema },
              },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "CANNOT_REMOVE_OWNER, CANNOT_REMOVE_SELF or MEMBER_HAS_UPCOMING_SESSIONS (with upcomingSessions and pendingBookings)",
              content: {
                "application/json": { schema: TeamMemberErrorSchema },
              },
            },
          },
        },
        patch: {
          operationId: "changeTeamMemberRole",
          summary: "Make someone an admin, or an expert",
          description:
            "Requires members:manage in the active team org and a revocable credential. role admin lets the person manage the team, the clinic profile and billing; role member (shown as Expert) offers services and runs sessions. The owner and the admins may change any role but the owner's (409 CANNOT_CHANGE_OWNER) and their own (409 CANNOT_CHANGE_OWN_ROLE). 409 MEMBER_HAS_PRACTICE when making an admin of someone who practises in the clinic (publishedServices, upcomingSessions, pendingBookings): an admin's tools have no services, sessions or join page yet, so they stay an expert. The seat count does not change. changed false when the person already had that role. Audited as membership.role_changed.",
          tags: ["Teams"],
          requestParams: {
            path: z.object({
              teamId: z.string().uuid(),
              memberId: z.string().uuid(),
            }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ChangeTeamMemberRoleRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Role saved",
              content: {
                "application/json": {
                  schema: ChangeTeamMemberRoleResponseSchema,
                },
              },
            },
            "403": {
              description:
                "teamId is not the caller's active team org, or the caller no longer manages it (MANAGER_REQUIRED)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "CANNOT_CHANGE_OWNER, CANNOT_CHANGE_OWN_ROLE or MEMBER_HAS_PRACTICE (with publishedServices, upcomingSessions and pendingBookings)",
              content: {
                "application/json": { schema: TeamMemberErrorSchema },
              },
            },
          },
        },
      },
      "/teams/{teamId}/leave": {
        post: {
          operationId: "leaveTeam",
          summary: "Leave the clinic",
          description:
            "Any member of the clinic, for themself, with a revocable credential; teamId must be the caller's active team org. The caller loses access to the clinic, their services in it are unpublished in the same transaction, and the Stripe seat count is then synced. Their Eleva account and Space stay as they are. 409 OWNER_CANNOT_LEAVE: the owner stays with the clinic. 409 MEMBER_HAS_UPCOMING_SESSIONS while the caller has sessions booked in the clinic (upcomingSessions) or a slot someone is paying for right now (pendingBookings). The clinic's owner and admins are told by email and inbox (clinic.member_left), and the caller's sessions that had the clinic open move to their default workspace. Audited as membership.removed with left true.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Left",
              content: {
                "application/json": { schema: RemoveTeamMemberResponseSchema },
              },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "OWNER_CANNOT_LEAVE or MEMBER_HAS_UPCOMING_SESSIONS (with upcomingSessions and pendingBookings)",
              content: {
                "application/json": { schema: TeamMemberErrorSchema },
              },
            },
          },
        },
      },
      "/teams/{teamId}/billing": {
        get: {
          operationId: "getTeamBilling",
          summary: "The clinic's plan, seats, plans and invoices",
          description:
            "Requires billing:manage_org in the active team org (the owner and the admins); teamId must be the caller's active team org. Answers the clinic's newest subscription (null before the first; status incomplete while its first payment is pending), seats in use (experts with a published service) against what the current plan includes (Starter's 5 without a current plan), the two clinic plans as Stripe prices them (minor units per interval) and the last twelve Stripe invoices without drafts or voided ones. A new clinic starts with an unpaid Starter subscription (status incomplete) that is not a plan yet.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Billing summary",
              content: { "application/json": { schema: TeamBillingSchema } },
            },
            "403": {
              description:
                "Missing billing:manage_org, or teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/teams/{teamId}/billing/checkout": {
        post: {
          operationId: "startTeamBillingCheckout",
          summary: "Start Embedded Checkout for the clinic's first plan",
          description:
            "Requires billing:manage_org in the active team org and a revocable credential. Answers a Stripe Embedded Checkout session (mount its clientSecret with Stripe.js) for clinic_starter or clinic_growth, with automatic tax and the buyer's VAT number saved on the clinic's customer. Unpaid attempts without a card are cancelled first and every other open Checkout for a clinic plan is expired, so only one attempt can be paid. Stripe returns to the clinic's Billing page; the server builds that address and the request names none. The plan is active once Stripe confirms the first payment (webhook), not when Checkout closes. 409 SUBSCRIPTION_EXISTS while a plan is current (change it with POST /teams/{teamId}/billing/plan), 409 PAYMENT_PENDING while Stripe still processes a first payment, 409 PLAN_TOO_SMALL when more seats are in use than tier includes, 409 NO_STRIPE_CUSTOMER, 503 PLAN_NOT_FOUND when the plan is missing from Stripe. Audited as billing_checkout.session_created.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: TeamBillingCheckoutRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Checkout session",
              content: {
                "application/json": {
                  schema: TeamBillingCheckoutResponseSchema,
                },
              },
            },
            "403": {
              description:
                "Missing billing:manage_org, or teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "SUBSCRIPTION_EXISTS, PAYMENT_PENDING, PLAN_TOO_SMALL or NO_STRIPE_CUSTOMER",
              content: {
                "application/json": { schema: TeamBillingErrorSchema },
              },
            },
            "503": {
              description: "PLAN_NOT_FOUND: the plan is missing from Stripe",
              content: {
                "application/json": { schema: TeamBillingErrorSchema },
              },
            },
          },
        },
      },
      "/teams/{teamId}/billing/plan": {
        post: {
          operationId: "changeTeamPlan",
          summary: "Move the clinic to the other plan",
          description:
            "Requires billing:manage_org in the active team org and a revocable credential. Moves the clinic's current subscription to tier, the seat item included at the seats in use; Stripe prorates the difference by the day onto the next invoice and charges nothing now. The new plan shows here once Stripe's webhook arrives. 409 PLAN_TOO_SMALL when more seats are in use than tier includes (with seatsInUse and included; nothing changes), 409 PLAN_UNCHANGED, 409 NO_SUBSCRIPTION (start one with POST /teams/{teamId}/billing/checkout). Audited as billing_subscription.updated.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: ChangeTeamPlanRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Plan change sent to Stripe",
              content: {
                "application/json": { schema: ChangeTeamPlanResponseSchema },
              },
            },
            "403": {
              description:
                "Missing billing:manage_org, or teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "PLAN_TOO_SMALL, PLAN_UNCHANGED or NO_SUBSCRIPTION",
              content: {
                "application/json": { schema: TeamBillingErrorSchema },
              },
            },
            "503": {
              description: "PLAN_NOT_FOUND: the plan is missing from Stripe",
              content: {
                "application/json": { schema: TeamBillingErrorSchema },
              },
            },
          },
        },
      },
      "/teams/{teamId}/billing/portal": {
        post: {
          operationId: "openTeamBillingPortal",
          summary: "Open Stripe's billing portal for the clinic",
          description:
            "Requires billing:manage_org in the active team org and a revocable credential. Answers a short-lived Stripe customer portal link for the card, the billing details, invoices and cancelling; it returns to the clinic's Billing page. Plan changes are not made there: Stripe's portal cannot update a subscription with more than one item. 409 NO_STRIPE_CUSTOMER. Audited as billing_portal.session_minted.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Portal link",
              content: {
                "application/json": { schema: TeamBillingPortalResponseSchema },
              },
            },
            "403": {
              description:
                "Missing billing:manage_org, or teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "NO_STRIPE_CUSTOMER",
              content: {
                "application/json": { schema: TeamBillingErrorSchema },
              },
            },
          },
        },
      },
      "/teams/{teamId}/invitations": {
        post: {
          operationId: "inviteTeamMember",
          summary: "Invite someone to the clinic by email",
          description:
            "Requires members:manage in the active team org and a revocable credential. Creates an invitation valid for 7 days and emails its link, naming the clinic and who invites; the invited person accepts or declines it from their Eleva account. Role is admin (manages the clinic) or member (an expert working in it); the owner and the admins may invite an admin, and ownership is never invited. Sending to an address that already has a pending invitation renews it (200, resent true) and emails the same link again. A clinic emails one address at most once in eight hours, also after a withdrawal (429 INVITATION_RECENTLY_SENT with retryAfterSeconds and a Retry-After header), invites at most 50 different addresses in 24 hours (429 INVITATION_DAILY_LIMIT), and cannot invite an address that declined its invitation until 30 days after that invitation would have expired (409 INVITATION_DECLINED). emailSent false means the invitation exists but no email left (the address is suppressed, or the mail provider failed): call again after the eight hours. 409 ALREADY_MEMBER, 409 MEMBER_LIMIT_REACHED (200 people including pending invitations). Audited as invitation.invited.",
          tags: ["Teams"],
          requestParams: { path: z.object({ teamId: z.string().uuid() }) },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: InviteTeamMemberRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Pending invitation renewed and sent again",
              content: {
                "application/json": { schema: InviteTeamMemberResponseSchema },
              },
            },
            "201": {
              description: "Invitation created",
              content: {
                "application/json": { schema: InviteTeamMemberResponseSchema },
              },
            },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description:
                "ALREADY_MEMBER, MEMBER_LIMIT_REACHED, or INVITATION_DECLINED (this person declined the clinic's invitation; the clinic can invite them again 30 days after that invitation would have expired)",
              content: {
                "application/json": { schema: TeamMemberErrorSchema },
              },
            },
            "429": {
              description:
                "INVITATION_RECENTLY_SENT (this address was emailed less than eight hours ago; Retry-After says when), INVITATION_DAILY_LIMIT (the clinic invited 50 different addresses in the last 24 hours), or the caller's own request rate limit",
              content: {
                "application/json": {
                  schema: z.union([
                    TeamMemberErrorSchema,
                    RateLimitErrorSchema,
                  ]),
                },
              },
            },
          },
        },
      },
      "/teams/{teamId}/invitations/{invitationId}": {
        delete: {
          operationId: "cancelTeamInvitation",
          summary: "Withdraw a pending invitation",
          description:
            "Requires members:manage in the active team org and a revocable credential. The invitation's link stops working. 404 INVITATION_NOT_FOUND when it is not pending in this clinic (already answered, withdrawn or unknown). Audited as invitation.revoked.",
          tags: ["Teams"],
          requestParams: {
            path: z.object({
              teamId: z.string().uuid(),
              invitationId: z.string().uuid(),
            }),
          },
          responses: {
            ...stdWithNotFound,
            "204": { description: "Withdrawn" },
            "403": {
              description: "teamId is not the caller's active team org",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/crm/contacts": {
        get: {
          operationId: "listCrmContacts",
          summary: "List the expert's CRM contacts",
          description:
            "Requires events:manage and an expert profile in the active org. Returns the caller's manual leads, then members who booked the caller (session stats from bookings) with their stage and tags. Members without a CRM row show as active; guests are read-only (id null). Lead email/phone are decrypted in the expert org.",
          tags: ["CRM"],
          requestParams: { query: ListCrmContactsQuerySchema },
          responses: {
            ...stdErrors,
            "200": {
              description: "Contacts",
              content: {
                "application/json": { schema: ListCrmContactsResponseSchema },
              },
            },
            "403": {
              description: "Caller has no expert profile in this org",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
        post: {
          operationId: "createCrmContact",
          summary: "Create a lead or a member's CRM row",
          description:
            "With memberUserId: upserts the CRM row for a member who booked the caller (404 MEMBER_NOT_FOUND otherwise). With name: creates a manual lead; email and phone are encrypted with the org key. Audited as crm_contact.created or crm_contact.updated.",
          tags: ["CRM"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: CreateCrmContactRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "201": {
              description: "Contact",
              content: { "application/json": { schema: CrmContactSchema } },
            },
          },
        },
      },
      "/crm/contacts/{contactId}": {
        patch: {
          operationId: "updateCrmContact",
          summary: "Change a contact's stage, tags or lead details",
          description:
            "Stage and tags for any visible contact. Name, email and phone only for leads (409 NOT_A_LEAD for members, whose identity comes from bookings). A stage change is audited as crm_contact.status_changed, anything else as crm_contact.updated.",
          tags: ["CRM"],
          requestParams: {
            path: z.object({ contactId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: UpdateCrmContactRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Contact",
              content: { "application/json": { schema: CrmContactSchema } },
            },
            "409": {
              description: "Identity fields sent for a member contact",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/crm/follow-ups": {
        get: {
          operationId: "listCrmFollowUps",
          summary: "List the caller's follow-ups",
          description:
            "Open follow-ups by default, soonest due first. Notes are decrypted in the expert org. Only the author sees a follow-up.",
          tags: ["CRM"],
          requestParams: { query: ListCrmFollowUpsQuerySchema },
          responses: {
            ...stdErrors,
            "200": {
              description: "Follow-ups",
              content: {
                "application/json": { schema: ListCrmFollowUpsResponseSchema },
              },
            },
          },
        },
        post: {
          operationId: "createCrmFollowUp",
          summary: "Schedule a follow-up on a contact",
          description:
            "The contact must exist (create a member's row first with POST /crm/contacts). The note is encrypted with the org key. Audited as crm_follow_up.created.",
          tags: ["CRM"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: CreateCrmFollowUpRequestSchema },
            },
          },
          responses: {
            ...stdWithNotFound,
            "201": {
              description: "Follow-up",
              content: { "application/json": { schema: CrmFollowUpSchema } },
            },
          },
        },
      },
      "/crm/follow-ups/{followUpId}/done": {
        post: {
          operationId: "completeCrmFollowUp",
          summary: "Mark a follow-up done",
          description:
            "Author only. Completing a done follow-up returns it unchanged. Audited as crm_follow_up.status_changed.",
          tags: ["CRM"],
          requestParams: {
            path: z.object({ followUpId: z.string().uuid() }),
          },
          requestBody: emptyRequestBody,
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Follow-up",
              content: { "application/json": { schema: CrmFollowUpSchema } },
            },
          },
        },
      },
      "/sessions/{bookingId}/documents": {
        get: {
          operationId: "listSessionDocuments",
          summary: "List session documents for a booking",
          description:
            "Assigned expert lists all non-deleted documents. Member lists only scope=shared. Filenames are decrypted in the expert org. Bytes stay in the private R2 bucket.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Session documents",
              content: {
                "application/json": {
                  schema: ListSessionDocumentsResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller is not the assigned expert or member",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
        post: {
          operationId: "completeSessionDocument",
          summary: "Verify a private upload and persist its metadata",
          description:
            "Assigned expert or booking member. Pathname must start with records/<expertOrgId>/<memberUserId>/<actorUserId>/. The API HEADs the private object and stores its key, MIME, and size — not client-supplied values. An object over 10 MB or of a disallowed type is deleted and answered 422 UPLOAD_REJECTED. Members always persist scope=shared. Audit payload is bookingId + scope (no filename).",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CompleteSessionDocumentRequestSchema,
              },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Persisted document metadata",
              content: {
                "application/json": {
                  schema: CompleteSessionDocumentResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller cannot upload, or member set expert_only",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "A document already exists at this pathname",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "422": {
              description: "Pathname, MIME, or size failed validation",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/sessions/{bookingId}/documents/upload-token": {
        post: {
          operationId: "mintSessionDocumentUploadToken",
          summary: "Presign a private document upload",
          description:
            "Returns a 5-minute presigned PUT into the private R2 bucket. The pathname must start with records/<expertOrgId>/<memberUserId>/<actorUserId>/; a random suffix is added. PUT the bytes to uploadUrl with the returned headers, then POST /sessions/{bookingId}/documents with the returned pathname. Not form-data.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({ bookingId: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateSessionDocumentUploadRequestSchema,
              },
            },
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Presigned upload",
              content: {
                "application/json": {
                  schema: CreateSessionDocumentUploadResponseSchema,
                },
              },
            },
            "422": {
              description: "Pathname, type or size rejected",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/sessions/{bookingId}/documents/{documentId}/url": {
        get: {
          operationId: "mintSessionDocumentUrl",
          summary: "Mint a short-lived download URL",
          description:
            "Assigned expert, or member when scope=shared. URL expires in 15 minutes and is audited. Private objects are only ever streamed through the API.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
              documentId: z.string().uuid(),
            }),
          },
          responses: {
            ...stdWithNotFound,
            "200": {
              description: "Signed download URL",
              content: {
                "application/json": {
                  schema: SessionDocumentUrlResponseSchema,
                },
              },
            },
            "403": {
              description: "Caller cannot read this document",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/sessions/{bookingId}/documents/{documentId}": {
        delete: {
          operationId: "deleteSessionDocument",
          summary: "Delete a session document",
          description:
            "Uploader only (D-11). Soft-deletes the row after deleting the private object. An object that is already gone counts as deleted.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
              documentId: z.string().uuid(),
            }),
          },
          responses: {
            ...stdWithNotFound,
            "204": {
              description: "Deleted",
            },
            "403": {
              description: "Caller is not the uploader",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/sessions/{bookingId}/documents/{documentId}/download": {
        get: {
          operationId: "downloadSessionDocument",
          summary: "Stream a session document with a short-lived grant",
          security: [],
          description:
            "Grant from GET .../url. Expires in 15 minutes. Rate-limited at RATE_LIMITS.public.",
          tags: ["Sessions"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
              documentId: z.string().uuid(),
            }),
            query: z.object({ g: z.string().min(1) }),
          },
          responses: {
            "200": {
              description: "Private document bytes",
              content: {
                "application/pdf": { schema: z.any() },
                "image/jpeg": { schema: z.any() },
                "image/png": { schema: z.any() },
                "image/webp": { schema: z.any() },
              },
            },
            "410": {
              description: "Grant missing or expired",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
            "503": limiterUnavailable(),
          },
        },
      },
      "/webhooks/daily": {
        post: {
          operationId: "dailyWebhook",
          summary: "Daily webhook receiver",
          description:
            "HMAC of timestamp.body. Idempotent by event id and ordered by event_ts. Applies meeting.started/ended and participant.joined/left. Recording off.",
          tags: ["Webhooks"],
          security: [],
          parameters: [
            {
              name: "x-webhook-timestamp",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
            {
              name: "x-webhook-signature",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: z.object({}).passthrough(),
              },
            },
          },
          responses: {
            "200": {
              description: "Event accepted (processed, duplicate, or ignored)",
              content: {
                "application/json": { schema: DailyWebhookResponseSchema },
              },
            },
            "401": {
              description: "Missing or invalid HMAC",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "500": {
              description: "Retryable handler failure",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "503": limiterUnavailable(),
          },
        },
      },
      "/me/notification-preferences": {
        put: {
          operationId: "putMeNotificationPreferences",
          summary: "Upsert the authenticated member's notification preferences",
          description:
            "Upserts channel/category enabled flags. quietHoursStart and quietHoursEnd must both be set or both be null. Each channel/category pair must be unique. Timezone and quiet hours apply to every preference row for the member.",
          tags: ["Me"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: PutNotificationPreferencesRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Updated preferences",
              content: {
                "application/json": {
                  schema: MeNotificationPreferencesResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/me/reports": {
        get: {
          operationId: "listMeReports",
          summary: "List session reports experts have published to me",
          description:
            "Published kind=report records across the member's bookings, newest first, decrypted per expert org. Internal reports, notes and transcripts are never returned.",
          tags: ["Me"],
          responses: {
            "200": {
              description: "Published session reports",
              content: {
                "application/json": { schema: ListMeReportsResponseSchema },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/me/consents": {
        get: {
          operationId: "listMeConsents",
          summary: "List consent status for every kind",
          tags: ["Me"],
          responses: {
            "200": {
              description: "Consent kinds with version and timestamps",
              content: {
                "application/json": { schema: ListMeConsentsResponseSchema },
              },
            },
            ...stdErrors,
          },
        },
        put: {
          operationId: "putMeConsent",
          summary: "Grant or withdraw one consent kind",
          description:
            "Marketing and ai_processing withdraw immediately. health_data_processing returns 409 while a confirmed future booking exists.",
          tags: ["Me"],
          requestBody: {
            required: true,
            content: {
              "application/json": { schema: PutMeConsentRequestSchema },
            },
          },
          responses: {
            "200": {
              description: "Updated consents",
              content: {
                "application/json": { schema: ListMeConsentsResponseSchema },
              },
            },
            "409": {
              description: "health_data_processing still required",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/me/record-access-optouts": {
        get: {
          operationId: "listMeRecordAccessOptouts",
          summary: "List clinic record-sharing opt-outs for the member",
          description:
            "Returns team clinics where the member has booked, with whether the clinic has shared records enabled and whether the member opted out (D-11).",
          tags: ["Me"],
          responses: {
            "200": {
              description: "Clinic choices",
              content: {
                "application/json": {
                  schema: ListMeRecordAccessOptoutsResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
        put: {
          operationId: "putMeRecordAccessOptout",
          summary: "Opt out or back in to clinic shared session records",
          tags: ["Me"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: PutMeRecordAccessOptoutRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Updated choices",
              content: {
                "application/json": {
                  schema: ListMeRecordAccessOptoutsResponseSchema,
                },
              },
            },
            "403": {
              description: "Not eligible for this clinic org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/me/bookings/{id}/cancellation-quote": {
        get: {
          operationId: "getMeBookingCancellationQuote",
          summary: "Preview the refund for cancelling a member booking now",
          description:
            "Applies the cancellation policy snapshotted on the booking (flexible, moderate or strict, plus the 24h-after-booking grace period). Returns the refund percent and amount, when the full-refund window ends, and when the refund next drops. Returns the same numbers POST /cancel would apply at this instant.",
          tags: ["Me"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          responses: {
            "200": {
              description: "Cancellation quote",
              content: {
                "application/json": { schema: CancellationQuoteSchema },
              },
            },
            "409": {
              description: "Session already started or invalid status",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/me/bookings/{id}/cancel": {
        post: {
          operationId: "cancelMeBooking",
          summary: "Cancel a confirmed member booking",
          description:
            "Allowed until the session starts. Refunds per the booking's cancellation policy snapshot: records refund_due_cents on the payment and, when above 0, marks it refund_pending for the cancellation-refund sweep. Returns the applied quote. Releases the slot. Needs the member's session or an API key; short-lived tokens are refused.",
          tags: ["Me"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Booking cancelled",
              content: {
                "application/json": { schema: CancelMeBookingResponseSchema },
              },
            },
            "409": {
              description: "Too late or invalid status",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/me/bookings/{id}/reschedule": {
        post: {
          operationId: "rescheduleMeBooking",
          summary: "Reschedule a confirmed member booking",
          description:
            "Allowed only while cancelling would still refund in full under the booking's cancellation policy (and within the service reschedule window, if set). Moves times, releases the old slot, and sends ICS via existing helpers.",
          tags: ["Me"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: RescheduleMeBookingRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Booking rescheduled",
              content: {
                "application/json": {
                  schema: RescheduleMeBookingResponseSchema,
                },
              },
            },
            "409": {
              description: "Too late, invalid status, or slot taken",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/privacy/dsar": {
        post: {
          operationId: "createDsarRequest",
          summary: "Request a member data export",
          description:
            "Creates a pending DSAR and kicks off a private-bucket zip export via QStash. The signed download URL is only returned on GET when status is ready.",
          tags: ["Privacy"],
          requestBody: emptyRequestBody,
          responses: {
            "201": {
              description: "Export requested",
              content: {
                "application/json": {
                  schema: CreateDsarRequestResponseSchema,
                },
              },
            },
            "200": {
              description: "Existing pending export reused",
              content: {
                "application/json": {
                  schema: CreateDsarRequestResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/privacy/dsar/{id}": {
        get: {
          operationId: "getDsarRequest",
          summary: "Get DSAR export status",
          description:
            "downloadUrl is included only when status is ready and the 24h signed URL has not expired.",
          tags: ["Privacy"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          responses: {
            "200": {
              description: "DSAR status",
              content: {
                "application/json": {
                  schema: DsarRequestStatusResponseSchema,
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/privacy/delete-account": {
        post: {
          operationId: "deleteAccount",
          summary: "Schedule member account deletion",
          description:
            "Marks deletion_scheduled_at, cancels future bookings, and flags succeeded payments refund_pending. Stripe refunds are not executed here. 14-day grace.",
          tags: ["Privacy"],
          requestBody: emptyRequestBody,
          responses: {
            "201": {
              description: "Deletion scheduled",
              content: {
                "application/json": { schema: DeleteAccountResponseSchema },
              },
            },
            "409": {
              description: "Deletion already scheduled",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/privacy/cancel-deletion": {
        post: {
          operationId: "cancelAccountDeletion",
          summary: "Cancel a pending account deletion",
          description:
            "Clears deletion_scheduled_at so the member can book again.",
          tags: ["Privacy"],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Deletion cancelled",
              content: {
                "application/json": { schema: CancelDeletionResponseSchema },
              },
            },
            "409": {
              description: "No pending deletion",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/accounting/disconnect": {
        post: {
          operationId: "disconnectAccountingProvider",
          summary: "Disconnect the expert invoicing provider",
          description:
            "Deletes the expert's stored invoicing credentials and returns invoicing setup to not_started so a provider or manual invoicing must be chosen again. Issued documents and invoice rows are untouched. Returns disconnected=false when no provider is set.",
          tags: ["Accounting"],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Disconnect outcome",
              content: {
                "application/json": {
                  schema: DisconnectAccountingResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing expert:invoicing_manage or BotID blocked",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/accounting/connect/{provider}": {
        post: {
          operationId: "connectAccountingProvider",
          summary: "Start invoicing provider OAuth",
          description:
            "Returns the TOConline or Moloni authorization URL. Uses the proven simplified Authorization Code flow (no PKCE). The callback state is a one-time nonce bound to the expert session.",
          tags: ["Accounting"],
          requestParams: {
            path: z.object({
              provider: z.enum(["toconline", "moloni"]),
            }),
          },
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Authorization URL",
              content: {
                "application/json": {
                  schema: ConnectAccountingResponseSchema,
                },
              },
            },
            "403": {
              description: "Provider flag disabled or BotID blocked",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "502": {
              description:
                "Provider URL generation failed or retryable adapter error",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "503": {
              description: "Fatal adapter failure",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/accounting/reconciliation": {
        get: {
          operationId: "getAccountingReconciliation",
          summary: "Read Stripe vs expert invoice reconciliation",
          description:
            "Staff-only. Returns the latest monthly run, or a specific Lisbon calendar month. Compares booking payments to expert_invoices. Does not POST TOConline sales documents. Tier 1 platform-fee comparison is skipped until 07.1.",
          tags: ["Accounting"],
          requestParams: {
            query: GetAccountingReconciliationQuerySchema,
          },
          responses: {
            "200": {
              description: "Reconciliation run",
              content: {
                "application/json": {
                  schema: GetAccountingReconciliationResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing accounting:reconcile",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/invoicing/platform-fee": {
        get: {
          operationId: "listPlatformFeeInvoices",
          summary: "List Eleva → expert platform-fee invoices",
          description:
            "Staff read of Tier 1 platform-fee invoice rows for a Lisbon calendar month. Does not POST TOConline v1 sales documents and does not Comunicar série. Live issuance stays closed.",
          tags: ["Invoicing"],
          requestParams: {
            query: ListPlatformFeeInvoicesQuerySchema,
          },
          responses: {
            "200": {
              description: "Platform-fee invoice list",
              content: {
                "application/json": {
                  schema: ListPlatformFeeInvoicesResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing accounting:reconcile",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
        post: {
          operationId: "issuePlatformFeeInvoice",
          summary: "Record a closed-gate platform-fee invoice",
          description:
            "Staff/agent replay of issuePlatformFeeInvoice. Classifies IVA conservatively, may GET tax lookups, and records blocked, skipped, or retryable pending. On a new row it also inserts a domain_events_outbox event (invoice.blocked | invoice.skipped | invoice.pending) for Phase 8 notifications. Never POSTs /api/v1/commercial_sales_documents, never Comunica série, and never emits invoice.issued or invoice.failed.",
          tags: ["Invoicing"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: IssuePlatformFeeInvoiceRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description:
                "Closed-gate invoice outcome plus the outbox event ref when a row was written",
              content: {
                "application/json": {
                  schema: IssuePlatformFeeInvoiceResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing accounting:reconcile",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/invoicing/platform-fee/{id}/retry": {
        post: {
          operationId: "retryPlatformFeeInvoice",
          summary: "Retry one platform-fee invoice row",
          description:
            "Staff replay of a pending, failed, blocked, skipped, or dead-lettered platform-fee row. Resets it to pending under an audited compare-and-set, then re-runs closed-gate classification; restores the prior state if nothing was recorded. Issued, credited, and D-09 legacy rows are final. Never POSTs /api/v1/commercial_sales_documents and never Comunica série.",
          tags: ["Invoicing"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
          },
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Closed-gate invoice outcome after the retry",
              content: {
                "application/json": {
                  schema: IssuePlatformFeeInvoiceResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing accounting:reconcile or flag disabled",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Row is final or changed during the retry",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/invoicing/expert": {
        get: {
          operationId: "listExpertInvoices",
          summary: "List expert → member invoices",
          description:
            "Returns the authenticated expert organization's Tier 2 invoices. Each invoice names its session (`session`: start time and the member's first name). Does not include member tax IDs. Automatic TOConline issuance stays closed until fiscal parameters are signed. A clinic clinician (team member) sees only invoices for bookings where they are the expert, and gets 403 `missing-expert-profile` without an expert profile in the clinic.",
          tags: ["Invoicing"],
          requestParams: {
            query: ListExpertInvoicesQuerySchema,
          },
          responses: {
            "200": {
              description: "Invoice list",
              content: {
                "application/json": {
                  schema: ListExpertInvoicesResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing expert:invoicing_manage",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/invoicing/expert/{bookingId}/retry": {
        post: {
          operationId: "retryExpertInvoice",
          summary: "Retry a failed expert invoice dispatch",
          description:
            "Re-runs closed-gate adapter dispatch for a failed invoice after an exclusive pending claim. Does not POST TOConline v1 sales documents. Manual invoices cannot be retried — use mark-manual. A clinic clinician (team member) may act only on bookings where they are the expert, and gets 403 `missing-expert-profile` without an expert profile in the clinic.",
          tags: ["Invoicing"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
            }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: ExpertInvoiceActionRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Updated invoice",
              content: {
                "application/json": {
                  schema: ExpertInvoiceActionResponseSchema,
                },
              },
            },
            "403": {
              description: "Flag disabled or BotID blocked",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Invoice is not retryable",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/invoicing/expert/{bookingId}/mark-manual": {
        post: {
          operationId: "markExpertInvoiceManual",
          summary: "Mark an expert invoice as issued manually",
          description:
            "Records that the expert issued a certified invoice to the member outside Eleva. Does not create a TOConline document. A clinic clinician (team member) may act only on bookings where they are the expert, and gets 403 `missing-expert-profile` without an expert profile in the clinic.",
          tags: ["Invoicing"],
          requestParams: {
            path: z.object({
              bookingId: z.string().uuid(),
            }),
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: ExpertInvoiceActionRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Updated invoice",
              content: {
                "application/json": {
                  schema: ExpertInvoiceActionResponseSchema,
                },
              },
            },
            "403": {
              description: "Flag disabled or BotID blocked",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "409": {
              description: "Invoice is already issued",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/invoicing/exports/saft": {
        get: {
          operationId: "exportSaft",
          summary: "Build a monthly CSV + SAF-T PT skeleton zip",
          description:
            "Uploads a private zip of the expert organization's invoices for the Lisbon calendar month. A clinic clinician (team member) gets only invoices for bookings where they are the expert. The XML is a ledger skeleton, not a certified AT file, and is not submitted or Comunicado. Does not POST TOConline sales documents. A clinician without an expert profile in the clinic gets 403 `missing-expert-profile`.",
          tags: ["Invoicing"],
          requestParams: {
            query: ExportSaftQuerySchema,
          },
          responses: {
            "200": {
              description: "Signed download metadata",
              content: {
                "application/json": {
                  schema: ExportSaftResponseSchema,
                },
              },
            },
            "403": {
              description: "Missing expert:invoicing_manage",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdErrors,
          },
        },
      },
      "/invoicing/exports/saft/file": {
        get: {
          operationId: "downloadSaftExport",
          summary: "Download a signed monthly SAF-T zip",
          description:
            "Streams the private zip created by exportSaft. Requires expert:invoicing_manage and a token bound to the active organization and the caller's scope: a clinic clinician's link opens only their own export, and a token used outside its scope returns 404.",
          tags: ["Invoicing"],
          requestParams: {
            query: ExportSaftFileQuerySchema,
          },
          responses: {
            "200": {
              description: "Zip attachment",
              content: {
                "application/zip": {
                  schema: z.string().meta({ format: "binary" }),
                },
              },
            },
            "403": {
              description: "Missing expert:invoicing_manage",
              content: { "application/json": { schema: ErrorSchema } },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/workflows/booking-reminder": {
        post: {
          operationId: "deliverBookingReminder",
          summary: "Send a scheduled booking reminder",
          description:
            "Internal QStash handler for T-24h and T-1h reminders. Re-checks that the booking is still confirmed or rescheduled and that startsAt still matches before sendNotification. Cancel does not delete the delayed message. Auth is WORKFLOWS_DRAIN_SECRET.",
          tags: ["Workflows"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: BookingReminderRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description:
                "Reminder processed or skipped after status re-check",
              content: {
                "application/json": {
                  schema: BookingReminderResponseSchema,
                },
              },
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "422": {
              description: "Validation error",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
            "429": {
              description: "Internal workflow rate limit exceeded",
              content: {
                "application/json": { schema: RateLimitErrorSchema },
              },
            },
            "500": {
              description: "Reminder delivery failed after status re-check",
              content: {
                "application/json": { schema: ErrorSchema },
              },
            },
          },
        },
      },
      "/notifications": {
        get: {
          operationId: "listInbox",
          summary: "List in-app inbox notifications",
          description:
            "Returns the current member's inbox rows for the active organization (RLS owner SELECT). Pass unread=true to filter unread. Always includes unreadCount.",
          tags: ["Notifications"],
          parameters: [
            {
              name: "unread",
              in: "query",
              required: false,
              schema: { type: "string", enum: ["true", "1", "false", "0"] },
            },
            {
              name: "limit",
              in: "query",
              required: false,
              schema: { type: "integer", minimum: 1, maximum: 100 },
            },
          ],
          responses: {
            "200": {
              description: "Inbox items and unread count",
              content: {
                "application/json": { schema: ListInboxResponseSchema },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/notifications/{id}/read": {
        post: {
          operationId: "markInboxRead",
          summary: "Mark one inbox notification as read",
          description:
            "Owner UPDATE via RLS. Idempotent when already read. Emits notification.updated.",
          tags: ["Notifications"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string", format: "uuid" },
            },
          ],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Notification marked read",
              content: {
                "application/json": { schema: MarkInboxReadResponseSchema },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/notifications/read-all": {
        post: {
          operationId: "markInboxReadAll",
          summary: "Mark all inbox notifications as read",
          description:
            "Owner UPDATE for every unread row belonging to the session user. Emits inbox.updated.",
          tags: ["Notifications"],
          requestBody: emptyRequestBody,
          responses: {
            "200": {
              description: "Unread rows marked read",
              content: {
                "application/json": { schema: MarkInboxReadAllResponseSchema },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/ai/session-report": {
        get: {
          operationId: "getSessionReportDraftStatus",
          summary: "AI session report draft status",
          tags: ["AI"],
          requestParams: {
            query: z.object({ bookingId: z.string().uuid() }),
          },
          responses: {
            "200": {
              description: "Latest ai_draft record for the booking (if any)",
              content: {
                "application/json": {
                  schema: SessionReportDraftStatusResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
        post: {
          operationId: "draftSessionReport",
          summary: "Generate an AI session report draft from typed notes",
          description:
            "Expert only. Requires ff.ai_reports_beta, member ai_processing consent, and zero-retention model on the allow-list. Never auto-publishes.",
          tags: ["AI"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: SessionReportDraftRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Encrypted unpublished ai_draft record",
              content: {
                "application/json": {
                  schema: SessionReportDraftResponseSchema,
                },
              },
            },
            ...stdErrors,
          },
        },
      },
      "/ai/editor": {
        post: {
          operationId: "editorAssist",
          summary: "Stream Plate editor writing assistance",
          description:
            "Expert-session only. Streams plain-text revisions for improve / shorten / fix_grammar / translate. Context `clinical` is rejected until Phase 10. Rate limit 30/hour/org. Logs tokens/latency only — never prompt content.",
          tags: ["AI"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: EditorAssistRequestSchema,
              },
            },
          },
          responses: {
            ...stdErrors,
            "200": {
              description: "UTF-8 text stream of the assisted draft",
              content: {
                "text/plain": {
                  schema: z.string(),
                },
              },
            },
            "403": {
              description:
                "Missing capability or clinical context rejected (Phase 10)",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "404": {
              description: "Expert profile or resource not found for this org",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "422": {
              description: "Validation error on request body",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "429": {
              description: "Editor AI rate limit (30/hour/org)",
              content: {
                "application/json": { schema: RateLimitErrorSchema },
              },
            },
            "503": {
              description:
                "AI_GATEWAY_MODEL_EDITOR missing or not on allow-list",
              content: { "application/json": { schema: ErrorSchema } },
            },
          },
        },
      },
      "/accounting/callback": {
        get: {
          operationId: "accountingOAuthCallback",
          summary: "Invoicing provider OAuth callback",
          description:
            "Browser redirect target after the expert authorizes TOConline. Verifies the signed state nonce bound to the session, exchanges the code, stores the encrypted credential, then 302-redirects to expert setup or onboarding with a status query. Requires the session cookie.",
          tags: ["Accounting"],
          security: [{ cookieAuth: [] }],
          requestParams: {
            query: z.object({
              code: z.string().optional(),
              state: z.string().optional(),
              error: z.string().optional(),
            }),
          },
          responses: {
            "302": {
              description:
                "Redirect to setup/onboarding (success or error query), or to login without a session",
            },
            "429": {
              description: "Rate limit exceeded",
              content: { "application/json": { schema: RateLimitErrorSchema } },
            },
          },
        },
      },
      "/accounting/status": {
        get: {
          operationId: "getAccountingStatus",
          summary: "Expert invoicing connection status",
          description:
            "Returns the expert's invoicing provider and setup status, and a live adapter probe when connected to a non-manual provider.",
          tags: ["Accounting"],
          responses: {
            "200": {
              description: "Current status",
              content: {
                "application/json": {
                  schema: z.object({
                    provider: z.string().nullable(),
                    setupStatus: z.string(),
                    adapterStatus: z
                      .object({ status: z.string() })
                      .catchall(z.unknown())
                      .nullable(),
                  }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/storage/upload": {
        post: {
          // Only the sealed upload token it was given, as a bearer token.
          security: [{ bearerAuth: [] }],
          operationId: "createStorageUpload",
          summary: "Presign a public upload",
          description:
            "Returns a 5-minute presigned PUT into the public R2 bucket. Auth is a short-lived upload token in Authorization: Bearer, minted for the signed-in user; the pathname must match an allowed upload policy and a random suffix is added. PUT the bytes to uploadUrl with the returned headers, then record url through the owning route (PUT /users/avatar or PATCH /expert/profile), which verifies size and type and deletes an object that breaks them.",
          tags: ["Users"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: CreateStorageUploadRequestSchema,
              },
            },
          },
          responses: {
            "200": {
              description: "Presigned upload",
              content: {
                "application/json": {
                  schema: CreateStorageUploadResponseSchema,
                },
              },
            },
            "401": {
              description: "Missing or invalid upload token",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "422": {
              description: "Pathname, type or size rejected",
              content: { "application/json": { schema: ErrorSchema } },
            },
            "429": {
              description: "Rate limit exceeded",
              content: { "application/json": { schema: RateLimitErrorSchema } },
            },
            "503": limiterUnavailable(),
          },
        },
      },
      "/privacy/dsar/{id}/file": {
        get: {
          operationId: "downloadDsarExport",
          summary: "Download a ready data export",
          description:
            "Streams the member's private DSAR zip. Requires the owner's session and a signed, unexpired link (exp + sig). Any mismatch returns 404.",
          tags: ["Privacy"],
          requestParams: {
            path: z.object({ id: z.string().uuid() }),
            query: z.object({ exp: z.string(), sig: z.string() }),
          },
          responses: {
            "200": {
              description: "Zip attachment",
              content: {
                "application/zip": {
                  schema: z.string().meta({ format: "binary" }),
                },
              },
            },
            ...stdWithNotFound,
          },
        },
      },
      "/cron/keep-alive": cronProbe({
        operationId: "cronKeepAlive",
        summary: "Database keep-alive probe",
        description:
          "Pings the main and audit databases. The run is reported as done when both answer, and as failed when one does not.",
      }),
      "/cron/booking-probes": cronProbe({
        operationId: "cronBookingProbes",
        summary: "Booking funnel synthetic probes",
        description:
          "Runs read-only probes against the public booking funnel and reports failures.",
      }),
      "/workflows/account-deletion-sweep": internalWorkflow({
        operationId: "sweepAccountDeletions",
        summary: "Complete due account deletions",
        description:
          "Finishes deletions past their grace period, cancelling open PaymentIntents first.",
      }),
      "/workflows/audit-outbox-drainer": internalWorkflow({
        operationId: "drainAuditOutbox",
        summary: "Ship audit outbox rows",
        description:
          "Moves audit_outbox rows to the append-only audit_events store, oldest first, until nothing is pending (up to 2,000 rows a run). Runs every six hours in the six-hourly tick. Each shipped payload carries occurredAt, the time the event was written.",
      }),
      "/workflows/check-upcoming-payouts": internalWorkflow({
        operationId: "checkUpcomingPayouts",
        summary: "Count payouts due in 48 hours",
        description: "Reports payouts scheduled within the next 48 hours.",
      }),
      "/workflows/domain-events-publisher": internalWorkflow({
        operationId: "publishDomainEvents",
        summary: "Publish pending domain events",
        description:
          "Delivers pending domain events to the default subscribers (guest activation, notifications).",
      }),
      "/workflows/dsar-export": internalWorkflow({
        operationId: "processDsarExport",
        summary: "Build a member data export",
        description:
          "Builds the DSAR zip into private storage. Returns 500 with dsar_export_in_progress while another run holds the job.",
        requestSchema: DsarExportWorkflowRequestSchema,
        requestRequired: true,
      }),
      "/workflows/invoicing-retry": internalWorkflow({
        operationId: "retryFailedInvoices",
        summary: "Retry failed expert invoices",
        description:
          "Re-dispatches failed expert invoices. The issuance gate stays closed, so retries record skipped/blocked and never post commercial documents.",
      }),
      "/workflows/process-expert-transfers": internalWorkflow({
        operationId: "processExpertTransfers",
        summary: "Run due expert transfers",
        description:
          "Processes pending cancellation refunds, retries failed transfer reversals, then transfers due payouts.",
      }),
      "/workflows/process-pending-payouts": internalWorkflow({
        operationId: "processPendingPayouts",
        summary: "Promote eligible pending payouts",
        description: "Promotes pending payouts whose eligibleAt has passed.",
      }),
      "/workflows/kek-rotation": internalWorkflow({
        operationId: "rotateKeks",
        summary: "Re-wrap org data keys under the current KEK",
        description:
          "On-demand ADR-020 KEK rotation. Re-wraps DEKs only, never ciphertext. Dry run unless apply is true; hasMore means call again.",
        requestSchema: KekRotationWorkflowRequestSchema,
      }),
      "/workflows/crm-follow-up-due": internalWorkflow({
        operationId: "notifyDueCrmFollowUps",
        summary: "Notify authors of due CRM follow-ups",
        description:
          "In-app digest of open follow-ups past dueAt, every six hours. One digest per author; payload is a count (no names or notes).",
      }),
      "/workflows/retention-sweep": internalWorkflow({
        operationId: "sweepRetention",
        summary: "Daily retention sweep",
        description:
          "Purges unpublished AI drafts (90d), expired session documents (private object then row), and notification delivery logs (1y). Batched; hasMore means the next run continues.",
      }),
      "/workflows/tick/{cadence}": (() => {
        const item = internalWorkflow({
          operationId: "runWorkflowTick",
          summary: "Run every job of one cadence",
          description:
            "One Vercel Cron schedule runs every job of the tick, every six hours: nothing is scheduled more often, so that the database can sleep between runs. Runs the jobs in parallel through their own handlers; a failing job never blocks the others and is reported in results. 500 when any job failed.",
        })
        return {
          ...item,
          post: {
            ...item.post!,
            requestParams: {
              path: z.object({
                cadence: z.enum(["six-hourly"]),
              }),
            },
            responses: {
              ...item.post!.responses,
              "200": {
                description: "Every job succeeded",
                content: { "application/json": { schema: TickResultSchema } },
              },
              "404": {
                description: "Unknown cadence",
                content: { "application/json": { schema: ErrorSchema } },
              },
              "500": {
                description: "At least one job failed",
                content: {
                  "application/json": {
                    schema: z.union([TickResultSchema, WorkflowFailureSchema]),
                  },
                },
              },
            },
          },
        }
      })(),
      "/workflows/slot-reservation-expiry": internalWorkflow({
        operationId: "expireSlotReservations",
        summary: "Expire lapsed slot holds",
        description:
          "Expires lapsed holds, cancelling still-cancelable PaymentIntents first and keeping holds whose payment can still settle.",
      }),
      "/workflows/seat-sync-sweep": internalWorkflow({
        operationId: "sweepPendingSeatSyncs",
        summary: "Finish clinic seat syncs left pending",
        description:
          "Recounts and syncs to Stripe the seat quantity of clinics whose last change (publish, unpublish, deleted service, removed member) was marked but never reached Stripe. Returns pending, synced and failed counts.",
      }),
      "/workflows/booking-request-expiry": internalWorkflow({
        operationId: "expireBookingRequests",
        summary: "Expire unanswered Request to book rows",
        description:
          "In the six-hourly tick: cancel awaiting_confirmation bookings past approval_deadline_at (24 hours or session start). Full refund and slot release. Does not create a session or guest login.",
      }),
      "/workflows/stripe-stuck-events": internalWorkflow({
        operationId: "detectStuckStripeEvents",
        summary: "Detect stuck Stripe webhook events",
        description:
          "Reports stripe_webhook_events rows stuck in received or processing past their threshold.",
      }),
      "/workflows/stripe-toconline-reconciliation": internalWorkflow({
        operationId: "reconcileStripeToconline",
        summary: "Monthly Stripe vs invoices reconciliation",
        description:
          "Compares Stripe booking payments with expert invoices for a Lisbon month (default: previous month). Never posts to TOConline.",
        requestSchema: ReconciliationWorkflowRequestSchema,
      }),
      "/workflows/video-room-sweep": internalWorkflow({
        operationId: "sweepMissingSessionRooms",
        summary: "Create missing and delete expired Daily session rooms",
        description:
          "Creates Daily rooms for confirmed or rescheduled online bookings that start within 2 hours and still have no room. Phone and in-person bookings are never included. Also deletes rooms whose join window (booked end + 30 min) closed over an hour ago; the room name stays on the session so late webhooks still map. Recording off.",
      }),
      "/workflows/video-eject-retry": internalWorkflow({
        operationId: "retryPendingSessionEjects",
        summary: "Retry Daily ejects for revoked delegates",
        description:
          "Ejects and bans revoked session participants that still have no ejected_at, then re-syncs Daily room capacity for scheduled and live rooms.",
      }),
      "/workflows/video-attendance-sweep": internalWorkflow({
        operationId: "sweepEndedSessionsWithoutAttendance",
        summary: "Close sessions whose join window has closed",
        description:
          "Sessions still scheduled, live, or room_unresolved with null attendance whose Eleva join window (endsAt + 30m) has closed are closed. Online sessions are finalized from participant history: ended when expert and member were in the room together, otherwise no_show. A phone or in-person session has no room to read: it closes as ended with no attendance, never as a no-show. The session of a cancelled booking closes as cancelled. The booking's own end time decides when a session is due. Every no-show is declared here, never by a webhook. Attendance only — no refund decision.",
      }),
      "/health": {
        get: {
          operationId: "healthCheck",
          summary: "Health check",
          tags: ["System"],
          security: [],
          responses: {
            "200": {
              description: "Service healthy",
              content: {
                "application/json": {
                  schema: z.object({ status: z.literal("ok") }),
                },
              },
            },
          },
        },
      },
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          description:
            "A session token, or a short-lived JWT from `/auth/token`. An API key is never sent here: use `x-api-key`.",
        },
        apiKeyAuth: {
          type: "apiKey",
          in: "header",
          name: "x-api-key",
          description:
            "An API key, for agents and services. Keys are issued by Eleva for now: no session can make one for itself. A key acts as the person who owns it, with what that person may do now, in the workspace named by the `x-eleva-org` header (a slug) or else their default one. Send it alone: a request with a key and a cookie or bearer token is refused (400 AMBIGUOUS_CREDENTIALS). Operations that need a signed-in person (onboarding, switching workspace, closing a practice, staff decisions, staff payout actions) do not list this scheme and refuse a key; a refund made as staff refuses one too.",
        },
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "better-auth.session_token",
          description:
            "Better Auth session cookie (`better-auth.session_token` or `__Secure-better-auth.session_token`)",
        },
      },
      schemas: {
        ClosedGateInvoicePayload: ClosedGateInvoicePayloadSchema,
      },
    },
  })
}
