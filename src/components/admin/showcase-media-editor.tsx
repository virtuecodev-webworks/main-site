'use client'

import * as React from 'react'
import { Save } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { VirtueSpinner } from '@/components/brand/virtue-spinner'
import { MediaUploader } from '@/components/admin/media-uploader'
import { useRouter } from '@/i18n/navigation'
import { saveSiteShowcase } from '@/lib/actions/showcase'
import { IDLE_STATE } from '@/lib/actions/state'
import type { SiteShowcase } from '@/lib/showcase/read'

export function ShowcaseMediaEditor({ showcase }: { showcase: SiteShowcase }) {
  const router = useRouter()
  const [state, action, pending] = React.useActionState(saveSiteShowcase, IDLE_STATE)
  const handled = React.useRef<unknown>(null)

  React.useEffect(() => {
    if (handled.current === state || state.status === 'idle') return
    handled.current = state

    if (state.status === 'success') {
      toast.success('Homepage media saved.')
      router.refresh()
      return
    }

    if (state.status === 'error') {
      toast.error(
        state.message === 'unauthorised'
          ? 'You need admin access to save homepage media.'
          : state.message === 'not-configured'
            ? 'Supabase is not configured.'
            : 'Could not save homepage media. Make sure the latest database migration has been applied.',
      )
    }
  }, [state, router])

  return (
    <form action={action} className="surface flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold">Homepage Photos &amp; Redesign Slider</h2>
        <p className="text-sm text-muted-foreground">
          Upload your real studio photo and before/after redesign screenshots here. Leave any slot empty to keep the clean placeholder on the homepage.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <MediaUploader
          name="studioPhotoPath"
          label="About Section — Studio Photo"
          hint="Shown in the 'Who Builds Your Site' section on the homepage."
          folder="studio"
          maxFiles={1}
          initialPaths={showcase.studioPhotoPath ? [showcase.studioPhotoPath] : []}
        />

        <MediaUploader
          name="redesignBeforePath"
          label="Redesign Slider — Before"
          hint="Screenshot of the client's old website."
          folder="redesigns"
          maxFiles={1}
          initialPaths={showcase.redesignBeforePath ? [showcase.redesignBeforePath] : []}
        />

        <MediaUploader
          name="redesignAfterPath"
          label="Redesign Slider — After"
          hint="Screenshot of the redesigned website."
          folder="redesigns"
          maxFiles={1}
          initialPaths={showcase.redesignAfterPath ? [showcase.redesignAfterPath] : []}
        />
      </div>

      <div className="flex flex-col gap-2 max-w-xl">
        <Label htmlFor="showcase-redesign-caption">Redesign Slider Caption (optional)</Label>
        <Input
          id="showcase-redesign-caption"
          name="redesignCaption"
          defaultValue={showcase.redesignCaption ?? ''}
          maxLength={240}
          placeholder="e.g. Example Salon Lagos — rebuilt for mobile bookings"
        />
      </div>

      <div className="flex justify-end border-t border-border pt-4">
        <Button type="submit" variant="gold" disabled={pending}>
          {pending ? (
            <>
              <VirtueSpinner className="size-4" />
              Saving…
            </>
          ) : (
            <>
              <Save className="size-4" />
              Save Homepage Media
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
