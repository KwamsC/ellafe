import { expect, test } from '@playwright/test'

import { cleanUp, seed, testProducts } from '../helpers/seed'

test.beforeAll(seed)
test.afterAll(cleanUp)

test('the homepage opens', async ({ page }) => {
  const response = await page.goto('/')

  expect(response.status()).toBe(200)
  await expect(page.locator('.site-header img[alt="Ella\'Fé"]:visible')).toBeVisible()
})

test('a full bag still shows the checkout button, which opens checkout', async ({ page }) => {
  await page.setViewportSize({ height: 667, width: 375 })
  const bag = page.getByRole('dialog', { name: 'Your bag' })

  for (const [index, { slug }] of testProducts.entries()) {
    await page.goto(`/products/${slug}`)
    await page.getByRole('button', { exact: true, name: 'Add to bag' }).click()
    await expect(bag.getByRole('listitem')).toHaveCount(index + 1)
  }

  const checkout = bag.getByRole('link', { name: 'Checkout' })
  await expect(checkout).toBeInViewport({ ratio: 1 })
  await checkout.click()
  await expect(page).toHaveURL(/\/checkout$/)
  await expect(page.getByRole('main').or(page.locator('body'))).toContainText('E2E hook 5')
})
