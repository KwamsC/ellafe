import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
  variant?: 'dark' | 'light'
}

export const Logo = (props: Props) => {
  const {
    loading: loadingFromProps,
    priority: priorityFromProps,
    className,
    variant = 'dark',
  } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Ella'Fé"
      width={194}
      height={36}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('h-8 w-auto md:h-9', className)}
      src={variant === 'light' ? '/ellafe-white.svg' : '/media/ellafe.svg'}
    />
  )
}
