"use client"

import { loadStripe } from "@stripe/stripe-js/pure"

export interface EmbeddedCheckout {
  mount: (element: HTMLElement) => void
  destroy: () => void
}

export async function initElevaEmbeddedCheckout(input: {
  publishableKey: string
  clientSecret: string
}): Promise<EmbeddedCheckout> {
  const stripe = await loadStripe(input.publishableKey)
  if (!stripe) throw new Error("Stripe failed to load")

  // Stripe.js renamed `initEmbeddedCheckout` to `createEmbeddedCheckoutPage`
  // and now throws on the old name ("has been removed").
  return stripe.createEmbeddedCheckoutPage({
    fetchClientSecret: async () => input.clientSecret,
  })
}
