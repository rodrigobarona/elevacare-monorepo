"use client"

import { cn } from "@eleva/ui/lib/utils"
import {
  composeRenderProps,
  RadioGroup as RadioGroupPrimitive,
  Radio as RadioPrimitive,
  type RadioGroupProps,
  type RadioProps,
} from "react-aria-components"

function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, children, ...props }: RadioProps) {
  return (
    <RadioPrimitive
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input-border bg-transparent outline-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-focus-visible:border-ring data-focus-visible:ring-3 data-focus-visible:ring-ring/30 data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/20 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:data-invalid:border-destructive/50 dark:data-invalid:ring-destructive/40 data-selected:bg-primary data-selected:text-primary-foreground dark:data-selected:bg-primary",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected }) => (
        <>
          <span
            data-slot="radio-group-indicator"
            className="flex size-4 items-center justify-center"
          >
            {isSelected && (
              <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground dark:size-2.5" />
            )}
          </span>
          {children}
        </>
      ))}
    </RadioPrimitive>
  )
}

/**
 * A whole card as one radio: plan pickers and other choices that need a
 * few lines each. Arrow keys move between cards; the selected one shows a
 * primary border.
 */
function RadioCard({ className, ...props }: RadioProps) {
  return (
    <RadioPrimitive
      data-slot="radio-card"
      className={composeRenderProps(className, (className) =>
        cn(
          "cursor-pointer rounded-xl border p-4 transition-colors outline-none",
          "hover:border-foreground/40 data-focus-visible:ring-3 data-focus-visible:ring-ring/30",
          "data-selected:border-primary data-selected:ring-1 data-selected:ring-primary data-selected:hover:border-primary",
          "data-disabled:cursor-not-allowed data-disabled:bg-muted/50 data-disabled:text-muted-foreground data-disabled:hover:border-border",
          className
        )
      )}
      {...props}
    />
  )
}

export { RadioCard, RadioGroup, RadioGroupItem }
