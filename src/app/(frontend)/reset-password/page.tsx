import type { Metadata } from 'next'

import { ResetPasswordForm } from '@/components/forms/ResetPasswordForm'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import React, { Suspense } from 'react'

export default function ResetPasswordPage() {
  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container max-w-xl">
        <Suspense>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/reset-password`,
  },
  description: 'Choose a new password for your Ella’Fé account.',
  openGraph: mergeOpenGraph({
    title: 'Reset password',
    url: `${getServerSideURL()}/reset-password`,
  }),
  title: 'Reset password',
}
