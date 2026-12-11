/**
 * Phase 11.8 clinic Billing page — not part of default `e2e-smoke` CI.
 * Opt-in via E2E_TEAM_BILLING=1; loopback + approved test DB + a Stripe
 * TEST key only. Needs the API on :3002 and the team app on :3004, and
 * Stripe's webhooks forwarded to the local API:
 *
 *   stripe listen --api-key "$STRIPE_SECRET_KEY" \
 *     --forward-to localhost:3002/webhooks/stripe
 *
 * with the API started on the secret `stripe listen` prints.
 *
 * The seeded expert creates a clinic, chooses Starter and opens Stripe's
 * Embedded Checkout; the paid subscription is then made through Stripe's
 * test API (see subscribeAsCheckoutWould). The page shows the plan, the
 * clinic moves to Growth and opens Stripe's portal. Screenshots go to the design-audit
 * captures when E2E_DESIGN_CAPTURE=1.
 */
import { mkdirSync } from "node:fs"
import { neon } from "@neondatabase/serverless"
import {
  expect,
  test,
  type APIRequestContext,
  type Browser,
  type Page,
} from "@playwright/test"
import { apiUrl, authHeaders } from "./helpers/auth"
import { expertSession } from "./helpers/booking-request-smoke"
import {
  isApprovedE2eDatabaseUrl,
  isLoopbackUrl,
  isNonLoopbackE2eTarget,
} from "./helpers/local"

const runSmoke = process.env.E2E_TEAM_BILLING === "1"
const teamUrl = process.env.E2E_TEAM_URL ?? "http://localhost:3004"
const stripeKey = process.env.STRIPE_SECRET_KEY ?? ""
const CAPTURE_DIR = process.env.E2E_DESIGN_CAPTURE
  ? `docs/eleva-v3/design-audit/captures/${process.env.DESIGN_CAPTURE_LABEL ?? "team-billing"}/11-team`
  : null

async function pageWithSession(
  browser: Browser,
  cookie: string,
  mobile = false
): Promise<Page> {
  const context = await browser.newContext({
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 },
    isMobile: mobile,
    locale: "en-GB",
    reducedMotion: "reduce",
  })
  await context.addCookies(
    cookie.split("; ").map((pair) => {
      const [name, ...rest] = pair.split("=")
      return { name: name!, value: rest.join("="), url: teamUrl }
    })
  )
  return context.newPage()
}

async function shot(page: Page, name: string): Promise<void> {
  if (!CAPTURE_DIR) return
  mkdirSync(CAPTURE_DIR, { recursive: true })
  await page.getByRole("heading", { level: 1 }).waitFor({ state: "visible" })
  const reject = page.getByRole("button", { name: /reject optional/i })
  if (await reject.isVisible().catch(() => false)) await reject.click()
  await page.addStyleTag({ content: "nextjs-portal{display:none!important}" })
  await page.screenshot({
    path: `${CAPTURE_DIR}/${name}.jpg`,
    quality: 85,
    fullPage: true,
  })
}

/** Reloads until `check` passes: Stripe's webhook lands in its own time. */
async function untilWebhook(page: Page, check: () => Promise<boolean>) {
  await expect
    .poll(
      async () => {
        await page.reload()
        await page
          .getByRole("heading", { level: 1 })
          .waitFor({ state: "visible", timeout: 60_000 })
        return check()
      },
      { timeout: 90_000, intervals: [3_000] }
    )
    .toBe(true)
}

