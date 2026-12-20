import type { BannerBlock as BannerBlockProps } from '@/payload-types'
import { cn } from '@/utilities/cn'
import React from 'react'
import { RichText } from '@/components/RichText'

export const BannerBlock: React.FC<
  BannerBlockProps & {
    id?: string | number
    className?: string
  }
> = ({ className, content, style }) => {
  return (
    <div className={cn('container my-8 w-full', className)}>
      <div
        className={cn('border px-6 py-4', {
          'border-subtle bg-linen': style === 'info',
          'border-error bg-error/10': style === 'error',
          'border-success bg-success/10': style === 'success',
          'border-bronze bg-bronze/10': style === 'warning',
        })}
      >
        <RichText data={content} enableGutter={false} enableProse={false} />
      </div>
    </div>
  )
}
