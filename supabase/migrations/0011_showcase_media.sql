-- =============================================================================
--  Virtue & Co. Webworks — Homepage Showcase Media & Case Study Breakdown Fields
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
--  Site showcase (singleton row for homepage Studio Photo & Before/After Slider)
-- -----------------------------------------------------------------------------
create table if not exists public.site_showcase (
  id                   boolean primary key default true,
  studio_photo_path    text,
  redesign_before_path text,
  redesign_after_path  text,
  redesign_caption     text,
  updated_at           timestamptz not null default now(),
  updated_by           uuid references auth.users (id) on delete set null,

  constraint site_showcase_singleton check (id)
);

insert into public.site_showcase (id) values (true)
on conflict (id) do nothing;

drop trigger if exists site_showcase_set_updated_at on public.site_showcase;
create trigger site_showcase_set_updated_at
  before update on public.site_showcase
  for each row execute function public.set_updated_at();

alter table public.site_showcase enable row level security;

drop policy if exists "Site showcase is public" on public.site_showcase;
create policy "Site showcase is public"
  on public.site_showcase for select
  using (true);

drop policy if exists "Admins manage the site showcase" on public.site_showcase;
create policy "Admins manage the site showcase"
  on public.site_showcase for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select on public.site_showcase to anon, authenticated;
grant insert, update, delete on public.site_showcase to authenticated;
grant all on public.site_showcase to service_role;

-- -----------------------------------------------------------------------------
--  Case study breakdown fields on projects
-- -----------------------------------------------------------------------------
alter table public.projects
  add column if not exists before_image_path text,
  add column if not exists problem           text,
  add column if not exists what_changed      text,
  add column if not exists result            text;

commit;
