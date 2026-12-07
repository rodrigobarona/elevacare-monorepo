import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { isReserved } from "@eleva/config/reserved-usernames"
import { BookingFunnel } from "@/components/booking/booking-funnel"
import { BookingLayout } from "@/components/booking/booking-layout"
import { PublicRateLimited } from "@/components/public-rate-limited"
import {
  aiProcessingConsentDoc,
  funnelConsentDocs,
} from "@/lib/booking-consents"
import { readBookingGeo } from "@/lib/booking-geo"
import { parseBookingSelection } from "@/lib/booking-selection"
import { hreflangLanguages, localePath } from "@/lib/hreflang"
import { isSupportedLocale, pickLocalizedText } from "@/lib/localized-text"
import { isNotFoundApiError, isRateLimitedApiError } from "@/lib/public-api"
import {
  findPublicSlot,
  getPublicEventType,
  getPublicExpert,
} from "@/lib/public-api-server"

type Props = {
  params: Promise<{ locale: string; username: string; eventSlug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export const dynamicParams = true

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, username, eventSlug } = await params
  if (isReserved(username)) return {}
  try {
    const [eventType, expert] = await Promise.all([
      getPublicEventType(username, eventSlug),
      getPublicExpert(username),
    ])
    const t = await getTranslations({ locale, namespace: "booking" })
    const title = pickLocalizedText(eventType.title, locale)
    const path = `/${username}/${eventSlug}`
    return {
      title: t("meta.title", { offer: title, name: expert.displayName }),
      description: t("meta.description", {
        offer: title,
        name: expert.displayName,
      }),
      alternates: {
        canonical: localePath(locale, path),
        languages: hreflangLanguages(path),
      },
    }
  } catch {
    return {}
  }
}

export default async function PublicBookingPage({
  params,
  searchParams,
}: Props) {
  const [{ locale, username, eventSlug }, query] = await Promise.all([
    params,
    searchParams,
  ])
  if (!isSupportedLocale(locale) || isReserved(username)) {
    notFound()
  }
  setRequestLocale(locale)

  const geoPromise = readBookingGeo()
  const selection = parseBookingSelection(query)

  let eventType
  let expert
  try {
    ;[eventType, expert] = await Promise.all([
      getPublicEventType(username, eventSlug),
      getPublicExpert(username),
    ])
  } catch (error) {
    if (isNotFoundApiError(error)) {
      notFound()
    }
    if (isRateLimitedApiError(error)) {
      const t = await getTranslations("booking")
      return <PublicRateLimited message={t("errors.rateLimited")} />
    }
    throw error
  }

  const geo = await geoPromise

  if (eventType.modes.length === 0) {
    notFound()
  }

  const selectedMode = selection
    ? (eventType.modes.find((mode) => mode.id === selection.modeId) ?? null)
    : null
  // A carried time that is no longer open falls back to the time step,
  // with the way to meet kept.
  const initialSlot =
    selectedMode && selection?.start
      ? await findPublicSlot({
          username: expert.username,
          eventSlug: eventType.slug,
          modeId: selectedMode.id,
          start: selection.start,
          timeZone: geo.timeZone,
        })
      : null

  return (
    <BookingLayout>
      <BookingFunnel
        locale={locale}
        expertName={expert.displayName}
        expertHeadline={expert.headline}
        expertAvatarUrl={expert.avatarUrl}
        username={expert.username}
        eventSlug={eventType.slug}
        title={eventType.title}
        modes={eventType.modes}
        cancellationPolicy={eventType.cancellationPolicy}
        requiresApproval={eventType.requiresApproval}
        instantBookLeadMinutes={eventType.instantBookLeadMinutes}
        geoCountry={geo.country}
        geoTimeZone={geo.timeZone}
        consents={funnelConsentDocs(locale)}
        aiProcessingConsent={aiProcessingConsentDoc(locale)}
        initialModeId={selectedMode?.id ?? null}
        initialSlot={initialSlot}
      />
    </BookingLayout>
  )
}
