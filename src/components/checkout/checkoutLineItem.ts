import type { Cart, Media, Product, Variant } from '@/payload-types'

type CartItem = NonNullable<Cart['items']>[number]

export type CheckoutLineItem = {
  image?: Media
  price?: number | null
  product: Product
  quantity: number
  title: string
  variant?: Variant
  variantLabel?: string
}

export const getCheckoutLineItem = (item: CartItem): CheckoutLineItem | null => {
  if (typeof item.product !== 'object' || !item.product || !item.quantity) {
    return null
  }

  const product = item.product
  const variant = item.variant && typeof item.variant === 'object' ? item.variant : undefined
  let image =
    (typeof product.gallery?.[0]?.image === 'object' ? product.gallery[0].image : undefined) ||
    (typeof product.meta?.image === 'object' ? product.meta.image : undefined)
  let price = product.priceInEUR

  if (variant) {
    price = variant.priceInEUR

    const imageVariant = product.gallery?.find((galleryItem) => {
      if (!galleryItem.variantOption) return false
      const variantOptionID =
        typeof galleryItem.variantOption === 'object'
          ? galleryItem.variantOption.id
          : galleryItem.variantOption

      return variant.options?.some((option) => {
        if (typeof option === 'object') return option.id === variantOptionID
        return option === variantOptionID
      })
    })

    if (imageVariant?.image && typeof imageVariant.image === 'object') {
      image = imageVariant.image
    }
  }

  const variantLabel = variant?.options
    ?.map((option) => (typeof option === 'object' ? option.label : null))
    .filter(Boolean)
    .join(', ')

  return {
    image,
    price,
    product,
    quantity: item.quantity,
    title: product.title,
    variant,
    variantLabel: variantLabel || undefined,
  }
}
