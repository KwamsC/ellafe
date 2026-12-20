import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">404</p>
        <h1 className="mt-2 mb-4 font-display text-[40px] leading-12 text-ink">
          This page could not be found.
        </h1>
        <p className="mb-10 font-sans text-base leading-7 text-muted-foreground">
          The page may have moved, or the address may be incomplete.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/shop">View the collection</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
