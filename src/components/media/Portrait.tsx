'use client'

import Image from 'next/image'
import { useState } from 'react'

export function Portrait({ src, name, size }: { src: string; name: string; size: number }) {
  const [failed, fail] = useState(false)
  if (failed)
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size }}
        className="avatar grid shrink-0 place-items-center bg-blue-800 text-white"
      >
        {name.charAt(0)}
      </span>
    )
  return (
    <Image className="avatar" alt="" src={src} width={size} height={size} onError={() => fail(true)} />
  )
}
