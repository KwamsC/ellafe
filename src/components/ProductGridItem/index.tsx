import type { Product } from '@/payload-types'

import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import { getFinishLabels, getProductHoverImage, getProductImage, getProductPrice } from '@/utilities/productMedia'
import Link from 'next/link'
import React from 'react'

type Props = {
  product: Partial<Product>
}

export const ProductGridItem: React.FC<Props> = ({ product }) => {
  const { title } = product
  const price = getProductPrice(product)
  const image = getProductImage(product)
  const hoverImage = getProductHoverImage(product)
  const finishes = getFinishLabels(product)

  return (
    <Link
      className="group flex h-full w-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
      href={`/products/${product.slug}`}
    >
      <div className="relative aspect-4/5 w-full overflow-hidden bg-linen">
        {image ? (
          <Media
            fill
            htmlElement={null}
            imgClassName="object-cover transition-opacity duration-500 group-hover:opacity-0"
            resource={image}
            size="(max-width: 1024px) 50vw, 33vw"
          />
        ) : null}
        {hoverImage ? (
          <Media
            fill
            htmlElement={null}
            imgClassName="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            resource={hoverImage}
            size="(max-width: 1024px) 50vw, 33vw"
          />
        ) : image ? (
          <div className="pointer-events-none absolute inset-0 bg-night/0 transition-colors duration-500 group-hover:bg-night/5" />
        ) : null}
      </div>
      <div className="flex flex-col items-start gap-2 pt-5">
        <h2 className="font-display text-2xl leading-8 text-ink">{title}</h2>
        {finishes.length ? (
          <p className="font-sans text-xs tracking-[0.12em] text-muted-foreground uppercase">
            {finishes.join(' · ')}
          </p>
        ) : null}
        {typeof price === 'number' ? (
          <Price amount={price} as="p" className="font-sans text-sm leading-6 text-ink" />
        ) : (
          <p className="font-sans text-sm leading-6 text-muted-foreground">Price to be confirmed</p>
        )}
      </div>
    </Link>
  )
}
