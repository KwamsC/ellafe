import clsx from 'clsx'
import React from 'react'

export const Message: React.FC<{
  className?: string
  error?: React.ReactNode
  message?: React.ReactNode
  success?: React.ReactNode
  warning?: React.ReactNode
}> = ({ className, error, message, success, warning }) => {
  const messageToRender = message || error || success || warning
  const isError = Boolean(error)

  if (messageToRender) {
    return (
      <div
        className={clsx(
          'my-6 border px-4 py-3 font-sans text-sm',
          {
            'border-success/40 bg-success/10 text-ink': Boolean(success),
            'border-bronze/40 bg-bronze/10 text-ink': Boolean(warning),
            'border-error/40 bg-error/10 text-ink': isError,
            'border-subtle bg-linen text-ink': !success && !warning && !error,
          },
          className,
        )}
        role={isError ? 'alert' : 'status'}
      >
        {messageToRender}
      </div>
    )
  }
  return null
}
