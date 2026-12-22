import type { LifestyleGalleryBlock as LifestyleGalleryBlockProps, Media } from '@/payload-types'

import { Media as MediaComponent } from '@/components/Media'
import { Reveal } from '@/components/Reveal'
import React from 'react'

const isMedia = (value: unknown): value is Media => Boolean(value && typeof value === 'object')

export const LifestyleGalleryBlock: React.FC<LifestyleGalleryBlockProps> = ({
  anchorId,
  body,
  eyebrow,
  heading,
  images,
}) => {
  const items = images?.filter((item) => isMedia(item.media)) ?? []

  if (!heading || !items.length) return null

  const [featured, ...supporting] = items

  return (
    <section className="bg-linen py-20 md:py-28" data-theme="light" id={anchorId || undefined}>
      <div className="container flex flex-col gap-12">
        <Reveal className="grid items-end gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            {eyebrow ? (
              <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">{eyebrow}</p>
            ) : null}
            <h2 className="font-display text-[34px] leading-10 text-ink md:text-[48px] md:leading-14">
              {heading}
            </h2>
          </div>
          {body ? (
            <p className="max-w-md font-sans text-base leading-7 text-muted-foreground lg:col-span-6 lg:col-start-7">
              {body}
            </p>
          ) : null}
        </Reveal>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          <Reveal
            className={`relative overflow-hidden bg-paper ${
              supporting.length
                ? 'aspect-4/5 md:col-span-7 md:aspect-auto md:min-h-[640px]'
                : 'aspect-4/5 md:col-span-12 md:aspect-16/9'
            }`}
          >
            <MediaComponent
              fill
              imgClassName="object-cover"
              resource={featured.media}
              size={supporting.length ? '(max-width: 768px) 100vw, 58vw' : '100vw'}
            />
          </Reveal>

          {supporting.length ? (
            <div className="grid gap-4 md:col-span-5 md:gap-5">
              {supporting.map((item, index) => (
                <Reveal
                  className="relative aspect-4/3 overflow-hidden bg-paper"
                  delay={0.08 * (index + 1)}
                  key={item.id ?? index}
                >
                  <MediaComponent
                    fill
                    imgClassName="object-cover"
                    resource={item.media}
                    size="(max-width: 768px) 100vw, 42vw"
                  />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
