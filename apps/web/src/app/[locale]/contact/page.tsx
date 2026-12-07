import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Metadata } from "next"
import { CtaBand } from "@eleva/ui/blocks/cta-band"
import { Container } from "@eleva/ui/blocks/section"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { cn } from "@eleva/ui/lib/utils"
import { H1, LEAD, LINK, PublicPage } from "@/components/marketing/parts"
import { CONTACT_CHANNELS } from "@/lib/contact-channels"
import { hreflangLanguages, localePath } from "@/lib/hreflang"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "contact" })
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: true, follow: true },
    alternates: {
      canonical: localePath(locale, "/contact"),
      languages: hreflangLanguages("/contact"),
    },
  }
}

/** Contact: who to write to, as a ruled list in the page's own column. */
export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "contact" })

  return (
    <PublicPage>
      <section className="px-4 pt-16 pb-18 sm:px-6 sm:pt-24 sm:pb-28">
        <Container>
          <h1 data-testid="contact-heading" className={H1}>
            {t("heading")}
          </h1>
          <p className={cn(LEAD, "mt-5")}>{t("body")}</p>

          <h2 className="mt-14 font-display text-2xl tracking-tight sm:mt-18 sm:text-3xl">
            {t("channelsHeading")}
          </h2>
          <ul
            data-testid="contact-channels"
            className="mt-6 grid gap-x-14 border-b sm:grid-cols-2 sm:border-b-0"
          >
            {CONTACT_CHANNELS.map((channel) => (
              <li
                key={channel.key}
                className="flex flex-col gap-1.5 border-t py-6 sm:nth-last-[-n+2]:border-b"
              >
                <b className="font-display text-2xl font-normal tracking-tight">
                  {t(`channels.${channel.key}.title`)}
                </b>
                <span className="text-lg text-pretty text-muted-foreground">
                  {t(`channels.${channel.key}.body`)}
                </span>
                <a
                  href={`mailto:${channel.email}`}
                  className={cn(LINK, "w-fit")}
                >
                  {channel.email}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={t("helpHeading")}
        lead={t("helpBody")}
        actions={
          // The help center is another zone: a plain link, no locale prefix.
          <a
            href="/docs"
            className={cn(
              buttonVariants({ variant: "inverse", size: "xl" }),
              "w-full sm:w-auto"
            )}
          >
            {t("helpCta")}
          </a>
        }
      />
    </PublicPage>
  )
}
