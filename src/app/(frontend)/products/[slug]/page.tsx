import type { Media, Product } from '@/payload-types'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { ProductGridItem } from '@/components/ProductGridItem'
import { Gallery } from '@/components/product/Gallery'
import { ProductDescription } from '@/components/product/ProductDescription'
import { ProductDetails } from '@/components/product/ProductDetails'
import { lexicalPlainText } from '@/utilities/lexicalPlainText'
import { getServerSideURL } from '@/utilities/getURL'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React, { Suspense } from 'react'
import { Metadata } from 'next'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

type Args = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const product = await queryProductBySlug({ slug })

  if (!product) return notFound()

  const gallery = product.gallery?.filter((item) => item.image && typeof item.image === 'object') || []

  const metaImage = typeof product.meta?.image === 'object' ? product.meta?.image : undefined
  const canIndex = product._status === 'published'

  const seoImage = metaImage || (gallery.length ? (gallery[0]?.image as Media) : undefined)
  const canonical = `${getServerSideURL()}/products/${product.slug}`

  return {
    alternates: {
      canonical,
    },
    description: product.meta?.description || lexicalPlainText(product.description),
    openGraph: mergeOpenGraph({
      description: product.meta?.description || lexicalPlainText(product.description),
      images: seoImage?.url
        ? [
            {
              alt: seoImage?.alt,
              height: seoImage.height!,
              url: seoImage?.url,
              width: seoImage.width!,
            },
          ]
        : undefined,
      title: product.meta?.title || product.title,
      url: canonical,
    }),
    robots: {
      follow: canIndex,
      googleBot: {
        follow: canIndex,
        index: canIndex,
      },
      index: canIndex,
    },
    title: product.meta?.title || product.title,
  }
}

export default async function ProductPage({ params }: Args) {
  const { slug } = await params
  const product = await queryProductBySlug({ slug })

  if (!product) return notFound()

  const gallery =
    product.gallery
      ?.filter((item) => item.image && typeof item.image === 'object')
      .map((item) => ({
        ...item,
        image: item.image as Media,
      })) || []

  const metaImage = typeof product.meta?.image === 'object' ? product.meta?.image : undefined
  const hasStock = product.enableVariants
    ? product?.variants?.docs?.some((variant) => {
        if (typeof variant !== 'object') return false
        return variant.inventory && variant?.inventory > 0
      })
    : product.inventory! > 0

  let price = product.priceInEUR

  if (product.enableVariants && product?.variants?.docs?.length) {
    price = product.variants.docs.reduce<typeof price>((acc, variant) => {
      if (typeof variant === 'object' && variant.priceInEUR && acc && variant.priceInEUR > acc) {
        return variant.priceInEUR
      }
      return acc
    }, price)
  }

  const toAbsoluteUrl = (url?: string | null) => {
    if (!url) return undefined
    return url.startsWith('http') ? url : `${getServerSideURL()}${url}`
  }

  const galleryImages = gallery
    .map((item) => (typeof item.image === 'object' ? toAbsoluteUrl(item.image.url) : undefined))
    .filter(Boolean)

  const productJsonLd = {
    name: product.title,
    '@context': 'https://schema.org',
    '@type': 'Product',
    description: lexicalPlainText(product.description),
    image: galleryImages.length ? galleryImages : toAbsoluteUrl(metaImage?.url),
    offers: {
      '@type': product.enableVariants ? 'AggregateOffer' : 'Offer',
      availability: hasStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      price: typeof price === 'number' ? (price / 100).toFixed(2) : undefined,
      priceCurrency: 'EUR',
      url: `${getServerSideURL()}/products/${product.slug}`,
    },
  }

  const relatedProducts =
    product.relatedProducts?.filter(
      (relatedProduct) => relatedProduct && typeof relatedProduct === 'object',
    ) ?? []

  return (
    <React.Fragment>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
        type="application/ld+json"
      />
      <div className="bg-paper pt-32 pb-16">
        <div className="container">
          <Link
            className="mb-8 inline-flex font-sans text-sm text-muted-foreground transition-colors hover:text-ink"
            href="/shop"
          >
            Back to the collection
          </Link>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Suspense
                fallback={<div className="relative aspect-4/5 w-full overflow-hidden bg-linen" />}
              >
                {Boolean(gallery?.length) && <Gallery gallery={gallery} />}
              </Suspense>
            </div>

            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <Suspense fallback={null}>
                <ProductDescription product={product} />
              </Suspense>
            </div>
          </div>

          <div className="mt-16 max-w-3xl">
            <ProductDetails product={product} />
          </div>
        </div>
      </div>

      {product.layout?.length ? <RenderBlocks blocks={product.layout} /> : null}

      {relatedProducts.length ? (
        <div className="container pb-24">
          <RelatedProducts products={relatedProducts as Product[]} />
        </div>
      ) : null}
    </React.Fragment>
  )
}

function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null

  return (
    <div className="py-8">
      <h2 className="mb-10 font-display text-[32px] leading-10 text-ink">You may also like</h2>
      <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id}>
            <ProductGridItem product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}

const queryProductBySlug = async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'products',
    depth: 3,
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        ...(draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
    populate: {
      variants: {
        title: true,
        priceInEUR: true,
        inventory: true,
        options: true,
      },
    },
  })

  return result.docs?.[0] || null
}
