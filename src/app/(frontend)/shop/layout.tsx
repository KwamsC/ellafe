import { Categories } from '@/components/layout/search/Categories'
import { FilterList } from '@/components/layout/search/filter'
import { Search } from '@/components/Search'
import { sorting } from '@/lib/constants'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import type { Metadata } from 'next'
import React, { Suspense } from 'react'

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/shop`,
  },
  description: 'Shop the ELLA\'FÉ collection.',
  openGraph: mergeOpenGraph({
    title: 'Shop',
    url: `${getServerSideURL()}/shop`,
  }),
  title: 'Shop',
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <div className="bg-paper pt-32 pb-24">
        <div className="container flex flex-col gap-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Collection</p>
              <h1 className="mt-2 font-display text-[40px] leading-12 text-ink md:text-[52px] md:leading-14">
                Shop
              </h1>
            </div>
            <Search className="md:max-w-xs" />
          </div>

          <div className="flex flex-col gap-6 border-t border-subtle pt-6 sm:flex-row sm:items-start sm:justify-between">
            <Categories />
            <FilterList list={sorting} title="Sort by" />
          </div>

          {children}
        </div>
      </div>
    </Suspense>
  )
}
