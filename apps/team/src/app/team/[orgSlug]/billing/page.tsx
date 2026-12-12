import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { resolveTeamWorkspaceBase } from "@eleva/auth/org-routing"
import {
  isClinicPlanTier,
  largerClinicPlan,
  type ClinicPlanTier,
} from "@eleva/billing/server"
import { getSessionForOrg } from "@eleva/auth/server"
import { env, resolveGatewayUrl } from "@eleva/config/env"
import { LEGAL_ENTITY } from "@eleva/config/legal-entity"
import { getWorkspaceApiClient } from "@eleva/dashboard/workspace-api"
import { PageHeader } from "@eleva/ui/components/page-header"
import { BillingPanel } from "./billing-panel"

export default async function TeamBillingPage({
  params,
  searchParams,
}: {
  params: Promise<{ orgSlug: string }>
  searchParams: Promise<{ checkout_session_id?: string }>
}) {
  const { orgSlug } = await params
  const session = await getSessionForOrg(orgSlug)
  if (!session || !session.capabilities.includes("billing:manage_org")) {
    notFound()
  }

  const [t, api, query] = await Promise.all([
    getTranslations("billing"),
    getWorkspaceApiClient(),
    searchParams,
  ])
  const billing = await api.teams.getBilling(session.orgId)
  // From the subscription's tier and the shared seat caps, not from the
  // plans Stripe offers for sale right now: a plan taken off sale is still
  // the clinic's plan.
  const tier = billing.subscription?.tier
  const onLargestPlan =
    isClinicPlanTier(tier) && largerClinicPlan(tier as ClinicPlanTier) === null

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={t("title")} description={t("description")} />
      <BillingPanel
        billing={billing}
        teamBase={resolveTeamWorkspaceBase(orgSlug)}
        // Back from Stripe: the plan shows once Stripe confirms payment.
        returnedFromCheckout={Boolean(query.checkout_session_id)}
        stripePublishableKey={env().STRIPE_PUBLISHABLE_KEY ?? ""}
        termsHref={`${resolveGatewayUrl()}/legal/terms`}
        contactEmail={LEGAL_ENTITY.supportEmail}
        onLargestPlan={onLargestPlan}
      />
    </div>
  )
}
