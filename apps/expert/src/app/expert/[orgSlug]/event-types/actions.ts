"use server"

import {
  CreateEventTypeRequestSchema,
  UpdateEventTypeRequestSchema,
  type CancellationPolicy,
  type CreateEventTypeRequest,
  type UpdateEventTypeRequest,
} from "@eleva/api-client"
import { getAuthedApiClient, requireExpertSession } from "@/lib/server-api"
import {
  humanApiMessage,
  mapExpertApiError,
  offerInvariantViolations,
  seatLimitDetails,
} from "@/lib/map-api-error"
import { largerClinicPlan, type ClinicPlanTier } from "@eleva/billing/server"
import type { PublishViolation } from "@eleva/scheduling/publish-event-type"
import { revalidateExpertWorkspace } from "@/lib/revalidate-workspace"

type ActionResult =
  | { ok: true; id?: string }
  | {
      ok: false
      error: string
      message?: string
      details?: unknown
      publishViolations?: PublishViolation[]
      /** A full clinic: its plan, and the next plan up when there is one. */
      seatLimit?: SeatLimit
    }

export interface SeatLimit {
  plan: ClinicPlanTier
  cap: number
  larger: { tier: ClinicPlanTier; cap: number } | null
}

export interface EventTypeFormData {
  slug: string
  title: CreateEventTypeRequest["title"]
  description?: CreateEventTypeRequest["description"]
  durationMinutes: number
  priceAmount: number
  currency: "EUR"
  languages: string[]
  sessionMode: "online" | "in_person" | "phone"
  kind?: "clinical" | "non_clinical"
  visibility?: "public" | "unlisted" | "private"
  bookingWindowDays?: number | null
  minimumNoticeMinutes: number
  bufferBeforeMinutes: number
  bufferAfterMinutes: number
  cancellationPolicy?: CancellationPolicy
  rescheduleWindowHours?: number | null
  requiresApproval: boolean
  instantBookLeadMinutes?: number | null
  worldwideMode: boolean
}

function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50)
}

function toCreatePayload(data: EventTypeFormData): CreateEventTypeRequest {
  const slug = normalizeSlug(data.slug || data.title.en)
  return {
    slug,
    title: data.title,
    description: data.description ?? null,
    durationMinutes: data.durationMinutes,
    priceAmount: data.priceAmount,
    currency: data.currency,
    languages: data.languages,
    sessionMode: data.sessionMode,
    kind: data.kind,
    visibility: data.visibility,
    bookingWindowDays: data.bookingWindowDays ?? null,
    minimumNoticeMinutes: data.minimumNoticeMinutes,
    bufferBeforeMinutes: data.bufferBeforeMinutes,
    bufferAfterMinutes: data.bufferAfterMinutes,
    cancellationPolicy: data.cancellationPolicy,
    rescheduleWindowHours: data.rescheduleWindowHours ?? null,
    requiresApproval: data.requiresApproval,
    instantBookLeadMinutes: data.instantBookLeadMinutes ?? null,
    worldwideMode: data.worldwideMode,
  }
}

export async function createEventTypeAction(
  data: EventTypeFormData
): Promise<ActionResult> {
  try {
    const session = await requireExpertSession("events:manage")
    const payload = toCreatePayload(data)
    if ((payload.slug ?? "").length < 3) {
      return { ok: false, error: "slug-too-short" }
    }

    const parsed = CreateEventTypeRequestSchema.safeParse(payload)
    if (!parsed.success) {
      return {
        ok: false,
        error: "invalid-input",
        details: parsed.error.issues,
      }
    }

    const api = await getAuthedApiClient()
    const result = await api.expert.eventTypes.create(parsed.data)

    revalidateExpertWorkspace(session, "event-types")
    return { ok: true, id: result.id }
  } catch (err) {
    console.error("[createEventTypeAction]", err)
    return {
      ok: false,
      error: mapExpertApiError(err, "create-failed", {
        conflict: "slug-taken",
      }),
    }
  }
}

