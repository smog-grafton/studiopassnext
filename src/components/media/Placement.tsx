'use client'

import Image, { getImageProps } from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { media, type Asset, type Placement as Slot } from '@/config/media'

type Props = {
  slot: Slot
  className?: string
  sizes?: string
  priority?: boolean
  children: ReactNode
}

export function Placement(props: Props) {
  const asset = media[props.slot]
  if (!asset) return props.children
  return <AssetFrame key={props.slot} {...props} asset={asset} />
}

function AssetFrame({
  asset,
  slot,
  className = '',
  sizes = '50vw',
  children,
  priority = slot === 'hero',
}: Props & { asset: Asset }) {
  const [failed, setFailed] = useState(false)
  if (failed) return children
  const { src, alt, mobile } = asset
  const error = () => setFailed(true)
  return (
    <div className={'asset ' + className}>
      {asset.type === 'video' ? (
        <Clip asset={asset} onError={error} />
      ) : (
        <picture>
          {mobile && (
            <source
              media="(max-width: 700px)"
              srcSet={
                getImageProps({ src: mobile, alt, sizes: '100vw', fill: true, quality: 85 }).props.srcSet
              }
              sizes="100vw"
            />
          )}
          <Image
            src={src}
            alt={alt}
            unoptimized={asset.direct}
            sizes={sizes}
            fill
            quality={priority ? 90 : 85}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={error}
          />
        </picture>
      )}
    </div>
  )
}

function Clip({ asset, onError }: { asset: Asset; onError: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const wantsPlay = useRef(asset.autoplay !== false)
  useEffect(() => {
    const el = video.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) wantsPlay.current = false
    let visible = false
    const sync = () => {
      if (visible && !document.hidden && wantsPlay.current) el.play().catch(() => setPlaying(false))
      else el.pause()
    }
    const reduce = () => {
      if (motion.matches) {
        wantsPlay.current = false
        el.pause()
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.25
        sync()
      },
      { threshold: [0, 0.25] },
    )
    observer.observe(el)
    motion.addEventListener('change', reduce)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', reduce)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return (
    <>
      <video
        ref={video}
        playsInline
        muted
        loop={asset.loop !== false}
        aria-label={asset.alt}
        poster={asset.poster}
        preload="none"
        onError={onError}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          wantsPlay.current = false
        }}
      >
        {asset.mobile && <source media="(max-width: 700px)" src={asset.mobile} />}
        <source src={asset.src} onError={onError} />
      </video>
      <button
        className="clip-toggle"
        aria-label={playing ? 'Pause video' : 'Play video'}
        onClick={() => {
          wantsPlay.current = !playing
          if (playing) video.current?.pause()
          else video.current?.play().catch(onError)
        }}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  )
}
