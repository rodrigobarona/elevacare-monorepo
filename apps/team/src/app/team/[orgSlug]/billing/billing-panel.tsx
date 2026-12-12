"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useFormatter, useTranslations } from "next-intl"
import { toast } from "sonner"
import type { ClinicPlanTier, TeamBilling } from "@eleva/api-client"
import { initElevaEmbeddedCheckout } from "@eleva/billing/embedded"
import { ArrowLeftIcon, ArrowSquareOutIcon, CheckIcon } from "@eleva/icons"
import { Alert, AlertDescription, AlertTitle } from "@eleva/ui/components/alert"
import { Button } from "@eleva/ui/components/button"
import { RadioCard, RadioGroup } from "@eleva/ui/components/radio-group"
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@eleva/ui/components/dialog"
import { StatusPill, type StatusTone } from "@eleva/ui/components/status-pill"
import { cn } from "@eleva/ui/lib/utils"
import { changePlan, openPortal, startCheckout } from "./actions"

type Plan = TeamBilling["plans"][number]
type Subscription = NonNullable<TeamBilling["subscription"]>

const CURRENT_STATUSES = new Set(["active", "trialing", "past_due"])

const STATUS_TONE: Record<string, StatusTone> = {
  active: "positive",
  trialing: "positive",
  past_due: "attention",
  incomplete: "attention",
}

/** The monthly total for a plan at the seats in use, in minor units. */
function monthlyTotal(plan: Plan, seats: number): number {
  return plan.baseAmount + plan.seatAmount * seats
}

export function BillingPanel({
  billing,
  teamBase,
  returnedFromCheckout,
  stripePublishableKey,
  termsHref,
  contactEmail,
  onLargestPlan: onLargestTier,
}: {
  billing: TeamBilling
  teamBase: string
  returnedFromCheckout: boolean
  stripePublishableKey: string
  termsHref: string
  /** Where a clinic on the largest plan writes for more seats (F-06). */
  contactEmail: string
  /** The subscription's tier is the largest there is (more is agreed). */
  onLargestPlan: boolean
}) {
  const t = useTranslations("billing")
  const { subscription, seats, plans, invoices } = billing
  const current =
    subscription && CURRENT_STATUSES.has(subscription.status)
      ? subscription
      : null
  const currentPlan = current
    ? plans.find((plan) => plan.tier === current.tier)
    : undefined
  // No plan is bigger: more seats are agreed with us (F-06).
  const onLargestPlan = current !== null && onLargestTier

  return (
    <div className="space-y-8">
      <StatusNotice
        subscription={subscription}
        returnedFromCheckout={returnedFromCheckout && !current}
      />

      {current ? (
        <CurrentPlan
          subscription={current}
          plan={currentPlan}
          otherPlan={plans.find((plan) => plan.tier !== current.tier)}
          seatsInUse={seats.inUse}
        />
      ) : returnedFromCheckout ? null : (
        // Back from Checkout, the notice above says the payment is being
        // confirmed; a second chooser would invite a second plan.
        <ChoosePlan
          plans={plans}
          seatsInUse={seats.inUse}
          stripePublishableKey={stripePublishableKey}
          termsHref={termsHref}
        />
      )}

      <Seats
        inUse={seats.inUse}
        included={seats.included}
        teamHref={`${teamBase}/members`}
        contactEmail={onLargestPlan ? contactEmail : null}
      />

      <section
        aria-labelledby="billing-invoices-title"
        className="space-y-4 rounded-2xl border bg-card p-6"
      >
        <h2 id="billing-invoices-title" className="text-lg font-semibold">
          {t("invoices.title")}
        </h2>
        {invoices.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("invoices.empty")}</p>
        ) : (
          <InvoiceTable invoices={invoices} />
        )}
      </section>
    </div>
  )
}

