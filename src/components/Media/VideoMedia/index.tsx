'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef, useState } from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaURL } from '@/utilities/getMediaUrl'

export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { onClick, resource, videoClassName } = props
  const videoRef = useRef<HTMLVideoElement>(null)
  const [canLoad, setCanLoad] = useState(false)
  const videoUrl =
    resource && typeof resource === 'object' ? getMediaURL(resource.filename) : ''

  useEffect(() => {
    const introState = document.documentElement.dataset.intro
    if (introState !== 'active') {
      setCanLoad(true)
      return
    }

    const interval = window.setInterval(() => {
      if (document.documentElement.dataset.intro !== 'active') {
        setCanLoad(true)
        window.clearInterval(interval)
      }
    }, 120)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!canLoad || !video || !videoUrl) return

    video.play().catch(() => {
      // Autoplay can fail in Low Power Mode; the first frame still shows.
    })
  }, [canLoad, videoUrl])

  if (!resource || typeof resource !== 'object' || !videoUrl) {
    return null
  }

  return (
    <video
      autoPlay={canLoad}
      className={cn('h-full w-full object-cover', videoClassName)}
      controls={false}
      preload={canLoad ? 'metadata' : 'none'}
      loop
      muted
      onClick={onClick}
      playsInline
      ref={videoRef}
    >
      {canLoad ? <source src={videoUrl} /> : null}
    </video>
  )
}
