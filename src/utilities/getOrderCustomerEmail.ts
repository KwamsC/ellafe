import type { Order, User } from '@/payload-types'

export function getOrderCustomerEmail(order: Pick<Order, 'customer' | 'customerEmail'>): string {
  if (typeof order.customerEmail === 'string' && order.customerEmail.trim()) {
    return order.customerEmail.trim()
  }

  if (order.customer && typeof order.customer === 'object') {
    const customer = order.customer as User
    if (typeof customer.email === 'string' && customer.email.trim()) {
      return customer.email.trim()
    }
  }

  return ''
}

export function orderEmailsMatch(left: string, right: string): boolean {
  return left.trim().toLowerCase() === right.trim().toLowerCase()
}
