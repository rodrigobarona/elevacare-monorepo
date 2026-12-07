import { LEGAL_SLUGS } from "@eleva/config/legal-slugs"
import { isContentLocale, type ContentLocale } from "@eleva/content/locales"
import { Container, Section, SectionHeader } from "@eleva/ui/blocks/section"
import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Metadata } from "next"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { H2 } from "@/components/marketing/parts"
import { Link } from "@/i18n/navigation"
import { hreflangLanguages, localePath } from "@/lib/hreflang"
import { formatLastUpdated } from "@/lib/last-updated"
import { getLegalMdxDocument } from "@/lib/legal-source"
import { getTrustMdxDocument } from "@/lib/trust-source"
import { TRUST_SLUGS } from "@/lib/trust-slugs"

type Props = {
  params: Promise<{ locale: string }>
}

type IndexEntry = {
  href: string
  title: string
  summary: string
  lastUpdated: string
}

const TITLE_SUFFIX = / — Eleva\.care$/

function toEntry(
  href: string,
  doc: ReturnType<typeof getTrustMdxDocument>
): IndexEntry | null {
  if (!doc) return null
  return {
    href,
    title: doc.frontmatter.title.replace(TITLE_SUFFIX, ""),
    summary: doc.frontmatter.summary ?? doc.frontmatter.description,
    lastUpdated: doc.frontmatter.lastUpdated,
  }
}

function listEntries(locale: ContentLocale) {
  const present = (entry: IndexEntry | null): entry is IndexEntry =>
    entry !== null
  return {
    trust: TRUST_SLUGS.map((slug) =>
      toEntry(`/trust/${slug}`, getTrustMdxDocument(slug, locale))
    ).filter(present),
    legal: LEGAL_SLUGS.map((slug) =>
      toEntry(`/legal/${slug}`, getLegalMdxDocument(slug, locale))
    ).filter(present),
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "trust.index" })
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: localePath(locale, "/trust"),
      languages: hreflangLanguages("/trust"),
    },
  }
}

function DocumentList({
  entries,
  locale,
  lastUpdatedLabel,
}: {
  entries: IndexEntry[]
  locale: string
  lastUpdatedLabel: (date: string) => string
}) {
  return (
    <ul className="mt-6 border-b">
      {entries.map((entry) => (
        <li key={entry.href} className="border-t">
          <Link
            href={entry.href}
            className="group grid gap-x-10 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline"
          >
            <span className="font-display text-xl tracking-tight decoration-[1.5px] underline-offset-[5px] group-hover:underline">
              {entry.title}
            </span>
            <span className="text-[1.0625rem] text-pretty text-muted-foreground">
              {entry.summary}
            </span>
            <span className="text-sm whitespace-nowrap text-muted-foreground">
              {lastUpdatedLabel(formatLastUpdated(locale, entry.lastUpdated))}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default async function TrustIndexPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "trust.index" })
  const tLongform = await getTranslations({ locale, namespace: "longform" })
  const entries = listEntries(isContentLocale(locale) ? locale : "en")
  const lastUpdatedLabel = (date: string) =>
    tLongform("lastUpdatedLabel", { date })

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Section>
          <Container>
            <SectionHeader as="h1" title={t("heading")} lead={t("lead")} />
            <section
              aria-labelledby="trust-documents"
              data-testid="trust-index-documents"
              className="mt-14"
            >
              <h2 id="trust-documents" className={H2}>
                {t("trustGroup")}
              </h2>
              <DocumentList
                entries={entries.trust}
                locale={locale}
                lastUpdatedLabel={lastUpdatedLabel}
              />
            </section>
            <section aria-labelledby="legal-documents" className="mt-16">
              <h2 id="legal-documents" className={H2}>
                {t("legalGroup")}
              </h2>
              <DocumentList
                entries={entries.legal}
                locale={locale}
                lastUpdatedLabel={lastUpdatedLabel}
              />
            </section>
            <p className="mt-14 max-w-2xl text-[1.0625rem] text-pretty text-muted-foreground">
              {t.rich("contact", {
                privacy: (chunks) => (
                  <a
                    href="mailto:privacy@eleva.care"
                    className="text-foreground underline underline-offset-4"
                  >
                    {chunks}
                  </a>
                ),
                security: (chunks) => (
                  <a
                    href="mailto:security@eleva.care"
                    className="text-foreground underline underline-offset-4"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </Container>
        </Section>
      </main>
      <SiteFooter />
    </div>
  )
}
