'use client'

import * as React from 'react'
import Image from 'next/image'
import { ArrowLeftRight } from 'lucide-react'
import { VantraButton } from '@/components/ui/vantra-button'

export interface BeforeAfterSliderProps {
  beforeSrc?: string | null
  afterSrc?: string | null
  beforeAlt?: string
  afterAlt?: string
  beforeLabel?: string
  afterLabel?: string
  caption?: string
}

/**
 * Interactive Before/After redesign comparison slider.
 *
 * When real before/after screenshots are not yet supplied, renders an honest
 * empty-state placeholder without fabricated examples.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Website before redesign',
  afterAlt = 'Website after redesign',
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = React.useState(50)
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const hasRealImages = Boolean(beforeSrc && afterSrc)

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, Math.round(pct))))
  }

  return (
    <section id="redesign" className="padding-global padding-section border-t border-border">
      <div className="container-max">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="label-mono text-primary">
              ( &nbsp;&nbsp;&nbsp;Website Redesigns&nbsp;&nbsp;&nbsp; )
            </span>
            <h2 className="heading-style-h2 mt-2">
              Before &amp; After Redesigns.
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Already have a website that looks dated or loads slowly on phones? We rebuild it to look sharp, load fast, and bring in more inquiries.
            </p>
          </div>
          <VantraButton href="/contact?service=redesign#quote-form" variant="dark" hoverLabel="Fix my site">
            Get a quote
          </VantraButton>
        </div>

        <div className="mt-10">
          {hasRealImages && beforeSrc && afterSrc ? (
            <div className="space-y-3">
              <div
                ref={containerRef}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId)
                  updateFromClientX(e.clientX)
                }}
                onPointerMove={(e) => {
                  if (e.buttons === 1) updateFromClientX(e.clientX)
                }}
                className="relative aspect-[16/9] w-full cursor-ew-resize overflow-hidden rounded-2xl border border-border bg-card select-none"
              >
                <Image
                  src={afterSrc}
                  alt={afterAlt}
                  fill
                  sizes="100vw"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <Image
                    src={beforeSrc}
                    alt={beforeAlt}
                    fill
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                </div>

                {/* Labels */}
                <span className="absolute top-4 start-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground shadow-xs">
                  {beforeLabel}
                </span>
                <span className="absolute top-4 end-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground shadow-xs">
                  {afterLabel}
                </span>

                {/* Divider & Handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary shadow-sm"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background text-foreground shadow-md">
                    <ArrowLeftRight className="size-4" />
                  </div>
                </div>

                {/* Accessible Range Input */}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  aria-label="Comparison slider between before and after screenshots"
                  className="sr-only"
                />
              </div>
              {caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
            </div>
          ) : (
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-dashed border-border bg-card md:grid-cols-2">
              <div className="flex min-h-[220px] flex-col items-center justify-center border-b border-dashed border-border p-8 text-center md:border-e md:border-b-0">
                <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                  Before
                </span>
                <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                  Before screenshot placeholder — real client redesign examples will be added here.
                </p>
              </div>
              <div className="flex min-h-[220px] flex-col items-center justify-center p-8 text-center">
                <span className="rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-semibold text-foreground">
                  After
                </span>
                <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                  After screenshot placeholder — drag-to-compare slider activates automatically once screenshots are supplied.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
