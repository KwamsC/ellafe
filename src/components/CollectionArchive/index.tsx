import React from 'react'

import type { Product } from '@/payload-types'

import { ProductGridItem } from '@/components/ProductGridItem'

export type Props = {
  posts: Product[]
}

export const CollectionArchive: React.FC<Props> = ({ posts }) => {
  if (!posts.length) {
    return (
      <div className="container">
        <p className="font-sans text-base text-muted-foreground">The collection is being prepared.</p>
      </div>
    )
  }

  return (
    <div className="container">
      <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((product) => (
          <li key={product.id}>
            <ProductGridItem product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}
