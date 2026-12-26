// Built by `opennextjs-cloudflare build`, so it may not exist when types are checked.
// @ts-ignore
import openNext from './.open-next/worker.js'

type Env = Record<string, unknown>
type Context = { passThroughOnException(): void; waitUntil(promise: Promise<unknown>): void }

const UPLOADS = '/api/media/file/'

/**
 * OpenNext's image optimizer looks up relative URLs in the static assets only. Uploads live in R2
 * behind Payload, so for those the optimizer has to read the original from the app instead. It also
 * drops the original's cache header, so that is put back.
 */
export default {
  async fetch(request: Request, env: Env, ctx: Context): Promise<Response> {
    const { pathname, searchParams } = new URL(request.url)
    const isUpload =
      pathname === '/_next/image' && searchParams.get('url')?.startsWith(UPLOADS)

    if (!isUpload) return openNext.fetch(request, env, ctx)

    // Resizing takes a second or more, so keep the result close to visitors.
    const cacheKey = new URL(request.url)
    cacheKey.searchParams.set('webp', String(request.headers.get('Accept')?.includes('image/webp')))
    const cache = (caches as unknown as { default: Cache }).default
    const cached = request.method === 'GET' ? await cache.match(cacheKey) : undefined
    if (cached) return cached

    let cacheControl: string | null = null
    const ASSETS = {
      fetch: async (url: URL) => {
        const original: Response = await openNext.fetch(new Request(url), env, ctx)
        cacheControl = original.headers.get('Cache-Control')
        // The optimizer needs a byte stream to read the file type, which the app's response is not.
        return new Response(await original.arrayBuffer(), original)
      },
    }

    const optimized: Response = await openNext.fetch(request, { ...env, ASSETS }, ctx)
    if (!optimized.ok || !cacheControl) return optimized

    const response = new Response(optimized.body, optimized)
    response.headers.set('Cache-Control', cacheControl)
    if (request.method === 'GET') ctx.waitUntil(cache.put(cacheKey, response.clone()))
    return response
  },
}
