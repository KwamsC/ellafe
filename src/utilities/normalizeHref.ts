import { getServerSideURL } from './getURL'

const hasProtocolOrRoot = /^(https?:|mailto:|tel:|#|\/)/i

export const normalizeHref = (url?: string | null): string | undefined => {
  if (!url) return undefined

  const trimmed = url.trim()
  if (!trimmed) return undefined
  if (hasProtocolOrRoot.test(trimmed)) return trimmed

  const candidate = trimmed.replace(/^\/\//, '')
  const host = candidate.split(/[/?#]/)[0]?.toLowerCase() ?? ''

  let siteHost = ''
  try {
    siteHost = new URL(getServerSideURL()).host.toLowerCase()
  } catch {
    siteHost = ''
  }

  const isLocalHost = host.startsWith('localhost') || host.startsWith('127.0.0.1')
  const isSiteHost =
    Boolean(siteHost) &&
    (host === siteHost || host === `www.${siteHost}` || siteHost === `www.${host}`)

  if (isLocalHost || isSiteHost) {
    const path = candidate.slice(host.length)
    if (!path) return '/'
    return path.startsWith('/') ? path : `/${path}`
  }

  if (/^(www\.)?[\w-]+(\.[\w-]+)+(:\d+)?([/?#]|$)/i.test(candidate)) {
    return `https://${candidate}`
  }

  return trimmed
}
