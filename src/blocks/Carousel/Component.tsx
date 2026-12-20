import type { Product, CarouselBlock as CarouselBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { DefaultDocumentIDType, getPayload } from 'payload'
import React from 'react'

import { CarouselClient } from './Component.client'

export const CarouselBlock: React.FC<
  CarouselBlockProps & {
    id?: DefaultDocumentIDType
  }
> = async (props) => {
  const { categories, limit = 3, populateBy, selectedDocs } = props

  let products: Product[] = []

  if (populateBy === 'collection') {
    const payload = await getPayload({ config: configPromise })

    const flattenedCategories = categories?.length
      ? categories.map((category) => {
          if (typeof category === 'object') return category.id
          else return category
        })
      : null

    const fetchedProducts = await payload.find({
      collection: 'products',
      depth: 1,
      limit: limit || undefined,
      overrideAccess: false,
      where: {
        and: [
          { _status: { equals: 'published' } },
          ...(flattenedCategories && flattenedCategories.length > 0
            ? [{ categories: { in: flattenedCategories } }]
            : []),
        ],
      },
    })

    products = fetchedProducts.docs
  } else if (selectedDocs?.length) {
    products = selectedDocs
      .map((post) => (typeof post.value === 'object' ? post.value : null))
      .filter((post): post is Product => Boolean(post))
  }

  if (!products?.length) return null

  return (
    <section className="bg-paper py-12 md:py-16">
      <CarouselClient products={products} />
    </section>
  )
}
