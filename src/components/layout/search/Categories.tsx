import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'

import { CategoryItem } from './Categories.client'

async function CategoryList() {
  const payload = await getPayload({ config: configPromise })

  const categories = await payload.find({
    collection: 'categories',
    sort: 'title',
    overrideAccess: false,
  })

  if (!categories.docs.length) return null

  return (
    <div>
      <h2 className="mb-3 font-sans text-xs tracking-[0.16em] text-bronze uppercase">Category</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {categories.docs.map((category) => {
          return (
            <li key={category.id}>
              <CategoryItem category={category} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Categories() {
  return (
    <Suspense fallback={<div className="h-16 animate-pulse bg-linen" />}>
      <CategoryList />
    </Suspense>
  )
}
