'use client'

import { Message } from '@/components/Message'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { useCart, usePayments } from '@payloadcms/plugin-ecommerce/client/react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export const ConfirmOrder: React.FC = () => {
  const { confirmOrder } = usePayments()
  const { cart } = useCart()
  const [error, setError] = useState<string | null>(null)

  const searchParams = useSearchParams()
  const router = useRouter()
  const isConfirming = useRef(false)

  useEffect(() => {
    const paymentIntentID = searchParams.get('payment_intent')
    const email = searchParams.get('email')
    const redirectStatus = searchParams.get('redirect_status')

    if (!paymentIntentID) {
      router.push('/')
      return
    }

    if (redirectStatus && redirectStatus !== 'succeeded') {
      setError('Payment was not completed. You can return to checkout and try again.')
      return
    }

    if (!cart || !cart.items || cart.items?.length === 0) {
      return
    }

    if (!isConfirming.current) {
      isConfirming.current = true

      confirmOrder('stripe', {
        additionalData: {
          paymentIntentID,
          ...(email ? { customerEmail: email } : {}),
        },
      })
        .then((result) => {
          if (result && typeof result === 'object' && 'orderID' in result && result.orderID) {
            const accessToken = 'accessToken' in result ? (result.accessToken as string) : ''
            const queryParams = new URLSearchParams()

            if (email) {
              queryParams.set('email', email)
            }
            if (accessToken) {
              queryParams.set('accessToken', accessToken)
            }

            const queryString = queryParams.toString()
            router.push(`/orders/${result.orderID}${queryString ? `?${queryString}` : ''}`)
            return
          }

          setError('We could not confirm this order. Please contact us with your payment receipt.')
        })
        .catch((caughtError: unknown) => {
          const message =
            caughtError instanceof Error
              ? caughtError.message
              : 'We could not confirm this order. Please try again.'
          setError(message)
        })
    }
  }, [cart, confirmOrder, router, searchParams])

  if (error) {
    return (
      <div className="flex w-full max-w-xl flex-col items-start justify-start gap-6">
        <h1 className="font-display text-[40px] leading-12 text-ink">We could not confirm your order</h1>
        <Message className="my-0" error={error} />
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/checkout">Return to checkout</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/shop">Continue shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col items-start justify-start gap-4" role="status">
      <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Checkout</p>
      <h1 className="font-display text-[40px] leading-12 text-ink">Confirming your order</h1>
      <p className="font-sans text-base text-muted-foreground">
        Please wait while we confirm your payment.
      </p>
      <LoadingSpinner className="h-6 w-12" />
    </div>
  )
}
