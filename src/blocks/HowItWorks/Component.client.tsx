'use client'

import type { HowItWorksBlock, Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'
import { motion, useReducedMotion } from 'framer-motion'
import React, { useCallback, useEffect, useRef, useState } from 'react'

type Step = NonNullable<HowItWorksBlock['steps']>[number] & {
  media: MediaType
}

type HowItWorksClientProps = {
  body?: string | null
  eyebrow?: string | null
  heading: string
  steps: Step[]
}

const DESKTOP_QUERY = '(min-width: 1024px)'

export const HowItWorksClient: React.FC<HowItWorksClientProps> = ({
  body,
  eyebrow,
  heading,
  steps,
}) => {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  const updateStepFromScroll = useCallback(() => {
    if (reduceMotion || !window.matchMedia(DESKTOP_QUERY).matches) return

    const section = sectionRef.current?.closest('section')
    if (!section) return

    const total = Math.max(1, section.offsetHeight - window.innerHeight)
    const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total))
    const nextStep = Math.min(steps.length - 1, Math.floor(progress * steps.length))
    setActiveStep(nextStep)
  }, [reduceMotion, steps.length])

  useEffect(() => {
    if (reduceMotion) return

    updateStepFromScroll()
    window.addEventListener('scroll', updateStepFromScroll, { passive: true })
    window.addEventListener('resize', updateStepFromScroll)

    return () => {
      window.removeEventListener('scroll', updateStepFromScroll)
      window.removeEventListener('resize', updateStepFromScroll)
    }
  }, [reduceMotion, updateStepFromScroll])

  const selectStep = (index: number) => {
    setActiveStep(index)

    if (reduceMotion || !window.matchMedia(DESKTOP_QUERY).matches) return

    const section = sectionRef.current?.closest('section')
    if (!section) return

    const top = section.getBoundingClientRect().top + window.scrollY
    const total = Math.max(1, section.offsetHeight - window.innerHeight)
    const progress = (index + 0.5) / steps.length
    window.scrollTo({
      top: top + total * progress,
      behavior: 'smooth',
    })
  }

  const current = steps[activeStep] ?? steps[0]

  if (reduceMotion) {
    return (
      <div className="container flex flex-col gap-12 py-20 md:py-28" ref={sectionRef}>
        <HeaderCopy body={body} eyebrow={eyebrow} heading={heading} />
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <article className="flex flex-col gap-4" key={step.id ?? step.title}>
              <div className="relative aspect-4/5 overflow-hidden bg-linen">
                <Media
                  fill
                  imgClassName="object-cover"
                  resource={step.media}
                  size="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              {step.kicker ? (
                <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">{step.kicker}</p>
              ) : null}
              <h3 className="font-display text-[28px] leading-9 text-ink">{step.title}</h3>
              {step.body ? (
                <p className="font-sans text-base leading-7 text-muted-foreground">{step.body}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="lg:h-full" ref={sectionRef}>
      <div className="lg:sticky lg:top-22 lg:flex lg:h-[calc(100svh-5.5rem)] lg:items-center">
        <div className="container grid items-center gap-10 py-20 md:grid-cols-12 md:gap-16 md:py-24 lg:py-10">
          <div className="flex flex-col gap-8 md:col-span-5">
            <Reveal>
              <HeaderCopy body={body} eyebrow={eyebrow} heading={heading} />
            </Reveal>
            <ol className="flex flex-col gap-3">
              {steps.map((step, index) => {
                const selected = index === activeStep
                return (
                  <li key={step.id ?? step.title}>
                    <button
                      aria-current={selected ? 'step' : undefined}
                      className={cn(
                        'flex w-full flex-col items-start gap-1 border-l px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
                        selected
                          ? 'border-espresso text-ink'
                          : 'border-subtle text-muted-foreground hover:text-ink',
                      )}
                      onClick={() => selectStep(index)}
                      type="button"
                    >
                      {step.kicker ? (
                        <span className="font-sans text-xs tracking-[0.18em] uppercase">{step.kicker}</span>
                      ) : null}
                      <span className="font-display text-[28px] leading-9">{step.title}</span>
                      {selected && step.body ? (
                        <span className="max-w-sm font-sans text-base leading-7 text-muted-foreground">
                          {step.body}
                        </span>
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="relative aspect-4/5 overflow-hidden bg-linen md:col-span-7 md:aspect-5/6 lg:aspect-auto lg:h-[min(68svh,640px)]">
            {steps.map((step, index) => (
              <motion.div
                animate={{
                  opacity: index === activeStep ? 1 : 0,
                  scale: index === activeStep ? 1 : 1.04,
                }}
                className="absolute inset-0"
                initial={false}
                key={step.id ?? step.title}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Media
                  fill
                  imgClassName="object-cover"
                  resource={step.media}
                  size="(max-width: 768px) 100vw, 58vw"
                />
              </motion.div>
            ))}
            <p className="sr-only">{current.title}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function HeaderCopy({
  body,
  eyebrow,
  heading,
}: {
  body?: string | null
  eyebrow?: string | null
  heading: string
}) {
  return (
    <div className="flex flex-col gap-4">
      {eyebrow ? (
        <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-[34px] leading-10 text-ink md:text-[48px] md:leading-14">{heading}</h2>
      {body ? <p className="max-w-md font-sans text-base leading-7 text-muted-foreground">{body}</p> : null}
    </div>
  )
}
