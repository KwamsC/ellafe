import { confirmPayment } from '@/components/checkout/confirmPayment'
import { sendOrderAccessEmail } from '@/components/forms/FindOrderForm/sendOrderAccessEmail'
import { migrations } from '@/migrations'
import config from '@payload-config'
import { getPayload, handleEndpoints, type Migration, type Payload } from 'payload'
import Stripe from 'stripe'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { fakeServices } from '../helpers/fakeServices'

const { emails, payments } = fakeServices()
const PRICE = 3995

let payload: Payload
let productID: number

const post = (path: string, body: object | string, headers: Record<string, string> = {}) =>
  handleEndpoints({
    config,
    request: new Request(`http://localhost:3000/api${path}`, {
      body: typeof body === 'string' ? body : JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', ...headers },
      method: 'POST',
    }),
  })

const createProduct = async (inventory: number) => {
  const product = await payload.create({
    collection: 'products',
    context: { disableRevalidate: true },
    data: {
      _status: 'published',
      inventory,
      priceInEUR: PRICE,
      priceInEUREnabled: true,
      slug: `hook-${crypto.randomUUID()}`,
      title: 'Hook',
    },
  })
  return product.id
}

/** Fills a guest bag and presses "Continue to payment", as the checkout page does. */
const startPayment = async (quantity = 1) => {
  const cart = (await (
    await post('/carts', { currency: 'EUR', items: [{ product: productID, quantity }] })
  ).json()) as { doc: { id: number; secret: string } }

  const response = await post('/payments/stripe/initiate', {
    cartID: cart.doc.id,
    currency: 'EUR',
    customerEmail: 'Buyer@Example.com',
    secret: cart.doc.secret,
    shippingAddress: { city: 'Amsterdam', country: 'NL', firstName: 'Test' },
  })
  const result = (await response.json()) as { amount: number; paymentIntentID: string }

  return { ...result, cartID: cart.doc.id, status: response.status }
}

const sendWebhook = async (paymentID: string, secret = 'whsec_fake') => {
  const body = JSON.stringify({
    data: { object: { id: paymentID } },
    id: 'evt_1',
    object: 'event',
    type: 'payment_intent.succeeded',
  })
  const signature = await new Stripe('sk_test_fake').webhooks.generateTestHeaderStringAsync({
    payload: body,
    secret,
  })
  return post('/payments/stripe/webhooks', body, { 'stripe-signature': signature })
}

const pay = (paymentID: string) => (payments.get(paymentID).status = 'succeeded')
const getOrders = async () => (await payload.find({ collection: 'orders', depth: 0 })).docs
const getStock = async () =>
  (await payload.findByID({ collection: 'products', id: productID })).inventory
const getTransaction = async (paymentID: string) =>
  (
    await payload.find({
      collection: 'transactions',
      depth: 0,
      where: { 'stripe.paymentIntentID': { equals: paymentID } },
    })
  ).docs[0]

beforeAll(async () => {
  payload = await getPayload({ config })
  // Several tests cause errors on purpose
  payload.logger.level = 'silent'
  await payload.db.migrate({ migrations: migrations as Migration[] })
})

beforeEach(async () => {
  await payload.delete({ collection: 'orders', where: { id: { exists: true } } })
  emails.length = 0
  productID = await createProduct(5)
})

afterAll(() => payload?.destroy())

describe('starting a payment', () => {
  it('charges the total of the bag and reports that amount', async () => {
    const { amount, paymentIntentID } = await startPayment(2)

    expect(amount).toBe(PRICE * 2)
    expect(payments.get(paymentIntentID).amount).toBe(PRICE * 2)
  })

  it('refuses more pieces than are in stock', async () => {
    const before = payments.size
    const { status } = await startPayment(6)

    expect(status).toBe(400)
    expect(payments.size).toBe(before)
  })
})

