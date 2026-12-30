import { createLocalReq, type Payload, type PayloadRequest } from 'payload'
import type Stripe from 'stripe'

import { oversoldNotification } from '@/emails/orders'

/** Two buyers can pay for the last piece at the same time, and only the shop can put that right. */
const warnShop = async (payload: Payload, orderID: number): Promise<void> => {
  const msg = `Order ${orderID} is paid, but there was not enough stock for it`
  payload.logger.error({ msg })

  try {
    await payload.sendEmail({
      ...oversoldNotification(orderID),
      to: process.env.ORDER_NOTIFICATION_EMAIL,
    })
  } catch (err) {
    payload.logger.error({ err, msg: `Failed to warn the shop: ${msg}` })
  }
}

/**
 * Creates the order for a successful payment, or finds it if it already exists. Returns null when
 * this shop did not start the payment.
 *
 * Runs the plugin's own confirm-order endpoint. It verifies the payment with Stripe and claims the
 * transaction, so whichever caller comes second gets the existing order.
 */
export const settlePayment = async (
  payload: Payload,
  paymentIntentID: string,
): Promise<{ accessToken: string; customerEmail: string; orderID: number } | null> => {
  const { docs } = await payload.find({
    collection: 'transactions',
    depth: 0,
    limit: 1,
    where: { 'stripe.paymentIntentID': { equals: paymentIntentID } },
  })
  const transaction = docs[0]

  if (!transaction) return null

  const cart = await payload.findByID({
    collection: 'carts',
    id: transaction.cart as number,
    depth: 1,
  })
  const endpoint = payload.config.endpoints.find(
    ({ path }) => path === '/payments/stripe/confirm-order',
  )

  // A guest cart opens with its secret, a signed-in cart with its owner.
  const req = await createLocalReq(
    { user: cart.customer && typeof cart.customer === 'object' ? cart.customer : undefined },
    payload,
  )
  req.data = {
    cartID: cart.id,
    customerEmail: transaction.customerEmail,
    paymentIntentID,
    secret: cart.secret,
  }

  const response = await endpoint.handler(req)

  if (!response.ok) {
    throw new Error(`Payment ${paymentIntentID} succeeded but its order could not be created`)
  }

  const { accessToken, orderID } = (await response.json()) as {
    accessToken: string
    orderID: number
  }

  // Set by the plugin patch, and only for the caller that took the items out of stock.
  if (req.context.oversold) await warnShop(payload, orderID)

  return { accessToken, customerEmail: transaction.customerEmail, orderID }
}

/**
 * Settles the order when Stripe reports the payment, so a buyer who closes the tab or loses their
 * connection after paying still gets one. Throwing makes the webhook respond with a 500, and Stripe
 * retries.
 */
export const settlePaidOrder = async ({
  event,
  req: { payload },
}: {
  event: Stripe.Event
  req: PayloadRequest
}): Promise<void> => {
  const { id } = event.data.object as Stripe.PaymentIntent

  if (!(await settlePayment(payload, id))) {
    payload.logger.warn({ msg: `Payment ${id} was not started by this shop` })
  }
}
