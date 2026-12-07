import { beforeEach, describe, expect, it, vi } from "vitest"
import { hashReservationToken } from "../src/reservation-token"

const reservationId = "11111111-1111-4111-8111-111111111111"
const bookingId = "22222222-2222-4222-8222-222222222222"
const paymentId = "33333333-3333-4333-8333-333333333333"
const orgId = "44444444-4444-4444-8444-444444444444"
const paymentIntentId = "pi_test_confirm"

function intentSnapshot(
  overrides: Partial<{
    status: string
    amount: number
    currency: string
    reservationId: string
  }> = {}
) {
  return {
    id: paymentIntentId,
    status: overrides.status ?? "succeeded",
    amount: overrides.amount ?? 5000,
    currency: overrides.currency ?? "eur",
    metadata: {
      reservationId: overrides.reservationId ?? reservationId,
      bookingId,
      expertOrgId: orgId,
    },
    paymentMethodType: "card",
  }
}

function mockConfirmTarget(
  overrides: {
    capabilityHash?: string
    emit?: ReturnType<typeof vi.fn>
  } = {}
) {
  const emit = overrides.emit ?? vi.fn()
  vi.doMock("@eleva/audit", () => ({
    withAudit: vi.fn(async (_opts, fn) => fn({}, { emit })),
  }))
  const reservation = {
    id: reservationId,
    orgId,
    capabilityHash: overrides.capabilityHash ?? "a".repeat(64),
    userId: null,
    status: "active",
    priceCents: 5000,
    currency: "EUR",
    stripePaymentIntentId: paymentIntentId,
    funnel: null,
  }
  const booking = {
    id: bookingId,
    status: "pending_payment",
    stripePaymentIntentId: paymentIntentId,
    guestEmail: "member@example.com",
    guestName: "Member",
  }
  const payment = {
    id: paymentId,
    status: "requires_payment",
    stripePaymentIntentId: paymentIntentId,
  }
  vi.doMock("@eleva/records", () => ({
    persistBookingIntake: vi.fn(async () => undefined),
  }))
  vi.doMock("@eleva/db", () => ({
    main: {
      slotReservations: { id: "id" },
      bookings: { id: "id", orgId: "org", reservationId: "res" },
      bookingPayments: {
        id: "id",
        orgId: "org",
        bookingId: "bid",
        stripePaymentIntentId: "pi",
      },
      bookingLinks: { id: "id", orgId: "org", revokedAt: "revoked" },
    },
    lockMemberHealthConsentInvariant: vi.fn(),
    withPlatformAdminContext: vi.fn(async (fn: (tx: unknown) => unknown) => {
      const limit = vi
        .fn()
        .mockResolvedValueOnce([reservation])
        .mockResolvedValueOnce([booking])
        .mockResolvedValueOnce([payment])
        .mockResolvedValue([])
      const tx = {
        select: () => ({
          from: () => ({
            where: () => ({ limit }),
          }),
        }),
      }
      return fn(tx)
    }),
  }))
}

describe("authorizeConfirmAccess", () => {
  it("accepts a matching token for an active hold", async () => {
    const { authorizeConfirmAccess, hashReservationToken } =
      await import("../src/confirm-booking")
    const reservationToken = "reservation-token-16"
    expect(
      authorizeConfirmAccess({
        capabilityHash: hashReservationToken(reservationToken),
        reservationToken,
        reservationUserId: null,
        status: "active",
        linkRevoked: false,
        hasBoundIntent: false,
      })
    ).toBe("ok")
  }, 15_000)

  it("returns not_found when the booking link is revoked and unpaid", async () => {
    const { authorizeConfirmAccess, hashReservationToken } =
      await import("../src/confirm-booking")
    const reservationToken = "reservation-token-16"
    expect(
      authorizeConfirmAccess({
        capabilityHash: hashReservationToken(reservationToken),
        reservationToken,
        reservationUserId: null,
        status: "active",
        linkRevoked: true,
        hasBoundIntent: false,
      })
    ).toBe("not_found")
  })

  it("allows a revoked link after the intent is bound", async () => {
    const { authorizeConfirmAccess, hashReservationToken } =
      await import("../src/confirm-booking")
    const reservationToken = "reservation-token-16"
    expect(
      authorizeConfirmAccess({
        capabilityHash: hashReservationToken(reservationToken),
        reservationToken,
        reservationUserId: null,
        status: "active",
        linkRevoked: true,
        hasBoundIntent: true,
      })
    ).toBe("ok")
  })
})

describe("isUniqueViolation", () => {
  it("detects nested postgres 23505 errors", async () => {
    const { isUniqueViolation } = await import("../src/confirm-booking")
    expect(isUniqueViolation({ cause: { code: "23505" } })).toBe(true)
    expect(isUniqueViolation(new Error("nope"))).toBe(false)
  })
})

