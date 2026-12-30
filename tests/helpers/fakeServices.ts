import { vi } from 'vitest'

type FakePayment = {
  amount: number
  client_secret: string
  currency: string
  customer: string
  id: string
  metadata: Record<string, string>
  object: 'payment_intent'
  status: 'processing' | 'requires_payment_method' | 'succeeded'
}

/** Stands in for Stripe and Resend. Any other request fails, so tests never reach the network. */
export const fakeServices = () => {
  const payments = new Map<string, FakePayment>()
  let paymentCount = 0
  const emails: { subject: string; to: string }[] = []

  vi.stubGlobal('fetch', async (input: Request | string | URL, init?: RequestInit) => {
    const request = new Request(input, init)
    const { host, pathname } = new URL(request.url)
    const route = `${request.method} ${host}${pathname}`

    if (route === 'POST api.resend.com/emails') {
      const { subject, to } = (await request.json()) as { subject: string; to: string }
      emails.push({ subject, to: String(to) })
      return Response.json({ id: 'email' })
    }
    if (route === 'GET api.stripe.com/v1/customers') return Response.json({ data: [] })
    if (route === 'POST api.stripe.com/v1/customers') return Response.json({ id: 'cus_1' })
    if (route === 'POST api.stripe.com/v1/payment_intents') {
      const form = new URLSearchParams(await request.text())
      const id = `pi_${++paymentCount}`
      const metadata: Record<string, string> = {}
      form.forEach((value, key) => {
        const name = /^metadata\[(.+)\]$/.exec(key)?.[1]
        if (name) metadata[name] = value
      })
      payments.set(id, {
        id,
        amount: Number(form.get('amount')),
        client_secret: `${id}_secret`,
        currency: form.get('currency').toLowerCase(),
        customer: form.get('customer'),
        metadata,
        object: 'payment_intent',
        status: 'requires_payment_method',
      })
      return Response.json(payments.get(id))
    }

    const payment = payments.get(pathname.split('/').pop())
    if (route.startsWith('GET api.stripe.com/v1/payment_intents/') && payment) {
      return Response.json(payment)
    }
    if (route.startsWith('GET api.stripe.com/v1/payment_intents/')) {
      const error = { code: 'resource_missing', type: 'invalid_request_error' }
      return Response.json({ error }, { status: 404 })
    }

    throw new Error(`Unexpected request in a test: ${route}`)
  })

  return { emails, payments }
}
