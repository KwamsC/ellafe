import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  const orderLookupNotice = encodeURIComponent(
    'Orders are checked with your email and order ID.',
  )
  const orderLookupRedirect = {
    destination: `/find-order?notice=${orderLookupNotice}`,
    permanent: false,
  }

  return [
    internetExplorerRedirect,
    { ...orderLookupRedirect, source: '/login' },
    { ...orderLookupRedirect, source: '/create-account' },
    { ...orderLookupRedirect, source: '/forgot-password' },
    { ...orderLookupRedirect, source: '/reset-password' },
    { ...orderLookupRedirect, source: '/logout' },
    { ...orderLookupRedirect, source: '/account' },
    { ...orderLookupRedirect, source: '/account/:path*' },
    { ...orderLookupRedirect, source: '/orders' },
  ]
}
