import Image from 'next/image'
import { VirtueMark } from '@/components/brand/virtue-mark'
import { VantraButton } from '@/components/ui/vantra-button'

export function AboutStudio({ studioPhotoUrl }: { studioPhotoUrl?: string | null }) {
  return (
    <section id="about" className="padding-global padding-section border-t border-border">
      <div className="container-max">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Studio Photo or Logo Placeholder */}
          <div className="lg:col-span-5">
            {studioPhotoUrl ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card">
                <Image
                  src={studioPhotoUrl}
                  alt="Virtue & Co. Webworks — two-person web studio"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                  <VirtueMark className="size-8" animate={false} />
                </div>
                <div className="space-y-1">
                  <p className="font-display text-sm font-semibold text-foreground">
                    Virtue &amp; Co. Webworks
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Studio photo placeholder — upload in Admin → Design
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Honest Two-Person Studio Description */}
          <div className="lg:col-span-7">
            <span className="label-mono text-primary">
              ( &nbsp;&nbsp;&nbsp;Who Builds Your Site&nbsp;&nbsp;&nbsp; )
            </span>
            <h2 className="heading-style-h2 mt-2">
              A small two-person studio in Lagos.
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Virtue &amp; Co. Webworks is a two-person studio based in Lagos. One of us designs and
              builds your site, the other looks after getting your project started and keeping you
              updated. We keep the team small on purpose, so every project gets real attention.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <VantraButton href="/contact#quote-form" variant="dark" hoverLabel="Get fixed quote">
                Get a quote
              </VantraButton>
              <VantraButton href="/about" variant="ghost">
                More about us
              </VantraButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
