# @eleva/audit

Transactional audit logging for the Eleva platform. Every mutating operation
records an audit event atomically alongside domain data, ensuring a complete,
tamper-evident trail for GDPR accountability.

## Architecture

Two Neon Postgres projects provide physical separation between application data
and the immutable audit stream:

```text
eleva_v3_main (neondb)          eleva_v3_audit
┌─────────────────────┐         ┌──────────────────────┐
│  tenant tables      │         │  audit_events        │
│  audit_outbox       │────────▶│  (append-only)       │
└─────────────────────┘         └──────────────────────┘
         ▲                               ▲
         │ atomic insert                 │ drainer (every 6 hours)
         │                               │
    withAudit()                  drainAuditOutbox()
```

### Data Flow

```mermaid
flowchart LR
    mutation["Domain mutation"] --> withAudit["withAudit(options, fn)"]
    withAudit --> tx["Single DB transaction"]
    tx --> domainRows["main: domain tables"]
    tx --> outbox["main: audit_outbox (pending)"]
    outbox -.->|"six-hourly tick (Vercel Cron)"| drainer["drainAuditOutbox()"]
    drainer --> auditEvents["audit: audit_events"]
    drainer --> shipped["main: audit_outbox → shipped"]
```

### Why a Transactional Outbox?

The main and audit databases are separate Neon projects — they cannot share a
transaction. The outbox pattern guarantees:

1. **Atomicity** — domain change + audit intent commit or roll back together.
2. **At-least-once delivery** — the drainer retries failed rows (idempotent on `audit_id`).
3. **Physical separation** — compromising the main DB does not expose the audit trail.

## API Reference

### `withAudit(options, fn)`

Wraps a domain mutation in a transaction that records an audit event.

```typescript
import { withAudit } from "@eleva/audit"
import { main } from "@eleva/db"

await withAudit(
  { orgId: "org-uuid", actorUserId: "user-uuid" },
  async (tx, ctx) => {
    const [row] = await tx
      .insert(main.eventTypes)
      .values({
        id: newId,
        orgId: ctx.orgId,
        name: "Consultation",
        duration: 60,
      })
      .returning()

    await ctx.emit({
      entity: "event_type",
      action: "created",
      entityId: row.id,
      payload: { name: "Consultation", duration: 60 },
    })

    return row
  }
)
```

#### Parameters

| Parameter             | Type                                    | Description                                    |
| --------------------- | --------------------------------------- | ---------------------------------------------- |
| `options.orgId`       | `string`                                | Tenant ID — feeds `withOrgContext` for RLS     |
| `options.actorUserId` | `string \| null`                        | user ID of the actor (null for system actions) |
| `fn`                  | `(tx: Tx, ctx: AuditCtx) => Promise<T>` | Transaction body                               |

#### `AuditCtx` (passed to `fn`)

| Property        | Type                        | Description                                               |
| --------------- | --------------------------- | --------------------------------------------------------- |
| `auditId`       | `string`                    | Pre-generated UUID — idempotency key for the drainer      |
| `orgId`         | `string`                    | Echoed from options                                       |
| `actorUserId`   | `string \| null`            | Echoed from options                                       |
| `correlationId` | `string \| null`            | From `@eleva/observability` request context               |
| `emit(record)`  | `(record) => Promise<void>` | Records the audit event (required — throws if not called) |

#### `emit(record)` fields

| Field      | Type                      | Required | Description                                     |
| ---------- | ------------------------- | -------- | ----------------------------------------------- |
| `entity`   | `AuditEntity`             | Yes      | What was mutated (closed union in `types.ts`)   |
| `action`   | `AuditAction`             | Yes      | What happened (closed union in `types.ts`)      |
| `entityId` | `string \| null`          | Yes      | Primary key of the mutated resource (see below) |
| `payload`  | `Record<string, unknown>` | No       | Contextual data (key fields, before/after diff) |

> **Note on `entityId`:** Provide the UUID primary key of the target resource for
> all domain CRUD operations. Use `null` only for system-level or composite-key
> operations that don't target a single identifiable resource (e.g., membership
> upserts keyed by `(userId, orgId)`).
>
> ```typescript
> // CRUD — always set entityId to the resource PK
> entityId: row.id // "d3f8a1b2-..."
>
> // System/composite-key — null is acceptable
> entityId: null // membership (userId+orgId), global config
> ```

### `withPlatformAudit(options, fn)`

Same as `withAudit` but runs under platform-admin context for cross-tenant
operations. The `orgId` is still recorded on the audit row for filtering.

