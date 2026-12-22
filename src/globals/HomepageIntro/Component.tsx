import type { HomepageIntro, Media } from '@/payload-types'

import { CinematicIntro } from '@/components/CinematicIntro'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

const FALLBACK_VIDEO = '/homepage/intro.mp4'
const FALLBACK_POSTER = '/homepage/intro-poster.webp'

const isMedia = (value: unknown): value is Media => Boolean(value && typeof value === 'object')

const mediaFileUrl = (media: Media | null | undefined) => {
  if (!media?.filename) return null
  return `/api/media/file/${media.filename}`
}

export async function HomepageIntroOverlay() {
  const data: HomepageIntro = await getCachedGlobal('homepageIntro', 1)()

  if (data?.enabled === false) return null

  const video = isMedia(data?.video) ? data.video : null
  const poster = isMedia(data?.poster) ? data.poster : null
  const videoSrc =
    video?.mimeType?.includes('video') && mediaFileUrl(video) ? mediaFileUrl(video)! : FALLBACK_VIDEO
  const posterSrc =
    poster?.mimeType?.includes('image') && mediaFileUrl(poster)
      ? mediaFileUrl(poster)
      : FALLBACK_POSTER

  return (
    <CinematicIntro
      posterSrc={posterSrc}
      skipLabel={data?.skipLabel}
      videoSrc={videoSrc}
      videoType={video?.mimeType || 'video/mp4'}
      wordmark={data?.wordmark ?? "ELLA'FÉ"}
    />
  )
}
