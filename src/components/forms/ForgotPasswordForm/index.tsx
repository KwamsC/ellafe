'use client'

import { FormError } from '@/components/forms/FormError'
import { FormItem } from '@/components/forms/FormItem'
import { Message } from '@/components/Message'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getClientSideURL } from '@/utilities/getURL'
import Link from 'next/link'
import React, { Fragment, useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'

type FormData = {
  email: string
}

export const ForgotPasswordForm: React.FC = () => {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<FormData>()

  const onSubmit = useCallback(async (data: FormData) => {
    const response = await fetch(`${getClientSideURL()}/api/users/forgot-password`, {
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
    })

    if (response.ok) {
      setSuccess(true)
      setError('')
    } else {
      setError(
        'There was a problem while attempting to send you a password reset email. Please try again.',
      )
    }
  }, [])

  return (
    <Fragment>
      {!success && (
        <React.Fragment>
          <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Account</p>
          <h1 className="mt-2 mb-4 font-display text-[40px] leading-12 text-ink">Forgot password</h1>
          <p className="mb-10 max-w-md font-sans text-base leading-7 text-muted-foreground">
            Enter your email and we will send instructions to reset your password.
          </p>
          <form className="max-w-lg" onSubmit={handleSubmit(onSubmit)}>
            <Message className="mb-8" error={error} />

            <FormItem className="mb-8">
              <Label htmlFor="email" className="mb-2">
                Email address
              </Label>
              <Input
                id="email"
                {...register('email', { required: 'Please provide your email.' })}
                type="email"
              />
              {errors.email && <FormError message={errors.email.message} />}
            </FormItem>

            <Button type="submit" variant="default">
              Send reset link
            </Button>
          </form>
          <p className="mt-8 font-sans text-sm text-muted-foreground">
            Remembered your password?{' '}
            <Link className="text-ink underline-offset-4 hover:underline" href="/login">
              Log in
            </Link>
          </p>
        </React.Fragment>
      )}
      {success && (
        <React.Fragment>
          <h1 className="mb-4 font-display text-[40px] leading-12 text-ink">Check your email</h1>
          <p className="font-sans text-base leading-7 text-muted-foreground">
            If an account exists for that address, you will receive a link to reset your password.
          </p>
        </React.Fragment>
      )}
    </Fragment>
  )
}
