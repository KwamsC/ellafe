import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const MediumImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <div className="bg-paper">
      <div className="container mb-10 max-w-3xl pt-4">
        {richText && (
          <RichText
            className="mb-6 [&_h1]:font-display [&_h1]:text-[40px] [&_h1]:leading-12 md:[&_h1]:text-[52px]"
            data={richText}
            enableGutter={false}
          />
        )}

        {Array.isArray(links) && links.length > 0 && (
          <ul className="flex flex-wrap gap-4">
            {links.map(({ link }, i) => {
              return (
                <li key={i}>
                  <CMSLink {...link} />
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <div className="container">
        {media && typeof media === 'object' && (
          <div className="relative aspect-16/9 overflow-hidden bg-linen">
            <Media fill imgClassName="object-cover" priority resource={media} size="100vw" />
          </div>
        )}
      </div>
    </div>
  )
}