/** One sentence on anything that needs the admin's attention. */
function StatusNotice({
  subscription,
  returnedFromCheckout,
}: {
  subscription: TeamBilling["subscription"]
  returnedFromCheckout: boolean
}) {
  const t = useTranslations("billing.notice")
  const format = useFormatter()
  const router = useRouter()

  if (returnedFromCheckout) {
    return (
      <Alert data-testid="billing-notice" data-notice="confirming">
        <AlertTitle>{t("confirming.title")}</AlertTitle>
        <AlertDescription className="space-y-3">
          <p>{t("confirming.body")}</p>
          {/* Without the Checkout marker the page shows what Stripe has
              confirmed so far, so a missing webhook never hides the plans. */}
          <Button
            variant="outline"
            size="sm"
            onPress={() => router.replace(window.location.pathname)}
          >
            {t("confirming.refresh")}
          </Button>
        </AlertDescription>
      </Alert>
    )
  }
  if (!subscription) return null
  if (subscription.status === "past_due") {
    return (
      <Alert
        variant="destructive"
        data-testid="billing-notice"
        data-notice="past-due"
      >
        <AlertTitle>{t("pastDue.title")}</AlertTitle>
        <AlertDescription>{t("pastDue.body")}</AlertDescription>
      </Alert>
    )
  }
  if (subscription.cancelAtPeriodEnd && subscription.currentPeriodEnd) {
    return (
      <Alert data-testid="billing-notice" data-notice="ending">
        <AlertTitle>
          {t("ending.title", {
            date: format.dateTime(new Date(subscription.currentPeriodEnd), {
              day: "numeric",
              month: "long",
              year: "numeric",
            }),
          })}
        </AlertTitle>
        <AlertDescription>{t("ending.body")}</AlertDescription>
      </Alert>
    )
  }
  return null
}

function usePrice() {
  const format = useFormatter()
  return (amount: number, currency: string) =>
    format.number(amount / 100, {
      style: "currency",
      currency: currency.toUpperCase(),
      // Whole euros read cleaner; cents only when there are any.
      minimumFractionDigits: amount % 100 === 0 ? 0 : 2,
    })
}

