'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import { Globe2 } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { VantraButton } from '@/components/ui/vantra-button'

const HeroBlueprintStage = dynamic(
  () => import('./hero-blueprint').then((m) => m.HeroBlueprintStage),
  { ssr: false },
)

const HERO_PHRASES = [
  'to bring you more calls.',
  'to get more bookings.',
  'to load fast on phones.',
  'for you to own 100%.',
]

export function Hero() {
  const t = useTranslations('Home.hero')
  const locale = useLocale()

  const sectionRef = React.useRef<HTMLElement>(null)
  const copyRef = React.useRef<HTMLDivElement>(null)
  const [phraseIdx, setPhraseIdx] = React.useState(0)
  const [mountStage, setMountStage] = React.useState(false)

  // Measure copy bottom for mobile phone placement
  React.useEffect(() => {
    const section = sectionRef.current
    const copy = copyRef.current
    if (!section || !copy) return

    const measure = () => {
      const bottom = copy.getBoundingClientRect().bottom - section.getBoundingClientRect().top
      section.style.setProperty('--gr-copy-bottom', `${Math.round(bottom)}px`)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(copy)
    observer.observe(section)
    measure()
    return () => observer.disconnect()
  }, [])

  // Defer the heavy blueprint SVG + phone stage until after first paint
  React.useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setMountStage(true), { timeout: 300 })
      return () => win.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(() => setMountStage(true), 80)
    return () => window.clearTimeout(timer)
  }, [])

  // Rotate hero phrases (respecting prefers-reduced-motion)
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const phraseTimer = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % HERO_PHRASES.length)
    }, 3200)
    return () => {
      window.clearInterval(phraseTimer)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="gr-title"
      className="gr-panel relative isolate overflow-hidden border-b border-[var(--gr-line)]"
    >
      {/* Deferred Interactive Architectural Blueprint Stage */}
      {mountStage ? <HeroBlueprintStage copyRef={copyRef} /> : null}

      {/* Left Copy Column — renders immediately in SSR HTML for instant LCP */}
      <div className="gr-frame gr-layout pointer-events-none relative">
        <div className="gr-inset w-full">
          <div ref={copyRef} className="gr-container">
            <div className="gr-copy pointer-events-auto relative z-10 flex flex-col items-start">
              {/* Studio Status Pill */}
              <p className="gr-ticker flex items-center gap-2.5 rounded-[12px] py-1.5 pe-3.5 ps-1.5 text-[12.5px]">
                <span className="gr-ticker-tag flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[10px] font-bold tracking-[0.12em]">
                  <span aria-hidden="true" className="gr-live-dot" />
                  OPEN
                </span>
                <span className="text-[var(--gr-ink)]/80">
                  <span className="text-[var(--gr-ink)] font-semibold">
                    {t('available')}
                  </span>
                  <span className="hidden sm:inline"> · Fixed-price remote web studio · Worldwide</span>
                </span>
              </p>

              {/* 2-Line Editorial Headline */}
              <h1 id="gr-title" className="gr-title font-display mt-5 font-semibold text-[var(--gr-ink)]">
                {locale === 'en' ? (
                  <>
                    <span className="block pb-[0.06em]">Websites designed</span>
                    <span className="sr-only">{t('title')}</span>
                    <span
                      aria-hidden="true"
                      className="gr-title-line text-[var(--gr-accent)] block min-h-[1em] pb-[0.08em] transition-opacity duration-300"
                    >
                      {HERO_PHRASES[phraseIdx]}
                    </span>
                  </>
                ) : (
                  <span className="block">{t('title')}</span>
                )}
              </h1>

              <p className="text-[var(--gr-ink)]/75 mt-4 max-w-[30rem] text-[15.5px] leading-[1.6] sm:text-[17px]">
                {t('subtitle')}
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex w-full flex-wrap items-center gap-3 sm:w-auto">
                <VantraButton href="/contact#quote-form" variant="dark" hoverLabel="Get fixed quote">
                  {t('primaryCta')}
                </VantraButton>

                <Link href="/portfolio" className="gr-ghost gr-focus group">
                  <Globe2 aria-hidden="true" className="size-[17px]" />
                  <span>{t('secondaryCta')}</span>
                </Link>
              </div>

              {/* Verifiable Studio Commitments Strip */}
              <dl className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[12.5px] sm:flex-nowrap md:gap-x-5">
                <div className="leading-tight whitespace-nowrap">
                  <dt className="text-[var(--gr-ink)] font-bold">Written Quotes</dt>
                  <dd className="text-[var(--gr-ink)]/65 text-[11.5px]">Fixed scope from $150</dd>
                </div>

                <span aria-hidden="true" className="bg-[var(--gr-ink)]/12 hidden h-7 w-px sm:block shrink-0" />

                <div className="leading-tight whitespace-nowrap">
                  <dt className="text-[var(--gr-ink)] font-bold">100% Ownership</dt>
                  <dd className="text-[var(--gr-ink)]/65 text-[11.5px]">Code, domain &amp; accounts</dd>
                </div>

                <span aria-hidden="true" className="bg-[var(--gr-ink)]/12 hidden h-7 w-px sm:block shrink-0" />

                <div className="hidden leading-tight whitespace-nowrap sm:block">
                  <dt className="text-[var(--gr-ink)] font-bold">30-Day Support</dt>
                  <dd className="text-[var(--gr-ink)]/65 text-[11.5px]">Post-launch warranty included</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
