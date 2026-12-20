import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: "ELLA'FÉ handbag hooks. Elevating every detail.",
  images: [
    {
      url: `${getServerSideURL()}/media/02-1200x630.jpg`,
    },
  ],
  siteName: "ELLA'FÉ",
  title: "ELLA'FÉ | Elevating every detail",
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
