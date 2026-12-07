import { defaultLocale, isLocale, type Locale } from "@eleva/config/i18n"
import { ElevaImage } from "@eleva/media/image"
import { CtaBand, ctaBandLinkClass } from "@eleva/ui/blocks/cta-band"
import { expertPortraitFrame } from "@eleva/ui/blocks/expert-card"
import { Container } from "@eleva/ui/blocks/section"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { cn } from "@eleva/ui/lib/utils"
import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Metadata } from "next"
import { H2, LINK, PublicPage } from "@/components/marketing/parts"
import { Link } from "@/i18n/navigation"
import { ADVISORS } from "@/lib/advisors"
import { hreflangLanguages, localePath } from "@/lib/hreflang"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "about" })
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: localePath(locale, "/about"),
      languages: hreflangLanguages("/about"),
    },
  }
}

const LEADERSHIP = [
  {
    id: "patriciaMota",
    name: "Patrícia Mota, PT, PhD",
    slug: "team-patricia-mota-cutout",
  },
  {
    id: "rodrigoBarona",
    name: "Rodrigo Barona",
    slug: "team-rodrigo-barona-cutout",
  },
] as const

const ROLES = {
  eleva: ["profiles", "booking", "call", "privacy"],
  expert: ["listens", "decides", "refers", "responsible"],
} as const

const VALUES = ["reach", "clear", "together", "stages"] as const

/**
 * About, built from the homepage's pieces in its own order: the founder's
 * words, the people, who does what (the deep field), what we hold to, and
 * the coral close.
 */
export default async function AboutPage({ params }: Props) {
  const { locale: requestLocale } = await params
  setRequestLocale(requestLocale)
  const locale: Locale = isLocale(requestLocale) ? requestLocale : defaultLocale
  const t = await getTranslations("about")

  return (
    <PublicPage>
      {/* The founder's own words open the page. */}
      <section className="px-4 pt-16 pb-18 sm:px-6 sm:pt-24 sm:pb-24">
        <Container>
          <figure className="max-w-[46rem]">
            <blockquote>
              <h1 className="font-display text-display text-balance">
                {t("letter.quote")}
              </h1>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span
                className={cn(
                  expertPortraitFrame,
                  "relative block size-16 shrink-0 rounded-full"
                )}
              >
                <ElevaImage
                  slug="team-patricia-mota-cutout"
                  locale={locale}
                  decorative
                  fill
                  priority
                  sizes="64px"
                />
              </span>
              <span>
                <b className="block text-lg font-medium">{t("letter.name")}</b>
                <span className="block text-base text-muted-foreground">
                  {t("letter.role")}
                </span>
              </span>
            </figcaption>
          </figure>
          <Link href="/history" className={cn(LINK, "mt-6")}>
            {t("letter.cta")}
          </Link>
        </Container>
      </section>

      {/* The people: the founders, then the board. */}
      <section
        id="team"
        className="scroll-mt-20 bg-card px-4 py-18 sm:px-6 sm:py-24"
      >
        <Container>
          <h2 className={H2}>{t("team.heading")}</h2>
          <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 lg:w-2/3">
            {LEADERSHIP.map((person) => (
              <li key={person.id}>
                <span
                  className={cn(
                    expertPortraitFrame,
                    "relative block aspect-[18/19] w-full max-w-64"
                  )}
                >
                  <ElevaImage
                    slug={person.slug}
                    locale={locale}
                    decorative
                    fill
                    sizes="256px"
                  />
                </span>
                <b className="mt-4 block text-lg font-medium sm:text-xl">
                  {person.name}
                </b>
                <span className="block text-base text-muted-foreground">
                  {t(`team.roles.${person.id}`)}
                </span>
              </li>
            ))}
          </ul>

          <div id="advisors" className="mt-18 scroll-mt-20 sm:mt-24">
            <h3 className="font-display text-2xl tracking-tight sm:text-3xl">
              {t("advisors.heading")}
            </h3>
            <p className="mt-3 max-w-[34em] text-lg text-pretty text-muted-foreground">
              {t("advisors.lead")}
            </p>
            <ul className="mt-7 grid gap-x-7 max-sm:divide-y sm:mt-9 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
              {ADVISORS.map((person) => (
                <li
                  key={person.id}
                  className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 max-sm:py-5 max-sm:first:pt-0 sm:block"
                >
                  <span
                    className={cn(
                      expertPortraitFrame,
                      "relative block aspect-[18/19] sm:w-40"
                    )}
                  >
                    <ElevaImage
                      slug={person.cutout}
                      locale={locale}
                      decorative
                      fill
                      sizes="(min-width: 640px) 160px, 88px"
                    />
                  </span>
                  <span className="block sm:mt-4">
                    <b className="block text-lg leading-snug font-medium">
                      {person.name}
                    </b>
                    <span className="mt-0.5 block text-base text-muted-foreground">
                      {t(`advisors.${person.id}.role`)}
                    </span>
                    <span className="mt-2 block text-base text-pretty">
                      {t(`advisors.${person.id}.work`)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Who does what: said once, on the deep field. */}
      <section className="bg-teal-950 px-4 py-18 text-white sm:px-6 sm:py-24">
        <Container>
          <h2 className={cn(H2, "max-w-[20em]")}>{t("roles.heading")}</h2>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {(["eleva", "expert"] as const).map((side) => (
              <div key={side}>
                <h3 className="font-display text-2xl tracking-tight">
                  {t(`roles.${side}.heading`)}
                </h3>
                <ul className="mt-4 text-lg text-white/90">
                  {ROLES[side].map((key) => (
                    <li
                      key={key}
                      className="border-t border-white/30 py-4 text-pretty"
                    >
                      {t(`roles.${side}.items.${key}`)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What we hold to: type only, ruled. */}
      <section className="px-4 py-18 sm:px-6 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-18">
          <h2 className={H2}>{t("values.heading")}</h2>
          <ul className="border-b">
            {VALUES.map((key) => (
              <li
                key={key}
                className="grid gap-x-8 gap-y-1 border-t py-5 sm:grid-cols-[14rem_minmax(0,1fr)]"
              >
                <b className="font-display text-xl font-normal tracking-tight sm:text-2xl">
                  {t(`values.${key}.title`)}
                </b>
                <span className="text-lg text-pretty text-muted-foreground">
                  {t(`values.${key}.body`)}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={t("close.heading")}
        lead={t("close.lead")}
        actions={
          <Link
            href="/experts"
            className={cn(
              buttonVariants({ variant: "inverse", size: "xl" }),
              "w-full sm:w-auto"
            )}
          >
            {t("close.cta")}
          </Link>
        }
        aside={
          <>
            <h3 className="font-display text-2xl tracking-tight">
              {t("close.pro.heading")}
            </h3>
            <p className="mt-2 text-lg text-pretty">{t("close.pro.lead")}</p>
            <Link
              href="/become-expert"
              className={cn(ctaBandLinkClass, "mt-2")}
            >
              {t("close.pro.cta")}
            </Link>
          </>
        }
      />
    </PublicPage>
  )
}
