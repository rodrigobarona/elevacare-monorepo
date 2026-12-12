"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { DotsThreeIcon } from "@eleva/icons"
import { Alert, AlertDescription } from "@eleva/ui/components/alert"
import { Button } from "@eleva/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@eleva/ui/components/dropdown-menu"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@eleva/ui/components/alert-dialog"
import { isOfferInvariantError } from "@eleva/scheduling/offer-invariant-fields"
import {
  togglePublishAction,
  deleteEventTypeAction,
  type SeatLimit,
} from "./actions"

interface Props {
  eventTypeId: string
  published: boolean
  workspaceBase: string
}

const ERROR_KEYS = [
  "no-profile",
  "toggle-failed",
  "delete-failed",
  "connect-incomplete",
  "offer-invariant",
  "seat-limit-reached",
] as const

export function EventTypeActions({
  eventTypeId,
  published,
  workspaceBase,
}: Props) {
  const router = useRouter()
  const t = useTranslations("eventTypes")
  const [pending, setPending] = React.useState(false)
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  function friendlyError(
    code: string,
    message?: string,
    seatLimit?: SeatLimit
  ): string {
    if (message && message.trim().length > 0) return message
    // Say which plan is full and what the next one up includes (11.9).
    if (code === "seat-limit-reached" && seatLimit) {
      return seatLimit.larger
        ? t("error.seat-limit-larger", {
            cap: seatLimit.cap,
            plan: seatLimit.plan,
            larger: seatLimit.larger.tier,
            largerCap: seatLimit.larger.cap,
          })
        : t("error.seat-limit-largest", {
            cap: seatLimit.cap,
            plan: seatLimit.plan,
          })
    }
    if ((ERROR_KEYS as readonly string[]).includes(code)) {
      return t(`error.${code}` as Parameters<typeof t>[0])
    }
    return t("error.generic")
  }

  async function handleTogglePublish() {
    setPending(true)
    setError(null)
    try {
      const result = await togglePublishAction(eventTypeId, !published)
      if (!result.ok) {
        const violations = result.publishViolations
        if (violations?.length) {
          const target =
            violations.find((v) => v.modeId != null) ?? violations[0]!
          if (target.modeId) {
            const params = new URLSearchParams({
              tab: "modes",
              modeId: target.modeId,
            })
            if (isOfferInvariantError(target.code)) {
              params.set("invariant", target.code)
            }
            router.push(
              `${workspaceBase}/event-types/${eventTypeId}?${params.toString()}`
            )
            return
          }
        }
        setError(friendlyError(result.error, result.message, result.seatLimit))
        return
      }
      router.refresh()
    } finally {
      setPending(false)
    }
  }

  async function handleDeleteConfirm() {
    setPending(true)
    setError(null)
    try {
      const result = await deleteEventTypeAction(eventTypeId)
      if (!result.ok) {
        setError(friendlyError(result.error))
        return
      }
      setDeleteOpen(false)
      router.refresh()
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <div className="relative z-10 shrink-0">
        <DropdownMenuTrigger>
          <Button
            variant="ghost"
            size="icon-sm"
            isDisabled={pending}
            aria-label={t("actions.ariaLabel")}
          >
            <DotsThreeIcon aria-hidden weight="bold" />
          </Button>
          <DropdownMenu placement="bottom end">
            <DropdownMenuItem
              id="edit"
              textValue={t("actions.edit")}
              onAction={() =>
                router.push(`${workspaceBase}/event-types/${eventTypeId}`)
              }
            >
              {t("actions.edit")}
            </DropdownMenuItem>
            <DropdownMenuItem
              id="toggle-publish"
              textValue={
                published ? t("actions.unpublish") : t("actions.publish")
              }
              onAction={handleTogglePublish}
            >
              {published ? t("actions.unpublish") : t("actions.publish")}
            </DropdownMenuItem>
            <DropdownMenuItem
              id="delete"
              variant="destructive"
              textValue={t("actions.delete")}
              onAction={() => setDeleteOpen(true)}
            >
              {t("actions.delete")}
            </DropdownMenuItem>
          </DropdownMenu>
        </DropdownMenuTrigger>
      </div>
      {error && (
        // A sentence or three (a full clinic, a missing payout setup): it
        // takes the row's full width under the service, not a corner of it.
        <Alert
          variant="destructive"
          role="alert"
          className="relative z-10 basis-full"
          data-testid="event-type-error"
        >
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <AlertDialog isOpen={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("actions.deleteTitle")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("actions.deleteDescription")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel isDisabled={pending}>
            {t("actions.cancel")}
          </AlertDialogCancel>
          <Button
            onPress={handleDeleteConfirm}
            isDisabled={pending}
            variant="destructive"
          >
            {pending ? t("actions.deleting") : t("actions.delete")}
          </Button>
        </AlertDialogFooter>
      </AlertDialog>
    </>
  )
}
