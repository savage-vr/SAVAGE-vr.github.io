'use client'

import { useEffect, useRef } from 'react'

const src = '/2nd-anniversary/teaser.mp4'
const poster = '/2nd-anniversary/poster.jpg'

// The teaser has no audio track, so muted autoplay loses nothing
export const TeaserVideo = () => {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    // Motion is opt-in on this site: with reduced motion the poster stays up
    // and the controls are there for whoever wants to play it
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Play only while on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.play().catch(() => {})
        else node.pause()
      },
      { threshold: 0.35 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className="aniv-video"
      src={src}
      poster={poster}
      width={1920}
      height={1080}
      preload="metadata"
      aria-label="SAVAGE 2周年 感謝ティザー映像(音声なし)"
      controls
      // Hide the download button and the right-click "Save video as…".
      // This only deters casual saving: the file is still public at its URL
      controlsList="nodownload"
      onContextMenu={event => event.preventDefault()}
      muted
      loop
      playsInline
    />
  )
}
