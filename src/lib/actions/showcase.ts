'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { createSupabaseAdminClient } from '@/lib/supabase/admin'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { resolveAdminSession } from '@/lib/supabase/auth'
import { SHOWCASE_TAG } from '@/lib/showcase/read'
import type { ActionState } from './state'

async function writeClient() {
  const sessionClient = await createSupabaseServerClient()
  if (sessionClient && (await resolveAdminSession())) return sessionClient
  return createSupabaseAdminClient()
}

function cleanPath(value: FormDataEntryValue | null): string | null {
  const str = String(value ?? '').trim()
  if (!str || str.length > 400) return null
  return str
}

export async function saveSiteShowcase(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await resolveAdminSession()
  if (!session) return { status: 'error', message: 'unauthorised' }

  const supabase = await writeClient()
  if (!supabase) return { status: 'error', message: 'not-configured' }

  const studioPhotoPath = cleanPath(formData.get('studioPhotoPath'))
  const redesignBeforePath = cleanPath(formData.get('redesignBeforePath'))
  const redesignAfterPath = cleanPath(formData.get('redesignAfterPath'))
  const captionRaw = String(formData.get('redesignCaption') ?? '').trim()
  const redesignCaption = captionRaw ? captionRaw.slice(0, 240) : null

  const { error } = await supabase
    .from('site_showcase')
    .upsert(
      {
        id: true,
        studio_photo_path: studioPhotoPath,
        redesign_before_path: redesignBeforePath,
        redesign_after_path: redesignAfterPath,
        redesign_caption: redesignCaption,
      },
      { onConflict: 'id' },
    )

  if (error) {
    console.error('[showcase] save failed:', error.message)
    return { status: 'error', message: 'save-failed' }
  }

  revalidateTag(SHOWCASE_TAG, 'max')
  revalidatePath('/', 'layout')
  return { status: 'success' }
}
