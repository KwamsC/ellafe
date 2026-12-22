import type { WhatsIncludedBlock as WhatsIncludedBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { Reveal } from '@/components/Reveal'
import React from 'react'

export const WhatsIncludedBlock: React.FC<WhatsIncludedBlockProps> = ({
  anchorId,
  body,
  enableLink,
  eyebrow,
  heading,
  items,
  link,
  media,
}) => {
  const included = items?.filter((item) => item.title) ?? []

  if (!heading || !included.length) return null

  return (
    <section className="bg-paper py-20 md:py-28" data-theme="light" id={anchorId || undefined}>
      <div className="container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative aspect-4/5 overflow-hidden bg-linen lg:col-span-6">
          {media ? (
            <Media
              fill
              imgClassName="object-cover"
              resource={media}
              size="(max-width: 1024px) 100vw, 50vw"
            />
          ) : null}
        </Reveal>

        <div className="flex flex-col gap-8 lg:col-span-6">
          <Reveal className="flex flex-col gap-4">
            {eyebrow ? (
              <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">{eyebrow}</p>
            ) : null}
            <h2 className="font-display text-[34px] leading-10 text-ink md:text-[48px] md:leading-14">
              {heading}
            </h2>
            {body ? (
              <p className="max-w-md font-sans text-base leading-7 text-muted-foreground">{body}</p>
            ) : null}
          </Reveal>

          <ul className="grid gap-6 sm:grid-cols-2">
            {included.map((item, index) => (
              <li className="border-t border-subtle pt-4" key={item.id ?? item.title}>
                <Reveal delay={index * 0.06}>
                  <h3 className="font-display text-[24px] leading-8 text-ink">{item.title}</h3>
                  {item.body ? (
                    <p className="mt-2 font-sans text-sm leading-6 text-muted-foreground">{item.body}</p>
                  ) : null}
                </Reveal>
              </li>
            ))}
          </ul>

          {enableLink && link?.label ? (
            <Reveal>
              <CMSLink {...link} appearance="default" className="self-start" size="lg" />
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}
