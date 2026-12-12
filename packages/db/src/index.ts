export { db, auditDb, __resetClientsForTests } from "./client"
export {
  withOrgContext,
  withOrgAndUserContext,
  withUserContext,
  withPlatformAdminContext,
  withPlatformAdminUserContext,
  __resetContextClientForTests,
  type Tx,
} from "./context"
export { domainEventWritten, onDomainEventWritten } from "./domain-event-signal"
export * as main from "./schema/main/index"
export * as auth from "./schema/auth/index"
export * as audit from "./schema/audit/index"
export * as rls from "./rls/index"
export type {
  SessionMode,
  StripeIdentityStatus,
  InvoicingSetupStatus,
  ExpertProfile,
} from "./schema/main/expert-profiles"
export type { ExpertIntegration } from "./schema/main/expert-integrations"
export {
  findExpertByUsername,
  isClosedPublicPractice,
  findClinicBySlug,
  listCategories,
  listExperts,
  checkPublicSlugAvailability,
  findExistingOrgSlugs,
  type PublicExpertCard,
  type PublicExpertProfile,
  type PublicExpertRegistration,
  type PublicClinicProfile,
  type PublicCategory,
  type ListExpertsFilters,
  type ListExpertsResult,
  type SlugAvailability,
  findPublicBookableEventType,
  type PublicBookableEventType,
} from "./queries/public"
export { pingMainDb, pingAuditDb } from "./ping"
export {
  getExpertProfileForOrg,
  updateExpertProfile,
  getOrganizationBySlug,
} from "./queries/admin"
export {
  listExpertEventTypes,
  getEventType,
  lockEventTypeForUpdate,
  createEventType,
  updateEventType,
  deleteEventType,
  listPublicEventTypes,
  type PublicEventTypeRow,
} from "./queries/event-types"
export {
  listEventTypeModes,
  getEventTypeMode,
  createEventTypeMode,
  updateEventTypeMode,
  deactivateEventTypeMode,
  listEventTypeModesWithLocation,
} from "./queries/event-type-modes"
export type { EventTypeModeWithLocation } from "./queries/event-type-modes"
export {
  getDefaultSchedule,
  getOrCreateDefaultSchedule,
  getSchedule,
  updateScheduleTimezone,
  listAvailabilityRules,
  replaceAvailabilityRules,
  listDateOverrides,
  upsertDateOverride,
  deleteDateOverride,
  listSchedules,
  createSchedule,
  updateSchedule,
  softDeleteSchedule,
  countModesUsingSchedule,
  listModeNamesUsingSchedule,
  replaceDateOverrides,
} from "./queries/schedules"
export {
  listPracticeLocations,
  getPracticeLocation,
  createPracticeLocation,
  updatePracticeLocation,
  archivePracticeLocation,
  countModesUsingLocation,
  listModeNamesUsingLocation,
  listPublishedActiveModesForExpert,
} from "./queries/locations"
export {
  getExpertScheduleForBooking,
  getScheduleForBooking,
  listExpertBusyBookings,
  type BookingScheduleData,
} from "./queries/booking-public"
export { loadOfferForResolve } from "./queries/offer-resolve"
export {
  listPublicMarketplaceExperts,
  listPublicEventTypeModes,
  findUsableBookingLink,
  isBookingLinkUsable,
  decodeMarketplaceCursor,
  encodeMarketplaceCursor,
  type MarketplaceSort,
  type ListMarketplaceExpertsInput,
  type MarketplaceExpertCard,
  type ListMarketplaceExpertsResult,
  type PublicEventTypeMode,
  type PublicBookingLink,
} from "./queries/public-offers"
export {
  deriveBookingLinkStatus,
  toBookingLinkListItem,
  listBookingLinksForEventType,
  createBookingLink,
  getBookingLinkForExpert,
  revokeBookingLink,
  type BookingLinkStatus,
} from "./queries/booking-links"
export type { BookingLink, NewBookingLink } from "./schema/main/offer-model"
export {
  listCalendarIntegrations,
  listExpertIntegrations,
  listBusySourcesForExpert,
  getDestinationCalendar,
  disconnectIntegration,
  replaceBusySources,
  replaceDestinationCalendar,
  setCalendarReminder,
} from "./queries/calendars"
export {
  assertExpertOwnsCalendarIntegration,
  setEventTypeDestination,
  setEventTypeModeDestination,
  resolveBookingDestination,
  type DestinationOverridePatch,
  type ResolvedDestination,
} from "./queries/destination-overrides"
export {
  getActiveCalendarFeedToken,
  rotateCalendarFeedToken,
  revokeCalendarFeedToken,
  findActiveCalendarFeedTokenByHash,
} from "./queries/calendar-feed-tokens"
export {
  listExpertBookings,
  listExpertBookingsForFeed,
  getExpertBookingById,
  listBookingSessionSummaries,
  type BookingSessionSummary,
  type ExpertBookingListItem,
} from "./queries/expert-bookings"
export {
  getExpertMember,
  listExpertMembers,
  type ExpertMemberDetail,
  type ExpertMemberListItem,
  type ExpertMemberSession,
} from "./queries/expert-members"
export {
  getExpertBookingForApproval,
  listExpiredBookingRequests,
  type ExpertBookingApprovalRow,
} from "./queries/booking-request"
export type { CalendarFeedToken } from "./schema/main/offer-model"
export {
  getUserAvatarUrl,
  updateUserAvatarUrl,
  getAuthUserRole,
  isActiveBookingExpert,
} from "./queries/users"
export {
  getMemberProfile,
  updateMemberProfileRow,
  listMemberNotificationPreferences,
  upsertMemberNotificationPreferencesInTx,
  listMemberBookings,
  listMemberPayments,
  getMemberBookingForPolicy,
  cacheBookingPaymentReceipt,
  lockMemberHealthConsentInvariant,
  memberHasConfirmedFutureBooking,
  hasActiveAiProcessingConsent,
  type MemberProfile,
  type MemberNotificationPreference,
  type MemberBookingListItem,
  type MemberPaymentListItem,
  type MemberBookingPolicyRow,
  type MemberListResult,
} from "./queries/member"
export {
  listMemberOwnedSessionDocuments,
  type MemberOwnedSessionDocument,
} from "./queries/session-documents"
export { countBillableSeats, listBillableSeatUserIds } from "./queries/seats"
export {
  getLatestPartnerApplication,
  licenceReviewState,
  PARTNER_DECISION_EVENT_TYPES,
  type LicenceReview,
  type LicenceReviewQueueRow,
  type LicenceReviewState,
  type PartnerApplicationLicence,
  type PartnerDecisionEventType,
  type PartnerDecisionPayload,
} from "./queries/partner-applications"
export {
  CLINIC_DECISION_EVENT_TYPES,
  type ClinicDecisionEventType,
  type ClinicDecisionPayload,
} from "./queries/clinic-verifications"
export {
  TEAM_MEMBERSHIP_EVENT_TYPES,
  type TeamMembershipEventType,
  type TeamMembershipPayload,
} from "./queries/team-membership-events"
export type {
  ExpertCredential,
  ExpertSocialLink,
  LocalizedList,
  LocalizedRichText,
  LocalizedRichTextEntry,
  LocalizedText,
} from "./schema/main/shared"
export { isUniqueViolation } from "./errors"
