import config from '@payload-config'
import { getPayload } from 'payload'

export const testUser = { email: 'e2e@example.com', password: crypto.randomUUID() }
export const testProducts = Array.from({ length: 5 }, (_, i) => ({
  slug: `e2e-hook-${i + 1}`,
  title: `E2E hook ${i + 1}`,
}))

const context = { disableRevalidate: true }

/** Removes everything seed() adds to the local development database. */
export const cleanUp = async () => {
  const payload = await getPayload({ config })
  const products = await payload.find({
    collection: 'products',
    depth: 0,
    where: { slug: { in: testProducts.map(({ slug }) => slug) } },
  })
  const productIDs = products.docs.map(({ id }) => id)

  if (productIDs.length) {
    await payload.delete({ collection: 'carts', where: { 'items.product': { in: productIDs } } })
    await payload.delete({ collection: 'products', context, where: { id: { in: productIDs } } })
  }
  await payload.delete({ collection: 'users', where: { email: { equals: testUser.email } } })
}

export const seed = async () => {
  await cleanUp()
  const payload = await getPayload({ config })

  await payload.create({ collection: 'users', data: { ...testUser, roles: ['admin'] } })
  for (const product of testProducts) {
    await payload.create({
      collection: 'products',
      context,
      data: {
        ...product,
        _status: 'published',
        inventory: 5,
        priceInEUR: 3995,
        priceInEUREnabled: true,
      },
    })
  }
}
