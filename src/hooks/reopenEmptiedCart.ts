import type { CollectionBeforeChangeHook } from 'payload'

import type { Cart } from '@/payload-types'

/** The browser keeps using the same bag after an order, so an emptied one is no longer purchased. */
export const reopenEmptiedCart: CollectionBeforeChangeHook<Cart> = ({ data }) => {
  if (data.items?.length === 0) data.purchasedAt = null

  return data
}
