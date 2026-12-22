import React from 'react'

import type { EditorialFeatureBlock as EditorialFeatureBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

export const EditorialFeatureBlock: React.FC<EditorialFeatureBlockProps> = ({
  body,
  enableLink,
  eyebrow,
  heading,
  imagePosition,
  link,
  media,
}) => {
  const imageOnLeft = imagePosition === 'left'

  return (
    <section className="bg-paper py-16 md:py-24" data-theme="light">
      <div className="container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal
          className={cn(
            'flex flex-col items-start justify-center gap-6 lg:col-span-5',
            imageOnLeft ? 'lg:order-2' : 'lg:order-1',
          )}
        >
          {eyebrow ? (
            <p className="font-sans text-xs font-medium tracking-[0.18em] text-bronze uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="w-full font-display text-[32px] leading-10 text-ink lg:text-[48px] lg:leading-14">
            {heading}
          </h2>
          {body ? (
            <p className="w-full max-w-md font-sans text-base leading-7 text-muted-foreground">
              {body}
            </p>
          ) : null}
          {enableLink && link?.label ? (
            <CMSLink {...link} appearance="outline" className="self-start" />
          ) : null}
        </Reveal>
        <Reveal
          className={cn(
            'relative aspect-4/5 w-full overflow-hidden bg-linen lg:col-span-7 lg:aspect-5/6',
            imageOnLeft ? 'lg:order-1' : 'lg:order-2',
          )}
          delay={0.08}
        >
          {media ? (
            <Media
              fill
              imgClassName="object-cover"
              resource={media}
              size="(max-width: 1024px) 100vw, 58vw"
            />
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
