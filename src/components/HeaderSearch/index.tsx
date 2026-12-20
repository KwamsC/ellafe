'use client'

import { Search } from '@/components/Search'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SearchIcon } from 'lucide-react'
import { usePathname, useSearchParams } from 'next/navigation'
import React, { Suspense, useEffect, useState } from 'react'

export const HeaderSearch: React.FC = () => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    setOpen(false)
  }, [pathname, searchParams])

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        aria-label="Search"
        className="inline-flex size-11 items-center justify-center text-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
      >
        <SearchIcon aria-hidden className="size-5" strokeWidth={1.5} />
      </SheetTrigger>
      <SheetContent className="bg-paper text-ink" data-theme="light" side="top">
        <SheetHeader>
          <SheetTitle className="font-display text-[28px] leading-none font-normal tracking-[2px] text-espresso">
            Search
          </SheetTitle>
          <SheetDescription className="sr-only">Search the Ella&apos;Fé collection</SheetDescription>
        </SheetHeader>
        <div className="px-4 pb-8">
          <Suspense fallback={null}>
            <Search />
          </Suspense>
        </div>
      </SheetContent>
    </Sheet>
  )
}
