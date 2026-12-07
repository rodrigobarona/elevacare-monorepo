import type { ReactNode } from "react"
import { getTranslations } from "next-intl/server"
import {
  ApiClientError,
  type ListPublicExpertsResponse,
} from "@eleva/api-client"
import { ArrowRightIcon, ShieldCheckIcon, XIcon } from "@eleva/icons"
import { CtaBand } from "@eleva/ui/blocks/cta-band"
import { Container, Section, SectionHeader } from "@eleva/ui/blocks/section"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { EmptyState } from "@eleva/ui/components/empty-state"
import { cn } from "@eleva/ui/lib/utils"
import { DirectoryExpertCard } from "@/components/directory-expert-card"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Link } from "@/i18n/navigation"
import {
  DIRECTORY_LANGUAGES,
  DIRECTORY_MODES,
  DIRECTORY_SORTS,
  directoryHref,
  parseDirectoryFilters,
} from "@/lib/directory-filters"
import { MARKETPLACE_CATEGORY_SLUGS } from "@/lib/marketplace-categories"
import { createServerPublicApiClient } from "@/lib/public-api-server"
import { DirectoryFilters } from "./directory-filters"

export type ExplorerSearch = {
  language?: string
  mode?: string
  sort?: string
  cursor?: string
}

/**
 * Below this many listed experts the directory is a short, curated list:
 * language and how-you-meet filters, but no sort control (spec rev 2.2 §1).
 * Deep links keep working.
 */
const DIRECTORY_SORT_MIN_EXPERTS = 12

