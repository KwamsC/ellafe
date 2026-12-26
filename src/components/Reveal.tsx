'use client'

import { motion, useReducedMotion } from 'framer-motion'
import React from 'react'

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  once?: boolean
  y?: number
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  duration = 0.8,
  once = true,
  y = 18,
}) => {
  const reduceMotion = useReducedMotion()

  // The server cannot know the visitor's motion setting and always sends the
  // hidden start state, so reduced motion must still move to the visible one.
  const visible = { opacity: 1, y: 0 }

  return (
    <motion.div
      animate={reduceMotion ? visible : undefined}
      className={className}
      initial={{ opacity: 0, y }}
      transition={reduceMotion ? { duration: 0 } : { duration, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once, margin: '0px 0px -12% 0px' }}
      whileInView={reduceMotion ? undefined : visible}
    >
      {children}
    </motion.div>
  )
}
