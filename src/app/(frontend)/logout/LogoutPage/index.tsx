'use client'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/providers/Auth'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

export const LogoutPage: React.FC = () => {
  const { logout } = useAuth()
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const performLogout = async () => {
      try {
        await logout()
        setSuccess('You have been signed out.')
      } catch (_) {
        setError('You are already signed out.')
      }
    }

    void performLogout()
  }, [logout])

  return (
    <div>
      {(error || success) && (
        <>
          <h1 className="mb-4 font-display text-[40px] leading-12 text-ink">{error || success}</h1>
          <p className="mb-10 font-sans text-base leading-7 text-muted-foreground">
            Continue browsing the collection, or sign in again when you are ready.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/shop">View the collection</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">Log in</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