describe('Stripe webhook', () => {
  it('creates the order, takes the stock and emails buyer and shop', async () => {
    const { paymentIntentID } = await startPayment(2)
    pay(paymentIntentID)

    expect((await sendWebhook(paymentIntentID)).status).toBe(200)

    const orders = await getOrders()
    expect(orders).toHaveLength(1)
    expect(orders[0]).toMatchObject({ amount: PRICE * 2, customerEmail: 'buyer@example.com' })
    expect(await getStock()).toBe(3)
    expect((await getTransaction(paymentIntentID)).status).toBe('succeeded')
    expect(emails.map(({ to }) => to).sort()).toEqual(['buyer@example.com', 'shop@example.com'])
  })

  it('creates one order when Stripe repeats the event', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)

    await sendWebhook(paymentIntentID)
    expect((await sendWebhook(paymentIntentID)).status).toBe(200)

    expect(await getOrders()).toHaveLength(1)
    expect(await getStock()).toBe(4)
    expect(emails).toHaveLength(2)
  })

  it('creates one order when the buyer returns at the same moment', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)

    const [webhook, page] = await Promise.all([
      sendWebhook(paymentIntentID),
      confirmPayment(paymentIntentID, `${paymentIntentID}_secret`),
    ])

    expect(webhook.status).toBe(200)
    expect(page.orderURL).toMatch(/^\/orders\/\d+\?/)
    expect(await getOrders()).toHaveLength(1)
    expect(await getStock()).toBe(4)
  })

  it('finishes an order whose first attempt died halfway', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)
    const { id } = await getTransaction(paymentIntentID)
    await payload.update({ collection: 'transactions', data: { status: 'processing' }, id })
    await payload.db.updateOne({
      collection: 'transactions',
      data: { updatedAt: new Date(Date.now() - 10 * 60_000).toISOString() },
      id,
    })

    expect((await sendWebhook(paymentIntentID)).status).toBe(200)
    expect(await getOrders()).toHaveLength(1)
    expect(await getStock()).toBe(4)
  })

  it('fails without an order when the payment did not succeed', async () => {
    const { paymentIntentID } = await startPayment()

    expect((await sendWebhook(paymentIntentID)).status).toBe(500)
    expect(await getOrders()).toHaveLength(0)
    expect(await getStock()).toBe(5)
  })

  it('rejects a forged event', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)

    expect((await sendWebhook(paymentIntentID, 'whsec_wrong')).status).toBe(400)
    expect(await getOrders()).toHaveLength(0)
  })

  it('accepts and ignores a payment from elsewhere', async () => {
    expect((await sendWebhook('pi_unknown')).status).toBe(200)
    expect(await getOrders()).toHaveLength(0)
  })
})

describe('confirmation page', () => {
  it('opens the order without needing the bag', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)

    const { orderURL, status } = await confirmPayment(paymentIntentID, `${paymentIntentID}_secret`)
    const [order] = await getOrders()

    expect(status).toBe('paid')
    expect(orderURL).toBe(
      `/orders/${order.id}?accessToken=${order.accessToken}&email=Buyer%40Example.com`,
    )
  })

  it('reveals nothing without the right client secret', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)

    await expect(confirmPayment(paymentIntentID, 'wrong')).rejects.toThrow('client secret')
    await expect(confirmPayment(paymentIntentID, '')).rejects.toThrow('client secret')
    expect(await getOrders()).toHaveLength(0)
  })

  it.each([
    ['processing', 'pending'],
    ['requires_payment_method', 'unpaid'],
  ] as const)('reports a payment that is %s as %s', async (stripeStatus, status) => {
    const { paymentIntentID } = await startPayment()
    payments.get(paymentIntentID).status = stripeStatus

    expect(await confirmPayment(paymentIntentID, `${paymentIntentID}_secret`)).toEqual({ status })
    expect(await getOrders()).toHaveLength(0)
  })
})

describe('find my order', () => {
  it('emails the link only to the address on the order', async () => {
    const { paymentIntentID } = await startPayment()
    pay(paymentIntentID)
    await sendWebhook(paymentIntentID)
    const orderID = String((await getOrders())[0].id)
    emails.length = 0

    await sendOrderAccessEmail({ email: 'stranger@example.com', orderID })
    expect(emails).toHaveLength(0)

    await sendOrderAccessEmail({ email: ' BUYER@example.com ', orderID })
    expect(emails.map(({ to }) => to)).toEqual(['buyer@example.com'])
  })
})
