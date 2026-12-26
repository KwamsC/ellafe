'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

export const INTRO_SESSION_KEY = 'ellafe:intro-played'

const WORDMARK_MS = 1600
const DISSOLVE_MS = 3600
const COMPLETE_MS = 4700
const PLAYBACK_WAIT_MS = 1800

type NetworkInformation = {
  effectiveType?: string
  saveData?: boolean
}

type CinematicIntroProps = {
  posterSrc?: string | null
  skipLabel?: string | null
  videoSrc: string
  videoType?: string | null
  wordmark?: string | null
}

const getConnection = (): NetworkInformation | undefined => {
  if (typeof navigator === 'undefined') return undefined
  return (navigator as Navigator & { connection?: NetworkInformation }).connection
}

const shouldSkipIntro = () => {
  try {
    if (document.documentElement.dataset.intro === 'skip') return true
    if (document.documentElement.dataset.intro === 'complete') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    if (getConnection()?.saveData) return true
    if (sessionStorage.getItem(INTRO_SESSION_KEY)) return true
  } catch {
    return false
  }

  return false
}

const shouldPreferPoster = () => {
  const connection = getConnection()
  const effectiveType = connection?.effectiveType || ''
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(effectiveType)
}

const markIntroComplete = () => {
  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, '1')
  } catch {
    // Ignore private-mode storage failures.
  }

  document.documentElement.dataset.intro = 'complete'
  document.documentElement.style.removeProperty('overflow')
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  posterSrc,
  skipLabel = 'Skip',
  videoSrc,
  videoType,
  wordmark,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(true)
  const [showWordmark, setShowWordmark] = useState(false)
  const [dissolving, setDissolving] = useState(false)
  const [playVideo, setPlayVideo] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  const finish = useCallback(() => {
    markIntroComplete()
    setVisible(false)
  }, [])

  const skip = useCallback(() => {
    setDissolving(true)
    window.setTimeout(finish, 420)
  }, [finish])

  useEffect(() => {
    if (shouldSkipIntro()) {
      setVisible(false)
      markIntroComplete()
      return
    }

    document.documentElement.dataset.intro = 'active'
    document.documentElement.style.overflow = 'hidden'

    const wordmarkTimer = window.setTimeout(() => setShowWordmark(true), WORDMARK_MS)
    const dissolveTimer = window.setTimeout(() => setDissolving(true), DISSOLVE_MS)
    const completeTimer = window.setTimeout(finish, COMPLETE_MS)

    if (!shouldPreferPoster()) {
      setPlayVideo(true)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip()
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(wordmarkTimer)
      window.clearTimeout(dissolveTimer)
      window.clearTimeout(completeTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.documentElement.style.removeProperty('overflow')
    }
  }, [finish, skip])

  useEffect(() => {
    if (!playVideo) return

    const video = videoRef.current
    if (!video) return

    let cancelled = false

    const stopVideo = () => {
      if (cancelled) return
      video.pause()
      setPlayVideo(false)
      setVideoReady(false)
    }

    const onPlaying = () => {
      if (!cancelled) setVideoReady(true)
    }

    video.addEventListener('playing', onPlaying)
    video.addEventListener('error', stopVideo)

    const playAttempt = video.play()
    if (playAttempt) {
      playAttempt.catch(() => {
        // Autoplay is blocked in Low Power Mode and some mobile browsers.
        stopVideo()
      })
    }

    const playbackWatchdog = window.setTimeout(() => {
      if (!cancelled && (video.paused || video.readyState < 2)) {
        stopVideo()
      }
    }, PLAYBACK_WAIT_MS)

    return () => {
      cancelled = true
      window.clearTimeout(playbackWatchdog)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('error', stopVideo)
      video.pause()
    }
  }, [playVideo])

  if (!visible) return null

  return (
    <div
      aria-label="ELLA'FÉ opening"
      className={`cinematic-intro fixed inset-0 z-50 overflow-hidden bg-night transition-opacity duration-700 ease-out ${
        dissolving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="dialog"
    >
      {posterSrc ? (
        // Native img so the opening still paints before JS and when video cannot play.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          fetchPriority="high"
          src={posterSrc}
        />
      ) : null}

      {playVideo ? (
        <video
          aria-hidden
          autoPlay
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
          muted
          playsInline
          poster={posterSrc || undefined}
          preload="auto"
          ref={videoRef}
        >
          <source src={videoSrc} type={videoType || 'video/mp4'} />
        </video>
      ) : null}

      <div className="absolute inset-0 bg-night/20" />

      {wordmark ? (
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
            showWordmark ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="font-display text-[28px] tracking-[0.42em] text-paper md:text-[40px]">
            {wordmark}
          </p>
        </div>
      ) : null}

      <button
        className="absolute right-5 bottom-6 inline-flex h-11 items-center px-1 font-sans text-xs tracking-[0.18em] text-paper/90 uppercase underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper md:right-8"
        onClick={skip}
        type="button"
      >
        {skipLabel || 'Skip'}
      </button>
    </div>
  )
}
