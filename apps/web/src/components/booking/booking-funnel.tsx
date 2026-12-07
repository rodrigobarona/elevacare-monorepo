"use client"

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { useTranslations } from "next-intl"
import {
  ApiClientError,
  type PublicEventTypeMode,
  type PublicSlot,
} from "@eleva/api-client"
import {
  cancellationDeadlines,
  describeCancellationDeadlines,
  describeCancellationPolicy,
  type CancellationPolicy,
} from "@eleva/config/cancellation-policy"
import { intlLocale, type Locale } from "@eleva/config/i18n"
import {
  CalendarCheckIcon,
  ClockIcon,
  EnvelopeIcon,
  InfoIcon,
  ShieldCheckIcon,
} from "@eleva/icons"
import {
  BookingCheckoutPayment,
  type BookingCheckoutTotals,
} from "@eleva/billing/client"
import { Button } from "@eleva/ui/components/button"
import { Field, FieldError, FieldLabel } from "@eleva/ui/components/field"
import { Alert, AlertDescription, AlertTitle } from "@eleva/ui/components/alert"
import { Input } from "@eleva/ui/components/input"
import { Textarea } from "@eleva/ui/components/textarea"
import { BookingSummary } from "@eleva/ui/components/booking/booking-summary"
import { useBookingChrome } from "./booking-chrome-context"
import { ConsentCheckbox } from "@eleva/ui/components/booking/consent-checkbox"
import { CountrySelect } from "@eleva/ui/components/booking/country-select"
import { LanguageChips } from "@eleva/ui/components/booking/language-chips"
import {
  ModeCards,
  type ModeCardItem,
} from "@eleva/ui/components/booking/mode-cards"
import { SlotPicker } from "@eleva/ui/components/booking/slot-picker"
import { gatewayMarketingPath } from "@eleva/site-chrome/gateway-marketing-url"
import {
  TimeZoneLine,
  resolvedTimeZone,
} from "@eleva/ui/components/booking/timezone-select"
import { formatBookingPrice } from "@eleva/ui/components/booking/price-tag"
import {
  evaluateModes,
  shouldSkipMeetStep,
} from "@eleva/ui/lib/booking/mode-bookable"
import { formatCountdown, isExpired } from "@eleva/ui/lib/booking/countdown"
import { displayLanguage } from "@eleva/ui/lib/booking/display-names"
import { toE164 } from "@eleva/ui/lib/booking/e164"
import { guestSignupPath } from "@eleva/config/guest-signup"
import { maskPhone } from "@eleva/config/phone"
import { slotRequiresApproval } from "@eleva/config/booking-settings"
import {
  addDaysToKey,
  dateKeyInZone,
  zoneCity,
} from "@eleva/ui/lib/booking/slot-groups"
import { createPublicApiClient } from "@/lib/public-api"
import { downloadBookingIcs } from "@eleva/calendar/ics-download"
import {
  calendarLinks,
  type CalendarLinks,
} from "@eleva/calendar/calendar-links"
import {
  FormCard,
  FunnelStepper,
  StepHeader,
} from "@/components/booking/booking-chrome"
import { UrgentHelp } from "@eleva/dashboard/urgent-help"
import { BookingDone } from "@/components/booking/booking-done"
import { ExpertAvatar } from "@/components/expert-avatar"
import { Link } from "@/i18n/navigation"
import type { FunnelConsentDoc } from "@/lib/booking-consents"
import {
  bookingReturnUrl,
  checkoutReturnPath,
  updateFunnelReturnPayment,
  clearFunnelReturn,
  confirmLockKey,
  consumeFunnelRestore,
  loadFunnelReturn,
  releaseConfirmLock,
  saveFunnelReturn,
  takeFunnelRestore,
  tryAcquireConfirmLock,
} from "@/lib/funnel-return"
import {
  classifyCheckoutRecoveryError,
  initialFunnelLanguage,
  initialFunnelStep,
  mapConfirmError,
  mapReserveError,
  previousFunnelStep,
  reconcileSlotWindow,
  type FunnelStep,
} from "@/lib/funnel-state"
import { pickLocalizedText, type LocalizedText } from "@/lib/localized-text"

type Reservation = {
  reservationId: string
  reservationToken: string
  expiresAt: string
  /** Server decision at reserve; absent on holds saved before it existed. */
  requiresApproval?: boolean
}

type Payment = {
  clientSecret: string
  checkoutSessionId: string
  bookingId: string
  publishableKey: string
}

/** Days of open times loaded at once (the slots API allows up to 31). */
const WINDOW_DAYS = 28
/** Empty windows skipped while looking for the first open time (~3 months). */
const MAX_AUTO_SKIPPED_WINDOWS = 2