function CurrentPlan({
  subscription,
  plan,
  otherPlan,
  seatsInUse,
}: {
  subscription: Subscription
  plan: Plan | undefined
  otherPlan: Plan | undefined
  seatsInUse: number
}) {
  const t = useTranslations("billing")
  const format = useFormatter()
  const price = usePrice()
  const [changing, setChanging] = React.useState(false)
  const [portalPending, startPortal] = React.useTransition()

  function goToPortal() {
    startPortal(async () => {
      const result = await openPortal()
      if (result.ok) window.location.assign(result.url)
      else toast.error(t("portal.failed"))
    })
  }

  return (
    <section
      aria-labelledby="billing-plan-title"
      className="space-y-4 rounded-2xl border bg-card p-6"
      data-testid="billing-current-plan"
      data-tier={subscription.tier}
    >
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="billing-plan-title" className="text-lg font-semibold">
          {t(`plan.${subscription.tier}`)}
        </h2>
        <StatusPill tone={STATUS_TONE[subscription.status] ?? "neutral"}>
          {t(`status.${subscription.status}`)}
        </StatusPill>
      </div>
      {plan ? (
        <p className="text-sm">
          {t("current.price", {
            base: price(plan.baseAmount, plan.currency),
            seat: price(plan.seatAmount, plan.currency),
          })}
        </p>
      ) : null}
      {subscription.currentPeriodEnd && !subscription.cancelAtPeriodEnd ? (
        <p className="text-sm text-muted-foreground">
          {t("current.renews", {
            date: format.dateTime(new Date(subscription.currentPeriodEnd), {
              day: "numeric",
              month: "long",
              year: "numeric",
            }),
          })}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3 pt-2">
        {otherPlan ? (
          <Button
            onPress={() => setChanging(true)}
            data-testid="billing-change-plan"
          >
            {t("current.change")}
          </Button>
        ) : null}
        <Button
          variant="outline"
          onPress={goToPortal}
          isDisabled={portalPending}
          data-testid="billing-portal"
        >
          {portalPending ? t("portal.opening") : t("current.payment")}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        {t("current.paymentHelp")}
      </p>
      {otherPlan ? (
        <ChangePlanDialog
          isOpen={changing}
          onClose={() => setChanging(false)}
          from={subscription.tier}
          to={otherPlan}
          seatsInUse={seatsInUse}
        />
      ) : null}
    </section>
  )
}

function ChangePlanDialog({
  isOpen,
  onClose,
  from,
  to,
  seatsInUse,
}: {
  isOpen: boolean
  onClose: () => void
  from: ClinicPlanTier
  to: Plan
  seatsInUse: number
}) {
  const t = useTranslations("billing.change")
  const tPlan = useTranslations("billing.plan")
  const price = usePrice()
  const router = useRouter()
  const [pending, startTransition] = React.useTransition()
  const [error, setError] = React.useState<string | null>(null)
  const tooSmall = seatsInUse > to.includedSeats

  function confirm() {
    setError(null)
    startTransition(async () => {
      const result = await changePlan(to.tier)
      if (result.ok) {
        toast.success(t("done", { plan: tPlan(to.tier) }))
        onClose()
        router.refresh()
        return
      }
      setError(
        result.error === "too-small"
          ? t("error.too-small", {
              inUse: result.seatsInUse ?? seatsInUse,
              included: result.included ?? to.includedSeats,
            })
          : t(`error.${result.error}`)
      )
    })
  }

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open && !pending) {
          setError(null)
          onClose()
        }
      }}
    >
      <div className="grid gap-6">
        <DialogHeader>
          <DialogTitle>
            {t("title", { from: tPlan(from), to: tPlan(to.tier) })}
          </DialogTitle>
          <DialogDescription>
            {t("includes", { seats: to.includedSeats })}
          </DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-sm">
          <dt>{t("summary.plan", { plan: tPlan(to.tier) })}</dt>
          <dd className="text-right">{price(to.baseAmount, to.currency)}</dd>
          <dt>
            {t("summary.seats", {
              count: seatsInUse,
              price: price(to.seatAmount, to.currency),
            })}
          </dt>
          <dd className="text-right">
            {price(to.seatAmount * seatsInUse, to.currency)}
          </dd>
          <div className="col-span-2 grid grid-cols-subgrid border-t pt-2 font-medium">
            <dt>{t("summary.total")}</dt>
            <dd className="text-right">
              {price(monthlyTotal(to, seatsInUse), to.currency)}
            </dd>
          </div>
        </dl>
        <p className="text-sm text-muted-foreground">{t("proration")}</p>
        {tooSmall ? (
          <Alert variant="destructive" data-testid="billing-change-too-small">
            <AlertDescription>
              {t("error.too-small", {
                inUse: seatsInUse,
                included: to.includedSeats,
              })}
            </AlertDescription>
          </Alert>
        ) : null}
        {error ? (
          <Alert variant="destructive" role="alert">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
        <DialogFooter>
          <Button
            variant="outline"
            className="max-sm:h-10"
            onPress={onClose}
            isDisabled={pending}
          >
            {t("cancel")}
          </Button>
          <Button
            className="max-sm:h-10"
            onPress={confirm}
            isDisabled={pending || tooSmall}
            data-testid="billing-change-confirm"
          >
            {pending ? t("confirming") : t("confirm", { plan: tPlan(to.tier) })}
          </Button>
        </DialogFooter>
      </div>
    </Dialog>
  )
}

