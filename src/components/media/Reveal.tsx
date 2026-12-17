'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current!
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver)
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('revealed')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref}>{children}</div>
}