### Platform-scoped notification audit

User-scoped auth e-mail and other notification deliveries with
`notification_deliveries.org_id = NULL` cannot use the member's Space org on
the outbox row. Set `ELEVA_PLATFORM_AUDIT_ORG_ID` to a reserved organization
UUID (created once in Neon; not a member-facing Space). Helpers:

- `getPlatformAuditOrgId()` / `resolveNotificationAuditOrgId(deliveryOrgId)` in
  `@eleva/audit`
- `recordNotificationDeliveryAudit()` in `@eleva/notifications`

## Closed Unions — `AuditEntity` and `AuditAction`

Entity and action values are **closed TypeScript unions** in
`packages/audit/src/types.ts`. This means `tsc` catches typos at call sites.

**To add a new entity or action:**

1. Open `packages/audit/src/types.ts`
2. Add the new value to the `AuditEntity` or `AuditAction` union
3. TypeScript will now accept it at `ctx.emit()` call sites

Current entities:
`user`, `organization`, `membership`, `role`, `permission`,
`expert_profile`, `expert_integration_credential`

Current actions:
`created`, `updated`, `deleted`, `restored`, `role_changed`,
`status_changed`, `invited`, `accepted`, `removed`, `submitted`,
`approved`, `rejected`, `claimed`, `connected`, `disconnected`

## Usage Patterns

### Pattern A: Domain Package (preferred for reusable logic)

Place `withAudit` inside a domain function so every caller gets auditing:

```typescript
// packages/auth/src/provisioning.ts
export async function provisionOrganization(input) {
  const orgId = crypto.randomUUID()
  await withAudit({ orgId, actorUserId: input.userId }, async (tx, ctx) => {
    await tx.insert(main.organizations).values({ id: orgId, ... })
    await tx.insert(main.memberships).values({ userId: input.userId, orgId })
    await ctx.emit({
      entity: "organization",
      action: "created",
      entityId: orgId,
      payload: { type: "personal" },
    })
  })
  return { orgId }
}
```

### Pattern B: API Route (for orchestration-heavy routes)

When the route handler is the orchestration layer:

```typescript
// apps/api/src/app/expert/event-types/route.ts
export async function POST(request: Request) {
  // ... auth, rate limit, validate ...
  const newId = crypto.randomUUID()
  await withAudit(
    { orgId: session.orgId, actorUserId: session.user.id },
    async (tx, ctx) => {
      await tx.insert(main.eventTypes).values({ id: newId, ...body.data })
      await ctx.emit({
        entity: "event_type",
        action: "created",
        entityId: newId,
        payload: { name: body.data.name, duration: body.data.duration },
      })
    }
  )
  return secureJson({ id: newId }, { status: 201, headers })
}
```

## Correlation IDs

Every `audit_outbox` row captures the request's correlation ID from
`@eleva/observability`. This links audit events to Sentry errors, BetterStack
logs, and response headers — enabling full request tracing during incident
response.

The correlation ID is set automatically by `withAudit` via `getCorrelationId()`.

## Drainer

The drainer (`packages/workflows/src/drainers/audit-outbox-drainer.ts`) moves
pending outbox rows to the append-only `audit_events` table in the audit DB.

### Scheduling

The six-hourly tick (`/workflows/tick/six-hourly`, Vercel Cron) calls
`POST /workflows/audit-outbox-drainer` every six hours:

- **Auth:** the tick authenticates with `CRON_SECRET`; a manual call uses
  `Authorization: Bearer ${WORKFLOWS_DRAIN_SECRET}`.
- **A run drains** oldest first, 100 rows at a time, until nothing is
  pending or 2,000 rows have been read. The result's `more` says when it
  stopped at that cap.

The drainer is a no-op when the outbox is empty. Max audit trail
staleness: about six hours.

### Behavior

1. Selects pending rows, oldest first (batch of 100), and repeats until
   none are left
2. For each row, inserts into `audit_events` with `ON CONFLICT DO NOTHING`
3. Marks successfully inserted rows as `shipped`
4. On failure, increments `attempts`; after 5 attempts marks `failed`
5. When the job monitor is set up (`BETTERSTACK_HEARTBEAT_URLS` holds an
   address for `audit-outbox-drainer`), its route reports each run: done
   (also with zero rows), or failed when the audit database refuses 10
   rows in a row within one run. Fewer refusals than that count against
   those rows only and the run still reports done, so a short outage
   shows on the rows (`attempts`, then `failed`) before it shows on the
   monitor. With no address set, nothing is reported

### Manual drain

