import clsx from 'clsx'

type Props = {
  message?: string
  as?: 'p' | 'span'
  className?: string
  id?: string
}

export const FormError: React.FC<Props> = ({ message, as, className, id }) => {
  const Element = as || 'p'

  if (!message) {
    return null
  }

  return (
    <Element className={clsx('text-error text-sm', className)} id={id} role="alert">
      {message}
    </Element>
  )
}
