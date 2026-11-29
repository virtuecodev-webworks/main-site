const STACK_ITEMS = [
  {
    label: 'Frontend',
    value: 'Next.js, React, TypeScript & Tailwind CSS',
  },
  {
    label: 'Database & Auth',
    value: 'Supabase PostgreSQL with Row-Level Security (RLS)',
  },
  {
    label: 'Payments',
    value: 'Stripe & Flutterwave with verified webhooks',
  },
  {
    label: 'Hosting & Speed',
    value: 'Vercel Edge Network, optimized images & clean HTML',
  },
] as const

export function UnderTheHood() {
  return (
    <section
      id="under-the-hood"
      className="padding-global border-t border-border bg-card/30 py-14 sm:py-16"
    >
      <div className="container-max">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <span className="label-mono text-primary">
              ( &nbsp;&nbsp;&nbsp;Under the hood&nbsp;&nbsp;&nbsp; )
            </span>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-foreground">
              For those who like to know the tech.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              You don&apos;t need to know any of this to work with us — it&apos;s simply what powers our custom builds behind the scenes.
            </p>
          </div>

          <dl className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {STACK_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-card px-4 py-3.5"
              >
                <dt className="label-mono-xs text-primary">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
