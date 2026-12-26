import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tsconfigPaths()],
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    environment: 'node',
    // Fixed values instead of .env, so tests can never use real keys
    env: {
      EMAIL_FROM_ADDRESS: 'shop@example.com',
      EMAIL_FROM_NAME: 'Shop',
      ORDER_NOTIFICATION_EMAIL: 'shop@example.com',
      PAYLOAD_MIGRATING: 'true', // Keeps Payload from pushing its own schema
      PAYLOAD_SECRET: 'test',
      RESEND_API_KEY: 're_test',
      STRIPE_SECRET_KEY: 'sk_test_fake',
      STRIPE_WEBHOOKS_SIGNING_SECRET: 'whsec_fake',
    },
    hookTimeout: 60_000,
    include: ['tests/int/**/*.int.spec.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 30_000,
  },
})
