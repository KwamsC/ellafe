import { expect, test } from '@playwright/test'

import { cleanUp, seed, testUser } from '../helpers/seed'

test.beforeAll(seed)
test.afterAll(cleanUp)

test('an admin can sign in and open the products', async ({ page }) => {
  await page.goto('/admin/login')
  await page.fill('#field-email', testUser.email)
  await page.fill('#field-password', testUser.password)
  await page.click('button[type="submit"]')
  await expect(page).toHaveURL(/\/admin\/?$/)

  await page.goto('/admin/collections/products')
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible()
  await expect(page.getByText('E2E hook 1')).toBeVisible()
})
