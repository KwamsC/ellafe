import type { Metadata } from 'next'

import { Button } from '@/components/ui/button'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import Link from 'next/link'
import { headers as getHeaders } from 'next/headers.js'
import configPromise from '@payload-config'
import { AccountForm } from '@/components/forms/AccountForm'
import { Order } from '@/payload-types'
import { OrderItem } from '@/components/OrderItem'
import { getPayload } from 'payload'
import { redirect } from 'next/navigation'

export default async function AccountPage() {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  let orders: Order[] | null = null

  if (!user) {
    redirect(
      `/login?warning=${encodeURIComponent('Please login to access your account settings.')}`,
    )
  }

  try {
    const ordersResult = await payload.find({
      collection: 'orders',
      limit: 5,
      user,
      overrideAccess: false,
      pagination: false,
      where: {
        customer: {
          equals: user?.id,
        },
      },
    })

    orders = ordersResult?.docs || []
  } catch (error) {
    // when deploying this template on Payload Cloud, this page needs to build before the APIs are live
    // so swallow the error here and simply render the page with fallback data where necessary
    // in production you may want to redirect to a 404  page or at least log the error somewhere
    // console.error(error)
  }

  return (
    <>
      <div>
        <p className="font-sans text-xs tracking-[0.18em] text-bronze uppercase">Account</p>
        <h1 className="mt-2 mb-8 font-display text-[40px] leading-12 text-ink">Account settings</h1>
        <AccountForm />
      </div>

      <div>
        <h2 className="mb-4 font-display text-[32px] leading-10 text-ink">Recent orders</h2>
        <p className="mb-8 max-w-xl font-sans text-base leading-7 text-muted-foreground">
          Your latest purchases will appear here.
        </p>

        {(!orders || !Array.isArray(orders) || orders?.length === 0) && (
          <p className="mb-8 font-sans text-base text-muted-foreground">You have no orders yet.</p>
        )}

        {orders && orders.length > 0 && (
          <ul className="mb-8 flex flex-col gap-6">
            {orders?.map((order) => (
              <li key={order.id}>
                <OrderItem order={order} />
              </li>
            ))}
          </ul>
        )}

        <Button asChild variant="outline">
          <Link href="/orders">View all orders</Link>
        </Button>
      </div>
    </>
  )
}

export const metadata: Metadata = {
  description: 'Manage your ELLA\'FÉ account.',
  openGraph: mergeOpenGraph({
    title: 'Account',
    url: '/account',
  }),
  robots: {
    follow: false,
    index: false,
  },
  title: 'Account',
}
