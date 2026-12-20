import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React from 'react'

import { ForgotPasswordForm } from '@/components/forms/ForgotPasswordForm'

export default async function ForgotPasswordPage() {
  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        <ForgotPasswordForm />
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/forgot-password`,
  },
  description: 'Reset your ELLA\'FÉ account password.',
  openGraph: mergeOpenGraph({
    title: 'Forgot password',
    url: `${getServerSideURL()}/forgot-password`,
  }),
  title: 'Forgot password',
}
