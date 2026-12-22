'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

export const INTRO_SESSION_KEY = 'ellafe:intro-played'

const WORDMARK_MS = 1600
const DISSOLVE_MS = 3600
const COMPLETE_MS = 4700

type CinematicIntroProps = {
  posterSrc?: string | null
  skipLabel?: string | null
  videoSrc: string
  videoType?: string | null
  wordmark?: string | null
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

  const finish = useCallback(() => {
    markIntroComplete()
    setVisible(false)
  }, [])

  const skip = useCallback(() => {
    setDissolving(true)
    window.setTimeout(finish, 420)
  }, [finish])

  useEffect(() => {
    const introState = document.documentElement.dataset.intro
    if (introState === 'skip' || introState === 'complete') {
      setVisible(false)
      markIntroComplete()
      return
    }

    document.documentElement.dataset.intro = 'active'
    document.documentElement.style.overflow = 'hidden'

    const wordmarkTimer = window.setTimeout(() => setShowWordmark(true), WORDMARK_MS)
    const dissolveTimer = window.setTimeout(() => setDissolving(true), DISSOLVE_MS)
    const completeTimer = window.setTimeout(finish, COMPLETE_MS)

    const video = videoRef.current
    if (video) {
      video.play().catch(() => {
        // Autoplay can fail; the poster still carries the opening.
      })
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

  if (!visible) return null

  return (
    <div
      aria-label="ELLA'FÉ opening"
      className={`cinematic-intro fixed inset-0 z-50 overflow-hidden bg-night transition-opacity duration-700 ease-out ${
        dissolving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="dialog"
    >
      <video
        aria-hidden
        autoPlay
        className="absolute inset-0 h-full w-full object-cover"
        muted
        playsInline
        poster={posterSrc || undefined}
        preload="auto"
        ref={videoRef}
      >
        <source src={videoSrc} type={videoType || undefined} />
      </video>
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
