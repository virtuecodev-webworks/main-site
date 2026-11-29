import 'server-only'

import { unstable_cache } from 'next/cache'
import { createSupabasePublicClient } from '@/lib/supabase/admin'
import { publicMediaUrl } from '@/lib/supabase/env'

export const SHOWCASE_TAG = 'site-showcase'

export interface SiteShowcase {
  studioPhotoPath: string | null
  studioPhotoUrl: string | null
  redesignBeforePath: string | null
  redesignBeforeUrl: string | null
  redesignAfterPath: string | null
  redesignAfterUrl: string | null
  redesignCaption: string | null
}

interface SiteShowcaseRow {
  studio_photo_path: string | null
  redesign_before_path: string | null
  redesign_after_path: string | null
  redesign_caption: string | null
}

export const DEFAULT_SHOWCASE: SiteShowcase = {
  studioPhotoPath: null,
  studioPhotoUrl: null,
  redesignBeforePath: null,
  redesignBeforeUrl: null,
  redesignAfterPath: null,
  redesignAfterUrl: null,
  redesignCaption: null,
}

async function fetchShowcase(): Promise<SiteShowcase> {
  const supabase = createSupabasePublicClient()
  if (!supabase) return DEFAULT_SHOWCASE

  const { data, error } = await supabase
    .from('site_showcase')
    .select('studio_photo_path, redesign_before_path, redesign_after_path, redesign_caption')
    .maybeSingle<SiteShowcaseRow>()

  if (error) {
    console.warn('[showcase] site_showcase read failed:', error.message)
    return DEFAULT_SHOWCASE
  }

  if (!data) return DEFAULT_SHOWCASE

  return {
    studioPhotoPath: data.studio_photo_path,
    studioPhotoUrl: publicMediaUrl(data.studio_photo_path),
    redesignBeforePath: data.redesign_before_path,
    redesignBeforeUrl: publicMediaUrl(data.redesign_before_path),
    redesignAfterPath: data.redesign_after_path,
    redesignAfterUrl: publicMediaUrl(data.redesign_after_path),
    redesignCaption: data.redesign_caption,
  }
}

export const getSiteShowcase = unstable_cache(fetchShowcase, ['site-showcase'], {
  revalidate: 3600,
  tags: [SHOWCASE_TAG],
})