/** Warn this long before a booking hold ends (WCAG 2.2.1 needs >= 20 s). */
const HOLD_WARNING_MS = 60_000
export function BookingFunnel({
  locale,
  expertName,
  expertHeadline = null,
  expertAvatarUrl = null,
  username,
  eventSlug,
  title,
  modes,
  cancellationPolicy,
  requiresApproval = false,
  instantBookLeadMinutes = null,
  geoCountry,
  geoTimeZone,
  consents,
  aiProcessingConsent,
  linkToken,
  linkNote,
  specialPriceCents,
  pinnedModeId,
  initialModeId,
  initialSlot,
}: {
  locale: Locale
  expertName: string
  /** e.g. "Physiotherapist · Lisbon", shown under the expert's name. */
  expertHeadline?: string | null
  expertAvatarUrl?: string | null
  username: string
  eventSlug: string
  title: LocalizedText
  modes: PublicEventTypeMode[]
  cancellationPolicy: CancellationPolicy
  requiresApproval?: boolean
  instantBookLeadMinutes?: number | null
  geoCountry: string
  geoTimeZone: string
  consents: FunnelConsentDoc[]
  aiProcessingConsent: { version: string; href: string }
  linkToken?: string
  linkNote?: string | null
  specialPriceCents?: number | null
  pinnedModeId?: string | null
  initialModeId?: string | null
  initialSlot?: PublicSlot | null
}) {
  const t = useTranslations("booking")
  const offerTitle = pickLocalizedText(title, locale)
  const languageOptions = useMemo(() => {
    const ids = new Set<string>()
    for (const mode of modes) {
      for (const language of mode.languages)
        ids.add(language.split("-")[0] ?? language)
    }
    return [...ids].map((id) => ({
      id,
      label: t.has(`languages.${id}` as "languages.en")
        ? t(`languages.${id}` as "languages.en")
        : displayLanguage(id, locale),
    }))
  }, [locale, modes, t])

  const [country, setCountry] = useState(geoCountry)
  const [language, setLanguage] = useState(() =>
    initialFunnelLanguage(
      locale,
      modes.flatMap((mode) => mode.languages)
    )
  )
  const [timeZone, setTimeZone] = useState(() => resolvedTimeZone(geoTimeZone))
  const [modeId, setModeId] = useState<string | null>(
    pinnedModeId ?? initialModeId ?? null
  )
  const [slot, setSlot] = useState<PublicSlot | null>(initialSlot ?? null)
  const [slots, setSlots] = useState<PublicSlot[]>([])
  const [slotsRequest, setSlotsRequest] = useState<{
    key: string
    error: boolean
  }>({ key: "", error: false })
  // First civil day of the loaded window of open times.
  const [fromKey, setFromKey] = useState(() =>
    dateKeyInZone(
      initialSlot?.start ?? new Date().toISOString(),
      resolvedTimeZone(geoTimeZone)
    )
  )
  const windowsToAutoSkip = useRef(MAX_AUTO_SKIPPED_WINDOWS)
  // "Next available": the first open time found when the calendar opens.
  const [earliest, setEarliest] = useState<PublicSlot | null>(null)
  const earliestRef = useRef<PublicSlot | null>(null)
  const seekingEarliest = useRef(true)
  // Mirrors `slot` for the slots effect, which must not re-run on a pick.
  const slotRef = useRef<PublicSlot | null>(slot)
  useEffect(() => {
    slotRef.current = slot
  }, [slot])
  // The chosen time stopped being open: the time step says so.
  const [slotGone, setSlotGone] = useState(false)
  // The time that was just taken, to name it on the time step.
  const [goneStart, setGoneStart] = useState<string | null>(null)
  // When a hold ends, focus moves to "See open times": the pay form that
  // held focus goes away.
  const seeTimesRef = useRef<HTMLButtonElement>(null)
  const dateLocale = intlLocale(locale)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [taxId, setTaxId] = useState("")
  const [intakeNotes, setIntakeNotes] = useState("")
  const [granted, setGranted] = useState<Record<string, boolean>>({})
  const [showTaxId, setShowTaxId] = useState(false)
  const consentHref = (kind: string) =>
    consents.find((doc) => doc.kind === kind)?.href ?? "#"
  const [aiOptIn, setAiOptIn] = useState(false)
  const aiProcessingHref = aiProcessingConsent?.href
  const [reservation, setReservation] = useState<Reservation | null>(null)
  // Stripe's amounts on the pay step, shown in the order summary.
  const [totals, setTotals] = useState<BookingCheckoutTotals | null>(null)
  const [holdExtendedNotice, setHoldExtendedNotice] = useState(false)
  const [payment, setPayment] = useState<Payment | null>(null)
  /** Getting the open session's client secret back after a redirect. */
  const [checkoutRecovery, setCheckoutRecovery] = useState<
    "idle" | "loading" | "failed"
  >("idle")
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [holdExtend, setHoldExtend] = useState<
    "idle" | "pending" | "limit" | "failed"
  >("idle")
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [paymentInFlight, setPaymentInFlight] = useState(false)
  const [confirmState, setConfirmState] = useState<
    "idle" | "pending" | "confirmed" | "failed"
  >("idle")
  const [settledStatus, setSettledStatus] = useState<
    "confirmed" | "awaiting_confirmation" | null
  >(null)
  const confirmInFlight = useRef(false)
  const isRequest =
    settledStatus != null
      ? settledStatus === "awaiting_confirmation"
      : reservation?.requiresApproval != null
        ? reservation.requiresApproval
        : slot
          ? slotRequiresApproval({
              requiresApproval,
              instantBookLeadMinutes,
              startsAt: new Date(slot.start),
              now: new Date(nowMs),
            })
          : requiresApproval

  const evaluations = evaluateModes(modes, {
    memberCountry: country,
    language,
  })
  const skipMeet =
    Boolean(pinnedModeId) ||
    shouldSkipMeetStep(modes, { memberCountry: country, language }) != null
  const backInput = { pinnedModeId, skipToWhen: skipMeet }
  const [step, setStep] = useState<FunnelStep>(() =>
    initialFunnelStep({
      pinnedModeId,
      skipToWhen: skipMeet,
      carriedModeId: initialModeId,
      hasCarriedSlot: initialSlot != null,
    })
  )
  const { setLanguageLocked } = useBookingChrome()
  // A language switch reloads the page: once she has typed details or holds
  // a time (even after stepping back), it would lose them.
  const hasStateToKeep =
    step === "details" ||
    step === "pay" ||
    step === "done" ||
    reservation != null ||
    name.trim() !== "" ||
    email.trim() !== ""
  useEffect(() => {
    setLanguageLocked(hasStateToKeep)
  }, [hasStateToKeep, setLanguageLocked])

  const fieldId = useId()
  const stepHeadingRef = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(step)
  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    stepHeadingRef.current?.focus()
  }, [step])

  const inferredMode = shouldSkipMeetStep(modes, {
    memberCountry: country,
    language,
  })
  const selectedMode =
    modes.find(
      (mode) => mode.id === (modeId ?? pinnedModeId ?? inferredMode?.id)
    ) ?? null
  // Bumped by "Try again" so a failed window is fetched once more.
  const [slotsAttempt, setSlotsAttempt] = useState(0)
  const slotsKey = selectedMode
    ? `${selectedMode.id}:${fromKey}:${timeZone}:${slotsAttempt}`
    : ""
  const slotsLoading = Boolean(selectedMode) && slotsRequest.key !== slotsKey
  const slotsError = slotsRequest.key === slotsKey && slotsRequest.error

  useEffect(() => {
    if (!selectedMode) return
    // Midnight UTC a day either side of the window covers every offset
    // from UTC-12 to UTC+14 (30 days, inside the API's 31). The picker shows
    // only days from `fromKey` in the member's zone.
    const from = new Date(`${addDaysToKey(fromKey, -1)}T00:00:00Z`)
    const to = new Date(`${addDaysToKey(fromKey, WINDOW_DAYS + 1)}T00:00:00Z`)
    const api = createPublicApiClient()
    const key = `${selectedMode.id}:${fromKey}:${timeZone}:${slotsAttempt}`
    let cancelled = false
    api.public
      .getSlots(username, eventSlug, {
        modeId: selectedMode.id,
        from: from.toISOString(),
        to: to.toISOString(),
        tz: timeZone,
        ...(linkToken ? { linkToken } : {}),
      })
      .then((result) => {
        if (cancelled) return
        const inWindow = result.slots
          .filter((item) => dateKeyInZone(item.start, timeZone) >= fromKey)
          .sort((a, b) => a.start.localeCompare(b.start))
        // An empty strip reads as "unavailable" when the next open time is
        // only weeks away: look further before showing it.
        if (inWindow.length === 0 && windowsToAutoSkip.current > 0) {
          windowsToAutoSkip.current -= 1
          setFromKey(addDaysToKey(fromKey, WINDOW_DAYS))
          return
        }
        windowsToAutoSkip.current = 0
        // Anything this window covers but the API no longer lists is stale:
        // "Next available" is replaced (or the search resumes) and a chosen
        // time that was booked meanwhile is cleared, with a message.
        const next = reconcileSlotWindow({
          state: {
            earliest: earliestRef.current,
            seeking: seekingEarliest.current,
            selected: slotRef.current,
          },
          slots: result.slots,
          fromKey,
          windowEnd: addDaysToKey(fromKey, WINDOW_DAYS),
          dayOf: (item) => dateKeyInZone(item.start, timeZone),
        })
        seekingEarliest.current = next.seeking
        if (next.earliest !== earliestRef.current) {
          earliestRef.current = next.earliest
          setEarliest(next.earliest)
        }
        if (next.selectionGone) {
          setGoneStart(slotRef.current?.start ?? null)
          setSlot(null)
          setSlotGone(true)
        }
        setSlots(result.slots)
        setSlotsRequest({ key, error: false })
      })
      .catch(() => {
        if (cancelled) return
        setSlots([])
        setSlotsRequest({ key, error: true })
      })
    return () => {
      cancelled = true
    }
  }, [
    eventSlug,
    fromKey,
    linkToken,
    selectedMode,
    slotsAttempt,
    timeZone,
    username,
  ])

  // The browser keeps no client secret across a payment redirect. Asking
  // for the session again with the same reservation and code returns the
  // open one. Only a hold that is gone shows the restart card; a code that
  // no longer applies is dropped; anything else keeps the hold and offers
  // another try. Each call takes a ticket: an answer that arrives after a
  // newer recovery, or after she moved to another hold, is ignored.
  const recoveryTicket = useRef<{
    hold: Reservation
    fallback: Payment
    promoCode: string | null
  } | null>(null)
  const currentReservationId = useRef<string | null>(null)
  useEffect(() => {
    currentReservationId.current = reservation?.reservationId ?? null
  }, [reservation])

  const recoverCheckoutSession = useCallback(
    (hold: Reservation, fallback: Payment, promoCode: string | null) => {
      const ticket = { hold, fallback, promoCode }
      recoveryTicket.current = ticket
      currentReservationId.current = hold.reservationId
      const isCurrent = () =>
        recoveryTicket.current === ticket &&
        currentReservationId.current === hold.reservationId
      const request = (code: string | null) =>
        createPublicApiClient().payments.checkoutSession({
          reservationId: hold.reservationId,
          reservationToken: hold.reservationToken,
          returnPath: checkoutReturnPath(),
          ...(code ? { promoCode: code } : {}),
        })
      const outcome = (error: unknown) =>
        classifyCheckoutRecoveryError(
          error instanceof ApiClientError ? error.status : undefined,
          error instanceof ApiClientError ? error.body?.error : undefined
        )

      setPayment(null)
      setCheckoutRecovery("loading")
      let usedCode = promoCode
      request(promoCode)
        .catch((error: unknown) => {
          if (!promoCode || outcome(error) !== "promoInvalid") throw error
          usedCode = null
          return request(null)
        })
        .then((session) => {
          if (!isCurrent()) return
          setPayment(session)
          setAppliedPromo(usedCode)
          if (usedCode !== promoCode) setFormError("promoDropped")
          setCheckoutRecovery("idle")
          updateFunnelReturnPayment(session, usedCode)
        })
        .catch((error: unknown) => {
          if (!isCurrent()) return
          if (outcome(error) === "holdGone") {
            setReservation({ ...hold, expiresAt: new Date(0).toISOString() })
            setPayment(fallback)
            setCheckoutRecovery("idle")
            return
          }
          setCheckoutRecovery("failed")
        })
    },
    []
  )

  const retryCheckoutRecovery = useCallback(() => {
    const last = recoveryTicket.current
    if (last) recoverCheckoutSession(last.hold, last.fallback, last.promoCode)
  }, [recoverCheckoutSession])

  const confirmPaidHold = useCallback(
    async (hold: Reservation, paid: Payment) => {
      const lockKey = confirmLockKey(hold.reservationId, paid.checkoutSessionId)
      if (confirmInFlight.current || !tryAcquireConfirmLock(lockKey)) return
      confirmInFlight.current = true
      setConfirmState("pending")
      setFormError(null)
      try {
        const api = createPublicApiClient()
        const result = await api.bookings.confirm({
          reservationId: hold.reservationId,
          reservationToken: hold.reservationToken,
          checkoutSessionId: paid.checkoutSessionId,
        })
        setPayment({ ...paid, bookingId: result.bookingId })
        // After a payment redirect the browser kept no contact details:
        // the API hands back what she typed so the thank-you page has them.
        if (result.contact) {
          setName((current) => current || result.contact?.name || "")
          setEmail((current) => current || result.contact?.email || "")
          setPhone((current) => current || result.contact?.phone || "")
        }
        setSettledStatus(result.status)
        setConfirmState("confirmed")
        clearFunnelReturn()
      } catch (error) {
        releaseConfirmLock(lockKey)
        // Stripe has the payment but it has not settled (e.g. MB WAY waiting
        // for approval in the app): the webhook confirms; show pending.
        if (
          error instanceof ApiClientError &&
          error.body?.error === "PAYMENT_PENDING"
        ) {
          setConfirmState("pending")
          return
        }
        // Declined after a redirect: back to pay, which offers another try
        // or a restart when the hold has lapsed.
        if (
          error instanceof ApiClientError &&
          error.body?.error === "PAYMENT_FAILED"
        ) {
          setFormError("paymentFailed")
          setConfirmState("idle")
          setStep("pay")
          if (!paid.clientSecret) {
            recoverCheckoutSession(
              hold,
              paid,
              loadFunnelReturn({ allowExpired: true })?.promoCode ?? null
            )
          }
          return
        }
        if (error instanceof ApiClientError) {
          setFormError(mapConfirmError(error.body?.error))
        } else {
          setFormError("confirmFailed")
        }
        setConfirmState("failed")
      } finally {
        confirmInFlight.current = false
      }
    },
    [recoverCheckoutSession]
  )

  const onDetails = step === "details"
  const onPay = step === "pay"
  useEffect(() => {
    if (step === "done") return
    if (!reservation && !onDetails) return
    setNowMs(Date.now())
    const id = window.setInterval(
      () => setNowMs(Date.now()),
      reservation && onPay ? 1000 : 30_000
    )
    return () => window.clearInterval(id)
  }, [reservation, onDetails, onPay, step])

  // Layout effect so Stripe query params are read before next-intl / App
  // Router client navigations can strip search (setTimeout(0) was too late).
  // Module memo in takeFunnelRestore survives Strict Mode remounts; the ref
  // makes the side effects (recovery request) run once per restore.
  const handledRestore = useRef<string | null>(null)
  useLayoutEffect(() => {
    const restored = takeFunnelRestore()
    if (!restored) return
    const restoreKey = `${restored.status}:${restored.checkoutSessionId}`
    if (handledRestore.current === restoreKey) return
    handledRestore.current = restoreKey
    const { status, snapshot } = restored
    // No client secret is stored: confirming needs only the session id.
    const restoredPayment: Payment = { ...snapshot.payment, clientSecret: "" }
    setReservation(snapshot.reservation)
    setAppliedPromo(snapshot.promoCode ?? null)
    setSlot(snapshot.slot)
    setModeId(snapshot.modeId)
    setTimeZone(resolvedTimeZone(snapshot.timeZone))
    setCountry(snapshot.country)
    if (
      snapshot.language === "en" ||
      snapshot.language === "pt" ||
      snapshot.language === "es"
    ) {
      setLanguage(snapshot.language)
    }
    if (status === "succeeded") {
      setPayment(restoredPayment)
      setStep("done")
      void confirmPaidHold(snapshot.reservation, restoredPayment)
    } else if (status === "processing") {
      setPayment(restoredPayment)
      consumeFunnelRestore()
      setConfirmState("pending")
      setStep("done")
    } else {
      // Keep the snapshot so a later Stripe retry can restore confirmation.
      // The open session's client secret comes back from the API (same
      // reservation and code reuse the open session).
      setFormError("generic")
      setStep("pay")
      recoverCheckoutSession(
        snapshot.reservation,
        restoredPayment,
        snapshot.promoCode ?? null
      )
    }
    window.history.replaceState({}, "", bookingReturnUrl())
  }, [confirmPaidHold, recoverCheckoutSession])

  const holdExpired =
    reservation != null &&
    !paymentInFlight &&
    isExpired(reservation.expiresAt, nowMs)
  useEffect(() => {
    if (holdExpired && step === "pay") seeTimesRef.current?.focus()
  }, [holdExpired, step])
  const holdActive =
    reservation != null && !isExpired(reservation.expiresAt, nowMs)
  const holdEndingSoon =
    holdActive &&
    !paymentInFlight &&
    new Date(reservation.expiresAt).getTime() - nowMs <= HOLD_WARNING_MS
  // Before a way to meet is chosen, the summary shows the lowest price,
  // as "from" when the ways cost differently.
  const modePrices = modes.map((mode) => mode.priceCents)
  const priceFrom =
    specialPriceCents == null &&
    selectedMode == null &&
    new Set(modePrices).size > 1
  const priceCents =
    specialPriceCents ??
    selectedMode?.priceCents ??
    (modePrices.length > 0 ? Math.min(...modePrices) : 0)
  const extraCountries = useMemo(
    () => modes.flatMap((mode) => mode.countryScopeCodes),
    [modes]
  )

  const cards: ModeCardItem[] = evaluations.map(({ mode, result }) => ({
    id: mode.id,
    kind: mode.mode,
    title:
      mode.mode === "in_person" && mode.location
        ? mode.location.name
        : t(`modes.${mode.mode}.title`),
    description: t(`modes.${mode.mode}.description`),
    locationName: mode.location?.name,
    city: mode.location?.city,
    priceCents: specialPriceCents ?? mode.priceCents,
    durationMinutes: mode.durationMinutes,
    disabled: !result.ok,
    disabledReason: result.ok ? undefined : result.error,
  }))

  // One date format across the step: "Tue, 17 Nov, 10:00–11:00", with the
  // zone on its own line ("Lisbon time").
  const whenLabel = slot
    ? new Intl.DateTimeFormat(dateLocale, shortDateTime(timeZone)).formatRange(
        new Date(slot.start),
        new Date(slot.end)
      )
    : t("summary.chooseTime")
  const whenZone = slot
    ? t("summary.zone", { city: zoneCity(timeZone, locale) })
    : undefined
  const heldWhen = slot
    ? new Intl.DateTimeFormat(dateLocale, shortDateTime(timeZone)).format(
        new Date(slot.start)
      )
    : ""

  const policyCopy = describeCancellationPolicy(cancellationPolicy, locale)
  const isFree = !priceFrom && priceCents === 0
  const deadlineFormat = new Intl.DateTimeFormat(
    dateLocale,
    shortDateTime(timeZone)
  )
  const policyDeadlines = slot
    ? describeCancellationDeadlines(
        cancellationDeadlines({
          policy: cancellationPolicy,
          bookedAt: new Date(nowMs),
          startsAt: new Date(slot.start),
        }),
        locale,
        // Keep the date on one line ("Mon, 16 Nov, 16:00").
        (date) => deadlineFormat.format(date).replace(/ /g, "\u00a0")
      )
    : undefined

  const locationCopy = selectedMode
    ? selectedMode.mode === "in_person" && selectedMode.location
      ? `${selectedMode.location.name}, ${selectedMode.location.city}`
      : t(`modes.${selectedMode.mode}.title`)
    : undefined

  function goBack() {
    const previous = previousFunnelStep(step, backInput)
    if (previous) setStep(previous)
  }

  async function holdAndPay() {
    if (!selectedMode) return
    // The chosen time is gone (for example after a time-zone change):
    // send the member back to pick another rather than doing nothing.
    if (!slot) {
      setSlotGone(true)
      setStep("when")
      return
    }
    // The phone field shows only for phone sessions; a number typed for an
    // earlier phone choice is neither checked nor sent.
    const needsPhone = selectedMode.mode === "phone"
    const e164 = needsPhone ? toE164(phone, country) : undefined
    if (needsPhone && !e164) {
      setFormError("phoneRequired")
      return
    }
    // Ticking "terms" also confirms age; the privacy notice is shown, not
    // ticked. All four records are still sent with their versions.
    if (!granted.health_data_processing || !granted.terms) {
      setFormError("consentsRequired")
      // Take her to the first box still to tick.
      const firstMissing = !granted.health_data_processing
        ? "health_data_processing"
        : "terms"
      requestAnimationFrame(() =>
        document.getElementById(firstMissing)?.focus()
      )
      return
    }
    // Free sessions have no invoice, so a tax number typed earlier is dropped.
    const normalizedTaxId = isFree
      ? ""
      : taxId.replace(/[\s.-]/g, "").toUpperCase()
    if (normalizedTaxId && !/^[A-Z0-9]{8,32}$/.test(normalizedTaxId)) {
      setFormError("taxIdInvalid")
      return
    }

    setIsSubmitting(true)
    setFormError(null)
    setNowMs(Date.now())
    const api = createPublicApiClient()
    try {
      const activeHold =
        reservation && new Date(reservation.expiresAt).getTime() > Date.now()
          ? reservation
          : null
      const reserved =
        activeHold ??
        (await api.bookings.reserve({
          username,
          eventTypeModeId: selectedMode.id,
          startsAt: slot.start,
          endsAt: slot.end,
          timezone: timeZone,
          language,
          memberCountry: country,
          ...(linkToken ? { linkToken } : {}),
          guest: {
            email,
            name,
            ...(e164 ? { phone: e164 } : {}),
            ...(normalizedTaxId ? { taxId: normalizedTaxId } : {}),
          },
          ...(e164 ? { phone: e164 } : {}),
          ...(intakeNotes.trim() ? { intakeNotes: intakeNotes.trim() } : {}),
          consents: consents.map((doc) => ({
            kind: doc.kind,
            version: doc.version,
          })),
          ...(aiOptIn ? { aiProcessing: true } : {}),
          cancellationPolicy,
        }))
      if (!activeHold) setReservation(reserved)
      if (priceCents === 0) {
        const confirmed = await api.bookings.confirm({
          reservationId: reserved.reservationId,
          reservationToken: reserved.reservationToken,
        })
        setPayment({
          clientSecret: "",
          checkoutSessionId: "",
          bookingId: confirmed.bookingId,
          publishableKey: "",
        })
        setSettledStatus(confirmed.status)
        setConfirmState("confirmed")
        setStep("done")
        return
      }
      const session = await api.payments.checkoutSession({
        reservationId: reserved.reservationId,
        reservationToken: reserved.reservationToken,
        returnPath: checkoutReturnPath(),
      })
      setPayment(session)
      setAppliedPromo(null)
      saveFunnelReturn({
        reservation: reserved,
        payment: session,
        slot,
        modeId: selectedMode.id,
        timeZone,
        country,
        language,
      })
      setStep("pay")
    } catch (error) {
      if (error instanceof ApiClientError) {
        const code = mapReserveError(error.body?.error)
        // Someone else took the time: back to the times, naming the one that
        // went and showing that day's others. Her details stay as typed.
        if (code === "slotTaken") {
          setGoneStart(slot.start)
          setSlot(null)
          setSlotGone(true)
          setSlotsAttempt((attempt) => attempt + 1)
          setStep("when")
          return
        }
        setFormError(code)
      } else {
        setFormError("generic")
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  /** WCAG 2.2.1: warn before the hold ends and let the member extend it. */
  async function extendHold() {
    if (!reservation) return
    setHoldExtend("pending")
    try {
      const next = await createPublicApiClient().bookings.extendHold({
        reservationId: reservation.reservationId,
        reservationToken: reservation.reservationToken,
      })
      setReservation({ ...reservation, expiresAt: next.expiresAt })
      setNowMs(Date.now())
      setHoldExtend("idle")
      // The warning (and its button) goes away: say so, and put focus back
      // on Pay so keyboard users are not dropped to the top of the page.
      setHoldExtendedNotice(true)
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLButtonElement>(
            '[data-testid="booking-pay-submit"]'
          )
          ?.focus()
      })
    } catch (error) {
      setHoldExtend(
        error instanceof ApiClientError &&
          error.body?.error === "HOLD_LIMIT_REACHED"
          ? "limit"
          : "failed"
      )
    }
  }

  // The hold ran out: back to fresh times for the same way of meeting,
  // with her details kept.
  function backToTimes() {
    recoveryTicket.current = null
    setReservation(null)
    setPayment(null)
    setCheckoutRecovery("idle")
    setSlot(null)
    setFormError(null)
    setPaymentInFlight(false)
    setConfirmState("idle")
    confirmInFlight.current = false
    setSlotsAttempt((attempt) => attempt + 1)
    setStep("when")
  }

  const flowSteps: FunnelStep[] = [
    ...(skipMeet ? [] : (["meet"] as const)),
    "when",
    "details",
    ...(priceFrom || priceCents > 0 ? (["pay"] as const) : []),
  ]
  const stepIndex = flowSteps.indexOf(step)
  const expertMedia = (
    <ExpertAvatar displayName={expertName} avatarUrl={expertAvatarUrl} />
  )
  const signupHref = email ? guestSignupPath({ email, name }) : "/signup"

  if (step === "done" && slot && selectedMode) {
    const firstName = expertFirstName(expertName)
    const maskedPhone = maskPhone(toE164(phone, country) ?? phone)
    const placeName =
      selectedMode.location != null
        ? `${selectedMode.location.name}, ${selectedMode.location.city}`
        : (locationCopy ?? "")
    // A request has no confirmation or join details until it's accepted.
    const accessLine = isRequest
      ? t("done.accessRequest", { name: firstName })
      : selectedMode.mode === "phone"
        ? maskedPhone
          ? t("done.accessPhone", { name: firstName, phone: maskedPhone })
          : t("done.accessPhoneNoNumber", { name: firstName })
        : selectedMode.mode === "in_person"
          ? // In-person modes always have a location (DB check).
            t("done.accessInPerson", { name: firstName, location: placeName })
          : t("done.accessOnline")
    const startMs = new Date(slot.start).getTime()
    const stepWhen = new Intl.DateTimeFormat(
      dateLocale,
      shortDateTime(timeZone)
    )
    // Steps describe what has happened, so they follow the confirm state:
    // pending says we're confirming; a failed confirm shows only the retry.
    const replyBy = new Date(Math.min(nowMs + 24 * 60 * 60 * 1000, startMs))
    const doneSteps =
      confirmState === "failed"
        ? []
        : confirmState !== "confirmed"
          ? [
              {
                when: t("done.steps.now"),
                text: email
                  ? t("done.steps.confirming", { email })
                  : t("done.steps.confirmingInbox"),
              },
            ]
          : isRequest
            ? [
                {
                  when: t("done.steps.now"),
                  text: t("done.steps.requestSent", { name: firstName }),
                },
                {
                  when: t("done.steps.by", { when: stepWhen.format(replyBy) }),
                  text: isFree
                    ? t("done.steps.requestReplyFree", { name: firstName })
                    : t("done.steps.requestReply", { name: firstName }),
                },
              ]
            : [
                { when: t("done.steps.now"), text: t("done.steps.inbox") },
                // The 24-hour reminder only when the session is further away.
                ...(startMs - nowMs > 25 * 60 * 60 * 1000
                  ? [
                      {
                        when: stepWhen.format(
                          new Date(startMs - 24 * 60 * 60 * 1000)
                        ),
                        text: t("done.steps.reminder"),
                      },
                    ]
                  : []),
                selectedMode.mode === "online"
                  ? {
                      when: stepWhen.format(new Date(startMs - 15 * 60 * 1000)),
                      text: t("done.steps.joinOpens"),
                    }
                  : {
                      when: stepWhen.format(new Date(startMs)),
                      text: accessLine,
                    },
              ]
    const calendarLocation =
      selectedMode.mode === "in_person"
        ? placeName
        : selectedMode.mode === "phone"
          ? maskedPhone
            ? t("done.phoneLocation", { phone: maskedPhone })
            : t("modes.phone.title")
          : t("done.videoLocation")
    let links: CalendarLinks | null = null
    try {
      links = calendarLinks({
        title: `${offerTitle} · ${expertName}`,
        details: accessLine,
        location: calendarLocation,
        start: slot.start,
        end: slot.end,
      })
    } catch {
      links = null
    }
    return (
      <BookingDone
        confirmState={confirmState}
        isRequest={isRequest}
        errorMessage={formError ? t(`errors.${formError}`) : null}
        onRetry={
          reservation && payment
            ? () => void confirmPaidHold(reservation, payment)
            : undefined
        }
        expertFirstName={firstName}
        expertName={expertName}
        offerTitle={offerTitle}
        media={expertMedia}
        whenLong={new Intl.DateTimeFormat(dateLocale, {
          weekday: "long",
          day: "numeric",
          month: "long",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
          timeZone,
        }).formatRange(new Date(slot.start), new Date(slot.end))}
        zoneLabel={t("summary.zone", { city: zoneCity(timeZone, locale) })}
        modeLabel={locationCopy ?? t(`modes.${selectedMode.mode}.title`)}
        priceLabel={
          isFree ? t("summary.free") : formatBookingPrice(priceCents, locale)
        }
        accessLine={accessLine}
        accessInCard={isRequest || selectedMode.mode !== "online"}
        email={email}
        steps={doneSteps}
        changeLines={
          isFree
            ? [t("policy.free")]
            : policyDeadlines && policyDeadlines.length > 0
              ? policyDeadlines
              : policyCopy.lines.slice(0, 1)
        }
        calendar={links}
        signupHref={signupHref}
        headingRef={stepHeadingRef}
        onDownloadIcs={() =>
          downloadBookingIcs({
            uid: payment?.bookingId ?? reservation?.reservationId ?? eventSlug,
            summary: `${offerTitle} · ${expertName}`,
            description: accessLine,
            start: slot.start,
            end: slot.end,
            timeZone,
            location: calendarLocation,
            expertName,
            memberName: name,
            memberEmail: email,
          })
        }
      />
    )
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-12">
      {/* Who they are booking comes first: above the steps on phones,
          beside them on desktop. */}
      <BookingSummary
        expertName={expertName}
        expertHeadline={expertHeadline}
        profileLink={
          <Link
            href={`/${username}`}
            className="font-medium text-primary underline underline-offset-4"
          >
            {t("summary.profile", { name: expertName })}
          </Link>
        }
        offerTitle={offerTitle}
        meta={
          selectedMode
            ? [
                t("meet.duration", { minutes: selectedMode.durationMinutes }),
                locationCopy ?? t(`modes.${selectedMode.mode}.title`),
              ].join(" · ")
            : undefined
        }
        // A released hold no longer holds a time.
        when={holdExpired && onPay ? t("summary.chooseTime") : whenLabel}
        whenNote={holdExpired && onPay ? undefined : whenZone}
        whenPending={!slot}
        whenLabel={t("summary.when")}
        priceLabel={t("summary.price")}
        priceCents={priceCents}
        locale={locale}
        specialPrice={specialPriceCents != null}
        specialPriceLabel={t("link.specialPrice")}
        freeLabel={t("summary.free")}
        priceFromLabel={
          priceFrom ? (price) => t("summary.fromPrice", { price }) : undefined
        }
        whenAction={
          onDetails && slot ? (
            <button
              type="button"
              onClick={goBack}
              aria-label={t("summary.changeTime")}
              className="inline-flex min-h-6 items-center rounded-sm text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
            >
              {t("summary.change")}
            </button>
          ) : undefined
        }
        priceRows={
          onPay && totals
            ? [
                // Price and discount only matter when they differ from the total.
                ...(totals.discount
                  ? [
                      { label: t("pay.subtotal"), value: totals.subtotal },
                      {
                        label: `${t("pay.discount")} · ${totals.discount.code}`,
                        value: `−${totals.discount.amount}`,
                      },
                    ]
                  : []),
                {
                  label: t("pay.totalToday"),
                  value: totals.total,
                  isTotal: true,
                },
              ]
            : undefined
        }
        media={expertMedia}
        // Phones keep the cancellation line in view on the first step and
        // when paying (CHK-01).
        footerOnPhones={onPay || step === "meet"}
        compactOnPhones={step === "when"}
        footer={
          onPay && !holdExpired ? (
            <>
              {/* The dated deadline for this booking, and who provides it. */}
              <p className="font-medium text-foreground">
                {policyDeadlines?.[0] ?? policyCopy.lines[0]}
              </p>
              <details>
                <summary className="inline-flex min-h-6 cursor-pointer items-center rounded-sm text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none">
                  {t("summary.fullPolicy")}
                </summary>
                <ul className="mt-2 space-y-1">
                  {[...policyCopy.lines, ...(policyDeadlines ?? [])].map(
                    (line) => (
                      <li key={line}>{line}</li>
                    )
                  )}
                </ul>
              </details>
              <p>{t("summary.provider", { name: expertName })}</p>
            </>
          ) : onDetails || (onPay && holdExpired) ? undefined : isFree ? (
            // The details step shows the policy itself; free sessions have
            // nothing to refund.
            t("policy.free")
          ) : (
            // Dated once a time is known.
            (policyDeadlines?.[0] ?? policyCopy.lines[0])
          )
        }
      />
      <section className="min-w-0">
        {stepIndex >= 0 ? (
          <FunnelStepper
            label={`${t("stepOf", { current: stepIndex + 1, total: flowSteps.length })} · ${t(`steps.${step}`)}`}
            total={flowSteps.length}
            current={stepIndex}
          />
        ) : null}

        {linkNote ? (
          <aside
            data-testid="booking-link-note"
            className="mt-6 rounded-3xl bg-primary/8 px-4 py-3 text-sm"
          >
            <p className="font-medium">{t("link.noteHeading")}</p>
            <p className="mt-1 text-muted-foreground">{linkNote}</p>
          </aside>
        ) : null}

        {step === "meet" ? (
          <div className="mt-8 space-y-8 max-sm:pb-24">
            <StepHeader
              title={t("meet.heading")}
              sub={t("meet.sub")}
              headingRef={stepHeadingRef}
            />
            <CountrySelect
              value={country}
              onChange={(next) => {
                setCountry(next)
                setSlot(null)
              }}
              locale={locale}
              extraCodes={extraCountries}
              label={t("meet.countryLabel")}
            />
            {languageOptions.length > 1 ||
            (languageOptions.length === 1 &&
              languageOptions[0]?.id !== language) ? (
              <LanguageChips
                languages={languageOptions}
                selectedKey={language}
                onSelectionChange={(id) => {
                  if (id === "en" || id === "pt" || id === "es") {
                    setLanguage(id)
                    setSlot(null)
                  }
                }}
                label={t("meet.languageLabel")}
              />
            ) : null}
            <ModeCards
              modes={cards}
              selectedKey={modeId}
              onSelectionChange={(id) => {
                windowsToAutoSkip.current = MAX_AUTO_SKIPPED_WINDOWS
                seekingEarliest.current = true
                earliestRef.current = null
                setEarliest(null)
                setModeId(id)
                setSlot(null)
              }}
              locale={locale}
              label={t("meet.heading")}
              reasonCopy={{
                MODE_NOT_AVAILABLE_IN_COUNTRY: t("meet.reasons.country"),
                MODE_LANGUAGE_MISMATCH: t("meet.reasons.language"),
                MODE_INACTIVE: t("meet.reasons.inactive"),
              }}
              alternativeHint={t("meet.alternativeHint")}
              durationLabel={(minutes) => t("meet.duration", { minutes })}
            />
            {/* Phones: the step's one action stays in reach, fixed to the
                bottom; until a way is chosen it says what is missing. */}
            <div
              data-testid="booking-meet-bar"
              className="max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-40 max-sm:border-t max-sm:bg-background max-sm:px-4 max-sm:pt-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))] max-sm:shadow-3 max-sm:[&>*]:w-full"
            >
              <Button
                data-testid="booking-continue-meet"
                size="lg"
                // Disabled reads as an instruction, so it stays legible.
                className="h-auto min-h-12 rounded-full px-6 py-2.5 text-base font-semibold whitespace-normal disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:opacity-100"
                isDisabled={!selectedMode}
                onPress={() => setStep("when")}
              >
                {selectedMode ? t("meet.continue") : t("meet.chooseToContinue")}
              </Button>
            </div>
          </div>
        ) : null}

        {step === "when" ? (
          <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
            <StepHeader
              title={t("when.heading")}
              testId="booking-when-heading"
              headingRef={stepHeadingRef}
            />
            <TimeZoneLine
              value={timeZone}
              locale={locale}
              onChange={(next) => {
                setTimeZone(next)
              }}
              labels={{
                timesIn: (city) => t("when.timesIn", { city }),
                change: t("when.changeZone"),
                changeAccessible: (city) =>
                  t("when.changeZoneAccessible", { city }),
                field: t("when.zoneField"),
                empty: t("when.zoneEmpty"),
              }}
            />
            {/* Sighted visitors see the picker's skeleton; screen readers
                hear that times are loading. */}
            <p role="status" className="sr-only">
              {slotsLoading ? (
                <span data-testid="booking-slots-loading">
                  {t("when.loading")}
                </span>
              ) : null}
            </p>
            {slotGone ? (
              <Alert
                variant="notice"
                role="alert"
                data-testid="booking-slot-gone"
              >
                <InfoIcon aria-hidden />
                <AlertDescription className="text-foreground">
                  {goneStart
                    ? t("when.slotTakenNamed", {
                        when: deadlineFormat.format(new Date(goneStart)),
                      })
                    : t("errors.slotTaken")}
                </AlertDescription>
              </Alert>
            ) : null}
            <SlotPicker
              slots={slots}
              timeZone={timeZone}
              locale={dateLocale}
              fromKey={fromKey}
              windowEndKey={addDaysToKey(fromKey, WINDOW_DAYS - 1)}
              preferDay={goneStart ? dateKeyInZone(goneStart, timeZone) : null}
              isLoading={slotsLoading}
              isError={slotsError}
              onRetry={() => setSlotsAttempt((attempt) => attempt + 1)}
              errorHelp={t.rich("when.loadErrorHelp", {
                help: (chunks) => (
                  <a
                    href={gatewayMarketingPath(locale, "/docs/members")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    {chunks}
                    <span className="sr-only"> ({t("chrome.newTab")})</span>
                  </a>
                ),
              })}
              selectedStart={slot?.start ?? null}
              onSelect={(next) => {
                setSlotGone(false)
                setGoneStart(null)
                const match = slots.find((item) => item.start === next.start)
                setSlot(
                  match ?? {
                    start: next.start,
                    end: next.end,
                    startLocal: "",
                    endLocal: "",
                  }
                )
              }}
              onLaterDates={() => {
                windowsToAutoSkip.current = 0
                setFromKey(addDaysToKey(fromKey, WINDOW_DAYS))
              }}
              onJumpTo={(key) => {
                windowsToAutoSkip.current = 0
                setFromKey(key)
              }}
              earliest={earliest}
              onSelectEarliest={(next) => {
                windowsToAutoSkip.current = 0
                setFromKey(dateKeyInZone(next.start, timeZone))
                setSlot(
                  earliest && earliest.start === next.start ? earliest : null
                )
              }}
              continueAction={(when) => (
                <Button
                  data-testid="booking-continue-when"
                  size="lg"
                  // Disabled reads as an instruction, so it stays legible.
                  className="h-auto min-h-12 rounded-full px-6 py-2.5 text-base font-semibold whitespace-normal disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:opacity-100"
                  isDisabled={!when}
                  onPress={() => setStep("details")}
                >
                  {when
                    ? t("when.continueWith", { when })
                    : t("when.pickToContinue")}
                </Button>
              )}
              backAction={
                previousFunnelStep(step, backInput) ? (
                  <Button variant="ghost" size="lg" onPress={goBack}>
                    {t("back")}
                  </Button>
                ) : undefined
              }
              labels={{
                strip: t("when.strip"),
                earlierDays: t("when.earlierDays"),
                laterDays: t("when.laterDays"),
                previous: t("when.previous"),
                next: t("when.next"),
                today: t("when.today"),
                tomorrow: t("when.tomorrow"),
                morning: t("when.morning"),
                afternoon: t("when.afternoon"),
                evening: t("when.evening"),
                noTimes: (day) => t("when.noTimes", { day }),
                loadError: t("when.loadError"),
                retry: t("when.retry"),
                skippedTo: (from, to) => t("when.skippedTo", { from, to }),
                laterDates: t("when.laterDates"),
                chooseDate: t("when.chooseDate"),
                calendar: t("when.calendar"),
                empty: t("when.empty"),
                nextAvailable: (when) => t("when.nextAvailable", { when }),
                timeAccessible: (when) => t("when.timeAccessible", { when }),
                selected: (when) => t("when.selected", { when }),
              }}
            />
          </div>
        ) : null}

        {step === "details" ? (
          <div className="mt-8 space-y-6">
            <StepHeader
              title={t("details.heading")}
              sub={t("details.sub")}
              testId="booking-details-heading"
              headingRef={stepHeadingRef}
            />
            <FormCard title={t("details.sections.contact")}>
              <Field>
                <FieldLabel htmlFor={`${fieldId}-name`}>
                  {t("details.name")}
                </FieldLabel>
                <Input
                  id={`${fieldId}-name`}
                  required
                  data-testid="booking-guest-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={`${fieldId}-email`}>
                  {t("details.email")}
                </FieldLabel>
                <Input
                  id={`${fieldId}-email`}
                  required
                  data-testid="booking-guest-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </Field>
              {/* Only a phone session needs a number. */}
              {selectedMode?.mode === "phone" ? (
                <Field>
                  <FieldLabel htmlFor={`${fieldId}-phone`}>
                    {t("details.phone")}
                  </FieldLabel>
                  <Input
                    id={`${fieldId}-phone`}
                    aria-describedby={`${fieldId}-phone-hint`}
                    aria-invalid={formError === "phoneRequired" || undefined}
                    required={selectedMode?.mode === "phone"}
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                  />
                  <p
                    id={`${fieldId}-phone-hint`}
                    className="text-sm text-muted-foreground"
                  >
                    {t("details.phoneHint")}
                  </p>
                </Field>
              ) : null}
            </FormCard>
            <FormCard
              title={t("details.sections.optional", { name: expertName })}
            >
              <Field>
                <FieldLabel htmlFor={`${fieldId}-intake`}>
                  {t("details.intakeNotes", { name: expertName })}
                </FieldLabel>
                <Textarea
                  id={`${fieldId}-intake`}
                  aria-describedby={`${fieldId}-intake-hint`}
                  data-testid="booking-intake-notes"
                  value={intakeNotes}
                  onChange={(event) => {
                    if (holdActive) return
                    setIntakeNotes(event.target.value)
                  }}
                  maxLength={8000}
                  readOnly={holdActive}
                  className={
                    holdActive ? "cursor-not-allowed opacity-50" : undefined
                  }
                />
                <p
                  id={`${fieldId}-intake-hint`}
                  className="text-sm text-muted-foreground"
                >
                  {t("details.intakeNotesHint", { name: expertName })}
                </p>
              </Field>
              {/* Urgent help stays, as one quiet line with the numbers a
                  tap away (the full block is on the profile and join page). */}
              <div
                className="text-sm text-muted-foreground"
                data-testid="booking-urgent-help"
              >
                <p>
                  {t.rich("details.urgentLine", {
                    call: (chunks) => (
                      <a
                        href="tel:112"
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        {chunks}
                      </a>
                    ),
                  })}
                </p>
                <details className="mt-1">
                  <summary className="inline-flex min-h-6 cursor-pointer items-center rounded-sm text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none">
                    {t("details.urgentMore")}
                  </summary>
                  <div className="mt-2">
                    <UrgentHelp variant="compact" />
                  </div>
                </details>
              </div>
              {priceCents > 0 ? (
                showTaxId || taxId ? (
                  <Field>
                    <FieldLabel htmlFor={`${fieldId}-tax-id`}>
                      {t("details.taxId")}
                    </FieldLabel>
                    <Input
                      id={`${fieldId}-tax-id`}
                      aria-describedby={`${fieldId}-tax-id-hint`}
                      aria-invalid={formError === "taxIdInvalid" || undefined}
                      data-testid="booking-guest-tax-id"
                      value={taxId}
                      onChange={(event) => setTaxId(event.target.value)}
                      autoComplete="off"
                      inputMode="text"
                      autoFocus={!taxId}
                    />
                    <p
                      id={`${fieldId}-tax-id-hint`}
                      className="text-sm text-muted-foreground"
                    >
                      {t("details.taxIdHint")}
                    </p>
                  </Field>
                ) : (
                  <button
                    type="button"
                    data-testid="booking-tax-id-open"
                    onClick={() => setShowTaxId(true)}
                    className="inline-flex min-h-6 items-center rounded-sm text-left text-sm font-medium text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {t("details.taxIdAdd")}
                  </button>
                )
              ) : null}
            </FormCard>
            <FormCard title={t("details.sections.confirm")}>
              {/* The policy once, as dated deadlines for this time; a free
                  session has nothing to refund. */}
              <div
                className="space-y-1 rounded-2xl bg-muted/60 p-4 text-sm"
                data-testid="booking-policy-dates"
              >
                {isFree ? (
                  <p>{t("policy.free")}</p>
                ) : (
                  <>
                    <p className="font-medium">
                      {t("policy.named", { name: policyCopy.name })}
                    </p>
                    {(policyDeadlines ?? policyCopy.lines).map((line) => (
                      <p key={line} className="text-muted-foreground">
                        {line}
                      </p>
                    ))}
                    {policyDeadlines ? (
                      <details>
                        <summary className="inline-flex min-h-6 cursor-pointer items-center rounded-sm text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none">
                          {t("summary.fullPolicy")}
                        </summary>
                        <ul className="mt-2 space-y-1 text-muted-foreground">
                          {policyCopy.lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </details>
                    ) : null}
                  </>
                )}
              </div>
              {/* Two ticks: health data on its own (an explicit, separate
                  choice), and terms with the age confirmation. The privacy
                  notice is information, linked in a sentence. Needs legal
                  review before launch (decision log, 2026-11-14, D1.3). */}
              <div className="space-y-4">
                <ConsentCheckbox
                  id="health_data_processing"
                  errorId={`${fieldId}-details-error`}
                  isInvalid={
                    formError === "consentsRequired" &&
                    !granted.health_data_processing
                  }
                  isSelected={Boolean(granted.health_data_processing)}
                  onChange={(selected) =>
                    setGranted((current) => ({
                      ...current,
                      health_data_processing: selected,
                    }))
                  }
                  label={t("details.consents.health_data_processing.label", {
                    name: expertName,
                  })}
                  description={t(
                    "details.consents.health_data_processing.description",
                    { name: expertName }
                  )}
                  details={{
                    trigger: t("details.consentDetails.trigger"),
                    triggerLabel: t("details.consentDetails.label", {
                      title: t("details.consents.health_data_processing.title"),
                    }),
                    title: t("details.consents.health_data_processing.title"),
                    close: t("details.consentDetails.close"),
                    content: (
                      <>
                        <p>
                          {t.rich(
                            "details.consents.health_data_processing.withdraw",
                            {
                              mail: (chunks) => (
                                <a
                                  href="mailto:privacy@eleva.care"
                                  className="font-medium text-primary underline underline-offset-4"
                                >
                                  {chunks}
                                </a>
                              ),
                            }
                          )}
                        </p>
                        <p>
                          {t.rich(
                            "details.consents.health_data_processing.notice",
                            {
                              link: (chunks: ReactNode) => (
                                <a
                                  href={consentHref("health_data_processing")}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-medium text-primary underline underline-offset-4"
                                >
                                  {chunks}
                                  <span className="sr-only">
                                    {" "}
                                    ({t("chrome.newTab")})
                                  </span>
                                </a>
                              ),
                            }
                          )}
                        </p>
                      </>
                    ),
                  }}
                />
                <ConsentCheckbox
                  id="terms"
                  errorId={`${fieldId}-details-error`}
                  isInvalid={formError === "consentsRequired" && !granted.terms}
                  isSelected={Boolean(granted.terms)}
                  onChange={(selected) =>
                    setGranted((current) => ({ ...current, terms: selected }))
                  }
                  label={t.rich("details.consents.terms.combined", {
                    terms: (chunks) => (
                      <a
                        href={consentHref("terms")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline underline-offset-4"
                      >
                        {chunks}
                        <span className="sr-only"> ({t("chrome.newTab")})</span>
                      </a>
                    ),
                    booking: (chunks) => (
                      <a
                        href={consentHref("adult_confirmation")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline underline-offset-4"
                      >
                        {chunks}
                        <span className="sr-only"> ({t("chrome.newTab")})</span>
                      </a>
                    ),
                  })}
                />
                <p className="text-sm text-muted-foreground">
                  {t.rich("details.privacyLine", {
                    link: (chunks) => (
                      <a
                        href={consentHref("privacy")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline underline-offset-4"
                      >
                        {chunks}
                        <span className="sr-only"> ({t("chrome.newTab")})</span>
                      </a>
                    ),
                  })}
                </p>
              </div>
              {aiProcessingHref ? (
                <div className="space-y-2 border-t border-border pt-4">
                  <p className="text-sm font-medium">
                    {t("details.optionalHeading")}
                  </p>
                  <ConsentCheckbox
                    id="ai_processing"
                    isSelected={aiOptIn}
                    onChange={setAiOptIn}
                    label={t("details.aiConsent.short")}
                    description={t("details.aiConsent.line", {
                      name: expertName,
                    })}
                    details={{
                      trigger: t("details.consentDetails.trigger"),
                      triggerLabel: t("details.consentDetails.label", {
                        title: t("details.aiConsent.title"),
                      }),
                      title: t("details.aiConsent.title"),
                      close: t("details.consentDetails.close"),
                      content: (
                        <>
                          <p>
                            {t.rich("details.aiConsent.description", {
                              name: expertName,
                              mail: (chunks) => (
                                <a
                                  href="mailto:privacy@eleva.care"
                                  className="font-medium text-primary underline underline-offset-4"
                                >
                                  {chunks}
                                </a>
                              ),
                            })}
                          </p>
                          <p>
                            {t.rich("details.aiConsent.notice", {
                              link: (chunks: ReactNode) => (
                                <a
                                  href={aiProcessingHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-medium text-primary underline underline-offset-4"
                                >
                                  {chunks}
                                  <span className="sr-only">
                                    {" "}
                                    ({t("chrome.newTab")})
                                  </span>
                                </a>
                              ),
                            })}
                          </p>
                        </>
                      ),
                    }}
                  />
                </div>
              ) : null}
            </FormCard>
            {formError ? (
              <FieldError id={`${fieldId}-details-error`}>
                {t(`errors.${formError}`)}
              </FieldError>
            ) : null}
            <div className="flex gap-3">
              <Button variant="ghost" onPress={goBack}>
                {t("back")}
              </Button>
              <Button
                data-testid="booking-continue-details"
                isDisabled={
                  !name.trim() || !email.includes("@") || isSubmitting
                }
                onPress={() => void holdAndPay()}
              >
                {isSubmitting
                  ? t("details.holding")
                  : priceCents === 0
                    ? t("details.confirmFree")
                    : t("details.hold")}
              </Button>
            </div>
          </div>
        ) : null}

        {step === "pay" && !payment && checkoutRecovery !== "idle" ? (
          <div className="mt-8" data-testid="booking-pay-recovery">
            {checkoutRecovery === "loading" ? (
              <p role="status" className="text-sm text-muted-foreground">
                {t("pay.loading")}
              </p>
            ) : (
              <div className="space-y-3">
                <FieldError>{t("pay.loadFailed")}</FieldError>
                <div className="flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    className="min-h-12 rounded-full px-6"
                    onPress={retryCheckoutRecovery}
                  >
                    {t("pay.loadRetry")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="min-h-12 rounded-full px-6"
                    onPress={backToTimes}
                  >
                    {t("pay.restart")}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : null}

        {step === "pay" && payment && reservation ? (
          <div className="mt-8 space-y-6">
            <StepHeader
              title={t("pay.heading")}
              sub={
                // The released hold is explained in its own card below.
                holdExpired
                  ? undefined
                  : !heldWhen
                    ? t("pay.sub")
                    : isRequest
                      ? t("pay.subRequest", {
                          when: heldWhen,
                          name: expertName,
                        })
                      : t("pay.subHeld", { when: heldWhen })
              }
              headingRef={stepHeadingRef}
            />
            {/* An ended hold explains itself; a payment error would contradict it. */}
            {formError && !holdExpired ? (
              <FieldError>{t(`errors.${formError}`)}</FieldError>
            ) : null}
            {holdExpired ? (
              <div className="space-y-3">
                <Alert
                  variant="notice"
                  role="alert"
                  data-testid="booking-hold-ended"
                >
                  <ClockIcon aria-hidden />
                  <AlertTitle>{t("pay.expiredTitle")}</AlertTitle>
                  <AlertDescription>{t("pay.expired")}</AlertDescription>
                </Alert>
                <Button
                  ref={seeTimesRef}
                  size="lg"
                  className="min-h-12 rounded-full px-6"
                  onPress={backToTimes}
                >
                  {t("pay.restart")}
                </Button>
              </div>
            ) : (
              <BookingCheckoutPayment
                publishableKey={payment.publishableKey}
                clientSecret={payment.clientSecret}
                locale={locale}
                appliedPromoCode={appliedPromo}
                onPromoCodeChange={async (code) => {
                  try {
                    const next =
                      await createPublicApiClient().payments.checkoutSession({
                        reservationId: reservation.reservationId,
                        reservationToken: reservation.reservationToken,
                        returnPath: checkoutReturnPath(),
                        ...(code ? { promoCode: code } : {}),
                      })
                    setPayment(next)
                    setAppliedPromo(code)
                    // A redirect-based payment returns with the new
                    // session id; keep the restore snapshot in step.
                    updateFunnelReturnPayment(next, code)
                    return null
                  } catch (error) {
                    return error instanceof ApiClientError &&
                      error.body?.error === "PROMO_INVALID"
                      ? t("pay.promoInvalid")
                      : t("pay.promoFailed")
                  }
                }}
                labels={{
                  loading: t("pay.loading"),
                  loadFailed: t("pay.loadFailed"),
                  promo: t("details.promo"),
                  promoApply: t("pay.promoApply"),
                  promoRemove: t("pay.promoRemove"),
                  promoInvalid: t("pay.promoInvalid"),
                  promoAdd: t("pay.promoAdd"),
                  subtotal: t("pay.subtotal"),
                  discount: t("pay.discount"),
                  total: t("pay.totalToday"),
                  pay: (total) => t("pay.pay", { price: total }),
                  processing: t("pay.processing"),
                  failed: t("pay.failed"),
                  declinedTitle: t("pay.declinedTitle"),
                  failedHelp: t("pay.failedHelp"),
                  failedUnknown: t("pay.failedUnknown"),
                }}
                onProcessingChange={setPaymentInFlight}
                onTotalsChange={setTotals}
                reassurance={
                  <ul
                    className="space-y-2 text-sm text-muted-foreground"
                    data-testid="booking-pay-reassurance"
                  >
                    <li className="flex gap-2.5">
                      <ShieldCheckIcon
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      {t("pay.secureLine")}
                    </li>
                    {policyDeadlines?.[0] ? (
                      // Beside the summary card on desktop it would repeat.
                      <li className="flex gap-2.5 lg:hidden">
                        <CalendarCheckIcon
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        {policyDeadlines[0]}
                      </li>
                    ) : null}
                    <li className="flex gap-2.5">
                      <EnvelopeIcon
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      {isRequest
                        ? t("pay.requestHint", { name: expertName })
                        : t("pay.emailLine")}
                    </li>
                  </ul>
                }
                onSettled={() => {
                  // The API decides: confirmed, or 409 PAYMENT_PENDING while
                  // the payment settles (the webhook then confirms).
                  setStep("done")
                  void confirmPaidHold(reservation, payment)
                }}
              >
                {/* The hold as a calm promise right where she pays; in its last
                    minute, the warning and "keep this time" take its place. */}
                {holdEndingSoon ? (
                  <div
                    className="flex flex-col gap-2 rounded-xl border border-warning bg-warning-subtle px-3 py-2.5 text-sm sm:flex-row sm:items-center sm:gap-3"
                    data-testid="booking-hold-ending"
                  >
                    <p role="alert" className="sm:min-w-0 sm:flex-1">
                      {holdExtend === "limit"
                        ? t("pay.extendLimit")
                        : holdExtend === "failed"
                          ? t("pay.extendFailed")
                          : t("pay.holdEnding")}
                    </p>
                    {holdExtend !== "limit" ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-warning bg-background sm:w-auto"
                        onPress={extendHold}
                        isDisabled={holdExtend === "pending"}
                      >
                        {t("pay.extend")}
                      </Button>
                    ) : null}
                  </div>
                ) : (
                  <p
                    className="flex items-center gap-1.5 text-sm text-primary"
                    data-testid="booking-hold-note"
                  >
                    <ClockIcon aria-hidden className="size-4 shrink-0" />
                    <span aria-live="polite" className="sr-only">
                      {holdExtendedNotice ? t("pay.extended") : ""}
                    </span>
                    {t("pay.holdNote", {
                      time: formatCountdown(
                        Math.max(
                          0,
                          new Date(reservation.expiresAt).getTime() - nowMs
                        )
                      ),
                    })}
                  </p>
                )}
              </BookingCheckoutPayment>
            )}
          </div>
        ) : null}
      </section>
    </div>
  )
}

/** "Tue, 17 Nov, 10:00": the one date format of the booking steps. */
function shortDateTime(timeZone: string): Intl.DateTimeFormatOptions {
  return {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }
}

/** "Dr. Ana Rocha" → "Ana": the name a member would use. */
function expertFirstName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/)
  const first = parts.find((part) => !part.endsWith(".")) ?? parts[0]
  return first ?? fullName
}
