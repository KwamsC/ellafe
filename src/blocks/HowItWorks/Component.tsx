import type { HowItWorksBlock as HowItWorksBlockProps, Media } from '@/payload-types'

import React from 'react'

import { HowItWorksClient } from './Component.client'

const isMedia = (value: HowItWorksBlockProps['steps'][number]['media']): value is Media =>
  Boolean(value && typeof value === 'object')

export const HowItWorksBlock: React.FC<HowItWorksBlockProps> = ({
  anchorId,
  body,
  eyebrow,
  heading,
  steps,
}) => {
  const items =
    steps?.filter((step): step is typeof step & { media: Media } => Boolean(step.title && isMedia(step.media))) ??
    []

  if (!heading || items.length < 2) return null

  return (
    <section
      className="relative bg-paper motion-safe:lg:[height:var(--how-it-works-scroll)]"
      data-theme="light"
      id={anchorId || undefined}
      style={
        {
          '--how-it-works-scroll': `${Math.max(2, items.length) * 80}vh`,
        } as React.CSSProperties
      }
    >
      <HowItWorksClient body={body} eyebrow={eyebrow} heading={heading} steps={items} />
    </section>
  )
}
