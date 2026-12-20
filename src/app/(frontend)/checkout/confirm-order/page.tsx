import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React from 'react'
import { ConfirmOrder } from '@/components/checkout/ConfirmOrder'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

export default async function ConfirmOrderPage({
  searchParams: searchParamsPromise,
}: {
  searchParams: SearchParams
}) {
  await searchParamsPromise

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container flex min-h-[70vh] items-start">
        <ConfirmOrder />
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  description: 'Confirm order.',
  openGraph: mergeOpenGraph({
    title: 'Confirming order',
    url: `${getServerSideURL()}/checkout/confirm-order`,
  }),
  robots: {
    follow: false,
    index: false,
  },
  title: 'Confirming order',
}
