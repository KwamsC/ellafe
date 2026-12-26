import type { CollectionAfterChangeHook, Payload } from 'payload'

import { customerOrderConfirmation, shopOrderNotification } from '@/emails/orders'
import type { Order } from '@/payload-types'
import { getOrderCustomerEmail } from '@/utilities/getOrderCustomerEmail'

async function sendCustomerEmail(payload: Payload, order: Order): Promise<void> {
  const customerEmail = getOrderCustomerEmail(order)

  if (!customerEmail) {
    payload.logger.error({
      msg: `Order ${order.id} has no customer email, so no confirmation was sent`,
    })
    return
  }

  const { html, subject } = customerOrderConfirmation({
    ...order,
    customerEmail,
  })

  await payload.sendEmail({
    html,
    subject,
    to: customerEmail,
  })
}

async function sendShopEmail(payload: Payload, order: Order): Promise<void> {
  const to = process.env.ORDER_NOTIFICATION_EMAIL

  if (!to) {
    payload.logger.error({
      msg: `ORDER_NOTIFICATION_EMAIL is not set, so the shop was not notified about order ${order.id}`,
    })
    return
  }

  const customerEmail = getOrderCustomerEmail(order)
  const { html, subject } = shopOrderNotification({
    ...order,
    customerEmail: customerEmail || order.customerEmail,
  })

  await payload.sendEmail({
    html,
    subject,
    to,
  })
}

export const sendOrderConfirmationEmails: CollectionAfterChangeHook<Order> = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (req.context.skipOrderEmails) return doc
  if (doc.status !== 'processing') return doc
  // Set by the plugin patch when it finishes an order whose first attempt died, possibly before
  // these emails went out.
  if (previousDoc?.status === 'processing' && !req.context.resumedSettlement) return doc

  try {
    const order = await req.payload.findByID({
      collection: 'orders',
      id: doc.id,
      depth: 2,
      overrideAccess: true,
      req,
    })

    try {
      await sendCustomerEmail(req.payload, order)
    } catch (err) {
      req.payload.logger.error({
        err,
        msg: `Failed to send the customer confirmation for order ${doc.id}`,
      })
    }

    try {
      await sendShopEmail(req.payload, order)
    } catch (err) {
      req.payload.logger.error({
        err,
        msg: `Failed to send the shop notification for order ${doc.id}`,
      })
    }
  } catch (err) {
    req.payload.logger.error({
      err,
      msg: `Failed to send confirmation emails for order ${doc.id}`,
    })
  }

  return doc
}
