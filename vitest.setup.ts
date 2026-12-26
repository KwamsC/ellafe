import { vi } from 'vitest'

// Gives Payload a new, empty in-memory database instead of the one in .wrangler
vi.mock('wrangler', async (importOriginal) => {
  const wrangler = await importOriginal<typeof import('wrangler')>()

  return {
    ...wrangler,
    getPlatformProxy: () =>
      wrangler.getPlatformProxy({ envFiles: [], persist: false, remoteBindings: false }),
  }
})
