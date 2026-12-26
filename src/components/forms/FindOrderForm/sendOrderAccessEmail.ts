'use server'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { orderAccessEmail } from '@/emails/orders'
import { orderEmailsMatch } from '@/utilities/getOrderCustomerEmail'
import { getServerSideURL } from '@/utilities/getURL'

type SendOrderAccessEmailArgs = {
  email: string
  orderID: string
}

type SendOrderAccessEmailResult = {
  success: boolean
  error?: string
}

export async function sendOrderAccessEmail({
  email,
  orderID,
}: SendOrderAccessEmailArgs): Promise<SendOrderAccessEmailResult> {
  const payload = await getPayload({ config: configPromise })

  try {
    const { docs: orders } = await payload.find({
      collection: 'orders',
      where: { id: { equals: orderID } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    const order = orders[0]

    if (!order?.accessToken || !order.customerEmail) {
      return { success: true }
    }

    if (!orderEmailsMatch(order.customerEmail, email)) {
      return { success: true }
    }

    const serverURL = getServerSideURL()
    const orderURL = `${serverURL}/orders/${order.id}?email=${encodeURIComponent(order.customerEmail)}&accessToken=${order.accessToken}`

    const { html, subject } = orderAccessEmail(order, orderURL)

    await payload.sendEmail({
      to: order.customerEmail,
      subject,
      html,
    })

    return { success: true }
  } catch (err) {
    payload.logger.error({ msg: 'Failed to send order access email', err })
    return { success: true }
  }
}
