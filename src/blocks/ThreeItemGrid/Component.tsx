import type { Product, ThreeItemGridBlock as ThreeItemGridBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { getProductImage, getProductPrice } from '@/utilities/productMedia'
import configPromise from '@payload-config'
import { getPayload, type DefaultDocumentIDType } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import React from 'react'

const hasImage = (product: number | Product): product is Product => {
  return typeof product === 'object' && Boolean(getProductImage(product))
}

const resolveProducts = async (
  products: ThreeItemGridBlockProps['products'],
): Promise<Product[]> => {
  const entries = (products ?? []).slice(0, 3)
  if (!entries.length) return []

  if (entries.every(hasImage)) return entries

  const ids = entries.map((product) => (typeof product === 'object' ? product.id : product))
  const payload = await getPayload({ config: configPromise })
  const { isEnabled: draft } = await draftMode()
  const result = await payload.find({
    collection: 'products',
    depth: 1,
    draft,
    limit: 3,
    overrideAccess: draft,
    pagination: false,
    where: {
      and: [
        { id: { in: ids } },
        ...(draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
  })

  return ids.flatMap((id) => {
    const product = result.docs.find((doc) => doc.id === id)
    return product ? [product] : []
  })
}

const finishTitle = (title?: string | null) =>
  title?.replace(/^Ella[’']F[eé] Handbag Hook\s*[—–-]\s*/i, '').trim() || title || 'Finish'

export const ThreeItemGridBlock: React.FC<
  ThreeItemGridBlockProps & {
    id?: DefaultDocumentIDType
    className?: string
  }
> = async ({ anchorId, body, ctaLabel, eyebrow, heading, products, text }) => {
  const resolved = await resolveProducts(products)

  if (!resolved.length) return null

  return (
    <section className="bg-paper py-20 md:py-28" data-theme="light" id={anchorId || undefined}>
      <div className="container flex flex-col gap-12">
        {heading ? (
          <Reveal className="flex max-w-2xl flex-col gap-4">
            {eyebrow ? (
              <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">{eyebrow}</p>
            ) : null}
            <h2 className="font-display text-[34px] leading-10 text-ink md:text-[48px] md:leading-14">
              {heading}
            </h2>
            {body ? (
              <p className="font-sans text-base leading-7 text-muted-foreground">{body}</p>
            ) : null}
          </Reveal>
        ) : text ? (
          <Reveal>
            <RichText
              className="w-full max-w-2xl text-ink [&_h1]:mb-3 [&_h1]:font-display [&_h1]:text-[40px] [&_h1]:leading-[1.15] lg:[&_h1]:text-[56px] [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[32px] [&_h2]:leading-10 lg:[&_h2]:text-[48px] [&_p]:font-sans [&_p]:text-base [&_p]:leading-7 [&_p]:text-muted-foreground"
              data={text}
              enableGutter={false}
              enableProse={false}
            />
          </Reveal>
        ) : null}

        <ul
          className={
            resolved.length === 1
              ? 'grid grid-cols-1 gap-10 md:max-w-xl'
              : resolved.length === 2
                ? 'grid grid-cols-1 gap-10 sm:grid-cols-2'
                : 'grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {resolved.map((product, index) => {
            const image = getProductImage(product)
            const price = getProductPrice(product)
            const title = finishTitle(product.title)

            return (
              <li key={product.id}>
                <Reveal delay={index * 0.08}>
                  <Link
                    className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
                    href={`/products/${product.slug}`}
                  >
                    <div className="relative aspect-4/5 overflow-hidden bg-linen">
                      {image ? (
                        <Media
                          fill
                          htmlElement={null}
                          imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          resource={image}
                          size="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-col gap-2 pt-5">
                      <h3 className="font-display text-[28px] leading-9 text-ink">{title}</h3>
                      {typeof price === 'number' ? (
                        <Price amount={price} className="font-sans text-sm text-ink" />
                      ) : null}
                      {ctaLabel ? (
                        <span className="font-sans text-xs tracking-[0.16em] text-bronze uppercase">
                          {ctaLabel}
                        </span>
                      ) : null}
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
