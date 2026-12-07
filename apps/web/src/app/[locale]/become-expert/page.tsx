import { getTranslations, setRequestLocale } from "next-intl/server"
import { cookies } from "next/headers"
import type { Metadata } from "next"
import { requestHasSessionCookie } from "@eleva/auth/credentials"
import { createWorkspacePath } from "@eleva/config/routing"
import { DEFAULT_COMMISSION_BPS } from "@eleva/config/settlement"
import { ShieldCheckIcon } from "@eleva/icons"
import { CtaBand, ctaBandLinkClass } from "@eleva/ui/blocks/cta-band"
import { Container } from "@eleva/ui/blocks/section"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { cn } from "@eleva/ui/lib/utils"
import {
  H1,
  H2,
  LEAD,
  PublicPage,
  RuledQuestions,
  Sample,
  SAMPLE_BUTTON,
} from "@/components/marketing/parts"
import { Link } from "@/i18n/navigation"
import { formatEur } from "@/lib/format-eur"
import { hreflangLanguages, localePath } from "@/lib/hreflang"

type Props = {
  params: Promise<{ locale: string }>
}

/** The worked example's session price, as in the Payments terms. */
const EXAMPLE_PRICE_CENTS = 100_00

const FAQ = [
  "paid",
  "independent",
  "join",
  "ways",
  "languages",
  "write",
  "terms",
] as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "becomeExpert" })
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: true, follow: true },
    alternates: {
      canonical: localePath(locale, "/become-expert"),
      languages: hreflangLanguages("/become-expert"),
    },
  }
}

/**
 * For professionals: what the practice looks like, drawn from the product
 * itself; the one fee with a worked example on the deep field; questions in
 * the professional's own words; the coral close.
 */