export async function updateEventTypeAction(
  eventTypeId: string,
  data: Partial<EventTypeFormData>
): Promise<ActionResult> {
  try {
    const session = await requireExpertSession("events:manage")
    const updates: UpdateEventTypeRequest = {}

    if (data.slug !== undefined) {
      const slug = normalizeSlug(data.slug)
      if (slug.length < 3) return { ok: false, error: "slug-too-short" }
      updates.slug = slug
    }
    if (data.title !== undefined) updates.title = data.title
    if (data.description !== undefined) updates.description = data.description
    if (data.durationMinutes !== undefined) {
      updates.durationMinutes = data.durationMinutes
    }
    if (data.priceAmount !== undefined) updates.priceAmount = data.priceAmount
    if (data.currency !== undefined) updates.currency = data.currency
    if (data.languages !== undefined) updates.languages = data.languages
    if (data.sessionMode !== undefined) updates.sessionMode = data.sessionMode
    if (data.kind !== undefined) updates.kind = data.kind
    if (data.visibility !== undefined) updates.visibility = data.visibility
    if (data.bookingWindowDays !== undefined) {
      updates.bookingWindowDays = data.bookingWindowDays
    }
    if (data.minimumNoticeMinutes !== undefined) {
      updates.minimumNoticeMinutes = data.minimumNoticeMinutes
    }
    if (data.bufferBeforeMinutes !== undefined) {
      updates.bufferBeforeMinutes = data.bufferBeforeMinutes
    }
    if (data.bufferAfterMinutes !== undefined) {
      updates.bufferAfterMinutes = data.bufferAfterMinutes
    }
    if (data.cancellationPolicy !== undefined) {
      updates.cancellationPolicy = data.cancellationPolicy
    }
    if (data.rescheduleWindowHours !== undefined) {
      updates.rescheduleWindowHours = data.rescheduleWindowHours
    }
    if (data.requiresApproval !== undefined) {
      updates.requiresApproval = data.requiresApproval
    }
    if (data.instantBookLeadMinutes !== undefined) {
      updates.instantBookLeadMinutes = data.instantBookLeadMinutes
    }
    if (data.worldwideMode !== undefined) {
      updates.worldwideMode = data.worldwideMode
    }

    const parsed = UpdateEventTypeRequestSchema.safeParse(updates)
    if (!parsed.success) {
      return {
        ok: false,
        error: "invalid-input",
        details: parsed.error.issues,
      }
    }

    const api = await getAuthedApiClient()
    await api.expert.eventTypes.update(eventTypeId, parsed.data)

    revalidateExpertWorkspace(session, "event-types")
    return { ok: true }
  } catch (err) {
    console.error("[updateEventTypeAction]", err)
    const error = mapExpertApiError(err, "update-failed", {
      conflict: "slug-taken",
      offerInvariant: "offer-invariant",
    })
    return {
      ok: false,
      error,
      message: error === "offer-invariant" ? humanApiMessage(err) : undefined,
    }
  }
}

const EventTypeDetailsSchema = UpdateEventTypeRequestSchema.pick({
  whatsIncluded: true,
  whatToExpect: true,
  exampleQuestions: true,
})

/** Saves the member-facing lists shown on the service card and booking page. */
export async function updateEventTypeDetailsAction(
  eventTypeId: string,
  input: unknown
): Promise<ActionResult> {
  const parsed = EventTypeDetailsSchema.safeParse(input)
  if (!parsed.success) {
    return {
      ok: false,
      error: "invalid-input",
      details: parsed.error.issues,
    }
  }
  try {
    const session = await requireExpertSession("events:manage")
    const api = await getAuthedApiClient()
    await api.expert.eventTypes.update(eventTypeId, parsed.data)
    revalidateExpertWorkspace(session, "event-types")
    return { ok: true }
  } catch (err) {
    console.error("[updateEventTypeDetailsAction]", err)
    return {
      ok: false,
      error: mapExpertApiError(err, "update-failed"),
      message: humanApiMessage(err),
    }
  }
}

export async function togglePublishAction(
  eventTypeId: string,
  published: boolean
): Promise<ActionResult> {
  try {
    const session = await requireExpertSession("events:manage")
    const api = await getAuthedApiClient()
    if (published) {
      await api.expert.eventTypes.publish(eventTypeId)
    } else {
      await api.expert.eventTypes.unpublish(eventTypeId)
    }

    revalidateExpertWorkspace(session, "event-types")
    return { ok: true }
  } catch (err) {
    console.error("[togglePublishAction]", err)
    const error = mapExpertApiError(err, "toggle-failed", {
      connectIncomplete: "connect-incomplete",
      offerInvariant: "offer-invariant",
    })
    return {
      ok: false,
      error,
      message: error === "offer-invariant" ? humanApiMessage(err) : undefined,
      publishViolations: offerInvariantViolations(err),
      seatLimit: seatLimitOf(err),
    }
  }
}

function seatLimitOf(err: unknown): SeatLimit | undefined {
  const details = seatLimitDetails(err)
  return details && { ...details, larger: largerClinicPlan(details.plan) }
}

export async function deleteEventTypeAction(
  eventTypeId: string
): Promise<ActionResult> {
  try {
    const session = await requireExpertSession("events:manage")
    const api = await getAuthedApiClient()
    await api.expert.eventTypes.remove(eventTypeId)

    revalidateExpertWorkspace(session, "event-types")
    return { ok: true }
  } catch (err) {
    console.error("[deleteEventTypeAction]", err)
    return { ok: false, error: mapExpertApiError(err, "delete-failed") }
  }
}
