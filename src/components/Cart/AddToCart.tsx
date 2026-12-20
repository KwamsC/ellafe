'use client'

import { Button } from '@/components/ui/button'
import type { Product, Variant } from '@/payload-types'

import { useCartUI } from '@/providers/CartUI'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import { useSearchParams } from 'next/navigation'
import React, { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'

type Props = {
  product: Product
}

export function AddToCart({ product }: Props) {
  const { addItem, cart, isLoading } = useCart()
  const { openCart } = useCartUI()
  const searchParams = useSearchParams()
  const [quantity, setQuantity] = useState(1)

  const variants = product.variants?.docs || []

  const selectedVariant = useMemo<Variant | undefined>(() => {
    if (product.enableVariants && variants.length) {
      const variantId = searchParams.get('variant')

      const validVariant = variants.find((variant) => {
        if (typeof variant === 'object') {
          return String(variant.id) === variantId
        }
        return String(variant) === variantId
      })

      if (validVariant && typeof validVariant === 'object') {
        return validVariant
      }
    }

    return undefined
  }, [product.enableVariants, searchParams, variants])

  const availableInventory = product.enableVariants
    ? selectedVariant?.inventory || 0
    : product.inventory || 0

  const addToCart = useCallback(
    (e: React.FormEvent<HTMLButtonElement>) => {
      e.preventDefault()

      addItem(
        {
          product: product.id,
          variant: selectedVariant?.id ?? undefined,
        },
        quantity,
      )
        .then(() => {
          toast.success('Added to your bag.')
          openCart()
        })
        .catch(() => {
          toast.error('Unable to add this piece to your bag.')
        })
    },
    [addItem, openCart, product, quantity, selectedVariant],
  )

  const disabled = useMemo<boolean>(() => {
    const existingItem = cart?.items?.find((item) => {
      const productID = typeof item.product === 'object' ? item.product?.id : item.product
      const variantID = item.variant
        ? typeof item.variant === 'object'
          ? item.variant?.id
          : item.variant
        : undefined

      if (productID === product.id) {
        if (product.enableVariants) {
          return variantID === selectedVariant?.id
        }
        return true
      }
    })

    const existingQuantity = existingItem?.quantity || 0

    if (product.enableVariants) {
      if (!selectedVariant) return true
      if ((selectedVariant.inventory || 0) === 0) return true
      return existingQuantity + quantity > (selectedVariant.inventory || 0)
    }

    if ((product.inventory || 0) === 0) return true
    return existingQuantity + quantity > (product.inventory || 0)
  }, [selectedVariant, cart?.items, product, quantity])

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center gap-4">
        <p className="font-sans text-xs tracking-[0.16em] text-bronze uppercase">Quantity</p>
        <div className="inline-flex h-11 items-center border border-subtle">
          <button
            aria-label="Decrease quantity"
            className="flex size-11 items-center justify-center text-ink disabled:opacity-40"
            disabled={quantity <= 1}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            type="button"
          >
            −
          </button>
          <span className="w-8 text-center font-sans text-sm">{quantity}</span>
          <button
            aria-label="Increase quantity"
            className="flex size-11 items-center justify-center text-ink disabled:opacity-40"
            disabled={quantity >= availableInventory}
            onClick={() => setQuantity((value) => value + 1)}
            type="button"
          >
            +
          </button>
        </div>
      </div>
      <Button
        aria-label="Add to bag"
        className="w-full"
        disabled={disabled || isLoading}
        onClick={addToCart}
        type="submit"
      >
        {isLoading ? 'Adding…' : 'Add to bag'}
      </Button>
    </div>
  )
}
