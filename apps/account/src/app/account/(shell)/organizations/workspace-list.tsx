"use client"

import * as React from "react"
import { unstable_rethrow } from "next/navigation"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import type { MembershipRole, OrgType } from "@eleva/auth/types"
import { OrgTypeBadge } from "@eleva/dashboard/org-type-badge"
import { switchOrganization } from "@eleva/dashboard/switch-org-action"
import { DotsThreeIcon } from "@eleva/icons"
import { Alert, AlertDescription } from "@eleva/ui/components/alert"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@eleva/ui/components/alert-dialog"
import { Button } from "@eleva/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@eleva/ui/components/dropdown-menu"
import { StatusPill } from "@eleva/ui/components/status-pill"
import { leaveWorkspace, type LeaveError } from "./actions"

export interface WorkspaceRow {
  orgId: string
  orgSlug: string
  orgType: OrgType
  name: string
  membershipRole: MembershipRole
  isOwner: boolean
  isCurrent: boolean
  homeUrl: string
}

/** Anyone but the owner may leave a clinic (team workspace). */
function canLeave(row: WorkspaceRow): boolean {
  return row.orgType === "team" && !row.isOwner
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase()
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase()
}

export function WorkspaceList({ rows }: { rows: WorkspaceRow[] }) {
  const t = useTranslations("organizations")
  const [openingId, setOpeningId] = React.useState<string | null>(null)
  const [leaving, setLeaving] = React.useState<WorkspaceRow | null>(null)
  const [leaveError, setLeaveError] = React.useState<{
    error: LeaveError
    upcomingSessions?: number
  } | null>(null)
  const [pending, startTransition] = React.useTransition()

  function confirmLeave() {
    const row = leaving
    if (!row) return
    startTransition(async () => {
      let result
      try {
        result = await leaveWorkspace(row.orgId)
      } catch (err) {
        unstable_rethrow(err)
        console.error("[account/workspaces] leave failed", err)
        setLeaveError({ error: "failed" })
        return
      }
      if (result.ok) {
        setLeaving(null)
        setLeaveError(null)
        toast.success(t("leave.done", { name: row.name }))
        return
      }
      setLeaveError({
        error: result.error,
        upcomingSessions: result.upcomingSessions,
      })
    })
  }

  async function open(row: WorkspaceRow) {
    setOpeningId(row.orgId)
    try {
      await switchOrganization(row.orgId, row.homeUrl)
    } catch (err) {
      unstable_rethrow(err)
      console.error("[account/workspaces] switch failed", err)
      toast.error(t("openFailed"))
      setOpeningId(null)
    }
  }

  return (
    <ul className="grid gap-3">
      {rows.map((row) => (
        <li
          key={row.orgId}
          className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-1 sm:p-5"
        >
          <span
            aria-hidden
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-sm font-semibold text-teal-700 dark:bg-teal-950 dark:text-teal-200"
          >
            {initials(row.name)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate font-medium">{row.name}</h3>
              <OrgTypeBadge orgType={row.orgType} />
              {row.isCurrent ? (
                <StatusPill tone="positive">{t("current")}</StatusPill>
              ) : null}
            </div>
            {/* A Space is yours alone, and its slug is never shown in an
                address (ADR-026), so only workspaces show role and slug. */}
            {row.orgType === "personal" ? null : (
              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {row.isOwner
                  ? t("role.owner")
                  : t(`role.${row.membershipRole}`)}{" "}
                · {row.orgSlug}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant={row.isCurrent ? "default" : "outline"}
              isDisabled={openingId !== null}
              onPress={() => void open(row)}
              aria-label={t("openNamed", { name: row.name })}
            >
              {openingId === row.orgId ? t("opening") : t("open")}
            </Button>
            {canLeave(row) ? (
              <DropdownMenuTrigger>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={t("moreNamed", { name: row.name })}
                  data-testid={`workspace-more-${row.orgSlug}`}
                >
                  <DotsThreeIcon aria-hidden weight="bold" />
                </Button>
                <DropdownMenu placement="bottom end">
                  <DropdownMenuItem
                    id="leave"
                    variant="destructive"
                    textValue={t("leave.open")}
                    onAction={() => {
                      setLeaveError(null)
                      setLeaving(row)
                    }}
                  >
                    {t("leave.open")}
                  </DropdownMenuItem>
                </DropdownMenu>
              </DropdownMenuTrigger>
            ) : null}
          </div>
        </li>
      ))}
      <AlertDialog
        isOpen={leaving !== null}
        onOpenChange={(open) => {
          if (!open && !pending) {
            setLeaving(null)
            setLeaveError(null)
          }
        }}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t("leave.title", { name: leaving?.name ?? "" })}
          </AlertDialogTitle>
          <AlertDialogDescription>{t("leave.body")}</AlertDialogDescription>
        </AlertDialogHeader>
        {leaveError ? (
          <Alert variant="destructive" role="alert">
            <AlertDescription data-testid="workspace-leave-error">
              {leaveError.error === "upcoming-sessions"
                ? t("leave.error.upcoming-sessions", {
                    count: leaveError.upcomingSessions ?? 1,
                  })
                : t(`leave.error.${leaveError.error}`)}
            </AlertDescription>
          </Alert>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel isDisabled={pending}>
            {t("leave.cancel")}
          </AlertDialogCancel>
          <Button
            variant="destructive"
            onPress={confirmLeave}
            isDisabled={
              pending ||
              leaveError?.error === "upcoming-sessions" ||
              leaveError?.error === "owner"
            }
            data-testid="workspace-leave-confirm"
          >
            {pending ? t("leave.working") : t("leave.confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialog>
    </ul>
  )
}
