import { CLINIC_CHECKLIST_ITEMS } from "@eleva/config/clinic-verification"
import { LICENCE_CHECKLIST_ITEMS } from "@eleva/config/professional-bodies"
import { describe, expect, it } from "vitest"
import { resolve } from "node:path"
import {
  hashMigrationSql,
  isAlreadyAppliedError,
  readPreparedMigrations,
  splitMigrationSql,
} from "./journal"

describe("migration journal helpers", () => {
  it("splits on drizzle breakpoints and drops empty chunks", () => {
    expect(
      splitMigrationSql(
        "CREATE TABLE a();\n--> statement-breakpoint\n\n--> statement-breakpoint\nCREATE TABLE b();"
      )
    ).toEqual(["CREATE TABLE a();", "CREATE TABLE b();"])
  })

  it("hashes the full SQL file the same way drizzle-orm does", () => {
    expect(hashMigrationSql("hello")).toBe(
      "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
    )
  })

  it("treats duplicate-object SQLSTATEs as already applied", () => {
    expect(
      isAlreadyAppliedError({ code: "42710", message: "type already exists" })
    ).toBe(true)
    expect(
      isAlreadyAppliedError({ code: "42P01", message: "undefined table" })
    ).toBe(false)
    expect(
      isAlreadyAppliedError({ message: "relation users already exists" })
    ).toBe(true)
  })

  it("reads the main journal including the latest migration", () => {
    const folder = resolve(import.meta.dirname, "../migrations/main")
    const migrations = readPreparedMigrations(folder)
    const last = migrations.at(-1)
    expect(last?.tag).toBe("0080_team_membership_kinds")
    // Two checks, each dropped and added again: four statements, and the
    // three membership kinds are in both, beside the decision kinds.
    expect(last?.statements).toHaveLength(4)
    expect(
      last?.statements.filter((statement) =>
        [
          "clinic.verified",
          "clinic.member_joined",
          "clinic.member_left",
          "clinic.member_removed",
        ].every((kind) => statement.includes(`'${kind}'`))
      )
    ).toHaveLength(2)
    const reminders = migrations.find(
      (m) => m.tag === "0078_calendar_reminder_minutes"
    )
    expect(reminders?.statements.join("\n")).toContain(
      'ADD COLUMN IF NOT EXISTS "reminder_minutes"'
    )
    const links = migrations.find(
      (m) => m.tag === "0076_namespaced_notification_links"
    )
    // One DO block: the runner sends statements separately, and the
    // platform-admin setting the notifications guard needs must share the
    // updates' transaction.
    expect(links?.statements).toHaveLength(1)
    expect(links?.statements[0]).toContain(
      "set_config('eleva.platform_admin', 'true', true)"
    )
    const clinicProfile = migrations.find(
      (m) => m.tag === "0075_clinic_profile_per_org"
    )
    expect(clinicProfile?.statements.join("\n")).toContain(
      "clinic_profiles_org_uidx"
    )
    const foundation = migrations.find(
      (m) => m.tag === "0074_clinic_foundation"
    )
    expect(foundation?.hash).toHaveLength(64)
    const clinic = foundation?.statements.join("\n") ?? ""
    expect(clinic).toContain("clinic_verifications_open_uidx")
    expect(clinic).toContain("eleva.platform_admin")
    expect(clinic).toContain("attributed_org_id")
    for (const item of CLINIC_CHECKLIST_ITEMS) {
      expect(clinic).toContain(`"${item}": true`)
    }
    const adult = migrations.find(
      (m) => m.tag === "0073_adult_confirmation_consent"
    )
    expect(adult?.statements.join("\n")).toContain("adult_confirmation")
    const partnerApplications = migrations.find(
      (m) => m.tag === "0071_become_partner_applications"
    )
    expect(partnerApplications?.statements.join("\n")).toContain(
      "become_partner_applications_open_uidx"
    )
    expect(partnerApplications?.statements.join("\n")).toContain(
      "eleva.platform_admin"
    )
    for (const item of LICENCE_CHECKLIST_ITEMS) {
      expect(partnerApplications?.statements.join("\n")).toContain(
        `"${item}": true`
      )
    }
    const bookingPaymentsRls = migrations.find(
      (m) => m.tag === "0070_booking_payments_admin_rls"
    )
    expect(bookingPaymentsRls?.statements.length).toBe(2)
    expect(bookingPaymentsRls?.statements.join("\n")).toContain(
      "booking_payments_tenant_isolation"
    )
    const retentionSweep = migrations.find(
      (m) => m.tag === "0069_session_document_retention_sweep"
    )
    expect(retentionSweep?.statements.join("\n")).toContain(
      "retention_sweep_attempts"
    )
    const notifyAttempts = migrations.find(
      (m) => m.tag === "0068_crm_follow_up_notify_attempts"
    )
    expect(notifyAttempts?.statements.join("\n")).toContain("notify_attempts")
    const dueKind = migrations.find(
      (m) => m.tag === "0067_crm_follow_up_due_kind"
    )
    expect(dueKind?.statements.join("\n")).toContain("crm.follow_up_due")
    const crm = migrations.find((m) => m.tag === "0066_crm")
    expect(crm?.statements.join("\n")).toContain(
      "crm_follow_ups_tenant_isolation"
    )
    const recordTemplates = migrations.find(
      (m) => m.tag === "0063_record_templates"
    )
    expect(recordTemplates?.statements.join("\n")).toContain(
      "record_templates_tenant_isolation"
    )
    const checkoutSession = migrations.find(
      (m) => m.tag === "0058_booking_checkout_session"
    )
    expect(checkoutSession?.statements.join("\n")).toContain(
      "stripe_checkout_session_id"
    )
    expect(checkoutSession?.statements.join("\n")).toContain("discount_cents")
    const bookingRequest = migrations.find(
      (m) => m.tag === "0057_booking_request"
    )
    expect(bookingRequest?.statements.join("\n")).toContain("requires_approval")
    expect(bookingRequest?.statements.join("\n")).toContain("booking.requested")
    const sessionDocuments = migrations.find(
      (m) => m.tag === "0056_phase10_session_documents"
    )
    expect(sessionDocuments?.statements.join("\n")).toContain(
      "session_documents"
    )
    const internalReport = migrations.find(
      (m) => m.tag === "0055_phase10_internal_report"
    )
    expect(internalReport?.statements.join("\n")).toContain("internal_report")
    const sessionRecords = migrations.find(
      (m) => m.tag === "0054_phase10_session_records"
    )
    expect(sessionRecords?.statements.join("\n")).toContain(
      'CREATE TABLE IF NOT EXISTS "records"'
    )
    const betterAuth = migrations.find(
      (m) => m.tag === "0053_better_auth_17_schema"
    )
    expect(betterAuth?.statements.join("\n")).toContain(
      "failed_verification_count"
    )
    expect(betterAuth?.statements.join("\n")).toContain("config_id")
    const capacityPending = migrations.find(
      (m) => m.tag === "0052_phase09_capacity_pending"
    )
    expect(capacityPending?.statements.join("\n")).toContain(
      "capacity_pending_at"
    )
    const sessionRooms = migrations.find(
      (m) => m.tag === "0051_phase09_session_rooms"
    )
    expect(sessionRooms?.statements.length).toBeGreaterThan(0)
    expect(sessionRooms?.statements.join("\n")).toContain(
      "session_participants"
    )
    expect(sessionRooms?.statements.join("\n")).toContain(
      "daily_webhook_events"
    )
    expect(sessionRooms?.statements.join("\n")).toContain('auth"."organization')
    const cancelledHolds = migrations.find(
      (m) => m.tag === "0050_release_cancelled_reservations"
    )
    expect(cancelledHolds?.statements).toHaveLength(3)
    expect(cancelledHolds?.statements.join("\n")).toContain("slot_reservations")
    expect(
      migrations
        .find((m) => m.tag === "0044_booking_schedule_revision")
        ?.statements.join("\n")
    ).toContain("schedule_revision")
    const inboxDelivery = migrations.find(
      (m) => m.tag === "0043_notifications_inbox_delivery_id"
    )
    expect(inboxDelivery?.statements.length).toBeGreaterThan(0)
    expect(inboxDelivery?.statements.join("\n")).toContain(
      "notifications_delivery_id_key"
    )
    const notifications = migrations.find((m) => m.tag === "0042_notifications")
    expect(notifications?.statements.length).toBeGreaterThan(0)
    const notificationsSql = notifications?.statements.join("\n") ?? ""
    expect(notificationsSql).toContain("notification_deliveries")
    expect(notificationsSql).toContain('"org_id" uuid REFERENCES')
    expect(notificationsSql).toContain("notification_deliveries_tenant_read")
    expect(notificationsSql).toContain("notifications_owner_update_guard")
    expect(notificationsSql).toContain("phone_verifications_service_only")
    expect(notificationsSql).toContain("notifications_kind")
    expect(notificationsSql).toContain("notification_deliveries_kind")
    expect(notificationsSql).toContain("auth_user_phone_verification_state")
    expect(notificationsSql).toContain(
      "auth_user_phone_change_requires_verification"
    )
    expect(notificationsSql).toContain("notifications_owner_read")
    expect(notificationsSql).toContain("email_suppressions")
    expect(notificationsSql).toContain("phone_verifications")
    expect(notificationsSql).toContain(
      "notification_deliveries_idempotency_recipient_channel_key"
    )
    expect(notificationsSql).toContain("num_nonnulls(user_id, recipient_email)")
    expect(notificationsSql).toContain(
      "recipient_email IS NULL OR channel = 'email'"
    )
    expect(notificationsSql).toContain("notification_deliveries_org_idx")
    expect(notificationsSql).toContain("CREATE EXTENSION IF NOT EXISTS citext")
    expect(
      notifications?.statements.some(
        (s) => s.includes("CREATE EXTENSION") && s.includes("ALTER TABLE")
      )
    ).toBe(false)
    expect(notificationsSql).toContain("phone_e164")
    expect(notificationsSql).toContain('lower("recipient_email"::text)')
    const creditNoteRefund = migrations.find(
      (m) => m.tag === "0041_platform_fee_credit_note_refund"
    )
    expect(creditNoteRefund?.statements.length).toBeGreaterThan(0)
    const creditNoteRefundSql = creditNoteRefund?.statements.join("\n") ?? ""
    expect(creditNoteRefundSql).toContain("booking_refund_id")
    expect(creditNoteRefundSql).toContain(
      "platform_fee_credit_notes_refund_key"
    )
    const blockedSkipped = migrations.find(
      (m) => m.tag === "0040_platform_fee_invoice_blocked_skipped"
    )
    expect(blockedSkipped?.statements.length).toBeGreaterThan(0)
    const blockedSkippedSql = blockedSkipped?.statements.join("\n") ?? ""
    expect(blockedSkippedSql).toContain("platform_fee_invoice_status")
    expect(blockedSkippedSql).toContain("'blocked'")
    expect(blockedSkippedSql).toContain("'skipped'")
    expect(blockedSkippedSql).toContain("BEFORE 'dead_lettered'")
    const platformFee = migrations.find(
      (m) => m.tag === "0039_platform_fee_invoices"
    )
    expect(platformFee?.statements.length).toBeGreaterThan(0)
    expect(platformFee?.hash).toHaveLength(64)
    const platformFeeSql = platformFee?.statements.join("\n") ?? ""
    expect(platformFeeSql).toContain("platform_fee_invoices")
    expect(platformFeeSql).toContain("platform_fee_credit_notes")
    expect(platformFeeSql).toContain("clinic_saas_invoices")
    expect(platformFeeSql).toContain("eu_unclassified")
    expect(platformFeeSql).toContain("extra_eu_unclassified")
    expect(platformFeeSql).toContain("vies_unavailable")
    expect(platformFeeSql).toContain("commission_reduction")
    expect(platformFeeSql).toContain("operator_gated")
    expect(platformFeeSql).toContain("eleva.platform_admin")
    expect(platformFeeSql).toContain("platform_fee_invoices_payment_key")
    expect(platformFeeSql).toContain("clinic_saas_invoices_subscription_org_fk")
    expect(platformFeeSql).toContain("billing_subscriptions_id_org_key")
    const dlqCleanup = migrations.find(
      (m) => m.tag === "0038_workflow_dead_letters_open_entity_cleanup"
    )
    expect(dlqCleanup?.statements.length).toBeGreaterThan(0)
    expect(dlqCleanup?.hash).toHaveLength(64)
    const dlqCleanupSql = dlqCleanup?.statements.join("\n") ?? ""
    expect(dlqCleanupSql).toContain("workflow_dead_letters")
    expect(dlqCleanupSql).toContain("discarded")
    expect(dlqCleanupSql).toContain("workflow_dead_letters_open_entity_uidx")
    const recon = migrations.find(
      (m) => m.tag === "0037_accounting_reconciliation_runs"
    )
    expect(recon?.statements.length).toBeGreaterThan(0)
    const reconSql = recon?.statements.join("\n") ?? ""
    expect(reconSql).toContain("accounting_reconciliation_runs")
    expect(reconSql).toContain("accounting_reconciliation_status")
    expect(reconSql).toContain("eleva.platform_admin")
    expect(reconSql).toContain("accounting_reconciliation_runs_month_key")
    const dlq = migrations.find(
      (m) => m.tag === "0036_workflow_dead_letters_open_entity"
    )
    const dlqSql = dlq?.statements.join("\n") ?? ""
    expect(dlqSql).toContain("workflow_dead_letters_open_entity_uidx")
    expect(dlqSql).toContain("workflow_dead_letters")
    const invoice = migrations.find((m) => m.tag === "0035_expert_invoices")
    const invoiceSql = invoice?.statements.join("\n") ?? ""
    expect(invoiceSql).toContain("expert_invoices")
    expect(invoiceSql).toContain("buyer_tax_id")
    expect(invoiceSql).toContain("expert_invoice_status")
    expect(invoiceSql).toContain("expert_invoices_booking_expert_key")
    expect(invoiceSql).toContain("expert_invoices_id_org_key")
    expect(invoiceSql).toContain(
      'ADD CONSTRAINT "expert_invoices_booking_expert_key"'
    )
    expect(invoiceSql).toContain('ADD CONSTRAINT "expert_invoices_id_org_key"')
    expect(invoiceSql).not.toContain(
      'CREATE UNIQUE INDEX IF NOT EXISTS "expert_invoices_booking_expert_key"'
    )
    expect(invoiceSql).toContain("bookings_id_org_key")
    expect(invoiceSql).toContain("expert_invoices_booking_org_fk")
    expect(invoiceSql).toContain("eleva.platform_admin")
    expect(invoiceSql.indexOf("expert_invoices_booking_org_fk")).toBeLessThan(
      invoiceSql.indexOf('DROP CONSTRAINT IF EXISTS "bookings_id_org_key"')
    )
    const payout = migrations.find((m) => m.tag === "0034_payout_engine")
    const payoutSql = payout?.statements.join("\n") ?? ""
    expect(payoutSql).toContain("payout_states")
    expect(payoutSql).toContain("booking_refunds")
    expect(payoutSql).toContain("transfer_reversals")
    expect(payoutSql).toContain("workflow_dead_letters")
    expect(payoutSql).toContain("payout_states_forbid_destination_update")
    expect(payoutSql).toContain("payout_states_payment_org_fk")
    expect(payoutSql).toContain("transfer_reversals_payout_payment_fk")
    expect(payoutSql).toContain("payout_states_booking_payment_id_key")
    expect(payoutSql).toContain("booking_refunds_idempotency_key")
    const privacy = migrations.find((m) => m.tag === "0031_member_privacy")
    expect(privacy?.statements.length).toBeGreaterThan(0)
    const offer = migrations.find((m) => m.tag === "0027_offer_model")
    const offerSql = offer?.statements.join("\n") ?? ""
    expect(offerSql).toContain("public.iso3166_alpha2_codes")
    expect(offerSql).not.toContain("SELECT 1 FROM unnest(service_countries)")
    expect(offerSql).not.toContain(
      `"country_scope_type" "country_scope_type" DEFAULT 'list'`
    )
    const finalize = migrations.find((m) => m.tag === "0028_booking_finalize")
    expect(finalize?.statements.length).toBeGreaterThan(10)
    const finalizeSql = finalize?.statements.join("\n") ?? ""
    expect(finalizeSql).toContain("btree_gist")
    expect(finalizeSql).toContain("slot_reservations_no_overlap")
    expect(finalizeSql).toContain(`SET "status" = 'expired'`)
    expect(finalizeSql).toContain("counterparty_org_id")
    expect(finalizeSql).toContain("bookings_counterparty_org_idx")
    expect(finalizeSql).toContain("bookings_price_amount_match")
    expect(finalizeSql).toContain("bookings_counterparty_read")
    expect(finalizeSql).toContain("consents_active_user_idx")
    expect(finalizeSql).toContain("ON DELETE RESTRICT")
    expect(finalizeSql).toContain("gen_random_uuid()")
    expect(finalizeSql).not.toContain("sha256(id::text")
    const funnel = migrations.find(
      (m) => m.tag === "0029_reservation_funnel_snapshot"
    )
    const funnelSql = funnel?.statements.join("\n") ?? ""
    expect(funnelSql).toContain("funnel")
    expect(funnelSql).toContain("slot_reservations_funnel_object")
    const domainEvents = migrations.find(
      (m) => m.tag === "0030_domain_events_outbox"
    )
    const domainSql = domainEvents?.statements.join("\n") ?? ""
    expect(domainSql).toContain("domain_events_outbox")
    expect(domainSql).toContain("domain_event_deliveries")
    expect(domainSql).toContain("domain_event_delivery_status")
    expect(domainSql).toContain("'processing'")
    expect(domainSql).toContain("domain_events_publisher")
    expect(domainSql).toContain("guest_activation_sent_at")
    const lease = migrations.find((m) => m.tag === "0032_dsar_processing_lease")
    const leaseSql = lease?.statements.join("\n") ?? ""
    expect(leaseSql).toContain("processing_started_at")
    const connect = migrations.find((m) => m.tag === "0033_connect_settlement")
    const connectSql = connect?.statements.join("\n") ?? ""
    expect(connectSql).toContain("stripe_connect_account_id")
    expect(connectSql).toContain("applied_commission_bps")
    expect(connectSql).toContain("processing_fee_cents")
    const sql = privacy?.statements.join("\n") ?? ""
    expect(sql).toContain("notification_preferences")
    expect(sql).toContain("dsar_requests")
    expect(sql).toContain("account_deletion_requests")
    expect(sql).toContain("subject_pseudonym")
    expect(sql).toContain("refund_pending")
    expect(sql).toContain("'marketing'")
    expect(sql).toContain("deletion_scheduled_at")
    expect(sql).toContain("owner_user_visible")
    expect(sql).toContain("dsar_requests_owner_read")
    expect(sql).toContain("dsar_requests_admin_update")
    expect(sql).toContain("account_deletion_requests_completed_orphan")
    expect(sql).toContain("subject_kind = 'user'")
    expect(sql).toMatch(
      /subject_pseudonym IS NOT NULL\s+AND booking_id IS NOT NULL/
    )
    expect(sql).not.toMatch(
      /subject_kind = 'user'\s+AND user_id IS NULL\s+AND guest_email_hash IS NULL\s+AND subject_pseudonym IS NOT NULL\s+\)/
    )
    expect(sql).toContain("receipt_url")
    expect(sql).toContain("ADD COLUMN IF NOT EXISTS")
    expect(sql).toContain("DROP CONSTRAINT IF EXISTS")
    expect(sql).toContain('SET "guest_email_hash" = NULL')
  })
})
