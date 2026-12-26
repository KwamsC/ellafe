'use client'

import { Message } from '@/components/Message'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { confirmPayment, type PaymentConfirmation } from '@/components/checkout/confirmPayment'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

export const ConfirmOrder: React.FC = () => {
  const { cart, clearCart } = useCart()
  const [result, setResult] = useState<'failed' | PaymentConfirmation | null>(null)

  const searchParams = useSearchParams()
  const router = useRouter()
  const hasStarted = useRef(false)
  const hasCleared = useRef(false)

  const paymentIntentID = searchParams.get('payment_intent')
  const clientSecret = searchParams.get('payment_intent_client_secret')

  const confirm = useCallback(() => {
    setResult(null)
    confirmPayment(paymentIntentID, clientSecret).then(setResult, () => setResult('failed'))
  }, [clientSecret, paymentIntentID])

  useEffect(() => {
    if (hasStarted.current) return
    hasStarted.current = true

    if (paymentIntentID && clientSecret) confirm()
    else router.replace('/')
  }, [clientSecret, confirm, paymentIntentID, router])

  useEffect(() => {
    if (!result || result === 'failed' || result.status !== 'paid') return

    // Empty the bag even when the order is not ready, so it cannot be paid for twice.
    if (cart?.items?.length && !hasCleared.current) {
      hasCleared.current = true
      void clearCart()
    }

    if (result.orderURL) router.replace(result.orderURL)
  }, [cart, clearCart, result, router])

  if (!result || (result !== 'failed' && result.orderURL)) {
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

  if (result !== 'failed' && result.status === 'unpaid') {
    return (
      <div className="flex w-full max-w-xl flex-col items-start justify-start gap-6">
        <h1 className="font-display text-[40px] leading-12 text-ink">Payment not completed</h1>
        <Message
          className="my-0"
          error="You have not been charged. You can return to checkout and try again."
        />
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

  const [title, message] =
    result === 'failed'
      ? [
          'We could not check your payment',
          'Please try again in a moment, and do not pay a second time.',
        ]
      : result.status === 'pending'
        ? [
            'Your payment is being processed',
            'This can take a while with some payment methods. We will email you once it is complete, so please do not pay again.',
          ]
        : [
            'We received your payment',
            'Your order is taking longer than usual to appear. Please do not pay again. Try again in a few minutes, or contact us with the reference below.',
          ]

  return (
    <div className="flex w-full max-w-xl flex-col items-start justify-start gap-6">
      <h1 className="font-display text-[40px] leading-12 text-ink">{title}</h1>
      <Message className="my-0" warning={message} />
      <p className="font-sans text-sm break-all text-muted-foreground">
        Payment reference: {paymentIntentID}
      </p>
      <Button onClick={confirm} type="button">
        Try again
      </Button>
    </div>
  )
}
