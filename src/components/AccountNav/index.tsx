'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  className?: string
}

export const AccountNav: React.FC<Props> = ({ className }) => {
  const pathname = usePathname()

  const linkClass = (active: boolean) =>
    clsx(
      'font-sans text-sm leading-6 transition-colors hover:text-ink',
      active ? 'text-ink' : 'text-muted-foreground',
    )

  return (
    <nav aria-label="Account" className={clsx(className)}>
      <ul className="flex flex-col gap-3">
        <li>
          <Link className={linkClass(pathname === '/account')} href="/account">
            Account settings
          </Link>
        </li>
        <li>
          <Link className={linkClass(pathname === '/account/addresses')} href="/account/addresses">
            Addresses
          </Link>
        </li>
        <li>
          <Link
            className={linkClass(pathname === '/orders' || pathname.includes('/orders'))}
            href="/orders"
          >
            Orders
          </Link>
        </li>
      </ul>

      <Link className={clsx('mt-6', linkClass(pathname === '/logout'))} href="/logout">
        Log out
      </Link>
    </nav>
  )
}
