import type { Order, Product, Variant } from '@/payload-types'
import { getOrderCustomerEmail } from '@/utilities/getOrderCustomerEmail'
import { getServerSideURL } from '@/utilities/getURL'

import { escapeHtml, renderEmail } from './layout'

const sans = "'Inter', Arial, Helvetica, sans-serif"

function formatEUR(amount?: number | null): string {
  return new Intl.NumberFormat('en-IE', {
    currency: 'EUR',
    style: 'currency',
  }).format((amount ?? 0) / 100)
}

function itemLabel(item: NonNullable<Order['items']>[number]): string {
  const product = item.product
  const variant = item.variant
  const productTitle =
    product && typeof product === 'object' ? (product as Product).title : 'Product'
  const variantTitle =
    variant && typeof variant === 'object' ? (variant as Variant).title : undefined

  return variantTitle ? `${productTitle} (${variantTitle})` : productTitle || 'Product'
}

function itemsTable(order: Order): string {
  const items = order.items ?? []

  if (!items.length) {
    return '<p style="margin:0;">No items were listed on this order.</p>'
  }

  const rows = items
    .map((item) => {
      return `<tr>
        <td style="padding:12px 0;border-bottom:1px solid #ede7df;font-family:${sans};font-size:15px;line-height:22px;color:#241e18;">${escapeHtml(itemLabel(item))}</td>
        <td align="right" style="padding:12px 0 12px 16px;border-bottom:1px solid #ede7df;font-family:${sans};font-size:15px;line-height:22px;color:#70665c;white-space:nowrap;">× ${item.quantity}</td>
      </tr>`
    })
    .join('')

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0;">${rows}</table>`
}

function totalRow(order: Order): string {
  return `<p style="margin:16px 0 0;font-family:${sans};font-size:16px;line-height:24px;color:#241e18;"><strong>Total ${escapeHtml(formatEUR(order.amount))}</strong></p>`
}

export function orderViewURL(order: Order): string {
  const serverURL = getServerSideURL()

  const customerEmail = getOrderCustomerEmail(order)

  if (customerEmail && order.accessToken) {
    return `${serverURL}/orders/${order.id}?email=${encodeURIComponent(customerEmail)}&accessToken=${encodeURIComponent(order.accessToken)}`
  }

  return `${serverURL}/orders/${order.id}`
}

function shippingBlock(order: Order): string {
  const address = order.shippingAddress
  if (!address) return ''

  const lines = [
    [address.firstName, address.lastName].filter(Boolean).join(' '),
    address.company,
    address.addressLine1,
    address.addressLine2,
    [address.postalCode, address.city].filter(Boolean).join(' '),
    address.state,
    address.country,
    address.phone,
  ].filter((line): line is string => Boolean(line))

  if (!lines.length) return ''

  return `<p style="margin:24px 0 8px;font-family:${sans};font-size:12px;line-height:16px;letter-spacing:0.14em;text-transform:uppercase;color:#94734d;">Shipping address</p>
    <p style="margin:0;font-family:${sans};font-size:15px;line-height:24px;color:#241e18;">${lines
      .map((line) => escapeHtml(line))
      .join('<br />')}</p>`
}

export function customerOrderConfirmation(order: Order): { html: string; subject: string } {
  const viewURL = orderViewURL(order)

  return {
    html: renderEmail({
      bodyHtml: `
        <p style="margin:0 0 20px;">Thank you. We have received your order and will prepare it with care.</p>
        <p style="margin:0;font-family:${sans};font-size:12px;line-height:16px;letter-spacing:0.14em;text-transform:uppercase;color:#94734d;">Order #${order.id}</p>
        ${itemsTable(order)}
        ${totalRow(order)}
        <p style="margin:20px 0 0;">You can reopen this order from the button below. If you need a new link later, visit ${escapeHtml(getServerSideURL())}/find-order and enter this email address with order ID ${escapeHtml(String(order.id))}.</p>
      `,
      cta: {
        href: viewURL,
        label: 'View your order',
      },
      preheader: `Order #${order.id} is confirmed. Total ${formatEUR(order.amount)}.`,
      title: 'Your order is confirmed',
    }),
    subject: `Your Ella'Fé order #${order.id}`,
  }
}

export function shopOrderNotification(order: Order): { html: string; subject: string } {
  const viewURL = orderViewURL(order)
  const adminURL = `${getServerSideURL()}/admin/collections/orders/${order.id}`

  return {
    html: renderEmail({
      bodyHtml: `
        <p style="margin:0 0 20px;">A new order has been paid.</p>
        <p style="margin:0 0 20px;">Customer: ${escapeHtml(getOrderCustomerEmail(order) || 'No email')}</p>
        <p style="margin:0;font-family:${sans};font-size:12px;line-height:16px;letter-spacing:0.14em;text-transform:uppercase;color:#94734d;">Order #${order.id}</p>
        ${itemsTable(order)}
        ${totalRow(order)}
        ${shippingBlock(order)}
        <p style="margin:20px 0 0;font-size:14px;line-height:22px;"><a href="${escapeHtml(viewURL)}" style="color:#482d10;">Customer order link</a></p>
      `,
      cta: {
        href: adminURL,
        label: 'Open in admin',
      },
      preheader: `Order #${order.id} from ${getOrderCustomerEmail(order) || 'a customer'}. Total ${formatEUR(order.amount)}.`,
      title: 'New paid order',
    }),
    subject: `New Ella'Fé order #${order.id}`,
  }
}

export function oversoldNotification(orderID: number): { html: string; subject: string } {
  return {
    html: renderEmail({
      bodyHtml: `
        <p style="margin:0 0 20px;">Order #${orderID} is paid, but there was not enough stock left. Another customer bought the same item at the same moment.</p>
        <p style="margin:0;">Restock the item, or contact the customer and refund the order in Stripe.</p>
      `,
      cta: {
        href: `${getServerSideURL()}/admin/collections/orders/${orderID}`,
        label: 'Open in admin',
      },
      preheader: `Order #${orderID} needs your attention.`,
      title: 'Not enough stock',
    }),
    subject: `Not enough stock for Ella'Fé order #${orderID}`,
  }
}

export function orderAccessEmail(order: Order, orderURL: string): { html: string; subject: string } {
  return {
    html: renderEmail({
      bodyHtml: `
        <p style="margin:0;">Use the link below to view order #${order.id}. It opens this order only. You can request a new link at any time with your email and order ID.</p>
      `,
      cta: {
        href: orderURL,
        label: 'View your order',
      },
      footnote: `Or copy this link into your browser:<br /><a href="${escapeHtml(orderURL)}" style="color:#482d10;">${escapeHtml(orderURL)}</a>`,
      preheader: `A link to view Ella’Fé order #${order.id}.`,
      title: 'View your order',
    }),
    subject: `Access your Ella'Fé order #${order.id}`,
  }
}
