import type { ReactNode } from 'react'

import { headers as getHeaders } from 'next/headers.js'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { RenderParams } from '@/components/RenderParams'
import { AccountNav } from '@/components/AccountNav'

export default async function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container">
        <RenderParams className="" />
      </div>

      <div className="container mt-8 flex flex-col gap-10 md:flex-row md:gap-16">
        {user && (
          <AccountNav className="hidden w-48 shrink-0 flex-col items-start gap-4 md:flex" />
        )}

        <div className="flex min-w-0 grow flex-col gap-12">{children}</div>
      </div>
    </div>
  )
}
