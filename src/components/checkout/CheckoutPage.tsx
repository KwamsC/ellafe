'use client'

import { Message } from '@/components/Message'
import { Price } from '@/components/Price'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/providers/Auth'
import { useTheme } from '@/providers/Theme'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { cssVariables } from '@/cssVariables'
import { CheckoutForm } from '@/components/forms/CheckoutForm'
import { useAddresses, useCart, usePayments } from '@payloadcms/plugin-ecommerce/client/react'
import { CheckoutAddresses } from '@/components/checkout/CheckoutAddresses'
import { CheckoutOrderSummary } from '@/components/checkout/CheckoutOrderSummary'
import { CheckoutProgress, type CheckoutStep } from '@/components/checkout/CheckoutProgress'
import { Address, Cart } from '@/payload-types'
import { Checkbox } from '@/components/ui/checkbox'
import { AddressItem } from '@/components/addresses/AddressItem'
import { AddressForm } from '@/components/forms/AddressForm'
import { FormItem } from '@/components/forms/FormItem'
import { toast } from 'sonner'
import { LoadingSpinner } from '@/components/LoadingSpinner'

const apiKey = `${process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}`
const stripe = loadStripe(apiKey)

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

export const CheckoutPage: React.FC = () => {
  const { user } = useAuth()
  const router = useRouter()
  const { cart } = useCart<Cart>()
  const [error, setError] = useState<null | string>(null)
  const { theme } = useTheme()
  const [email, setEmail] = useState('')
  const [paymentData, setPaymentData] = useState<null | Record<string, unknown>>(null)
  const [isInitiatingPayment, setIsInitiatingPayment] = useState(false)
  const { initiatePayment } = usePayments()
  const { addresses } = useAddresses()
  const [shippingAddress, setShippingAddress] = useState<Partial<Address>>()
  const [billingAddress, setBillingAddress] = useState<Partial<Address>>()
  const [billingAddressSameAsShipping, setBillingAddressSameAsShipping] = useState(true)
  const [isProcessingPayment, setProcessingPayment] = useState(false)
  const paymentHeadingRef = useRef<HTMLHeadingElement>(null)

  const cartIsEmpty = !cart || !cart.items || !cart.items.length
  const contactEmail = user?.email || email
  const contactReady = Boolean(user || isValidEmail(email))
  const deliveryReady = Boolean(
    shippingAddress && (billingAddressSameAsShipping || billingAddress),
  )
  const canGoToPayment = contactReady && deliveryReady
  const paymentReady = Boolean(paymentData?.['clientSecret'])

  const currentStep: CheckoutStep = paymentReady ? 'payment' : contactReady ? 'delivery' : 'contact'

  const locked = Boolean(paymentData) || isInitiatingPayment

  useEffect(() => {
    if (!shippingAddress && addresses && addresses.length > 0) {
      const defaultAddress = addresses[0]
      if (defaultAddress) {
        setShippingAddress(defaultAddress)
      }
    }
  }, [addresses, shippingAddress])

  useEffect(() => {
    if (paymentReady) {
      paymentHeadingRef.current?.focus()
    }
  }, [paymentReady])

  const initiatePaymentIntent = useCallback(
    async (paymentID: string) => {
      setError(null)
      setIsInitiatingPayment(true)

      try {
        const nextPaymentData = (await initiatePayment(paymentID, {
          additionalData: {
            ...(contactEmail ? { customerEmail: contactEmail } : {}),
            billingAddress: billingAddressSameAsShipping ? shippingAddress : billingAddress,
            shippingAddress,
          },
        })) as Record<string, unknown>

        if (nextPaymentData) {
          setPaymentData(nextPaymentData)
        }
      } catch (caughtError) {
        let errorMessage = 'An error occurred while initiating payment.'

        try {
          const errorData = caughtError instanceof Error ? JSON.parse(caughtError.message) : {}
          if (errorData?.cause?.code === 'OutOfStock') {
            errorMessage = 'One or more items in your cart are out of stock.'
          }
        } catch {
          // Keep the default message when the error is not JSON.
        }

        setError(errorMessage)
        toast.error(errorMessage)
      } finally {
        setIsInitiatingPayment(false)
      }
    },
    [billingAddress, billingAddressSameAsShipping, contactEmail, initiatePayment, shippingAddress],
  )

  const paymentAppearance = useMemo(
    () => ({
      theme: 'stripe' as const,
      variables: {
        borderRadius: '8px',
        colorPrimary: '#94734d',
        gridColumnSpacing: '20px',
        gridRowSpacing: '20px',
        colorBackground: theme === 'dark' ? '#211a14' : cssVariables.colors.base0,
        colorDanger: cssVariables.colors.error500,
        colorDangerText: cssVariables.colors.error500,
        colorIcon: theme === 'dark' ? cssVariables.colors.base0 : '#241e18',
        colorText: theme === 'dark' ? '#f8f6f2' : '#241e18',
        colorTextPlaceholder: '#70665c',
        fontFamily: 'Inter, sans-serif',
        fontSizeBase: '16px',
        fontWeightBold: '600',
        fontWeightNormal: '500',
        spacingUnit: '4px',
      },
    }),
    [theme],
  )

  if (!stripe) return null

  if (cartIsEmpty && isProcessingPayment) {
    return (
      <div className="flex w-full flex-col items-center justify-center py-12" role="status">
        <p className="mb-8 font-sans text-base text-muted-foreground">Processing your payment…</p>
        <LoadingSpinner />
      </div>
    )
  }

  if (cartIsEmpty) {
    return (
      <div className="max-w-xl py-8">
        <p className="mb-6 font-display text-[28px] leading-9 text-ink">Your bag is empty.</p>
        <Button asChild variant="outline">
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-10">
      <CheckoutProgress current={currentStep} />

      <div className="flex grow flex-col items-stretch justify-stretch gap-10 lg:flex-row lg:gap-16">
        <div className="order-2 flex basis-full flex-col justify-stretch gap-12 lg:order-1 lg:basis-2/3">
          <section aria-labelledby="checkout-contact-heading" id="checkout-form">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 className="font-display text-[28px] leading-9 text-ink" id="checkout-contact-heading">
                Contact
              </h2>
              {!user ? (
                <p className="font-sans text-sm text-muted-foreground">
                  Have an account?{' '}
                  <Link className="text-ink underline-offset-4 hover:underline" href="/login">
                    Log in
                  </Link>
                </p>
              ) : null}
            </div>

            {user ? (
              <div className="border border-subtle bg-linen/50 p-5">
                <p className="font-sans text-base text-ink">{user.email}</p>
                <p className="mt-2 font-sans text-sm text-muted-foreground">
                  Signed in. Not you?{' '}
                  <Link className="text-ink underline-offset-4 hover:underline" href="/logout">
                    Log out
                  </Link>
                </p>
              </div>
            ) : (
              <FormItem>
                <Label htmlFor="email">
                  Email<span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </Label>
                <Input
                  aria-describedby="email-hint"
                  autoComplete="email"
                  disabled={locked}
                  id="email"
                  inputMode="email"
                  name="email"
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                />
                <p className="font-sans text-sm text-muted-foreground" id="email-hint">
                  We’ll send your order confirmation here. Guest checkout is available.
                </p>
              </FormItem>
            )}
          </section>

          <section aria-labelledby="checkout-delivery-heading">
            <h2
              className="mb-2 font-display text-[28px] leading-9 text-ink"
              id="checkout-delivery-heading"
            >
              Delivery
            </h2>
            <p className="mb-6 font-sans text-sm text-muted-foreground">
              {!contactReady
                ? 'Add your email to continue with delivery.'
                : shippingAddress
                  ? 'We’ll ship your order to this address.'
                  : 'Enter the address we should ship to.'}
            </p>

            {shippingAddress ? (
              <div className="border border-subtle bg-linen/40 p-5">
                <AddressItem
                  actions={
                    <Button
                      disabled={locked}
                      onClick={(event) => {
                        event.preventDefault()
                        setShippingAddress(undefined)
                      }}
                      type="button"
                      variant="outline"
                    >
                      Change
                    </Button>
                  }
                  address={shippingAddress}
                />
              </div>
            ) : user ? (
              <CheckoutAddresses
                disabled={!contactReady || locked}
                idPrefix="shipping-address"
                selectedAddress={shippingAddress}
                setAddress={setShippingAddress}
              />
            ) : (
              <AddressForm
                callback={(address) => {
                  setShippingAddress(address)
                }}
                defaultCountry="NL"
                disabled={!contactReady || locked}
                idPrefix="guest-shipping"
                showTitle={false}
                skipSubmission
                submitLabel="Use this address"
              />
            )}

            <div className="mt-6 flex items-start gap-3">
              <Checkbox
                checked={billingAddressSameAsShipping}
                disabled={locked || !contactReady}
                id="billingSameAsShipping"
                onCheckedChange={(state) => {
                  setBillingAddressSameAsShipping(state === true)
                  if (state === true) {
                    setBillingAddress(undefined)
                  }
                }}
              />
              <Label className="leading-5" htmlFor="billingSameAsShipping">
                Billing address is the same as delivery
              </Label>
            </div>

            {!billingAddressSameAsShipping && (
              <div className="mt-8">
                <h3 className="mb-4 font-display text-2xl leading-8 text-ink">Billing address</h3>
                {billingAddress ? (
                  <div className="border border-subtle bg-linen/40 p-5">
                    <AddressItem
                      actions={
                        <Button
                          disabled={locked}
                          onClick={(event) => {
                            event.preventDefault()
                            setBillingAddress(undefined)
                          }}
                          type="button"
                          variant="outline"
                        >
                          Change
                        </Button>
                      }
                      address={billingAddress}
                    />
                  </div>
                ) : user ? (
                  <CheckoutAddresses
                    description="Choose a billing address, or add a new one."
                    disabled={!contactReady || locked}
                    heading="Billing addresses"
                    idPrefix="billing-address"
                    selectedAddress={billingAddress}
                    setAddress={setBillingAddress}
                  />
                ) : (
                  <AddressForm
                    callback={(address) => {
                      setBillingAddress(address)
                    }}
                    defaultCountry="NL"
                    disabled={!contactReady || locked}
                    idPrefix="guest-billing"
                    showTitle={false}
                    skipSubmission
                    submitLabel="Use this billing address"
                  />
                )}
              </div>
            )}
          </section>

          <section aria-labelledby="checkout-payment-heading">
            <h2
              className="mb-2 font-display text-[28px] leading-9 text-ink outline-none"
              id="checkout-payment-heading"
              ref={paymentHeadingRef}
              tabIndex={-1}
            >
              Payment
            </h2>
            <p className="mb-6 font-sans text-sm text-muted-foreground">
              {paymentReady
                ? 'Choose a payment method and confirm your order.'
                : 'Continue once contact and delivery details are complete.'}
            </p>

            {!paymentReady && (
              <Button
                className="w-full sm:w-auto"
                disabled={!canGoToPayment || isInitiatingPayment}
                onClick={(event) => {
                  event.preventDefault()
                  void initiatePaymentIntent('stripe')
                }}
                type="button"
              >
                {isInitiatingPayment ? 'Preparing payment…' : 'Continue to payment'}
              </Button>
            )}

            {!paymentReady && error && (
              <div className="mt-6">
                <Message className="my-0 mb-4" error={error} />
                <Button
                  onClick={(event) => {
                    event.preventDefault()
                    router.refresh()
                  }}
                  type="button"
                  variant="outline"
                >
                  Try again
                </Button>
              </div>
            )}

            <Suspense fallback={<React.Fragment />}>
              {paymentData && paymentData?.['clientSecret'] && (
                <Elements
                  options={{
                    appearance: paymentAppearance,
                    clientSecret: paymentData['clientSecret'] as string,
                  }}
                  stripe={stripe}
                >
                  <div className="flex flex-col gap-6">
                    <CheckoutForm
                      amount={cart.subtotal || 0}
                      billingAddress={
                        billingAddressSameAsShipping ? shippingAddress : billingAddress
                      }
                      customerEmail={contactEmail}
                      setProcessingPayment={setProcessingPayment}
                    />
                    <Button
                      className="self-start"
                      disabled={isProcessingPayment}
                      onClick={() => setPaymentData(null)}
                      type="button"
                      variant="ghost"
                    >
                      Change delivery details
                    </Button>
                  </div>
                </Elements>
              )}
            </Suspense>
          </section>
        </div>

        <div className="order-1 basis-full lg:order-2 lg:basis-1/3 lg:border-l lg:border-subtle lg:pl-10">
          <CheckoutOrderSummary cart={cart} />
        </div>
      </div>

      <p className="sr-only" role="status">
        {canGoToPayment
          ? 'Contact and delivery details are complete.'
          : 'Complete contact and delivery details to continue to payment.'}
      </p>
      {typeof cart.subtotal === 'number' ? (
        <p className="sr-only">
          Order total <Price amount={cart.subtotal} as="span" />
        </p>
      ) : null}
    </div>
  )
}
