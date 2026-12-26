'use client'

import { Message } from '@/components/Message'
import { Price } from '@/components/Price'
import { Button } from '@/components/ui/button'
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useRouter } from 'next/navigation'
import React, { FormEvent } from 'react'
import { confirmOrderPath } from '@/components/checkout/confirmOrderPath'
import { Address } from '@/payload-types'
import { getClientSideURL } from '@/utilities/getURL'

type Props = {
  amount: number
  customerEmail?: string
  billingAddress?: Partial<Address>
  shippingAddress?: Partial<Address>
  setProcessingPayment: React.Dispatch<React.SetStateAction<boolean>>
}

export const CheckoutForm: React.FC<Props> = ({
  amount,
  customerEmail,
  billingAddress,
  setProcessingPayment,
}) => {
  const stripe = useStripe()
  const elements = useElements()
  const [error, setError] = React.useState<null | string>(null)
  const [isLoading, setIsLoading] = React.useState(false)
  const router = useRouter()

  const resetPaymentState = () => {
    setIsLoading(false)
    setProcessingPayment(false)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setError(null)
    setIsLoading(true)
    setProcessingPayment(true)

    try {
      const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
        confirmParams: {
          return_url: `${getClientSideURL()}/checkout/confirm-order`,
          payment_method_data: {
            billing_details: {
              email: customerEmail,
              phone: billingAddress?.phone,
              address: {
                line1: billingAddress?.addressLine1,
                line2: billingAddress?.addressLine2,
                city: billingAddress?.city,
                state: billingAddress?.state,
                postal_code: billingAddress?.postalCode,
                country: billingAddress?.country,
              },
            },
          },
        },
        elements,
        redirect: 'if_required',
      })

      // Stripe answers with an error when this payment already went through in an earlier attempt.
      const paid = paymentIntent ?? stripeError?.payment_intent

      if (paid?.status === 'succeeded' || paid?.status === 'processing') {
        router.push(confirmOrderPath(paid))
        return
      }

      setError(stripeError?.message ?? 'The payment was not completed. Please try again.')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.'
      setError(`Error while submitting payment: ${msg}`)
    }

    resetPaymentState()
  }

  return (
    <form aria-busy={isLoading} onSubmit={handleSubmit}>
      {error ? <Message className="mt-0" error={error} /> : null}
      <PaymentElement />
      <div className="mt-8 flex flex-col gap-3">
        <Button className="w-full sm:w-auto" disabled={!stripe || isLoading} type="submit">
          {isLoading ? (
            'Processing payment…'
          ) : (
            <>
              Pay <Price amount={amount} as="span" className="ml-2" />
            </>
          )}
        </Button>
        <p className="font-sans text-xs leading-5 text-muted-foreground">
          By paying, you confirm your order with ELLA&apos;FÉ. Card details are handled by Stripe and
          never stored on this site.
        </p>
      </div>
    </form>
  )
}
