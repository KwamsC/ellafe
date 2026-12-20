'use client'
import type { Product, Variant } from '@/payload-types'

import { AddToCart } from '@/components/Cart/AddToCart'
import { Price } from '@/components/Price'
import React, { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

import { VariantSelector } from './VariantSelector'
import { StockIndicator } from '@/components/product/StockIndicator'
import { lexicalPlainText } from '@/utilities/lexicalPlainText'

export function ProductDescription({ product }: { product: Product }) {
  const searchParams = useSearchParams()
  const hasVariants = Boolean(product.enableVariants && product.variants?.docs?.length)
  const excerpt = lexicalPlainText(product.description)

  const selectedVariant = product.variants?.docs?.find((variant) => {
    if (typeof variant !== 'object') return false
    return String(variant.id) === searchParams.get('variant')
  }) as Variant | undefined

  let amount = typeof product.priceInEUR === 'number' ? product.priceInEUR : 0
  let lowestAmount = 0
  let highestAmount = 0

  if (hasVariants) {
    const prices = (product.variants?.docs || [])
      .filter((variant): variant is Variant => typeof variant === 'object')
      .map((variant) => variant.priceInEUR)
      .filter((price): price is number => typeof price === 'number')
      .sort((a, b) => a - b)

    lowestAmount = prices[0] || 0
    highestAmount = prices[prices.length - 1] || 0

    if (typeof selectedVariant?.priceInEUR === 'number') {
      amount = selectedVariant.priceInEUR
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <p className="font-sans text-xs font-medium tracking-[0.18em] text-bronze uppercase">
          ELLA&apos;FÉ
        </p>
        <h1 className="font-display text-[36px] leading-11 text-ink md:text-[44px] md:leading-13">
          {product.title}
        </h1>
        <div className="font-sans text-lg leading-7 text-ink">
          {hasVariants && !selectedVariant ? (
            <Price highestAmount={highestAmount} lowestAmount={lowestAmount} />
          ) : (
            <Price amount={amount} />
          )}
        </div>
      </div>
      {excerpt ? (
        <p className="max-w-md font-sans text-base leading-7 text-muted-foreground">
          {excerpt.length > 220 ? `${excerpt.slice(0, 220).trim()}…` : excerpt}
        </p>
      ) : null}
      {hasVariants && (
        <Suspense fallback={null}>
          <VariantSelector product={product} />
        </Suspense>
      )}
      <Suspense fallback={null}>
        <StockIndicator product={product} />
      </Suspense>
      <Suspense fallback={null}>
        <AddToCart product={product} />
      </Suspense>
    </div>
  )
}
