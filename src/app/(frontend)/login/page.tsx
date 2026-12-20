import type { Metadata } from 'next'

import { RenderParams } from '@/components/RenderParams'
import React from 'react'

import { headers as getHeaders } from 'next/headers'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { LoginForm } from '@/components/forms/LoginForm'
import { redirect } from 'next/navigation'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'

export default async function Login() {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  if (user) {
    redirect(`/account?warning=${encodeURIComponent('You are already logged in.')}`)
  }

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        <RenderParams />
        <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Account</p>
        <h1 className="mt-2 mb-4 font-display text-[40px] leading-12 text-ink">Log in</h1>
        <p className="mb-10 max-w-md font-sans text-base leading-7 text-muted-foreground">
          Sign in to review orders and manage your saved addresses.
        </p>
        <LoginForm />
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/login`,
  },
  description: 'Sign in to your ELLA\'FÉ account.',
  openGraph: mergeOpenGraph({
    title: 'Log in',
    url: `${getServerSideURL()}/login`,
  }),
  title: 'Log in',
}
