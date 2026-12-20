'use client'

import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { getCheckoutLineItem } from '@/components/checkout/checkoutLineItem'
import type { Cart } from '@/payload-types'
import Link from 'next/link'
import React from 'react'

type Props = {
  cart: Cart
}

const SummaryItems: React.FC<Props> = ({ cart }) => {
  return (
    <ul className="flex flex-col gap-6">
      {cart.items?.map((item, index) => {
        const line = getCheckoutLineItem(item)
        if (!line) return null

        return (
          <li className="flex items-start gap-4" key={item.id ?? index}>
            <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-linen">
              {line.image ? (
                <Media
                  fill
                  imgClassName="object-cover"
                  resource={line.image}
                  alt={line.image.alt || line.title}
                />
              ) : null}
              <span className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-espresso font-sans text-[11px] leading-none text-paper">
                <span className="sr-only">Quantity </span>
                {line.quantity}
              </span>
            </div>
            <div className="flex min-w-0 grow justify-between gap-4">
              <div className="flex flex-col gap-1">
                <p className="font-display text-xl leading-7 text-ink">{line.title}</p>
                {line.variantLabel ? (
                  <p className="font-sans text-sm text-muted-foreground">{line.variantLabel}</p>
                ) : null}
              </div>
              {typeof line.price === 'number' ? (
                <Price amount={line.price * line.quantity} className="font-sans text-sm text-ink" />
              ) : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

const SummaryTotals: React.FC<Props> = ({ cart }) => {
  const itemCount = cart.items?.reduce((total, item) => total + (item.quantity || 0), 0) || 0

  return (
    <div className="flex flex-col gap-3 border-t border-subtle pt-6">
      <div className="flex items-center justify-between font-sans text-sm text-muted-foreground">
        <span>
          Subtotal
          <span className="sr-only">
            {' '}
            for {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
        </span>
        <Price amount={cart.subtotal || 0} className="text-ink" />
      </div>
      <div className="flex items-center justify-between border-t border-subtle pt-4">
        <span className="font-sans text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Total
        </span>
        <Price className="font-sans text-lg text-ink" amount={cart.subtotal || 0} />
      </div>
        <p className="font-sans text-xs leading-5 text-muted-foreground">
          Payment is processed securely by Stripe.
        </p>
    </div>
  )
}

export const CheckoutOrderSummary: React.FC<Props> = ({ cart }) => {
  return (
    <>
      <div className="lg:hidden">
        <Accordion className="w-full border border-subtle bg-linen/60" collapsible type="single">
          <AccordionItem className="border-none px-4" value="summary">
            <AccordionTrigger className="py-4 font-sans text-sm tracking-[0.04em] text-ink hover:no-underline">
              <span className="flex w-full items-center justify-between gap-4 pr-3">
                <span>Order summary</span>
                <Price
                  amount={cart.subtotal || 0}
                  as="span"
                  className="font-sans text-sm text-ink"
                />
              </span>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-6 pb-5">
              <SummaryItems cart={cart} />
              <SummaryTotals cart={cart} />
              <Link
                className="font-sans text-sm text-ink underline-offset-4 hover:underline"
                href="/shop"
              >
                Continue shopping
              </Link>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <aside
        aria-labelledby="order-summary-heading"
        className="sticky top-28 hidden flex-col gap-8 lg:flex"
      >
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-[28px] leading-9 text-ink" id="order-summary-heading">
            Your bag
          </h2>
          <Link
            className="font-sans text-sm text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
            href="/shop"
          >
            Continue shopping
          </Link>
        </div>
        <SummaryItems cart={cart} />
        <SummaryTotals cart={cart} />
      </aside>
    </>
  )
}
