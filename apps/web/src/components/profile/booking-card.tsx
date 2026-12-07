"use client"

import { useId, useState } from "react"
import {
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
  VideoCameraIcon,
} from "@eleva/icons"
import { ChoiceRows } from "@eleva/ui/components/booking/choice-rows"
import { SegmentedControl } from "@eleva/ui/components/segmented-control"
import { cn } from "@eleva/ui/lib/utils"
import { Link } from "@/i18n/navigation"
import type { SessionMode } from "@/lib/upcoming-slots"

const MODE_ICONS = {
  online: VideoCameraIcon,
  in_person: MapPinIcon,
  phone: PhoneIcon,
} satisfies Record<SessionMode, unknown>

export type BookingCardSlot = {
  href: string
  time: string
  /** "Book First visit on Monday 9 November at 09:00, video call". */
  ariaLabel: string
  /** Place name, set only when the service is offered in several places. */
  place: string | null
  start: string
}

/** One way to meet for a service, with its own open times. */
export type BookingCardWay = {
  mode: SessionMode
  label: string
  /** Slots grouped by local day, soonest first; each time once. */
  days: { key: string; label: string; slots: BookingCardSlot[] }[]
  /** The full calendar, opened on this way to meet when it is one option. */
  seeAllHref: string
}

export type BookingCardService = {
  slug: string
  title: string
  /** "60 min · €60 total". */
  meta: string
  policy: string | null
  /** The full calendar when no way to meet is chosen yet. */
  seeAllHref: string
  /** Ways to meet, in the order the card offers them. */
  ways: BookingCardWay[]
  /**
   * Some times could not be loaded. With no times shown, the card says so
   * instead of saying the calendar is full.
   */
  loadFailed: boolean
}

/**
 * The profile's booking card. Every service's times are rendered on the
 * server. The member picks the service, then how to meet, then a time: each
 * time shows once, and the choice travels into the booking.
 */
export function BookingCard({
  services,
  labels,
}: {
  services: BookingCardService[]
  labels: {
    heading: string
    chooseService: string
    howToMeet: string
    timesIn: string
    full: string
    loadFailed: string
    laterDates: string
    seeAll: string
    noAccount: string
  }
}) {
  const [selected, setSelected] = useState(services[0]?.slug ?? "")
  const [modeBySlug, setModeBySlug] = useState<Record<string, string>>({})
  const headingId = useId()
  const serviceLabelId = useId()
  const modeLabelId = useId()
  const service = services.find((item) => item.slug === selected) ?? services[0]
  if (!service) return null
  const way =
    service.ways.find((item) => item.mode === modeBySlug[service.slug]) ??
    service.ways[0]
  const days = way?.days ?? []
  const hasSlots = days.length > 0
  const seeAllHref = way?.seeAllHref ?? service.seeAllHref

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-5 rounded-3xl border bg-card p-6"
    >
      <h2
        id={headingId}
        tabIndex={-1}
        className="font-display text-2xl font-medium tracking-tight outline-none"
      >
        {labels.heading}
      </h2>

      {services.length > 1 ? (
        <div className="flex flex-col gap-2">
          <p id={serviceLabelId} className="text-sm text-muted-foreground">
            {labels.chooseService}
          </p>
          <ChoiceRows
            labelledBy={serviceLabelId}
            selectedKey={service.slug}
            onSelectionChange={setSelected}
            items={services.map((item) => ({
              id: item.slug,
              title: item.title,
              meta: item.meta,
            }))}
          />
        </div>
      ) : (
        <div className="flex flex-col">
          <p className="font-medium">{service.title}</p>
          <p className="text-sm text-muted-foreground">{service.meta}</p>
        </div>
      )}

      {/* How to meet comes before the time (PROF-05): one segment per way,
          then each time once. */}
      {service.ways.length > 1 && way ? (
        <div className="flex flex-col gap-2">
          <p id={modeLabelId} className="text-sm text-muted-foreground">
            {labels.howToMeet}
          </p>
          <SegmentedControl
            labelledBy={modeLabelId}
            selectedKey={way.mode}
            onSelectionChange={(mode) =>
              setModeBySlug((current) => ({ ...current, [service.slug]: mode }))
            }
            items={service.ways.map((item) => {
              const Icon = MODE_ICONS[item.mode]
              return {
                id: item.mode,
                textValue: item.label,
                label: (
                  <>
                    <Icon aria-hidden className="size-4 shrink-0" />
                    {item.label}
                  </>
                ),
              }
            })}
          />
        </div>
      ) : null}

      {hasSlots ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">{labels.timesIn}</p>
          {days.map((day) => (
            <div key={day.key} className="flex flex-col gap-2">
              <p className="text-sm font-medium">{day.label}</p>
              <ul className="grid grid-cols-3 gap-2">
                {day.slots.map((slot) => (
                  <li key={slot.href}>
                    <Link
                      href={slot.href}
                      data-testid="profile-upcoming-slot"
                      data-event-slug={service.slug}
                      aria-label={slot.ariaLabel}
                      className={cn(
                        "flex min-h-11 flex-col items-center justify-center border border-input-border bg-background px-2 text-sm font-medium tabular-nums transition-colors hover:border-primary hover:bg-teal-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none dark:hover:bg-teal-950",
                        slot.place ? "rounded-2xl py-1" : "rounded-full"
                      )}
                    >
                      {slot.time}
                      {slot.place ? (
                        <span
                          aria-hidden
                          className="max-w-full truncate text-xs font-normal text-muted-foreground"
                        >
                          {slot.place}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-muted/60 px-4 py-3 text-sm">
          {service.loadFailed ? labels.loadFailed : labels.full}
        </p>
      )}

      <Link
        href={seeAllHref}
        data-testid="profile-see-all-times"
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-primary underline underline-offset-4"
      >
        {hasSlots || service.loadFailed ? labels.seeAll : labels.laterDates}
        <ArrowRightIcon aria-hidden className="size-4" />
      </Link>

      <ul className="flex flex-col gap-1 border-t pt-4 text-sm text-muted-foreground">
        {/* Duration, price and the registration check are already on the
            page; here only what helps the decision now. */}
        <li>{labels.noAccount}</li>
        {service.policy ? <li>{service.policy}</li> : null}
      </ul>
    </section>
  )
}
