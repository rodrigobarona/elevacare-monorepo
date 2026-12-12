/**
 * Server-only @eleva/billing entrypoint.
 *
 * Importing this from a Client Component will pull the Stripe Node
 * SDK into the bundle. Use "@eleva/billing/embedded" for browser
 * code.
 */
export { stripe, __resetStripeForTests } from "./client"
export {
  createConnectAccount,
  provisionConnectAccount,
  requestedConnectCapabilities,
  getConnectOnboardingState,
} from "./connect"
export {
  assertConnectReadyForPayments,
  ConnectIncompleteError,
  isConnectPublishReady,
  offerTakesPayment,
  persistConnectStatus,
  persistIdentityStatus,
  snapshotFromAccount,
} from "./connect-status"
export {
  CONNECT_WEBHOOK_EVENTS,
  PLATFORM_WEBHOOK_EVENTS,
  WEBHOOK_EVENTS,
} from "./webhook-events"
export { createAccountSession } from "./account-session"
export { createIdentityVerificationSession } from "./identity"
export {
  createOrgCustomer,
  createOrgSubscription,
  createSubscriptionCheckoutSession,
  createBillingPortalSession,
  getBillingCustomerForOrg,
  swapSubscriptionTier,
  findTierPrice,
  PRODUCT_KEYS,
} from "./subscriptions"
export type { ProductTier } from "./subscriptions"
export { provisionOrgBilling } from "./provisioning"
export {
  enqueueSeatSync,
  markSeatSyncPending,
  sweepPendingSeatSyncs,
  syncSeatQuantity,
  syncSeatQuantityAudited,
} from "./seats"
export type { SeatSyncSweepResult, SyncSeatQuantityResult } from "./seats"
export {
  ClinicBillingError,
  changeClinicPlan,
  getClinicBilling,
  openClinicBillingPortal,
  startClinicCheckout,
} from "./clinic-billing"
export type {
  ClinicBilling,
  ClinicBillingErrorCode,
  ClinicInvoice,
  ClinicPlanOption,
  ClinicSubscription,
} from "./clinic-billing"
export {
  CLINIC_PLAN_TIERS,
  CLINIC_SEAT_CAPS,
  PlanTooSmallError,
  SeatLimitReachedError,
  assertSeatAvailable,
  clinicPlanTier,
  getClinicSeatAllowance,
  isClinicPlanTier,
  largerClinicPlan,
  type ClinicPlanTier,
} from "./seat-cap"
export type {
  ProvisionBillingInput,
  ProvisionBillingResult,
} from "./provisioning"
export { processStripeEvent, TerminalError } from "./webhook"
export {
  createPaymentIntentForReservation,
  retrieveBookingPaymentIntent,
} from "./payments"
export type { CreatePaymentIntentForReservationResult } from "./payments"
export { createCheckoutSessionForReservation } from "./payments"
export type {
  CreateCheckoutSessionForReservationInput,
  CreateCheckoutSessionForReservationResult,
} from "./payments"
export {
  CHECKOUT_SESSION_EXPIRES_SECONDS,
  bookingCheckoutSnapshotFromSession,
  checkoutSessionExpiresAt,
  checkoutSessionIdempotencyKey,
  createBookingCheckoutSession,
  isBookingPaymentCheckoutSession,
  resolveBookingCustomer,
  retrieveBookingCheckoutForIntent,
  retrieveBookingCheckoutSession,
  stripeObjectId,
} from "./booking-checkout-session"
export type {
  BookingCheckoutSnapshot,
  CreateBookingCheckoutSessionInput,
} from "./booking-checkout-session"
export {
  cancelCancelablePaymentIntents,
  settleExpiredReservationIntent,
} from "./cancel-intents"
export type {
  CancelPaymentIntentOutcome,
  ExpiredReservationIntentDecision,
} from "./cancel-intents"
export { retrieveChargeReceipt } from "./receipts"
export type { ChargeReceipt } from "./receipts"
export { listMemberPaymentsWithReceipts } from "./member-payments"
export {
  classifyPaymentMethod,
  type BookingPaymentMethodClass,
} from "./payment-method-policy"
export type { StripeEventResult } from "./webhook"
export {
  computeCommissionRate,
  computeApplicationFee,
  computeSettlement,
  isPriorityRanked,
  hasCRMAccess,
  isTopExpert,
  isClinicSaaS,
  ENTITLEMENT_KEYS,
  type BillingSession,
  type EntitlementKey,
  type BuyerKind,
  type CreditNoteAllocation,
  type SettlementResult,
  type VatTreatment,
} from "./commission"
export {
  createPayoutStateForPaidPayment,
  applyHold,
  clearHold,
  releaseHold,
  approvePayout,
  executeTransfer,
  markPayoutPaidOut,
  markPayoutFailedFromStripe,
  listPayouts,
  financeSummary,
  listFinanceBookings,
  listScheduledDuePayouts,
  promoteEligiblePendingPayouts,
  listUpcomingPayouts,
  isPayoutError,
  PayoutError,
} from "./payouts"
export {
  refundBookingPayment,
  applyDisputeOpened,
  applyDisputeClosed,
  confirmRefundFromCharge,
  completeTransferReversalForPayment,
  confirmTransferReversed,
  markRefundFailedFromStripe,
  retryFailedTransferReversals,
  processPendingCancellationRefunds,
  findBookingPaymentIdByCharge,
  isRefundError,
  RefundError,
} from "./refunds"
export {
  computeEligibleAt,
  needsPayoutApproval,
  payoutApprovalThresholdCents,
  evaluateRefundPolicy,
  cumulativeReversalCents,
  applyHoldSet,
  clearHoldSet,
  nextPayoutStatusAfterRefund,
  nextPayoutStatusAfterTransferReversed,
  DEFAULT_PAYOUT_APPROVAL_THRESHOLD_CENTS,
  type PayoutStatus,
  type HoldReason,
} from "./payout-math"
export type {
  ConnectAccountSession,
  ConnectComponentName,
  CreateAccountSessionInput,
  CreateConnectAccountInput,
  IdentityVerificationSession,
} from "./types"
