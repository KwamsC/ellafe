import type { Product, ArchiveBlock as ArchiveBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { DefaultDocumentIDType, getPayload } from 'payload'
import React from 'react'
import { RichText } from '@/components/RichText'

import { CollectionArchive } from '@/components/CollectionArchive'

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: DefaultDocumentIDType
    className?: string
  }
> = async (props) => {
  const { id, categories, introContent, limit: limitFromProps, populateBy, selectedDocs } = props

  const limit = limitFromProps || 3

  let posts: Product[] = []

  if (populateBy === 'collection') {
    const payload = await getPayload({ config: configPromise })

    const flattenedCategories = categories?.map((category) => {
      if (typeof category === 'object') return category.id
      else return category
    })

    const fetchedProducts = await payload.find({
      collection: 'products',
      depth: 1,
      limit,
      overrideAccess: false,
      where: {
        and: [
          { _status: { equals: 'published' } },
          ...(flattenedCategories && flattenedCategories.length > 0
            ? [
                {
                  categories: {
                    in: flattenedCategories,
                  },
                },
              ]
            : []),
        ],
      },
    })

    posts = fetchedProducts.docs
  } else if (selectedDocs?.length) {
    posts = selectedDocs
      .map((post) => (typeof post.value === 'object' ? post.value : null))
      .filter((post): post is Product => Boolean(post))
  }

  if (!posts.length && !introContent) return null

  return (
    <section className="bg-paper py-16 md:py-24" id={`block-${id}`}>
      {introContent ? (
        <div className="container mb-12 max-w-3xl">
          <RichText className="ml-0" data={introContent} enableGutter={false} />
        </div>
      ) : null}
      <CollectionArchive posts={posts} />
    </section>
  )
}
