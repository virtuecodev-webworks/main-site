import Image from 'next/image'

export interface CaseStudyLayoutProps {
  problem: string
  whatChanged: string | string[]
  beforeImage?: { src: string; alt: string } | null
  afterImage?: { src: string; alt: string } | null
  /** Only displayed when a verified real client result is supplied. */
  result?: string | null
}

/**
 * Reusable case study breakdown: Problem, Before/After screenshots, What changed,
 * and Result (rendered only when a real result is provided).
 */
export function CaseStudyLayout({
  problem,
  whatChanged,
  beforeImage,
  afterImage,
  result,
}: CaseStudyLayoutProps) {
  const changes = Array.isArray(whatChanged) ? whatChanged : [whatChanged]

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <span className="label-mono-xs text-primary">The problem</span>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {problem}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <span className="label-mono-xs text-primary">What changed</span>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {changes.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Before & After Screenshots */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border px-4 py-2.5 text-xs font-semibold text-muted-foreground">
            Before
          </div>
          {beforeImage?.src ? (
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={beforeImage.src}
                alt={beforeImage.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="grid aspect-[16/10] w-full place-items-center p-6 text-center text-xs text-muted-foreground">
              Before screenshot not yet added.
            </div>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border px-4 py-2.5 text-xs font-semibold text-foreground">
            After
          </div>
          {afterImage?.src ? (
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={afterImage.src}
                alt={afterImage.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="grid aspect-[16/10] w-full place-items-center p-6 text-center text-xs text-muted-foreground">
              After screenshot not yet added.
            </div>
          )}
        </div>
      </div>

      {/* Result — rendered ONLY when a real result is supplied */}
      {result && result.trim().length > 0 ? (
        <div className="rounded-2xl border border-primary/40 bg-primary/10 p-6">
          <span className="label-mono-xs text-primary">The result</span>
          <p className="mt-2 text-base font-medium leading-relaxed text-foreground">{result}</p>
        </div>
      ) : null}
    </div>
  )
}
