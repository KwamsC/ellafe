import clsx from 'clsx'
import React from 'react'

import { Price } from '@/components/Price'

type Props = {
  amount: number
  position?: 'bottom' | 'center'
  title: string
}

export const Label: React.FC<Props> = ({ amount, position = 'bottom', title }) => {
  return (
    <div
      className={clsx('absolute inset-x-0 bottom-0 flex w-full bg-linear-to-t from-night/50 to-transparent px-5 pt-12 pb-5', {
        'items-center justify-center': position === 'center',
      })}
    >
      <div className="flex w-full items-end justify-between gap-4 text-paper">
        <h3 className="font-display text-xl leading-7">{title}</h3>
        <Price amount={amount} className="font-sans text-sm" />
      </div>
    </div>
  )
}
