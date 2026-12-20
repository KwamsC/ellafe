import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React from 'react'
import { FindOrderForm } from '@/components/forms/FindOrderForm'

type SearchParams = Promise<{ notice?: string }>

export default async function FindOrderPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const { notice } = await searchParams

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        {notice ? (
          <p className="mb-8 border border-subtle bg-linen/50 p-4 font-sans text-sm leading-6 text-ink">
            {notice}
          </p>
        ) : null}
        <FindOrderForm />
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/find-order`,
  },
  description: 'Find your order using your email and order ID.',
  openGraph: mergeOpenGraph({
    title: 'Find order',
    url: `${getServerSideURL()}/find-order`,
  }),
  robots: {
    follow: false,
    index: false,
  },
  title: 'Find order',
}
