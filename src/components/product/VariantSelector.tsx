'use client'

import type { Product } from '@/payload-types'

import { createUrl } from '@/utilities/createUrl'
import { cn } from '@/utilities/ui'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

export function VariantSelector({ product }: { product: Product }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const variants = product.variants?.docs
  const variantTypes = product.variantTypes
  const hasVariants = Boolean(product.enableVariants && variants?.length && variantTypes?.length)

  if (!hasVariants) {
    return null
  }

  return variantTypes?.map((type) => {
    if (!type || typeof type !== 'object') {
      return <></>
    }

    const options = type.options?.docs

    if (!options || !Array.isArray(options) || !options.length) {
      return <></>
    }

    return (
      <dl key={type.id}>
        <dt className="mb-3 font-sans text-xs tracking-[0.16em] text-bronze uppercase">{type.label}</dt>
        <dd className="flex flex-wrap gap-2">
          {options?.map((option) => {
            if (!option || typeof option !== 'object') {
              return <></>
            }

            const optionID = option.id
            const optionKeyLowerCase = type.name
            const optionSearchParams = new URLSearchParams(searchParams.toString())

            optionSearchParams.delete('variant')
            optionSearchParams.delete('image')
            optionSearchParams.set(optionKeyLowerCase, String(optionID))

            const currentOptions = Array.from(optionSearchParams.values())

            let isAvailableForSale = true

            if (variants) {
              const matchingVariant = variants
                .filter((variant) => typeof variant === 'object')
                .find((variant) => {
                  if (!variant.options || !Array.isArray(variant.options)) return false

                  return variant.options.every((variantOption) => {
                    if (typeof variantOption !== 'object')
                      return currentOptions.includes(String(variantOption))

                    return currentOptions.includes(String(variantOption.id))
                  })
                })

              if (matchingVariant) {
                optionSearchParams.set('variant', String(matchingVariant.id))

                if (matchingVariant.inventory && matchingVariant.inventory > 0) {
                  isAvailableForSale = true
                } else {
                  isAvailableForSale = false
                }
              }
            }

            const optionUrl = createUrl(pathname, optionSearchParams)
            const isActive = searchParams.get(optionKeyLowerCase) === String(optionID)

            return (
              <button
                aria-disabled={!isAvailableForSale}
                aria-pressed={isActive}
                className={cn(
                  'min-h-11 border px-4 font-sans text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
                  isActive
                    ? 'border-espresso bg-espresso text-paper'
                    : 'border-subtle bg-transparent text-ink hover:border-espresso',
                  !isAvailableForSale && 'cursor-not-allowed opacity-40',
                )}
                disabled={!isAvailableForSale}
                key={option.id}
                onClick={() => {
                  router.replace(`${optionUrl}`, {
                    scroll: false,
                  })
                }}
                title={`${option.label}${!isAvailableForSale ? ' (Out of stock)' : ''}`}
                type="button"
              >
                {option.label}
              </button>
            )
          })}
        </dd>
      </dl>
    )
  })
}
