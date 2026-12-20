import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React from 'react'
import Link from 'next/link'

import { CheckoutPage } from '@/components/checkout/CheckoutPage'
import { Button } from '@/components/ui/button'

export default function Checkout() {
  const checkoutReady = Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container min-h-[70vh]">
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:top-24 focus:left-4 focus:z-30 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
          href="#checkout-form"
        >
          Skip to checkout form
        </a>
        <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Checkout</p>
        <h1 className="mt-2 mb-4 font-display text-[40px] leading-12 text-ink md:text-[48px]">
          Complete your order
        </h1>
        <p className="mb-10 max-w-xl font-sans text-base leading-7 text-muted-foreground">
          Guest checkout is available. Payment is encrypted and processed by Stripe.
        </p>

        {!checkoutReady ? (
          <div className="max-w-xl">
            <p className="mb-8 font-sans text-base leading-7 text-muted-foreground">
              Checkout is temporarily unavailable. Please try again shortly, or continue browsing the
              collection.
            </p>
            <Button asChild variant="outline">
              <Link href="/shop">Return to the collection</Link>
            </Button>
          </div>
        ) : (
          <CheckoutPage />
        )}
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/checkout`,
  },
  description: 'Checkout.',
  openGraph: mergeOpenGraph({
    title: 'Checkout',
    url: `${getServerSideURL()}/checkout`,
  }),
  robots: {
    follow: false,
    index: false,
  },
  title: 'Checkout',
}