/** Stripe's REST API in test mode, form-encoded. */
async function stripeApi(
  request: APIRequestContext,
  method: "GET" | "POST",
  path: string,
  form?: Record<string, string>
): Promise<Record<string, unknown>> {
  const res = await request.fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${stripeKey}` },
    ...(form ? { form } : {}),
  })
  expect(res.ok(), await res.text()).toBe(true)
  return (await res.json()) as Record<string, unknown>
}

async function priceId(
  request: APIRequestContext,
  key: string
): Promise<string> {
  const query = encodeURIComponent(
    `metadata['eleva_product_key']:'${key}' AND active:'true'`
  )
  const found = await stripeApi(request, "GET", `prices/search?query=${query}`)
  const id = (found.data as Array<{ id: string }>)[0]?.id
  expect(id, `price ${key} in Stripe test mode`).toBeTruthy()
  return id!
}

/**
 * What Checkout leaves behind once paid: an active Starter subscription
 * with its seat item and Eleva's metadata, on the test card. Stripe's form
 * itself is not driven here: in an automated browser it stays on
 * "Processing" (Stripe's own checks), so paying in it is a human step.
 */
async function stripeCustomer(teamId: string): Promise<string> {
  const sql = neon(process.env.DATABASE_URL!)
  const [row] = (await sql`
    SELECT stripe_customer_id FROM billing_customers
    WHERE org_id = ${teamId}::uuid
  `) as Array<{ stripe_customer_id: string }>
  expect(row, "the clinic's Stripe customer").toBeTruthy()
  return row!.stripe_customer_id
}

async function subscribeAsCheckoutWould(
  request: APIRequestContext,
  teamId: string
): Promise<string> {
  const customer = await stripeCustomer(teamId)
  const card = await stripeApi(
    request,
    "POST",
    "payment_methods/pm_card_visa/attach",
    { customer }
  )
  const created = await stripeApi(request, "POST", "subscriptions", {
    customer,
    default_payment_method: String(card.id),
    "items[0][price]": await priceId(request, "eleva_clinic_starter"),
    "items[0][quantity]": "1",
    "items[1][price]": await priceId(request, "eleva_clinic_starter_seat"),
    "items[1][quantity]": "0",
    "metadata[eleva_tier]": "clinic_starter",
    "metadata[eleva_org_id]": teamId,
  })
  return String(created.id)
}

test.describe("Phase 11.8 — the clinic's Billing page", () => {
  test.describe.configure({ mode: "serial" })
  test.skip(!runSmoke, "Set E2E_TEAM_BILLING=1 to run the billing smoke")
  test.skip(
    isNonLoopbackE2eTarget() || !isLoopbackUrl(teamUrl),
    "Billing smoke stays on loopback"
  )
  test.skip(
    !isApprovedE2eDatabaseUrl(),
    "needs E2E_ALLOW_DB_WRITES=1 and approved loopback test DATABASE_URL"
  )
  test.skip(
    !stripeKey.startsWith("sk_test_"),
    "needs a Stripe TEST secret key in STRIPE_SECRET_KEY"
  )

  let cookie = ""
  let teamId = ""
  let createdSubscriptionId: string | null = null
  let teamSlug = ""

  test.beforeAll(async ({ request }) => {
    test.setTimeout(120_000)
    const health = await request.get(`${apiUrl}/health`)
    test.skip(health.status() !== 200, "needs local API on :3002")
    // Not followed: an unsigned request is sent on to the gateway.
    const team = await request
      .get(teamUrl, { maxRedirects: 0 })
      .catch(() => null)
    test.skip(!team, "needs the team app on :3004")
    cookie = await expertSession(request)
    const created = await request.post(`${apiUrl}/organizations`, {
      headers: authHeaders(cookie),
      data: { name: "Clínica Aurora", type: "team" },
    })
    expect(created.status(), await created.text()).toBe(201)
    const body = (await created.json()) as { orgId: string; slug: string }
    teamId = body.orgId
    teamSlug = body.slug
  })

  test.afterAll(async ({ request }) => {
    if (!teamId) return
    const sql = neon(process.env.DATABASE_URL!)
    // End the test subscriptions in Stripe so nothing renews: the one this
    // test made (even if its webhook never arrived) and any the mirror has.
    const rows = (await sql`
      SELECT stripe_subscription_id FROM billing_subscriptions
      WHERE org_id = ${teamId}::uuid
        AND status IN ('active', 'trialing', 'past_due', 'incomplete')
    `) as Array<{ stripe_subscription_id: string }>
    const ids = new Set(rows.map((row) => row.stripe_subscription_id))
    if (createdSubscriptionId) ids.add(createdSubscriptionId)
    const left: string[] = []
    for (const id of ids) {
      const res = await request.delete(
        `https://api.stripe.com/v1/subscriptions/${id}`,
        { headers: { Authorization: `Bearer ${stripeKey}` } }
      )
      // 404: already gone. Anything else keeps the clinic for a retry.
      if (!res.ok() && res.status() !== 404) left.push(id)
    }
    if (left.length > 0) {
      console.warn(
        `[team-billing] kept clinic ${teamId}: could not cancel ${left.join(", ")}`
      )
      return
    }
    await sql`DELETE FROM auth.organization WHERE id = ${teamId}::uuid`
  })

  test("choose Starter, open Checkout, move to Growth, open the portal", async ({
    browser,
  }) => {
    test.setTimeout(300_000)
    const url = `${teamUrl}/team/${teamSlug}/billing`
    const page = await pageWithSession(browser, cookie)
    await page.goto(url)
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Billing",
      { timeout: 90_000 }
    )
    // A new clinic chooses its plan; the unpaid attempt provisioning made
    // is not a plan and its open first invoice is not a bill.
    const chooser = page.getByTestId("billing-choose-plan")
    await expect(chooser).toBeVisible()
    await expect(page.getByTestId("billing-seats")).toContainText(
      "0 of 5 seats in use"
    )
    await expect(page.getByText("Your invoices will show here")).toBeVisible()
    const starter = page.getByRole("radio", { name: /Starter/ })
    const growth = page.getByRole("radio", { name: /Growth/ })
    await expect(starter).toBeChecked()
    await expect(chooser).toContainText("Monthly total, before VAT")
    await expect(chooser).toContainText("Up to 5 expert seats")
    await shot(page, "30-billing-choose-plan.desktop")

    // The plans are a real radio group: the arrow keys choose.
    await starter.focus()
    await page.keyboard.press("ArrowRight")
    await expect(growth).toBeChecked()

    const frame = page.frameLocator('iframe[src*="stripe.com"]').first()
    async function openCheckout() {
      await page.getByTestId("billing-continue").click()
      await expect(frame.locator("#cardNumber")).toBeVisible({
        timeout: 60_000,
      })
    }
    // Growth, back, then Starter: the second attempt expires the first, and
    // a fresh session opens (never one this flow has expired).
    await openCheckout()
    await page.getByTestId("billing-checkout-back").click()
    await page.getByTestId("billing-plan-clinic_starter").click()
    await expect(starter).toBeChecked()
    await openCheckout()
    await frame
      .getByRole("button", { name: /subscribe/i })
      .scrollIntoViewIfNeeded()
    // Stripe grows its frame as it renders: let it settle for the capture.
    await page.waitForTimeout(1_000)
    await shot(page, "31-billing-checkout.desktop")
    const { data: open } = (await stripeApi(
      page.request,
      "GET",
      `checkout/sessions?customer=${await stripeCustomer(teamId)}&status=open`
    )) as { data: Array<{ metadata: Record<string, string> }> }
    expect(open.map((session) => session.metadata.eleva_tier)).toEqual([
      "clinic_starter",
    ])
    // Checkout replaced the unpaid attempt provisioning made.
    const sql = neon(process.env.DATABASE_URL!)
    await expect
      .poll(
        async () =>
          (
            (await sql`
              SELECT count(*)::int AS n FROM billing_subscriptions
              WHERE org_id = ${teamId}::uuid AND status = 'incomplete'
            `) as Array<{ n: number }>
          )[0]!.n,
        { timeout: 60_000 }
      )
      .toBe(0)

    createdSubscriptionId = await subscribeAsCheckoutWould(page.request, teamId)
    await page.goto(url)
    const plan = page.getByTestId("billing-current-plan")
    await untilWebhook(
      page,
      async () =>
        (await plan.getAttribute("data-tier").catch(() => null)) ===
        "clinic_starter"
    )
    await expect(plan).toContainText("Active")
    await expect(plan).toContainText("Renews on")
    await expect(page.getByTestId("billing-invoices")).toContainText("Paid")
    await shot(page, "32-billing-current-plan.desktop")

    await page.getByTestId("billing-change-plan").click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toContainText("Move from Starter to Growth")
    await expect(dialog).toContainText("Nothing is charged today")
    await shot(page, "33-billing-change-plan.desktop")
    await dialog.getByTestId("billing-change-confirm").click()
    await expect(page.getByText("Your clinic is moving to Growth")).toBeVisible(
      { timeout: 30_000 }
    )
    await untilWebhook(
      page,
      async () =>
        (await plan.getAttribute("data-tier").catch(() => null)) ===
        "clinic_growth"
    )
    await expect(page.getByTestId("billing-seats")).toContainText(
      "0 of 20 seats in use"
    )

    const mobile = await pageWithSession(browser, cookie, true)
    await mobile.goto(url)
    await expect(mobile.getByTestId("billing-current-plan")).toBeVisible({
      timeout: 90_000,
    })
    await shot(mobile, "34-billing-current-plan.mobile")

    await page.getByTestId("billing-portal").click()
    await page.waitForURL(/billing\.stripe\.com/, { timeout: 60_000 })
  })
})
