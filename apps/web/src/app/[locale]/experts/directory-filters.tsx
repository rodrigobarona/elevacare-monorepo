"use client"

import { useId, useState, type ReactNode } from "react"
import { useTranslations } from "next-intl"
import { SlidersHorizontalIcon } from "@eleva/icons"
import { Button } from "@eleva/ui/components/button"
import { SegmentedControl } from "@eleva/ui/components/segmented-control"
import {
  Sheet,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@eleva/ui/components/sheet"
import { useRouter } from "@/i18n/navigation"
import {
  countDirectoryMatches,
  DIRECTORY_LANGUAGES,
  DIRECTORY_MODES,
  DIRECTORY_SORTS,
  directoryHref,
  type DirectoryFacet,
  type DirectoryFilters as Filters,
} from "@/lib/directory-filters"

const ANY = "any"

/**
 * Language and how you meet, beside the areas of care. Desktop: one compact
 * row that applies at once. Phones: one button that opens a sheet, where
 * choices wait for "Show N experts" (counted live from the directory when
 * it fits on one page).
 */
export function DirectoryFilters({
  basePath,
  category,
  filters,
  showSort,
  facets,
}: {
  basePath: string
  category?: string
  filters: Filters
  /** Large directories also offer the order. */
  showSort: boolean
  /** Every listed expert, or null when the directory spans pages. */
  facets: DirectoryFacet[] | null
}) {
  const t = useTranslations("experts")
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState<Filters>(filters)
  const active = [filters.language, filters.mode].filter(Boolean).length
  const apply = (next: Filters) => router.push(directoryHref(basePath, next))
  const count = facets
    ? countDirectoryMatches(facets, { ...draft, category })
    : null

  return (
    <>
      <div
        data-testid="directory-filters"
        className="hidden flex-wrap items-end gap-x-6 gap-y-4 sm:flex"
      >
        <FilterControls
          filters={filters}
          showSort={showSort}
          onChange={apply}
        />
      </div>

      <div className="sm:hidden">
        <Button
          variant="outline"
          className="min-h-11 rounded-full"
          data-testid="directory-filters-open"
          onPress={() => {
            setDraft(filters)
            setIsOpen(true)
          }}
        >
          <SlidersHorizontalIcon aria-hidden data-icon="inline-start" />
          {active > 0
            ? t("filters.openCount", { count: active })
            : t("filters.open")}
        </Button>
        <Sheet
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          side="bottom"
          showCloseButton={false}
          className="max-h-[85dvh] rounded-t-3xl"
        >
          <SheetHeader className="pb-2">
            <SheetTitle className="font-display text-xl tracking-tight">
              {t("filters.title")}
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6 overflow-y-auto px-6 py-2">
            <FilterControls
              filters={draft}
              showSort={showSort}
              onChange={setDraft}
            />
          </div>
          <SheetFooter className="flex-row items-center gap-3 border-t pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <Button
              variant="ghost"
              className="min-h-11 rounded-full"
              onPress={() => setDraft({ sort: draft.sort })}
            >
              {t("filters.clear")}
            </Button>
            <Button
              data-testid="directory-filters-show"
              className="min-h-11 flex-1 rounded-full"
              isDisabled={count === 0}
              onPress={() => {
                setIsOpen(false)
                apply(draft)
              }}
            >
              {count == null
                ? t("filters.showUnknown")
                : t("filters.show", { count })}
            </Button>
          </SheetFooter>
        </Sheet>
      </div>
    </>
  )
}

function FilterControls({
  filters,
  showSort,
  onChange,
}: {
  filters: Filters
  showSort: boolean
  onChange: (next: Filters) => void
}) {
  const t = useTranslations("experts")
  return (
    <>
      <Group label={t("filters.language")}>
        {(labelId) => (
          <SegmentedControl
            labelledBy={labelId}
            className="sm:w-auto"
            selectedKey={filters.language ?? ANY}
            onSelectionChange={(id) =>
              onChange({
                ...filters,
                language: DIRECTORY_LANGUAGES.find((item) => item === id),
              })
            }
            items={[
              { id: ANY, label: t("filters.anyLanguage") },
              ...DIRECTORY_LANGUAGES.map((id) => ({
                id,
                label: t(`languages.${id}`),
              })),
            ]}
          />
        )}
      </Group>
      <Group label={t("filters.mode")}>
        {(labelId) => (
          <SegmentedControl
            labelledBy={labelId}
            className="sm:w-auto"
            selectedKey={filters.mode ?? ANY}
            onSelectionChange={(id) =>
              onChange({
                ...filters,
                mode: DIRECTORY_MODES.find((item) => item === id),
              })
            }
            items={[
              { id: ANY, label: t("filters.anyMode") },
              ...DIRECTORY_MODES.map((id) => ({
                id,
                label: t(`card.ways.${id}`),
              })),
            ]}
          />
        )}
      </Group>
      {showSort ? (
        <Group label={t("filters.sort")}>
          {(labelId) => (
            <SegmentedControl
              labelledBy={labelId}
              className="sm:w-auto"
              selectedKey={filters.sort ?? "relevance"}
              onSelectionChange={(id) =>
                onChange({
                  ...filters,
                  sort: DIRECTORY_SORTS.find((item) => item === id),
                })
              }
              items={DIRECTORY_SORTS.map((id) => ({
                id,
                label: t(`sort.${id}`),
              }))}
            />
          )}
        </Group>
      ) : null}
    </>
  )
}

function Group({
  label,
  children,
}: {
  label: string
  children: (labelId: string) => ReactNode
}) {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-2">
      <p id={labelId} className="px-1 text-sm text-muted-foreground">
        {label}
      </p>
      {children(labelId)}
    </div>
  )
}
