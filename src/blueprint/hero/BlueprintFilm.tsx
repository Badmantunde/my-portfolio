import { useEffect, useRef, useState } from 'react'
import { heroMedia } from '../../data/blueprint'
import { cn, REDUCED_MOTION } from '../lib/motion'

/** If the film has not started by then, the finished drawing is shown instead of an empty sheet. */
const START_TIMEOUT = 3500

/** The drawing plays once per visit; coming back to the homepage shows it finished. */
let played = false

export function hasPlayedIntro() {
  return played
}

function prefersStill() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
  return (
    played ||
    window.matchMedia(REDUCED_MOTION).matches ||
    Boolean(nav.connection?.saveData) ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2)
  )
}

/**
 * The name drawing itself, played once on load. Anything that stops it (reduced motion, data saver, blocked autoplay,
 * a slow or failed download, rotating the device) falls back to the last frame.
 */
export function BlueprintFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [finished, setFinished] = useState(hasPlayedIntro)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let active = true
    const finish = () => {
      if (!active) return
      played = true
      setFinished(true)
    }
    if (prefersStill()) {
      finish()
      return
    }

    const portrait = window.matchMedia('(orientation: portrait)')
    const timeout = window.setTimeout(finish, START_TIMEOUT)
    const onPlaying = () => window.clearTimeout(timeout)
    const onEnded = () => {
      played = true
    }
    video.addEventListener('playing', onPlaying)
    video.addEventListener('ended', onEnded)
    video.addEventListener('error', finish)
    portrait.addEventListener('change', finish)

    // Chosen on the client so only one cut is downloaded.
    video.muted = true
    video.src = portrait.matches ? heroMedia.portraitSrc : heroMedia.src
    video.play()?.catch(finish)

    return () => {
      active = false
      window.clearTimeout(timeout)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('ended', onEnded)
      video.removeEventListener('error', finish)
      portrait.removeEventListener('change', finish)
      video.removeAttribute('src')
      video.load()
    }
  }, [])

  const fill = 'absolute inset-0 h-full w-full object-contain'
  return (
    <>
      <picture>
        <source media="(orientation: portrait)" srcSet={heroMedia.portraitStartPoster} width={720} height={1280} />
        <img
          src={heroMedia.startPoster}
          alt=""
          className={fill}
          width={1600}
          height={900}
          // React 18 does not know fetchPriority yet; the lowercase attribute passes straight through.
          {...{ fetchpriority: 'high' }}
          decoding="async"
        />
      </picture>
      <video
        ref={videoRef}
        className={cn(fill, finished && 'invisible')}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
      />
      {finished && (
        <picture>
          <source media="(orientation: portrait)" srcSet={heroMedia.portraitFinalPoster} width={720} height={1280} />
          <img src={heroMedia.finalPoster} alt="" className={fill} width={1600} height={900} decoding="async" />
        </picture>
      )}
    </>
  )
}
