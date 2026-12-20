import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { Label } from '@/components/Grid/Label'
import clsx from 'clsx'
import React from 'react'

type Props = {
  active?: boolean
  isInteractive?: boolean
  label?: {
    amount: number
    position?: 'bottom' | 'center'
    title: string
  }
  media?: (number | string | null) | MediaType
}

export const GridTileImage: React.FC<Props> = ({
  active,
  isInteractive = true,
  label,
  ...props
}) => {
  return (
    <div
      className={clsx('group relative flex h-full w-full items-center justify-center overflow-hidden bg-linen', {
        'ring-1 ring-espresso': active,
      })}
    >
      {props.media && typeof props.media === 'object' ? (
        <Media
          className={clsx('relative h-full w-full', {
            'transition duration-500 ease-out group-hover:scale-[1.03]': isInteractive,
          })}
          fill
          imgClassName="h-full w-full object-cover"
          resource={props.media}
        />
      ) : null}
      {label ? <Label amount={label.amount} position={label.position} title={label.title} /> : null}
    </div>
  )
}