export default async function BecomeExpertPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, jar] = await Promise.all([
    getTranslations({ locale, namespace: "becomeExpert" }),
    cookies(),
  ])
  // Signed-in visitors already have an account: the button opens practice
  // setup instead of asking them to create one.
  const ctaLabel = requestHasSessionCookie(jar) ? t("ctaSignedIn") : t("cta")
  // Gateway-absolute, unprefixed path into the account zone: a plain <a>,
  // since the localized Link would add /pt or /es and land on a 404.
  const ctaHref = createWorkspacePath("expert")

  const percent = DEFAULT_COMMISSION_BPS / 100
  const feeCents = Math.round(
    (EXAMPLE_PRICE_CENTS * DEFAULT_COMMISSION_BPS) / 10_000
  )
  const money = (cents: number) => formatEur(cents, locale, { whole: true })

  const days = ["mon", "tue", "wed", "thu", "fri"] as const

  const steps = [
    {
      key: "profile",
      sample: (
        <Sample>
          <span className="font-display text-2xl tracking-tight text-neutral-950">
            {t("how.sample.name")}
          </span>
          <span>{t("how.sample.headline")}</span>
          <span className="mt-2 inline-flex items-center gap-1.5 text-neutral-950">
            <ShieldCheckIcon weight="fill" className="size-5 text-teal-700" />
            {t("how.sample.checked")}
          </span>
          <span>{t("how.sample.speaks")}</span>
        </Sample>
      ),
    },
    {
      key: "services",
      sample: (
        <Sample className="gap-0">
          {(["first", "followUp"] as const).map((service) => (
            <span
              key={service}
              className="flex items-baseline justify-between gap-4 border-b border-neutral-950/15 py-3 first:pt-0"
            >
              <span className="text-lg text-neutral-950">
                {t(`how.sample.${service}`)}
              </span>
              <span>{t(`how.sample.${service}Meta`)}</span>
            </span>
          ))}
          <span className="mt-3.5 self-start rounded-full bg-white px-4 py-2 leading-none text-neutral-950">
            {t("how.sample.policy")}
          </span>
        </Sample>
      ),
    },
    {
      key: "hours",
      sample: (
        <Sample>
          <span className="grid grid-cols-5 gap-2 text-center">
            {days.map((day) => (
              <span key={day} className="flex flex-col gap-2">
                <span>{t(`how.sample.days.${day}`)}</span>
                <span className="grid min-h-16 place-content-center rounded-xl bg-white text-sm leading-tight font-medium text-neutral-950">
                  09:00
                  <br />
                  13:00
                </span>
                <span
                  className={cn(
                    "grid min-h-11 place-content-center rounded-xl text-sm font-medium",
                    day === "wed"
                      ? "bg-neutral-950/10 text-neutral-600"
                      : "bg-white text-neutral-950"
                  )}
                >
                  {day === "wed" ? t("how.sample.busy") : "15:00"}
                </span>
              </span>
            ))}
          </span>
        </Sample>
      ),
    },
  ] as const

  return (
    <PublicPage>
      <section className="px-4 pt-16 pb-18 sm:px-6 sm:pt-24 sm:pb-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-18">
          <div>
            <h1 data-testid="become-expert-heading" className={H1}>
              {t("heading")}
            </h1>
            <p className={cn(LEAD, "mt-5")}>{t("body")}</p>
            <a
              href={ctaHref}
              className={cn(
                buttonVariants({ size: "xl" }),
                "mt-8 w-full sm:w-auto"
              )}
            >
              {ctaLabel}
            </a>
          </div>
          <Sample className="min-h-64 p-8">
            <span>{t("hero.sample.label")}</span>
            <span className="font-display text-3xl tracking-tight text-neutral-950">
              {t("hero.sample.when")}
            </span>
            <span>{t("hero.sample.session")}</span>
            <span className={SAMPLE_BUTTON}>{t("hero.sample.open")}</span>
          </Sample>
        </Container>
      </section>

      <section className="bg-card px-4 py-18 sm:px-6 sm:py-24">
        <Container>
          <h2 className={H2}>{t("how.heading")}</h2>
          <ol className="mt-9 grid gap-x-5 gap-y-10 lg:grid-cols-3">
            {steps.map((step) => (
              <li key={step.key}>
                {step.sample}
                <h3 className="mt-6 font-display text-2xl tracking-tight">
                  {t(`how.${step.key}.title`)}
                </h3>
                <p className="mt-1.5 max-w-[24em] text-lg text-pretty text-muted-foreground">
                  {t(`how.${step.key}.body`)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* The fee, said once, with numbers worked from the real rate. */}
      <section className="bg-teal-950 px-4 py-18 text-white sm:px-6 sm:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h2 className={cn(H2, "max-w-[16em]")}>{t("fee.heading")}</h2>
            <p className="mt-4 max-w-[30em] text-lg text-pretty text-white/85">
              {t("fee.body", { percent })}
            </p>
          </div>
          <dl className="text-lg">
            <div className="flex items-baseline justify-between gap-6 border-t border-white/30 py-4">
              <dt className="text-white/85">{t("fee.example.price")}</dt>
              <dd className="tabular-nums">{money(EXAMPLE_PRICE_CENTS)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-t border-white/30 py-4">
              <dt className="text-white/85">
                {t("fee.example.fee", { percent })}
              </dt>
              <dd className="tabular-nums">−{money(feeCents)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-y border-white/30 py-4">
              <dt className="font-display text-2xl tracking-tight">
                {t("fee.example.you")}
              </dt>
              <dd className="font-display text-3xl tracking-tight tabular-nums">
                {money(EXAMPLE_PRICE_CENTS - feeCents)}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="px-4 py-18 sm:px-6 sm:py-28">
        <Container size="narrow">
          <h2 className={H2}>{t("faq.heading")}</h2>
          <RuledQuestions
            className="mt-7"
            openFirst
            items={FAQ.map((key) => ({
              id: key,
              q: t(`faq.${key}.q`),
              a: <p>{t(`faq.${key}.a`)}</p>,
            }))}
          />
        </Container>
      </section>

      <CtaBand
        title={t("close.heading")}
        lead={t("close.lead")}
        actions={
          <a
            href={ctaHref}
            className={cn(
              buttonVariants({ variant: "inverse", size: "xl" }),
              "w-full sm:w-auto"
            )}
          >
            {ctaLabel}
          </a>
        }
        aside={
          <>
            <h3 className="font-display text-2xl tracking-tight">
              {t("close.clinic.heading")}
            </h3>
            <p className="mt-2 text-lg text-pretty">{t("close.clinic.lead")}</p>
            <Link href="/for-clinics" className={cn(ctaBandLinkClass, "mt-2")}>
              {t("close.clinic.cta")}
            </Link>
          </>
        }
      />
    </PublicPage>
  )
}