describe("confirmBookingPayment", () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it("returns not_found when the public path omits reservationToken", async () => {
    const { confirmBookingPayment } = await import("../src/confirm-booking")
    const result = await confirmBookingPayment({
      reservationId,
      paymentIntentId,
      source: "public",
      retrieveIntent: async () => intentSnapshot(),
    })
    expect(result).toEqual({ ok: false, error: "not_found" })
  })

  it("does not retrieve Stripe before public authorization", async () => {
    const retrieveIntent = vi.fn(async () => intentSnapshot())
    mockConfirmTarget({
      capabilityHash: hashReservationToken("other-token-16xx"),
    })
    const { confirmBookingPayment } = await import("../src/confirm-booking")
    const result = await confirmBookingPayment({
      reservationId,
      paymentIntentId,
      reservationToken: "reservation-token-16",
      source: "public",
      retrieveIntent,
    })
    expect(result).toEqual({ ok: false, error: "not_found" })
    expect(retrieveIntent).not.toHaveBeenCalled()
  })

  it("returns unavailable when Stripe retrieve throws", async () => {
    mockConfirmTarget({
      capabilityHash: hashReservationToken("reservation-token-16"),
    })
    const { confirmBookingPayment } = await import("../src/confirm-booking")
    const result = await confirmBookingPayment({
      reservationId,
      paymentIntentId,
      reservationToken: "reservation-token-16",
      source: "public",
      retrieveIntent: async () => {
        throw new Error("stripe down")
      },
    })
    expect(result).toEqual({ ok: false, error: "unavailable" })
  })

  it("returns payment_mismatch when the intent belongs to another reservation", async () => {
    const emit = vi.fn()
    mockConfirmTarget({ emit })

    const { confirmBookingPayment } = await import("../src/confirm-booking")
    const result = await confirmBookingPayment({
      reservationId,
      paymentIntentId,
      source: "webhook",
      retrieveIntent: async () =>
        intentSnapshot({
          reservationId: "99999999-9999-4999-8999-999999999999",
        }),
    })
    expect(result).toEqual({ ok: false, error: "payment_mismatch" })
    expect(emit).toHaveBeenCalledWith(
      expect.objectContaining({
        entity: "booking_payment",
        action: "rejected",
      })
    )
  })
})

describe("amountsMatch", () => {
  const checkout = {
    checkoutSessionId: "cs_test",
    amountSubtotal: 6000,
    amountTotal: 4800,
    currency: "eur",
    discountCents: 1200,
    promotionCodeId: "promo_1",
    customerId: "cus_1",
    taxId: null,
    businessName: null,
    billingAddress: null,
  }

  it("requires a plain intent to charge the list price", async () => {
    const { amountsMatch } = await import("../src/confirm-booking")
    expect(amountsMatch(intentSnapshot({ amount: 6000 }), 6000, "EUR")).toBe(
      true
    )
    expect(amountsMatch(intentSnapshot({ amount: 4800 }), 6000, "EUR")).toBe(
      false
    )
  })

  it("accepts a Checkout Session intent discounted by a Stripe promotion code", async () => {
    const { amountsMatch } = await import("../src/confirm-booking")
    expect(
      amountsMatch(
        { ...intentSnapshot({ amount: 4800 }), checkout },
        6000,
        "EUR"
      )
    ).toBe(true)
  })

  it("rejects a session whose subtotal is not the list price", async () => {
    const { amountsMatch } = await import("../src/confirm-booking")
    expect(
      amountsMatch(
        {
          ...intentSnapshot({ amount: 4000 }),
          checkout: {
            ...checkout,
            amountSubtotal: 5000,
            amountTotal: 4000,
            discountCents: 1000,
          },
        },
        6000,
        "EUR"
      )
    ).toBe(false)
  })

  it("rejects an intent amount that differs from the session total", async () => {
    const { amountsMatch } = await import("../src/confirm-booking")
    expect(
      amountsMatch(
        { ...intentSnapshot({ amount: 4500 }), checkout },
        6000,
        "EUR"
      )
    ).toBe(false)
  })

  it("fails closed when a Checkout intent has no matching session", async () => {
    const { amountsMatch } = await import("../src/confirm-booking")
    expect(
      amountsMatch(
        { ...intentSnapshot({ amount: 6000 }), checkout: null },
        6000,
        "EUR"
      )
    ).toBe(false)
  })
})

describe("bookingGuestContact", () => {
  it("returns the guest columns for a guest booking", async () => {
    const { bookingGuestContact } = await import("../src/confirm-booking")
    expect(
      bookingGuestContact({
        guestEmail: "guest@example.com",
        guestName: "Guest",
        guestPhone: "+351912345678",
      })
    ).toEqual({
      name: "Guest",
      email: "guest@example.com",
      phone: "+351912345678",
    })
    expect(
      bookingGuestContact({
        guestEmail: "guest@example.com",
        guestName: null,
        guestPhone: null,
      })
    ).toEqual({ name: "", email: "guest@example.com" })
  })

  it("returns nothing for a signed-in member's booking", async () => {
    const { bookingGuestContact } = await import("../src/confirm-booking")
    expect(
      bookingGuestContact({
        guestEmail: null,
        guestName: null,
        guestPhone: null,
      })
    ).toBeUndefined()
  })
})

describe("confirmContactInWindow", () => {
  const contact = { name: "Guest", email: "guest@example.com" }
  const now = new Date("2026-12-07T12:00:00.000Z")

  it("returns the contact while the payment is being recorded", async () => {
    const { confirmContactInWindow } = await import("../src/confirm-booking")
    expect(confirmContactInWindow(contact, null, now)).toEqual(contact)
  })

  it("returns it within 30 minutes of payment, not after", async () => {
    const { confirmContactInWindow } = await import("../src/confirm-booking")
    expect(
      confirmContactInWindow(contact, new Date("2026-12-07T11:31:00.000Z"), now)
    ).toEqual(contact)
    expect(
      confirmContactInWindow(contact, new Date("2026-12-07T11:29:00.000Z"), now)
    ).toBeUndefined()
  })

  it("returns nothing when there is no guest contact", async () => {
    const { confirmContactInWindow } = await import("../src/confirm-booking")
    expect(confirmContactInWindow(undefined, null, now)).toBeUndefined()
  })
})
