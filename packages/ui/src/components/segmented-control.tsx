"use client"

import type { ReactNode } from "react"
import { ToggleButton, ToggleButtonGroup } from "react-aria-components"
import { cn } from "@eleva/ui/lib/utils"

export type SegmentedControlItem = {
  id: string
  label: ReactNode
  /** Spoken name when the label is not plain text. */
  textValue?: string
}

/**
 * One choice from a few, shown side by side ("Video call · In person").
 * Exactly one segment stays selected; arrow keys move between them.
 */
export function SegmentedControl({
  items,
  selectedKey,
  onSelectionChange,
  labelledBy,
  label,
  className,
}: {
  items: readonly SegmentedControlItem[]
  selectedKey: string
  onSelectionChange: (id: string) => void
  /** Id of a visible label; or pass `label` for an accessible name. */
  labelledBy?: string
  label?: string
  className?: string
}) {
  return (
    <ToggleButtonGroup
      data-slot="segmented-control"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      orientation="horizontal"
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={new Set([selectedKey])}
      onSelectionChange={(keys) => {
        const next = [...keys][0]
        if (typeof next === "string") onSelectionChange(next)
      }}
      className={cn(
        "flex w-full gap-1 rounded-full bg-muted p-1 text-sm",
        className
      )}
    >
      {items.map((item) => (
        <ToggleButton
          key={item.id}
          id={item.id}
          aria-label={item.textValue}
          className={cn(
            "flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none",
            "hover:text-foreground",
            "data-selected:bg-background data-selected:text-foreground data-selected:shadow-1",
            "data-focus-visible:ring-3 data-focus-visible:ring-ring/50"
          )}
        >
          {item.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
