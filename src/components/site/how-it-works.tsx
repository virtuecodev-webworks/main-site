import { VantraButton } from '@/components/ui/vantra-button'

const STEPS = [
  {
    number: '01',
    title: 'Tell us what you need',
    body: 'Share what your business does, what you want the site to achieve, and any examples you like. No technical jargon needed.',
  },
  {
    number: '02',
    title: 'Get a fixed quote in 2 days',
    body: 'We send back a clear written plan, one fixed price, and a launch date within two working days.',
  },
  {
    number: '03',
    title: 'We build it',
    body: 'You deal directly with our two-person studio and get private preview links as your site comes together.',
  },
  {
    number: '04',
    title: 'You own everything',
    body: 'We launch your site, show you how to update it yourself, and hand over 100% of the domain, files, and accounts.',
  },
] as const

export function HowItWorks() {
  return (
    <section id="how-it-works" className="padding-global padding-section border-t border-border">
      <div className="container-max">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="label-mono text-primary">
              ( &nbsp;&nbsp;&nbsp;How It Works&nbsp;&nbsp;&nbsp; )
            </span>
            <h2 className="heading-style-h2 mt-2">
              Four simple steps from idea to launch.
            </h2>
          </div>
          <VantraButton href="/contact#quote-form" variant="dark" hoverLabel="Get fixed quote">
            Get a quote
          </VantraButton>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="label-mono text-primary">{step.number}</span>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
