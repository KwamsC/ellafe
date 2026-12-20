import { redirect } from 'next/navigation'

export const ORDER_LOOKUP_NOTICE = 'Orders are checked with your email and order ID.'

export function redirectToOrderLookup(): never {
  redirect(`/find-order?notice=${encodeURIComponent(ORDER_LOOKUP_NOTICE)}`)
}
