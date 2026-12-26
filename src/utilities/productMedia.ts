import type { Media, Product } from '@/payload-types'

export const getProductImage = (product: Partial<Product> | null | undefined): Media | undefined => {
  const galleryImage = product?.gallery?.find(
    (entry) => entry.image && typeof entry.image === 'object',
  )?.image
  if (galleryImage && typeof galleryImage === 'object') return galleryImage

  const metaImage = product?.meta?.image
  if (metaImage && typeof metaImage === 'object') return metaImage

  return undefined
}

export const getProductHoverImage = (
  product: Partial<Product> | null | undefined,
): Media | undefined => {
  const images =
    product?.gallery
      ?.map((entry) => (typeof entry.image === 'object' ? entry.image : undefined))
      .filter((image): image is Media => Boolean(image)) ?? []

  return images[1]
}

export const getProductPrice = (product: Partial<Product>): number | undefined => {
  if (product.enableVariants && product.variants?.docs?.length) {
    const prices = product.variants.docs
      .filter((variant) => typeof variant === 'object' && typeof variant.priceInEUR === 'number')
      .map((variant) => (typeof variant === 'object' ? variant.priceInEUR : undefined))
      .filter((price): price is number => typeof price === 'number')

    if (prices.length) return Math.min(...prices)
  }

  return typeof product.priceInEUR === 'number' ? product.priceInEUR : undefined
}

export const getFinishLabels = (product: Partial<Product>): string[] => {
  if (!product.enableVariants || !product.variantTypes?.length) return []

  return product.variantTypes.flatMap((type) => {
    if (!type || typeof type !== 'object') return []
    return (
      type.options?.docs
        ?.filter((option) => typeof option === 'object')
        .map((option) => (typeof option === 'object' ? option.label : ''))
        .filter(Boolean) ?? []
    )
  })
}
