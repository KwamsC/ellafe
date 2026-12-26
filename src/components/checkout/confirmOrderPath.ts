import type { PaymentIntent } from '@stripe/stripe-js'

/** The page that turns a payment into an order, with the parameters Stripe's own redirect uses. */
export const confirmOrderPath = ({
  client_secret,
  id,
}: Pick<PaymentIntent, 'client_secret' | 'id'>): string =>
  `/checkout/confirm-order?${new URLSearchParams({
    payment_intent: id,
    payment_intent_client_secret: client_secret,
  })}`
