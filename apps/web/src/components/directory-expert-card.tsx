import { getTranslations } from "next-intl/server"
import type { ListPublicExpertsResponse } from "@eleva/api-client"
import { MapPinIcon, PhoneIcon, VideoCameraIcon } from "@eleva/icons"
import { ExpertCard } from "@eleva/ui/blocks/expert-card"
import { ExpertPortrait } from "@eleva/ui/blocks/expert-portrait"
import { Link } from "@/i18n/navigation"
import { formatEur } from "@/lib/format-eur"
import { cardDuration, cardLanguages } from "@/lib/expert-card-facts"
import { isMarketplaceCategory } from "@/lib/marketplace-categories"

type Expert = ListPublicExpertsResponse["experts"][number]

const MODE_ICONS = {
  online: VideoCameraIcon,
  in_person: MapPinIcon,
  phone: PhoneIcon,
} as const

/**
 * One expert in a list (homepage and directory). Price, session length, how
 * you meet and languages sit in the same four labelled slots on every card,
 * short enough not to wrap at 390px (DISC-14); a missing value shows a dash
 * rather than moving the others.
 */
export async function DirectoryExpertCard({
  expert,
  locale,
  testId,
}: {
  expert: Expert
  locale: string
  testId: string
}) {
  const t = await getTranslations("experts")
  const areas = expert.categorySlugs
    .filter(isMarketplaceCategory)
    .slice(0, 2)
    .map((slug) => t(`categories.${slug}`))
  const none = (
    <>
      <span aria-hidden>—</span>
      <span className="sr-only">{t("card.none")}</span>
    </>
  )
  const price =
    expert.minPriceCents == null
      ? none
      : expert.minPriceCents === 0
        ? t("card.freeOption")
        : t("fromPrice", { price: formatEur(expert.minPriceCents, locale) })
  const duration = cardDuration(expert)
  const languages = cardLanguages(expert.languages)
  const wayNames = expert.modes.map((mode) => t(`card.ways.${mode}`))
  // Three ways do not fit one line: the icons stand in, named for screen
  // readers.
  const ways =
    expert.modes.length === 0 ? (
      none
    ) : expert.modes.length > 2 ? (
      <span
        role="img"
        aria-label={wayNames.join(", ")}
        className="flex items-center gap-2 py-0.5"
      >
        {expert.modes.map((mode) => {
          const Icon = MODE_ICONS[mode]
          return <Icon key={mode} aria-hidden className="size-5" />
        })}
      </span>
    ) : (
      wayNames.join(" · ")
    )

  return (
    <ExpertCard
      data-testid={testId}
      data-username={expert.username}
      href={`/${expert.username}`}
      linkAs={Link}
      media={
        <ExpertPortrait
          displayName={expert.displayName}
          avatarUrl={expert.avatarUrl}
        />
      }
      name={expert.displayName}
      headline={expert.headline}
      badge={expert.topExpertActive ? t("topExpert") : undefined}
      // Every listed expert passed the registration check.
      checkedLabel={t("checkedMark")}
      meta={areas.length > 0 ? areas.join(" · ") : undefined}
      facts={[
        { label: t("card.sessions"), value: price },
        {
          label: t("card.length"),
          value: duration
            ? duration.min === duration.max
              ? t("card.minutes", { minutes: duration.min })
              : t("card.minutesRange", { min: duration.min, max: duration.max })
            : none,
        },
        { label: t("card.meet"), value: ways },
        {
          label: t("card.speaks"),
          value:
            languages.length > 0 ? (
              <>
                <span aria-hidden>
                  {languages.map((code) => code.toUpperCase()).join(" · ")}
                </span>
                <span className="sr-only">
                  {languages.map((code) => t(`languages.${code}`)).join(", ")}
                </span>
              </>
            ) : (
              none
            ),
        },
      ]}
      action={t("card.profile")}
    />
  )
}
