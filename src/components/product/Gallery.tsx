'use client'

import type { Media as MediaType, Product } from '@/payload-types'

import { Media } from '@/components/Media'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/utilities/ui'
import { useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { Carousel, CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { DefaultDocumentIDType } from 'payload'

type Props = {
  gallery: NonNullable<Product['gallery']>
}

export const Gallery: React.FC<Props> = ({ gallery }) => {
  const searchParams = useSearchParams()
  const [current, setCurrent] = React.useState(0)
  const [api, setApi] = React.useState<CarouselApi>()
  const [open, setOpen] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    const values = Array.from(searchParams.values())

    if (values && api) {
      const index = gallery.findIndex((item) => {
        if (!item.variantOption) return false

        let variantID: DefaultDocumentIDType

        if (typeof item.variantOption === 'object') {
          variantID = item.variantOption.id
        } else variantID = item.variantOption

        return Boolean(values.find((value) => value === String(variantID)))
      })
      if (index !== -1) {
        setCurrent(index)
        api.scrollTo(index, true)
      }
    }
  }, [searchParams, api, gallery])

  const currentImage = gallery[current]?.image as MediaType | undefined

  return (
    <div>
      <button
        aria-label="View image fullscreen"
        className="relative mb-6 aspect-4/5 w-full overflow-hidden bg-linen focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        onClick={() => setOpen(true)}
        type="button"
      >
        {currentImage ? (
          <Media fill htmlElement={null} imgClassName="object-cover" priority resource={currentImage} />
        ) : null}
      </button>

      <Carousel setApi={setApi} className="w-full" opts={{ align: 'start', loop: false }}>
        <CarouselContent>
          {gallery.map((item, i) => {
            if (typeof item.image !== 'object') return null

            return (
              <CarouselItem className="basis-1/4 sm:basis-1/5" key={`${item.image.id}-${i}`}>
                <button
                  aria-current={i === current ? 'true' : undefined}
                  aria-label={`Show image ${i + 1}`}
                  className={cn(
                    'relative block aspect-square w-full cursor-pointer overflow-hidden bg-linen',
                    i === current ? 'ring-1 ring-espresso' : 'opacity-70 hover:opacity-100',
                  )}
                  onClick={() => setCurrent(i)}
                  type="button"
                >
                  <Media fill htmlElement={null} imgClassName="object-cover" resource={item.image} />
                </button>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>

      <Dialog
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) setZoomed(false)
        }}
        open={open}
      >
        <DialogContent
          className="h-[90vh] max-w-[min(96vw,72rem)] border-0 bg-night p-0 sm:max-w-[min(96vw,72rem)]"
          showCloseButton
        >
          <DialogTitle className="sr-only">Product image</DialogTitle>
          <DialogDescription className="sr-only">
            Fullscreen product photography. Click the image to zoom.
          </DialogDescription>
          <button
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            className="relative h-full w-full overflow-auto"
            onClick={() => setZoomed((value) => !value)}
            type="button"
          >
            {currentImage ? (
              <Media
                fill={!zoomed}
                htmlElement={null}
                imgClassName={cn(
                  'object-contain transition-transform duration-300',
                  zoomed ? 'h-auto w-full scale-150' : 'object-contain',
                )}
                resource={currentImage}
              />
            ) : null}
          </button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