```bash
curl -X POST https://<api-domain>/workflows/audit-outbox-drainer \
  -H "Authorization: Bearer $WORKFLOWS_DRAIN_SECRET"
```

## Compliance Mapping

| Framework     | Control               | How this design satisfies it                                              |
| ------------- | --------------------- | ------------------------------------------------------------------------- |
| GDPR Art 5(2) | Accountability        | Complete audit trail of all data processing                               |
| GDPR Art 30   | Records of processing | Structured `entity.action` log with actor + timestamp                     |
| GDPR Art 32   | Integrity of records  | Separate audit DB; insert-only role and hash chain are tracked as SEC3-03 |

## Payload Guidelines

- **DO** include: entity IDs, key business fields, before/after values for updates
- **DO NOT** include: passwords, full email addresses, health data payloads, tokens
- **Prefer** structured diffs: `{ before: { name: "Old" }, after: { name: "New" } }`

## Operational Exemptions

These writes skip `withAudit` on purpose. They are coordination state for
retries and concurrency, not business changes; the business transition each
one supports is audited where it happens.

| Write                                                                                                                       | Where                                         | Audited transition                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Daily room-create lease (`room_create_lease_until`, `room_create_attempt_at`, `room_attempt_seq`), session start/end resync | `@eleva/workflows` `ensure-session-room.ts`   | `session.room_created`, `session.room_unresolved`, `session.room_deleted`                                                   |
| Room capacity retry flag (`sessions.capacity_pending_at`)                                                                   | `@eleva/workflows` `video/participants.ts`    | `session.participant_added` / `participant_removed` / `ejected`                                                             |
| Notification delivery claim, lease, attempt and provider-id rows                                                            | `@eleva/notifications` `claim-delivery.ts`    | `notification.sent` / `failed` / `suppressed` when the delivery finishes                                                    |
| Resend webhook receipt rows (`notification_webhook_receipts`)                                                               | `@eleva/notifications` `claim-delivery.ts`    | Same transaction as the `notification.*` event it deduplicates                                                              |
| In-app inbox row (`notifications`)                                                                                          | `@eleva/notifications` `send-notification.ts` | The inbox row is the delivery; the delivery outcome emits `notification.*`                                                  |
| Deliveries with `org_id` NULL (auth and guest e-mail) when `ELEVA_PLATFORM_AUDIT_ORG_ID` is unset                           | `@eleva/notifications`                        | Still unaudited in local dev only; staging/production must set the platform org UUID                                        |
| Deliveries with `org_id` NULL when `ELEVA_PLATFORM_AUDIT_ORG_ID` is set                                                     | `@eleva/notifications`                        | `notification.sent` / `failed` / `suppressed` under the platform org; payload includes `platformScoped` + `recipientUserId` |

Anything not on this list that writes tenant data must go through `withAudit`
or `withPlatformAudit`.

## Troubleshooting

| Symptom                                   | Cause                                                   | Fix                                                     |
| ----------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `audit_outbox` rows stuck as `pending`    | Drainer not running or AUDIT_DATABASE_URL misconfigured | Check QStash schedule; verify env var; run manual drain |
| `withAudit: fn returned without emitting` | Forgot to call `ctx.emit()`                             | Add `ctx.emit(...)` before returning from fn            |
| `withAudit: audit event already emitted`  | Called `ctx.emit()` twice                               | Use one `withAudit` per logical operation               |
| Rows marked `failed`                      | Audit DB unreachable or schema mismatch                 | Check `last_error` column; verify audit DB connectivity |
| Duplicate `audit_events` rows             | Impossible — `ON CONFLICT DO NOTHING` on `audit_id`     | N/A                                                     |

## Key Files

| File                                                       | Purpose                                          |
| ---------------------------------------------------------- | ------------------------------------------------ |
| `packages/audit/src/with-audit.ts`                         | `withAudit` / `withPlatformAudit` implementation |
| `packages/audit/src/types.ts`                              | Closed `AuditEntity` / `AuditAction` unions      |
| `packages/db/src/schema/main/audit-outbox.ts`              | Outbox table schema (main DB)                    |
| `packages/db/src/schema/audit/audit-events.ts`             | Events table schema (audit DB)                   |
| `packages/workflows/src/drainers/audit-outbox-drainer.ts`  | Drainer implementation                           |
| `apps/api/src/app/workflows/audit-outbox-drainer/route.ts` | Drainer HTTP trigger                             |
| `docs/eleva-v3/adrs/ADR-003-tenancy-and-rls.md`            | Architecture decision record                     |
