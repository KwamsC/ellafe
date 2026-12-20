import type { FeaturedProductBlock as FeaturedProductBlockProps, Product } from '@/payload-types'

import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import { Button } from '@/components/ui/button'
import { lexicalPlainText } from '@/utilities/lexicalPlainText'
import { getFinishLabels, getProductImage, getProductPrice } from '@/utilities/productMedia'
import { cn } from '@/utilities/ui'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import React from 'react'

const resolveProduct = async (
  product: FeaturedProductBlockProps['product'],
): Promise<Product | null> => {
  if (product && typeof product === 'object' && product.gallery) return product

  const id = typeof product === 'object' ? product?.id : product
  if (!id) return null

  const payload = await getPayload({ config: configPromise })
  const { isEnabled: draft } = await draftMode()

  try {
    return await payload.findByID({
      collection: 'products',
      id,
      depth: 2,
      draft,
      overrideAccess: draft,
    })
  } catch {
    return null
  }
}

export const FeaturedProductBlock: React.FC<FeaturedProductBlockProps> = async ({
  eyebrow,
  imagePosition,
  product,
}) => {
  const resolved = await resolveProduct(product)
  if (!resolved) return null

  const image = getProductImage(resolved)
  const price = getProductPrice(resolved)
  const finishes = getFinishLabels(resolved)
  const description = lexicalPlainText(resolved.description)
  const imageOnLeft = imagePosition !== 'right'

  return (
    <section className="bg-paper py-16 md:py-24" data-theme="light">
      <div className="container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div
          className={cn(
            'relative aspect-4/5 w-full overflow-hidden bg-linen lg:col-span-7',
            imageOnLeft ? 'lg:order-1' : 'lg:order-2',
          )}
        >
          {image ? (
            <Media
              fill
              imgClassName="object-cover"
              resource={image}
              size="(max-width: 1024px) 100vw, 58vw"
            />
          ) : null}
        </div>
        <div
          className={cn(
            'flex flex-col items-start gap-6 lg:col-span-5',
            imageOnLeft ? 'lg:order-2' : 'lg:order-1',
          )}
        >
          {eyebrow ? (
            <p className="font-sans text-xs font-medium tracking-[0.18em] text-bronze uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-[36px] leading-11 text-ink md:text-[48px] md:leading-14">
            {resolved.title}
          </h2>
          {description ? (
            <p className="max-w-md font-sans text-base leading-7 text-muted-foreground">
              {description}
            </p>
          ) : null}
          {typeof price === 'number' ? (
            <Price amount={price} className="font-sans text-lg text-ink" />
          ) : null}
          {finishes.length ? (
            <p className="font-sans text-sm tracking-[0.08em] text-muted-foreground uppercase">
              {finishes.join(' · ')}
            </p>
          ) : null}
          <Button asChild>
            <Link href={`/products/${resolved.slug}`}>View product</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
