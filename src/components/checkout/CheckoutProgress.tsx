import { cn } from '@/utilities/ui'
import React from 'react'

const steps = [
  { id: 'contact', label: 'Contact' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'payment', label: 'Payment' },
] as const

export type CheckoutStep = (typeof steps)[number]['id']

type Props = {
  current: CheckoutStep
}

export const CheckoutProgress: React.FC<Props> = ({ current }) => {
  const currentIndex = steps.findIndex((step) => step.id === current)

  return (
    <nav aria-label="Checkout progress">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {steps.map((step, index) => {
          const isCurrent = step.id === current
          const isComplete = index < currentIndex

          return (
            <li className="flex items-center gap-3" key={step.id}>
              {index > 0 ? (
                <span aria-hidden className="hidden h-px w-8 bg-subtle sm:block" />
              ) : null}
              <span
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'font-sans text-xs tracking-[0.16em] uppercase',
                  isCurrent || isComplete ? 'text-ink' : 'text-muted-foreground',
                )}
              >
                <span className="mr-2 text-bronze">{String(index + 1).padStart(2, '0')}</span>
                {step.label}
                {isComplete ? <span className="sr-only">, completed</span> : null}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
