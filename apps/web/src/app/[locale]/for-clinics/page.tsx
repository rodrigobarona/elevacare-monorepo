import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Metadata } from "next"
import { CtaBand, ctaBandLinkClass } from "@eleva/ui/blocks/cta-band"
import { Container } from "@eleva/ui/blocks/section"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { cn } from "@eleva/ui/lib/utils"
import { H1, H2, LEAD, PublicPage, Sample } from "@/components/marketing/parts"
import { Link } from "@/i18n/navigation"
import { contactEmail } from "@/lib/contact-channels"
import { hreflangLanguages, localePath } from "@/lib/hreflang"

type Props = {
  params: Promise<{ locale: string }>
}

const GETS = ["page", "places", "payment", "view", "own", "fit"] as const
const START = ["talk", "setup", "invite"] as const
const TEAM = ["physio", "midwife", "psychologist"] as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "forClinics" })
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: true, follow: true },
    alternates: {
      canonical: localePath(locale, "/for-clinics"),
      languages: hreflangLanguages("/for-clinics"),
    },
  }
}

/**
 * For clinics: what a clinic gets, in plain words; how we start together
 * (the deep field); and a conversation as the action, not a sign-up form.
 */
export default async function ForClinicsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "forClinics" })
  const mailto = `mailto:${contactEmail("partners")}?subject=${encodeURIComponent(t("mailSubject"))}`

  return (
    <PublicPage>
      <section className="px-4 pt-16 pb-18 sm:px-6 sm:pt-24 sm:pb-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-18">
          <div>
            <h1 data-testid="for-clinics-heading" className={H1}>
              {t("heading")}
            </h1>
            <p className={cn(LEAD, "mt-5")}>{t("body")}</p>
            <a
              href={mailto}
              className={cn(
                buttonVariants({ size: "xl" }),
                "mt-8 w-full sm:w-auto"
              )}
            >
              {t("cta")}
            </a>
          </div>
          <Sample className="min-h-64 gap-0 p-8">
            <span className="mb-3 font-display text-2xl tracking-tight text-neutral-950">
              {t("sample.heading")}
            </span>
            {TEAM.map((role) => (
              <span
                key={role}
                className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-neutral-950/15 py-3"
              >
                <span className="text-lg text-neutral-950">
                  {t(`sample.${role}.role`)}
                </span>
                <span>{t(`sample.${role}.next`)}</span>
              </span>
            ))}
          </Sample>
        </Container>
      </section>

      <section className="bg-card px-4 py-18 sm:px-6 sm:py-24">
        <Container>
          <h2 className={H2}>{t("gets.heading")}</h2>
          <ul className="mt-9 grid gap-x-14 border-b sm:grid-cols-2 sm:border-b-0">
            {GETS.map((key) => (
              <li
                key={key}
                className="border-t py-5 sm:nth-last-[-n+2]:border-b"
              >
                <b className="block font-display text-2xl font-normal tracking-tight">
                  {t(`gets.${key}.title`)}
                </b>
                <span className="mt-1 block text-lg text-pretty text-muted-foreground">
                  {t(`gets.${key}.body`)}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-teal-950 px-4 py-18 text-white sm:px-6 sm:py-24">
        <Container>
          <h2 className={H2}>{t("start.heading")}</h2>
          <ol className="mt-10 grid gap-x-10 md:grid-cols-3">
            {START.map((key, index) => (
              <li key={key} className="border-t border-white/30 py-5">
                <span className="font-display text-xl text-teal-200 tabular-nums">
                  {index + 1}
                </span>
                <b className="mt-2 block font-display text-2xl font-normal tracking-tight">
                  {t(`start.${key}.title`)}
                </b>
                <span className="mt-1 block text-lg text-pretty text-white/85">
                  {t(`start.${key}.body`)}
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand
        title={t("close.heading")}
        lead={t("close.lead")}
        actions={
          <a
            href={mailto}
            className={cn(
              buttonVariants({ variant: "inverse", size: "xl" }),
              "w-full sm:w-auto"
            )}
          >
            {t("cta")}
          </a>
        }
        aside={
          <>
            <h3 className="font-display text-2xl tracking-tight">
              {t("close.solo.heading")}
            </h3>
            <p className="mt-2 text-lg text-pretty">{t("close.solo.lead")}</p>
            <Link
              href="/become-expert"
              className={cn(ctaBandLinkClass, "mt-2")}
            >
              {t("close.solo.cta")}
            </Link>
          </>
        }
      />
    </PublicPage>
  )
}
