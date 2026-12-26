import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import { Media as MediaType, Product, Variant } from '@/payload-types'
import Link from 'next/link'

type Props = {
  product: Product
  style?: 'compact' | 'default'
  variant?: Variant
  quantity?: number
  /**
   * Force all formatting to a particular currency.
   */
  currencyCode?: string
}

export const ProductItem: React.FC<Props> = ({
  product,
  variant,
  quantity,
  currencyCode,
}) => {
  const { title } = product

  const metaImage =
    product.meta?.image && typeof product.meta?.image !== 'string' ? product.meta.image : undefined

  const firstGalleryImage =
    typeof product.gallery?.[0]?.image !== 'string' ? product.gallery?.[0]?.image : undefined

  let image = firstGalleryImage || metaImage

  const isVariant = Boolean(variant) && typeof variant === 'object'

  if (isVariant) {
    const imageVariant = product.gallery?.find((item) => {
      if (!item.variantOption) return false
      const variantOptionID =
        typeof item.variantOption === 'object' ? item.variantOption.id : item.variantOption

      const hasMatch = variant?.options?.some((option) => {
        if (typeof option === 'object') return option.id === variantOptionID
        else return option === variantOptionID
      })

      return hasMatch
    })

    if (imageVariant?.image && typeof imageVariant.image !== 'string') {
      image = imageVariant.image
    }
  }

  const itemPrice = variant?.priceInEUR || product.priceInEUR
  const itemURL = `/products/${product.slug}${variant ? `?variant=${variant.id}` : ''}`

  return (
    <div className="flex items-center gap-4">
      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-linen">
        {image && typeof image !== 'string' && (
          <Media fill imgClassName="object-cover" resource={image as MediaType} />
        )}
      </div>
      <div className="flex grow items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="font-display text-xl leading-7 text-ink">
            <Link href={itemURL}>{title}</Link>
          </p>
          {variant && (
            <p className="font-sans text-sm text-muted-foreground">
              {variant.options
                ?.map((option) => {
                  if (typeof option === 'object') return option.label
                  return null
                })
                .join(', ')}
            </p>
          )}
          <p className="font-sans text-sm text-muted-foreground">Qty {quantity}</p>
        </div>

        {itemPrice && quantity && (
          <div className="text-right">
            <Price
              className="font-sans text-sm text-ink"
              amount={itemPrice * quantity}
              currencyCode={currencyCode}
            />
          </div>
        )}
      </div>
    </div>
  )
}