export async function Explorer({
  locale,
  category,
  search,
}: {
  locale: string
  category?: string
  search: ExplorerSearch
}) {
  const t = await getTranslations("experts")
  const { language, mode, sort } = parseDirectoryFilters(search)
  // Server render: forward the visitor IP so each visitor gets their own
  // rate-limit bucket instead of sharing the server egress IP.
  const api = await createServerPublicApiClient()
  const isNarrowed = Boolean(category || language || mode || search.cursor)

  let experts: ListPublicExpertsResponse["experts"] = []
  let nextCursor: string | null = null
  let loadError = false
  let filterError = false
  // The unfiltered first page decides which areas get a chip and whether
  // the directory is large enough for filters. Null when it could not be
  // loaded: the page then offers every control rather than guessing from a
  // filtered result.
  let directory: ListPublicExpertsResponse | null = null

  try {
    const [result, everyone] = await Promise.all([
      api.public.listExperts({
        ...(category ? { category } : {}),
        ...(language ? { language } : {}),
        ...(mode ? { mode } : {}),
        ...(sort ? { sort } : {}),
        ...(search.cursor ? { cursor: search.cursor } : {}),
      }),
      // Only shapes the chips and filters; never fails the page.
      isNarrowed ? api.public.listExperts({}).catch(() => null) : null,
    ])
    experts = result.experts
    nextCursor = result.nextCursor
    directory = isNarrowed ? everyone : result
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 422) {
      filterError = true
    } else {
      loadError = true
    }
  }

  const basePath = category ? `/experts/${category}` : "/experts"
  const filters = { language, mode, sort }
  const hasFilter = Boolean(language || mode)

  // A directory that spans several pages (or could not be loaded) is not a
  // short curated list: every control and every area chip is offered, since
  // one page cannot tell which areas have experts.
  const isLargeOrUnknown =
    !loadError &&
    !filterError &&
    (directory == null ||
      directory.nextCursor != null ||
      directory.experts.length >= DIRECTORY_SORT_MIN_EXPERTS)
  const showSort = isLargeOrUnknown
  // Language and how you meet are offered once there is a choice to make.
  const showFilters =
    !loadError &&
    !filterError &&
    (hasFilter || directory == null || directory.experts.length > 1)
  // The sheet counts matches itself when the whole directory is known.
  const facets =
    directory && directory.nextCursor == null
      ? directory.experts.map((expert) => ({
          languages: expert.languages,
          modes: expert.modes,
          categorySlugs: expert.categorySlugs,
        }))
      : null
  // Each active filter, with the link that removes only it.
  const activeFilters = [
    ...(category
      ? [
          {
            id: "category",
            label: t(`categories.${category}`),
            href: directoryHref("/experts", filters),
          },
        ]
      : []),
    ...(language
      ? [
          {
            id: "language",
            label: t("speaksShort", { language: t(`languages.${language}`) }),
            href: directoryHref(basePath, { ...filters, language: undefined }),
          },
        ]
      : []),
    ...(mode
      ? [
          {
            id: "mode",
            label: t("meetsBy", { way: t(`card.ways.${mode}`) }),
            href: directoryHref(basePath, { ...filters, mode: undefined }),
          },
        ]
      : []),
  ]
  const listedAreas = new Set(
    (directory?.experts ?? []).flatMap((expert) => expert.categorySlugs)
  )
  const areaSlugs = MARKETPLACE_CATEGORY_SLUGS.filter(
    (slug) => isLargeOrUnknown || listedAreas.has(slug) || slug === category
  )
  const sortLabel = sort && sort !== "relevance" ? t(`sort.${sort}`) : null
  const showAreas = areaSlugs.length >= 2 || category != null

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Section spacing="compact" className="pt-16 sm:pt-20">
          <Container className="flex flex-col gap-8">
            <SectionHeader
              as="h1"
              title={
                category
                  ? t("categoryHeading", {
                      category: t(`categories.${category}`),
                    })
                  : t("heading")
              }
              lead={t("intro")}
            />

            {showAreas ? (
              <nav aria-label={t("categoriesLabel")}>
                <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                  <li>
                    <CategoryChip
                      href={directoryHref("/experts", filters)}
                      isActive={!category}
                    >
                      {t("allCategories")}
                    </CategoryChip>
                  </li>
                  {areaSlugs.map((slug) => (
                    <li key={slug}>
                      <CategoryChip
                        href={directoryHref(`/experts/${slug}`, filters)}
                        isActive={category === slug}
                      >
                        {t(`categories.${slug}`)}
                      </CategoryChip>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            {showFilters ? (
              <DirectoryFilters
                basePath={basePath}
                category={category}
                filters={filters}
                showSort={showSort}
                facets={facets}
                labels={{
                  language: t("filters.language"),
                  anyLanguage: t("filters.anyLanguage"),
                  mode: t("filters.mode"),
                  anyMode: t("filters.anyMode"),
                  sort: t("filters.sort"),
                  open: t("filters.open"),
                  openCount: (count) => t("filters.openCount", { count }),
                  title: t("filters.title"),
                  show: (count) => t("filters.show", { count }),
                  showUnknown: t("filters.showUnknown"),
                  clear: t("filters.clear"),
                  languages: Object.fromEntries(
                    DIRECTORY_LANGUAGES.map((id) => [id, t(`languages.${id}`)])
                  ) as Record<(typeof DIRECTORY_LANGUAGES)[number], string>,
                  modes: Object.fromEntries(
                    DIRECTORY_MODES.map((id) => [id, t(`card.ways.${id}`)])
                  ) as Record<(typeof DIRECTORY_MODES)[number], string>,
                  sorts: Object.fromEntries(
                    DIRECTORY_SORTS.map((id) => [id, t(`sort.${id}`)])
                  ) as Record<(typeof DIRECTORY_SORTS)[number], string>,
                }}
              />
            ) : null}
            {!showSort && sortLabel ? (
              // Short list: a deep link's sort shows as a chip that removes
              // only itself.
              <div className="flex flex-wrap gap-2">
                <RemovableChip
                  href={directoryHref(basePath, {
                    ...filters,
                    sort: undefined,
                  })}
                  label={t("removeSort", { sort: sortLabel })}
                >
                  {t("sortedBy", { sort: sortLabel })}
                </RemovableChip>
              </div>
            ) : null}
          </Container>
        </Section>

        <Section spacing="compact" className="pt-0 sm:pt-0">
          <Container>
            {loadError ? (
              <EmptyState variant="error" title={t("loadError")} />
            ) : null}

            {filterError ? (
              <EmptyState
                variant="no-results"
                title={t("filterError")}
                action={
                  <Link
                    href={basePath}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    {t("resetFilters")}
                  </Link>
                }
              />
            ) : null}

            {!loadError &&
            !filterError &&
            experts.length === 0 &&
            !category &&
            !hasFilter &&
            !sort ? (
              // Nothing filtered and nobody listed yet: say what is
              // happening and offer next steps, not a dead end.
              <EmptyState
                variant="first-run"
                title={t("openingTitle")}
                description={t("openingBody")}
                action={
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link
                      href="/newsletter"
                      className={buttonVariants({ size: "sm" })}
                    >
                      {t("openingNewsletter")}
                    </Link>
                    <Link
                      href="/docs/members"
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      {t("openingHelp")}
                    </Link>
                    <Link
                      href="/become-expert"
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })}
                    >
                      {t("openingExpert")}
                    </Link>
                  </div>
                }
              />
            ) : null}

            {!loadError &&
            !filterError &&
            experts.length === 0 &&
            (category || hasFilter || sort) ? (
              // Nobody matches: remove one filter at a time, or see
              // everyone (DISC-08).
              <EmptyState
                variant="no-results"
                title={category && !hasFilter ? t("emptyCategory") : t("empty")}
                description={
                  activeFilters.length > 1 ? t("emptyRemoveOne") : undefined
                }
                action={
                  <div
                    className="flex flex-wrap justify-center gap-2"
                    data-testid="experts-remove-filters"
                  >
                    {activeFilters.length > 1
                      ? activeFilters.map((filter) => (
                          <RemovableChip
                            key={filter.id}
                            href={filter.href}
                            label={t("removeFilter", { filter: filter.label })}
                          >
                            {filter.label}
                          </RemovableChip>
                        ))
                      : null}
                    <Link
                      href="/experts"
                      className={buttonVariants({
                        variant: "outline",
                        className: "min-h-11 rounded-full",
                      })}
                    >
                      {t("seeAll")}
                    </Link>
                  </div>
                }
              />
            ) : null}

            {experts.length > 0 ? (
              // What every card shares, and how the list is ordered, sit
              // above the results (TRUST-13, DISC-05).
              <div
                className="mb-6 flex flex-col gap-2 text-sm text-pretty text-muted-foreground sm:mb-8 lg:flex-row lg:items-start lg:justify-between lg:gap-8"
                data-testid="experts-ranking-note"
              >
                <p className="flex items-start gap-2">
                  <ShieldCheckIcon
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    weight="fill"
                  />
                  {t("trustLine")}
                </p>
                <p className="lg:max-w-md">
                  {/* The sort chip above already says the sort on a short
                      deep-linked list. */}
                  {!showSort && sortLabel
                    ? null
                    : `${t("orderedBy", {
                        sort: sortLabel ?? t("sort.relevance"),
                      })} `}
                  {showSort ? `${t("rankingNote")} ` : null}
                  <Link
                    href={`/legal/terms#${t("rankingAnchor")}`}
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {t("rankingLink")}
                  </Link>
                </p>
              </div>
            ) : null}

            {experts.length > 0 ? (
              <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {experts.map((expert) => (
                  <li key={expert.username}>
                    <DirectoryExpertCard
                      expert={expert}
                      locale={locale}
                      testId="expert-card"
                    />
                  </li>
                ))}
              </ul>
            ) : null}

            {nextCursor ? (
              <div className="mt-10 flex justify-center">
                <Link
                  href={directoryHref(basePath, {
                    ...filters,
                    cursor: nextCursor,
                  })}
                  className={buttonVariants({
                    variant: "outline",
                    className: "rounded-full",
                  })}
                >
                  {t("nextPage")}
                  <ArrowRightIcon data-icon="inline-end" />
                </Link>
              </div>
            ) : null}
          </Container>
        </Section>

        <CtaBand
          className="mt-8"
          title={t("join.heading")}
          lead={t("join.lead")}
          actions={
            <Link
              href="/become-expert"
              className={buttonVariants({ variant: "inverse", size: "xl" })}
            >
              {t("join.cta")}
            </Link>
          }
        />
      </main>
      <SiteFooter />
    </div>
  )
}

function CategoryChip({
  href,
  isActive,
  children,
}: {
  href: string
  isActive: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-4 text-sm whitespace-nowrap transition-colors",
        isActive
          ? "border-primary bg-primary text-primary-foreground"
          : "bg-background hover:bg-muted"
      )}
    >
      {children}
    </Link>
  )
}

function RemovableChip({
  href,
  label,
  children,
}: {
  href: string
  /** Names what pressing it removes. */
  label: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-background px-4 text-sm transition-colors hover:bg-muted"
    >
      {children}
      <XIcon aria-hidden className="size-4" />
    </Link>
  )
}
