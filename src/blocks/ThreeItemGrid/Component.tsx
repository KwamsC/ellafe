import type { Product, ThreeItemGridBlock as ThreeItemGridBlockProps } from '@/payload-types'

import { ProductGridItem } from '@/components/ProductGridItem'
import { RichText } from '@/components/RichText'
import { getProductImage } from '@/utilities/productMedia'
import configPromise from '@payload-config'
import { getPayload, type DefaultDocumentIDType } from 'payload'
import { draftMode } from 'next/headers'
import React from 'react'

const hasImage = (product: number | Product): product is Product => {
  return typeof product === 'object' && Boolean(getProductImage(product))
}

const resolveProducts = async (
  products: ThreeItemGridBlockProps['products'],
): Promise<Product[]> => {
  const entries = (products ?? []).slice(0, 3)
  if (!entries.length) return []

  if (entries.every(hasImage)) return entries

  const ids = entries.map((product) => (typeof product === 'object' ? product.id : product))
  const payload = await getPayload({ config: configPromise })
  const { isEnabled: draft } = await draftMode()
  const result = await payload.find({
    collection: 'products',
    depth: 1,
    draft,
    limit: 3,
    overrideAccess: draft,
    pagination: false,
    where: {
      and: [
        { id: { in: ids } },
        ...(draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
  })

  return ids.flatMap((id) => {
    const product = result.docs.find((doc) => doc.id === id)
    return product ? [product] : []
  })
}

export const ThreeItemGridBlock: React.FC<
  ThreeItemGridBlockProps & {
    id?: DefaultDocumentIDType
    className?: string
  }
> = async ({ products, text }) => {
  const resolved = await resolveProducts(products)

  if (!resolved.length) return null

  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="container flex flex-col gap-10">
        {text ? (
          <RichText
            className="w-full max-w-2xl text-ink [&_h1]:mb-3 [&_h1]:font-display [&_h1]:text-[40px] [&_h1]:leading-[1.15] lg:[&_h1]:text-[56px] [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[32px] [&_h2]:leading-10 lg:[&_h2]:text-[48px] [&_p]:font-sans [&_p]:text-base [&_p]:leading-7 [&_p]:text-muted-foreground"
            data={text}
            enableGutter={false}
            enableProse={false}
          />
        ) : null}
        <ul
          className={
            resolved.length === 1
              ? 'grid grid-cols-1 gap-10 md:max-w-xl'
              : resolved.length === 2
                ? 'grid grid-cols-1 gap-8 sm:grid-cols-2'
                : 'grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {resolved.map((product) => (
            <li key={product.id}>
              <ProductGridItem product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
