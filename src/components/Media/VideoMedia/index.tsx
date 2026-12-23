'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef, useState } from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaURL } from '@/utilities/getMediaUrl'

export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { autoPlay = true, loop = true, onClick, resource, videoClassName } = props
  const [isLoaded, setIsLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoUrl =
    resource && typeof resource === 'object' ? getMediaURL(resource.filename) : ''

  // Handle video loading and playing
  useEffect(() => {
    const { current: video } = videoRef
    if (video && videoUrl) {
      const handleLoadedData = () => {
        setIsLoaded(true)
        // Ensure video plays after loading
        if (autoPlay) {
          video.play().catch((error) => {
            console.warn('Video autoplay failed:', error)
          })
        }
      }

      video.addEventListener('loadeddata', handleLoadedData)

      // Check if video is already loaded
      if (video.readyState >= 2) {
        setIsLoaded(true)
        if (autoPlay) {
          video.play().catch((error) => {
            console.warn('Video autoplay failed:', error)
          })
        }
      }

      return () => {
        video.removeEventListener('loadeddata', handleLoadedData)
      }
    }
  }, [autoPlay, videoUrl])

  if (!resource || typeof resource !== 'object' || !videoUrl) {
    return null
  }

  return (
    <video
      autoPlay={autoPlay}
      className={cn(
        'opacity-0 transition-opacity duration-1000',
        isLoaded && 'opacity-100',
        videoClassName,
      )}
      controls={false}
      preload="auto"
      loop={loop}
      muted
      onClick={onClick}
      playsInline
      ref={videoRef}
    >
      <source src={videoUrl} />
    </video>
  )
}
