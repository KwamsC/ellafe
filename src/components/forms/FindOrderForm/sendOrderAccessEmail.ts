'use server'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { orderAccessEmail } from '@/emails/orders'
import { getOrderCustomerEmail, orderEmailsMatch } from '@/utilities/getOrderCustomerEmail'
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
      where: {
        id: { equals: orderID },
      },
      limit: 1,
      depth: 1,
      overrideAccess: true,
    })

    const order = orders[0]
    const orderEmail = order ? getOrderCustomerEmail(order) : ''

    if (!order || !order.accessToken || !orderEmail || !orderEmailsMatch(orderEmail, email)) {
      return { success: true }
    }

    const serverURL = getServerSideURL()
    const orderURL = `${serverURL}/orders/${order.id}?email=${encodeURIComponent(email)}&accessToken=${order.accessToken}`

    const { html, subject } = orderAccessEmail(order, orderURL)

    await payload.sendEmail({
      to: email,
      subject,
      html,
    })

    return { success: true }
  } catch (err) {
    payload.logger.error({ msg: 'Failed to send order access email', err })
    return { success: true }
  }
}
