'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'

const ScrollProgressBar = dynamic(
  () => import('./scroll-progress-bar').then((m) => m.ScrollProgressBar),
  { ssr: false },
)

/**
 * Vantra Studio Scroll Progress & Anchor Smooth-Scroll Controller.
 *
 * Preserves 100% native OS/browser scroll responsiveness while deferring the
 * Framer Motion scroll progress hairline until after first paint.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgressBar />
      {children}
    </>
  )
}
