'use client'

import * as React from 'react'
import { CheckCircle2, Clock, Code2, Globe2, ShieldCheck, Users } from 'lucide-react'

const STUDIO_STANDARDS = [
  {
    icon: Users,
    value: '2 People',
    label: 'Direct Access',
    caption: 'Direct access. No middlemen, no handoffs.',
  },
  {
    icon: ShieldCheck,
    value: '100%',
    label: 'Full Ownership',
    caption: 'Domain, website files, and accounts belong to you',
  },
  {
    icon: Code2,
    value: 'Mobile-First',
    label: 'Fast on Phones',
    caption: 'Built to load fast on everyday mobile data',
  },
  {
    icon: Globe2,
    value: '4 Currencies',
    label: 'Global Payments',
    caption: 'Pay in USD, GBP, EUR, or NGN',
  },
]

const DELIVERY_CONDITIONS = [
  {
    title: 'Fixed-Scope Pricing',
    body: 'Every project begins with a written plan and fixed price before work starts. Extras outside the agreed plan are quoted first and only start with your approval.',
    tag: 'Written quote upfront',
  },
  {
    title: 'Built for Speed & Clarity',
    body: 'We build every page to load fast on phones and be easy for any customer to read and contact you.',
    tag: 'Tested before launch',
  },
  {
    title: 'Timeline & 30-Day Support',
    body: 'Delivery timelines start once scope, deposit, and your business details are received. Every launch includes 30 days of free bug-fix support.',
    tag: '30-day warranty',
  },
]

export function SocialProofStrip() {
  return (
    <section className="padding-global padding-section border-t border-border bg-card/40">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="label-mono text-primary">
              ( &nbsp;&nbsp;&nbsp;How We Work With You&nbsp;&nbsp;&nbsp; )
            </span>
            <h2 className="heading-style-h2 mt-2">
              Clear pricing, direct access, and a site you own.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 self-start md:self-auto">
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            <span>Fixed-price delivery · Direct access</span>
          </div>
        </div>

        {/* 4 Studio Standards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {STUDIO_STANDARDS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <Clock className="size-3.5 text-muted-foreground/50" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold text-foreground mt-1">{item.label}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{item.caption}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* 3 Transparent Delivery Conditions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DELIVERY_CONDITIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <span className="label-mono-xs text-primary">{item.tag}</span>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
