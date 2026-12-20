'use client'

import { FormError } from '@/components/forms/FormError'
import { FormItem } from '@/components/forms/FormItem'
import { Message } from '@/components/Message'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/providers/Auth'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useCallback, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

type FormData = {
  password: string
  passwordConfirm: string
}

export const ResetPasswordForm: React.FC = () => {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')
  const { resetPassword } = useAuth()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    formState: { errors },
    handleSubmit,
    register,
    watch,
  } = useForm<FormData>()

  const password = useRef({})
  password.current = watch('password', '')

  const onSubmit = useCallback(
    async (data: FormData) => {
      if (!token) return

      setLoading(true)
      setError(null)

      try {
        await resetPassword({
          password: data.password,
          passwordConfirm: data.passwordConfirm,
          token,
        })
        router.push('/account')
      } catch {
        setError('This reset link is invalid or has expired. Request a new one and try again.')
        setLoading(false)
      }
    },
    [resetPassword, router, token],
  )

  if (!token) {
    return (
      <div>
        <h1 className="mb-4 font-display text-[40px] leading-12 text-ink">Reset your password</h1>
        <p className="mb-6 font-sans text-base leading-7 text-muted-foreground">
          This page needs a reset link from your email.
        </p>
        <Link className="font-sans text-sm text-ink underline-offset-4 hover:underline" href="/forgot-password">
          Request a new link
        </Link>
      </div>
    )
  }

  return (
    <form className="max-w-lg" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="mb-4 font-display text-[40px] leading-12 text-ink">Reset your password</h1>
      <p className="mb-8 font-sans text-base leading-7 text-muted-foreground">
        Choose a new password for your Ella’Fé account.
      </p>
      <Message className="mb-8" error={error} />

      <div className="mb-8 flex flex-col gap-8">
        <FormItem>
          <Label htmlFor="password" className="mb-2">
            New password
          </Label>
          <Input
            id="password"
            type="password"
            {...register('password', { required: 'Password is required.' })}
          />
          {errors.password && <FormError message={errors.password.message} />}
        </FormItem>

        <FormItem>
          <Label htmlFor="passwordConfirm" className="mb-2">
            Confirm password
          </Label>
          <Input
            id="passwordConfirm"
            type="password"
            {...register('passwordConfirm', {
              required: 'Please confirm your password.',
              validate: (value) => value === password.current || 'The passwords do not match',
            })}
          />
          {errors.passwordConfirm && <FormError message={errors.passwordConfirm.message} />}
        </FormItem>
      </div>

      <Button disabled={loading} type="submit" variant="default">
        {loading ? 'Saving' : 'Save password'}
      </Button>
    </form>
  )
}
