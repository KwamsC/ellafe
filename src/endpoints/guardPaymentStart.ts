import type { Cart } from '@/payload-types'
import { addDataAndFileToRequest, type PayloadHandler, type PayloadRequest, type Plugin } from 'payload'
import Stripe from 'stripe'

const INITIATE_PATH = '/payments/stripe/initiate'
// Stripe's limit for one metadata value, which is where the address is kept until the order exists.
const MAX_ADDRESS_LENGTH = 500
const REQUIRED_ADDRESS_FIELDS = ['firstName', 'lastName', 'addressLine1', 'postalCode', 'city']

/** The checkout page reads `cause.code` and shows the message of a `CheckoutInvalid`. */
const refuse = (code: 'AlreadyPaid' | 'CheckoutInvalid' | 'OutOfStock', message: string, extra = {}) =>
  Response.json({ cause: { code }, message, ...extra }, { status: code === 'AlreadyPaid' ? 409 : 400 })

const isValidAddress = (address: unknown, req: PayloadRequest): boolean => {
  if (!address || typeof address !== 'object') return false

  const values = address as Record<string, unknown>
  const country = req.payload.collections.addresses.config.flattenedFields.find(
    (field) => field.name === 'country',
  )
  const countries =
    country?.type === 'select'
      ? country.options.map((option) => (typeof option === 'string' ? option : option.value))
      : []

  return (
    countries.includes(values.country as string) &&
    REQUIRED_ADDRESS_FIELDS.every((name) => {
      const value = values[name]
      return typeof value === 'string' && value.trim() !== ''
    })
  )
}

/** Checks that every line can be sold, counting lines of the same product together. */
const checkItems = async (cart: Cart, req: PayloadRequest): Promise<Response | undefined> => {
  const quantities = new Map<string, number>()

  for (const { product: productID, quantity, variant: variantID } of cart.items ?? []) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      return refuse('CheckoutInvalid', 'Your bag contains an invalid quantity.')
    }

    const product = productID
      ? await req.payload.findByID({
          collection: 'products',
          id: productID as number,
          depth: 0,
          disableErrors: true,
          req,
        })
      : null
    const variant = variantID
      ? await req.payload.findByID({
          collection: 'variants',
          id: variantID as number,
          depth: 0,
          disableErrors: true,
          req,
        })
      : null
    const sold = variantID ? variant : product
    const needsVariant = Boolean(product?.enableVariants)

    if (
      product?._status !== 'published' ||
      sold?._status !== 'published' ||
      typeof sold.priceInEUR !== 'number' ||
      needsVariant !== Boolean(variantID) ||
      (variant && variant.product !== product.id)
    ) {
      return refuse(
        'CheckoutInvalid',
        'An item in your bag is no longer available. Please remove it to continue.',
      )
    }

    const key = variantID ? `variant-${variantID}` : `product-${productID}`
    const total = (quantities.get(key) ?? 0) + quantity
    quantities.set(key, total)

    if (typeof sold.inventory === 'number' && sold.inventory < total) {
      return refuse('OutOfStock', 'One or more items in your bag are out of stock.')
    }
  }
}

/**
 * Finds a payment for this bag that already went through. That happens when the connection drops
 * right after paying, so the bag was never emptied.
 */
const findEarlierPayment = async (cart: Cart, req: PayloadRequest) => {
  const { docs } = await req.payload.find({
    collection: 'transactions',
    depth: 0,
    limit: 10,
    req,
    sort: '-createdAt',
    where: {
      cart: { equals: cart.id },
      // An emptied bag is used again, so its settled payments only count while it is still full.
      status: { in: ['pending', 'processing', ...(cart.purchasedAt ? ['succeeded'] : [])] },
    },
  })
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    // Cloudflare Workers cannot use Stripe's Node https client.
    httpClient: Stripe.createFetchHttpClient(),
  })
  const payments = await Promise.all(
    docs.map(async ({ stripe: details }) => {
      if (!details?.paymentIntentID) return undefined
      try {
        return await stripe.paymentIntents.retrieve(details.paymentIntentID)
      } catch (err) {
        // Payments made with other Stripe keys, such as test payments from before going live.
        if (err instanceof Stripe.errors.StripeError && err.code === 'resource_missing') return
        throw err
      }
    }),
  )

  return payments.find((payment) => ['processing', 'succeeded'].includes(payment?.status))
}

const guard =
  (startPayment: PayloadHandler): PayloadHandler =>
  async (req) => {
    await addDataAndFileToRequest(req)
    const data = req.data ?? {}
    // The body can be read only once, and the plugin's own handler reads it again.
    req.text = async () => JSON.stringify(data)

    // Without a bag or email the plugin answers with its own error.
    if (!data.cartID || !data.customerEmail) return startPayment(req)

    if (typeof data.secret === 'string') req.query = { ...req.query, secret: data.secret }
    const cart = await req.payload.findByID({
      collection: 'carts',
      id: data.cartID,
      depth: 0,
      overrideAccess: false,
      req,
    })

    const payment = await findEarlierPayment(cart, req)
    if (payment) {
      return refuse('AlreadyPaid', 'This bag has already been paid for.', {
        // Whoever holds the bag's secret is the buyer, so they may open the confirmation page.
        payment: { client_secret: payment.client_secret, id: payment.id },
      })
    }

    const refusal = await checkItems(cart, req)
    if (refusal) return refusal

    if (!isValidAddress(data.shippingAddress, req)) {
      return refuse('CheckoutInvalid', 'Please enter a complete delivery address.')
    }
    if (JSON.stringify(data.shippingAddress).length > MAX_ADDRESS_LENGTH) {
      return refuse('CheckoutInvalid', 'Your delivery address is too long. Please shorten it.')
    }

    // Saving the items recalculates the subtotal, which is what the plugin charges. Prices may have
    // changed since the bag was filled.
    await req.payload.update({
      collection: 'carts',
      id: cart.id,
      data: { currency: cart.currency, items: cart.items },
      depth: 0,
      req,
    })

    return startPayment(req)
  }

/** Checks a bag on the server before the ecommerce plugin starts a payment for it. */
export const guardPaymentStart: Plugin = (config) => {
  const endpoint = config.endpoints?.find(({ path }) => path === INITIATE_PATH)
  if (!endpoint) throw new Error(`The ecommerce plugin did not add ${INITIATE_PATH}`)

  endpoint.handler = guard(endpoint.handler)
  return config
}
