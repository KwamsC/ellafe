'use client'

import type { CartItem } from '@/components/Cart'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import React from 'react'

export function DeleteItemButton({ item }: { item: CartItem }) {
  const { isLoading, removeItem } = useCart()
  const itemId = item.id

  return (
    <button
      aria-label="Remove item"
      className="font-sans text-sm text-muted-foreground underline-offset-4 hover:text-ink hover:underline disabled:opacity-40"
      disabled={!itemId || isLoading}
      onClick={(e) => {
        e.preventDefault()
        if (itemId) removeItem(itemId)
      }}
      type="button"
    >
      Remove
    </button>
  )
}
