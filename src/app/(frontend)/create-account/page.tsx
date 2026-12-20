import type { Metadata } from 'next'

import { RenderParams } from '@/components/RenderParams'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React from 'react'
import { headers as getHeaders } from 'next/headers'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { CreateAccountForm } from '@/components/forms/CreateAccountForm'
import { redirect } from 'next/navigation'

export default async function CreateAccount() {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  if (user) {
    redirect(`/account?warning=${encodeURIComponent('You are already logged in.')}`)
  }

  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Account</p>
        <h1 className="mt-2 mb-4 font-display text-[40px] leading-12 text-ink">Create an account</h1>
        <p className="mb-10 max-w-md font-sans text-base leading-7 text-muted-foreground">
          Save your details for a quieter checkout next time.
        </p>
        <RenderParams />
        <CreateAccountForm />
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/create-account`,
  },
  description: 'Create an ELLA\'FÉ account.',
  openGraph: mergeOpenGraph({
    title: 'Create an account',
    url: `${getServerSideURL()}/create-account`,
  }),
  title: 'Create an account',
}