function ChoosePlan({
  plans,
  seatsInUse,
  stripePublishableKey,
  termsHref,
}: {
  plans: Plan[]
  seatsInUse: number
  stripePublishableKey: string
  termsHref: string
}) {
  const t = useTranslations("billing")
  const price = usePrice()
  // The smallest plan that fits the team today.
  const fitting = plans.find((plan) => plan.includedSeats >= seatsInUse)
  const [tier, setTier] = React.useState<ClinicPlanTier | null>(
    fitting?.tier ?? null
  )
  const [clientSecret, setClientSecret] = React.useState<string | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [pending, startTransition] = React.useTransition()
  const checkoutRef = React.useRef<HTMLDivElement | null>(null)
  const selected = plans.find((plan) => plan.tier === tier)

  // Stripe allows one Embedded Checkout on a page at a time: each mount
  // waits until the previous one is destroyed (React runs effects twice in
  // development, and a new client secret replaces the old checkout).
  const teardown = React.useRef<Promise<void>>(Promise.resolve())

  React.useEffect(() => {
    const element = checkoutRef.current
    if (!clientSecret || !element) return
    let cancelled = false
    const checkout = teardown.current.then(() =>
      initElevaEmbeddedCheckout({
        publishableKey: stripePublishableKey,
        clientSecret,
      })
    )
    checkout
      .then((mounted) => {
        if (!cancelled) mounted.mount(element)
      })
      .catch(() => {
        if (!cancelled) {
          setClientSecret(null)
          setError(t("choose.error.failed"))
        }
      })
    return () => {
      cancelled = true
      teardown.current = checkout.then(
        (mounted) => mounted.destroy(),
        () => undefined
      )
    }
  }, [clientSecret, stripePublishableKey, t])

  function continueToPayment() {
    if (!selected) return
    setError(null)
    startTransition(async () => {
      const result = await startCheckout(selected.tier)
      if (result.ok) setClientSecret(result.clientSecret)
      else setError(t(`choose.error.${result.error}`))
    })
  }

  if (plans.length === 0) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{t("choose.unavailable")}</AlertDescription>
      </Alert>
    )
  }

  return (
    <section
      aria-labelledby="billing-choose-title"
      className="space-y-6 rounded-2xl border bg-card p-6"
      data-testid="billing-choose-plan"
    >
      <div className="space-y-1">
        <h2 id="billing-choose-title" className="text-lg font-semibold">
          {t("choose.title")}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t("choose.description")}
        </p>
      </div>

      <RadioGroup
        aria-labelledby="billing-choose-title"
        value={tier}
        onChange={(value) => setTier(value as ClinicPlanTier)}
        isDisabled={clientSecret !== null || pending}
        className="grid gap-4 sm:grid-cols-2"
      >
        {plans.map((plan) => {
          const fits = plan.includedSeats >= seatsInUse
          return (
            <RadioCard
              key={plan.tier}
              value={plan.tier}
              // A plan too small for the team stays readable, with the reason
              // under it; React Aria skips it with the arrow keys.
              isDisabled={!fits}
              data-testid={`billing-plan-${plan.tier}`}
              className="space-y-2"
            >
              {({ isSelected }) => (
                <>
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-semibold">
                      {t(`plan.${plan.tier}`)}
                    </span>
                    {isSelected ? (
                      <CheckIcon aria-hidden className="size-4 text-primary" />
                    ) : null}
                  </span>
                  <span className="block text-sm">
                    {t("current.price", {
                      base: price(plan.baseAmount, plan.currency),
                      seat: price(plan.seatAmount, plan.currency),
                    })}
                  </span>
                  <span
                    className={cn(
                      "block text-sm",
                      fits ? "text-muted-foreground" : "text-foreground"
                    )}
                  >
                    {fits
                      ? t("choose.includes", { seats: plan.includedSeats })
                      : t("choose.tooSmall", {
                          seats: plan.includedSeats,
                          inUse: seatsInUse,
                        })}
                  </span>
                </>
              )}
            </RadioCard>
          )
        })}
      </RadioGroup>

      {selected && clientSecret === null ? (
        <div className="space-y-4">
          <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-sm">
            <dt>
              {t("change.summary.plan", { plan: t(`plan.${selected.tier}`) })}
            </dt>
            <dd className="text-right">
              {price(selected.baseAmount, selected.currency)}
            </dd>
            <dt>
              {t("change.summary.seats", {
                count: seatsInUse,
                price: price(selected.seatAmount, selected.currency),
              })}
            </dt>
            <dd className="text-right">
              {price(selected.seatAmount * seatsInUse, selected.currency)}
            </dd>
            <div className="col-span-2 grid grid-cols-subgrid border-t pt-2 font-medium">
              <dt>{t("change.summary.total")}</dt>
              <dd className="text-right">
                {price(monthlyTotal(selected, seatsInUse), selected.currency)}
              </dd>
            </div>
          </dl>
          <p className="text-sm text-muted-foreground">{t("choose.tax")}</p>
          <p className="text-sm text-muted-foreground">
            {t.rich("choose.terms", {
              link: (chunks) => (
                <a
                  href={termsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  {chunks}
                  <span className="sr-only"> {t("newTab")}</span>
                </a>
              ),
            })}
          </p>
          {error ? (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <Button
            onPress={continueToPayment}
            isDisabled={pending || !stripePublishableKey}
            data-testid="billing-continue"
          >
            {pending ? t("choose.starting") : t("choose.continue")}
          </Button>
        </div>
      ) : null}

      {clientSecret ? (
        <div className="space-y-4">
          <Button
            variant="ghost"
            size="sm"
            onPress={() => setClientSecret(null)}
            data-testid="billing-checkout-back"
          >
            <ArrowLeftIcon aria-hidden />
            {t("choose.back")}
          </Button>
          <div
            ref={checkoutRef}
            className="min-h-[720px]"
            data-testid="billing-checkout"
          />
        </div>
      ) : null}
    </section>
  )
}

function Seats({
  inUse,
  included,
  teamHref,
  contactEmail,
}: {
  inUse: number
  included: number
  teamHref: string
  contactEmail: string | null
}) {
  const t = useTranslations("billing.seats")
  const share = Math.min(100, Math.round((inUse / included) * 100))
  const full = inUse >= included

  return (
    <section
      aria-labelledby="billing-seats-title"
      className="space-y-3 rounded-2xl border bg-card p-6"
      data-testid="billing-seats"
    >
      <h2 id="billing-seats-title" className="text-lg font-semibold">
        {t("title")}
      </h2>
      <p className="text-sm">{t("inUse", { inUse, included })}</p>
      {/* The sentence above says the numbers; the bar only helps the eye. */}
      <div aria-hidden className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full", full ? "bg-coral-600" : "bg-primary")}
          style={{ width: `${share}%` }}
        />
      </div>
      <p className="text-sm text-muted-foreground">{t("help")}</p>
      {contactEmail ? (
        <p className="text-sm" data-testid="billing-seats-contact">
          {t.rich("more", {
            included,
            email: contactEmail,
            link: (chunks) => (
              <a
                href={`mailto:${contactEmail}`}
                className="font-medium underline underline-offset-4"
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      ) : null}
      <Link
        href={teamHref}
        className="inline-block text-sm font-medium underline underline-offset-4"
      >
        {t("link")}
      </Link>
    </section>
  )
}

function InvoiceTable({ invoices }: { invoices: TeamBilling["invoices"] }) {
  const t = useTranslations("billing.invoices")
  const format = useFormatter()
  const price = usePrice()

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" data-testid="billing-invoices">
        <thead>
          <tr className="border-b text-left text-muted-foreground">
            <th scope="col" className="py-2 pr-4 font-medium">
              {t("date")}
            </th>
            <th scope="col" className="py-2 pr-4 font-medium max-sm:hidden">
              {t("number")}
            </th>
            <th scope="col" className="py-2 pr-4 font-medium">
              {t("status")}
            </th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">
              {t("amount")}
            </th>
            <th scope="col" className="py-2 font-medium">
              <span className="sr-only">{t("open")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => {
            const date = format.dateTime(new Date(invoice.createdAt), {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
            return (
              <tr key={invoice.id} className="border-b last:border-0">
                <td className="py-3 pr-4 whitespace-nowrap">{date}</td>
                <td className="py-3 pr-4 max-sm:hidden">
                  {invoice.number ?? "—"}
                </td>
                <td className="py-3 pr-4">
                  <StatusPill
                    tone={
                      invoice.status === "paid"
                        ? "positive"
                        : invoice.status === "open"
                          ? "attention"
                          : "neutral"
                    }
                  >
                    {t(`state.${invoice.status}`)}
                  </StatusPill>
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">
                  {price(invoice.total, invoice.currency)}
                </td>
                <td className="py-3 text-right">
                  {invoice.url ? (
                    <a
                      href={invoice.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
                    >
                      {t("view")}
                      <ArrowSquareOutIcon aria-hidden className="size-3.5" />
                      <span className="sr-only">
                        {t("viewLabel", { date })}
                      </span>
                    </a>
                  ) : null}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
