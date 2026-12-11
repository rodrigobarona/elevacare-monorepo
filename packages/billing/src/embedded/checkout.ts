"use client"

import { loadStripe } from "@stripe/stripe-js/pure"

export interface EmbeddedCheckout {
  mount: (element: HTMLElement) => void
  destroy: () => void
}

/**
 * Stripe.js renamed `initEmbeddedCheckout` to `createEmbeddedCheckoutPage`
 * and now throws on the old name ("has been removed"), which left every
 * Embedded Checkout in Eleva unable to open.
 */
interface StripeWithEmbeddedCheckout {
  createEmbeddedCheckoutPage: (options: {
    fetchClientSecret: () => Promise<string>
  }) => Promise<EmbeddedCheckout>
}

export async function initElevaEmbeddedCheckout(input: {
  publishableKey: string
  clientSecret: string
}): Promise<EmbeddedCheckout> {
  const stripe = await loadStripe(input.publishableKey)
  if (!stripe) throw new Error("Stripe failed to load")

  const embeddedStripe = stripe as unknown as StripeWithEmbeddedCheckout
  return embeddedStripe.createEmbeddedCheckoutPage({
    fetchClientSecret: async () => input.clientSecret,
  })
}
