'use server'

import { settlePayment } from '@/hooks/settlePaidOrder'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Stripe from 'stripe'

export type PaymentConfirmation = {
  /** Only set for a paid order that is ready to view. */
  orderURL?: string
  status: 'paid' | 'pending' | 'unpaid'
}

/**
 * Finishes the order from the values Stripe puts in the return URL. It needs nothing from the
 * browser, because a bank app can send the buyer back to a different one than they paid in. The
 * client secret is only known to the buyer, so it proves the payment is theirs.
 */
export async function confirmPayment(
  paymentIntentID: string,
  clientSecret: string,
): Promise<PaymentConfirmation> {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    // Cloudflare Workers cannot use Stripe's Node https client.
    httpClient: Stripe.createFetchHttpClient(),
  })
  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentID)

  if (!clientSecret || paymentIntent.client_secret !== clientSecret) {
    throw new Error('The payment does not match its client secret')
  }

  if (paymentIntent.status === 'processing') return { status: 'pending' }
  if (paymentIntent.status !== 'succeeded') return { status: 'unpaid' }

  const payload = await getPayload({ config: configPromise })

  try {
    const order = await settlePayment(payload, paymentIntentID)
    if (!order) return { status: 'paid' }

    const query = new URLSearchParams({
      accessToken: order.accessToken,
      email: order.customerEmail,
    })
    return { orderURL: `/orders/${order.orderID}?${query}`, status: 'paid' }
  } catch (err) {
    payload.logger.error({ err, msg: `Payment ${paymentIntentID} is paid but has no order yet` })
    return { status: 'paid' }
  }
}
