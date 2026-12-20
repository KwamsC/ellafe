import React from 'react'

import type { BenefitsStripBlock as BenefitsStripBlockProps } from '@/payload-types'

export const BenefitsStripBlock: React.FC<BenefitsStripBlockProps> = ({ benefits }) => {
  const items =
    benefits?.filter((benefit) => benefit.heading && benefit.description) ?? []

  if (!items.length) return null

  return (
    <section className="bg-paper py-20 md:py-28" data-theme="light">
      <div className="container">
        <ul className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-16 md:gap-y-16">
          {items.map((benefit, index) => (
            <li className="flex flex-col gap-4 border-t border-subtle pt-6" key={benefit.id ?? benefit.heading}>
              <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="font-display text-[28px] leading-9 text-ink md:text-[32px] md:leading-10">
                {benefit.heading}
              </h2>
              <p className="max-w-md whitespace-pre-line font-sans text-base leading-7 text-muted-foreground">
                {benefit.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
