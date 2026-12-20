import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'

const socialLabel: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  pinterest: 'Pinterest',
  tiktok: 'TikTok',
}

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []
  const legalItems = footerData?.legalItems || []
  const socialItems = footerData?.socialItems || []

  return (
    <footer className="mt-auto bg-night text-paper" data-theme="dark">
      <div className="container grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="flex flex-col gap-5 md:col-span-5">
          <Link aria-label="ELLA'FÉ home" className="inline-flex" href="/">
            <Logo variant="light" />
          </Link>
          {footerData?.brandStatement ? (
            <p className="max-w-sm font-sans text-sm leading-6 text-inverse-muted">
              {footerData.brandStatement}
            </p>
          ) : null}
        </div>

        {navItems.length ? (
          <nav aria-label="Footer" className="flex flex-col gap-3 md:col-span-3">
            <p className="font-sans text-xs tracking-[0.16em] text-bronze uppercase">Explore</p>
            {navItems.map(({ link }, i) => (
              <CMSLink
                className="font-sans text-sm leading-6 text-inverse-muted transition-colors hover:text-paper"
                key={i}
                {...link}
              />
            ))}
          </nav>
        ) : null}

        <div className="flex flex-col gap-8 md:col-span-4">
          <nav aria-label="Service" className="flex flex-col gap-3">
            <p className="font-sans text-xs tracking-[0.16em] text-bronze uppercase">Service</p>
            <Link
              className="font-sans text-sm leading-6 text-inverse-muted transition-colors hover:text-paper"
              href="/find-order"
            >
              Find order
            </Link>
            {legalItems.map(({ link }, i) => (
              <CMSLink
                className="font-sans text-sm leading-6 text-inverse-muted transition-colors hover:text-paper"
                key={i}
                {...link}
              />
            ))}
          </nav>
          {socialItems.length ? (
            <nav aria-label="Social" className="flex flex-wrap gap-4">
              {socialItems.map((item, i) => (
                <a
                  className="font-sans text-sm leading-6 text-inverse-muted transition-colors hover:text-paper"
                  href={item.url}
                  key={item.id ?? i}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {socialLabel[item.platform] || item.platform}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
