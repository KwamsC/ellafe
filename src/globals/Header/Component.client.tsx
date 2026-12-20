'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import { Menu, Package } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { Suspense, useEffect, useState } from 'react'

import { Cart } from '@/components/Cart'
import { HeaderSearch } from '@/components/HeaderSearch'
import { Logo } from '@/components/Logo/Logo'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { getLinkUrl } from '@/utilities/getNavigationLink'
import { cn } from '@/utilities/ui'

import type { Header } from '@/payload-types'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  const navItems = data?.navItems || []
  const isCheckout = pathname.startsWith('/checkout')

  useEffect(() => {
    setHeaderTheme(null)
    setMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    const threshold = 24
    const onScroll = () => setIsScrolled(window.scrollY > threshold)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const onDarkContent = !isScrolled && headerTheme === 'dark'

  return (
    <header
      className={cn(
        'site-header fixed inset-x-0 top-0 z-20 transition-colors duration-300',
        isScrolled || isCheckout
          ? 'bg-paper/95 text-espresso shadow-[0_1px_0_0_rgba(36,30,24,0.06)] backdrop-blur-sm'
          : 'bg-transparent',
        onDarkContent && !isCheckout ? 'text-paper' : 'text-espresso',
      )}
      data-scrolled={isScrolled ? 'true' : 'false'}
    >
      <div className="mx-auto flex h-[88px] w-full max-w-[86rem] items-center justify-between px-5 md:px-8 xl:px-12">
        <Link aria-label="ELLA'FÉ home" className="relative flex items-center text-current" href="/">
          <Logo className="header-logo-dark" loading="eager" priority="high" variant="dark" />
          <Logo
            className="header-logo-light absolute top-1/2 left-0 -translate-y-1/2"
            loading="eager"
            priority="high"
            variant="light"
          />
        </Link>
        <nav aria-label={isCheckout ? 'Checkout' : 'Primary'} className="flex items-center gap-1 lg:gap-6">
          {isCheckout ? (
            <p className="hidden font-sans text-xs tracking-[0.16em] text-muted-foreground uppercase sm:block">
              Secure checkout
            </p>
          ) : (
            <>
              <div className="hidden items-center gap-8 lg:flex">
                {navItems.map(({ link }, index) => {
                  const href = getLinkUrl(link)
                  const isActive = href === '/' ? pathname === '/' : pathname === href

                  return (
                    <Link
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'inline-flex h-11 items-center border-b font-sans text-sm font-normal leading-[22px] tracking-[0.04em] text-current transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
                        isActive ? 'border-current' : 'border-transparent hover:border-current/40',
                      )}
                      href={href}
                      key={index}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </div>
              {navItems.length > 0 ? (
                <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                  <SheetTrigger
                    aria-label="Open menu"
                    className="inline-flex size-11 items-center justify-center text-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze lg:hidden"
                  >
                    <Menu aria-hidden className="size-5" strokeWidth={1.5} />
                  </SheetTrigger>
                  <SheetContent className="bg-paper text-ink" data-theme="light" side="right">
                    <SheetHeader>
                      <SheetTitle className="sr-only">ELLA&apos;FÉ</SheetTitle>
                      <Logo />
                    </SheetHeader>
                    <nav className="flex flex-col px-4">
                      {navItems.map(({ link }, index) => {
                        const href = getLinkUrl(link)
                        const isActive = href === '/' ? pathname === '/' : pathname === href

                        return (
                          <SheetClose asChild key={index}>
                            <Link
                              aria-current={isActive ? 'page' : undefined}
                              className={cn(
                                'inline-flex h-12 items-center border-b font-sans text-base leading-6 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
                                isActive ? 'border-espresso' : 'border-subtle',
                              )}
                              href={href}
                            >
                              {link.label}
                            </Link>
                          </SheetClose>
                        )
                      })}
                      <SheetClose asChild>
                        <Link
                          aria-current={pathname === '/find-order' ? 'page' : undefined}
                          className={cn(
                            'inline-flex h-12 items-center border-b font-sans text-base leading-6 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
                            pathname === '/find-order' ? 'border-espresso' : 'border-subtle',
                          )}
                          href="/find-order"
                        >
                          Find order
                        </Link>
                      </SheetClose>
                    </nav>
                  </SheetContent>
                </Sheet>
              ) : null}
              <Suspense fallback={null}>
                <HeaderSearch />
              </Suspense>
            </>
          )}
          <Link
            aria-label="Find order"
            className={cn(
              'inline-flex size-11 items-center justify-center text-current transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
              pathname === '/find-order' || pathname.startsWith('/orders/')
                ? 'opacity-100'
                : 'opacity-90',
            )}
            href="/find-order"
          >
            <Package aria-hidden className="size-5" strokeWidth={1.5} />
          </Link>
          <Suspense fallback={null}>
            <Cart />
          </Suspense>
        </nav>
      </div>
    </header>
  )
}
