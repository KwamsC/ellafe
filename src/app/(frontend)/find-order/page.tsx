import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React from 'react'
import { FindOrderForm } from '@/components/forms/FindOrderForm'
import { getPayload } from 'payload'
import { headers as getHeaders } from 'next/headers.js'
import configPromise from '@payload-config'

export default async function FindOrderPage() {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        <FindOrderForm initialEmail={user?.email} />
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
  title: 'Find order',
}
