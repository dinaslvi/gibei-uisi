-- Admin dashboard scope sempit (RECONCILED DRAFT — JANGAN apply tanpa review + target terisolasi).
-- Scope approved v2: satu admin aktif; draft→published; no review queue; no service-role klien.
-- Section keempat = Foto & Dokumentasi Kegiatan GIBEI -> `documentation`, BUKAN `events`.
-- Tidak ada Kegiatan & Seminar Mendatang / event / registration. Reversible manual.
-- Catatan rekonsiliasi: `tasks/spec-admin-dashboard.md`, `tasks/plan-admin-dashboard-v2.md`.

begin;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- At most one active admin for the approved one-admin scope.
create unique index if not exists admins_one_active
  on public.admins ((1))
  where is_active;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins a where a.user_id = auth.uid() and a.is_active); $$;

drop policy if exists admins_select_admin on public.admins;
create policy admins_select_admin on public.admins for select using (public.is_admin());
-- admins mutation hanya server-side verified + SQL bootstrap, bukan client; no service-role.

create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('image','pdf','slide','document')),
  storage_path text not null,
  bucket text not null,
  mime text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  width integer, height integer,
  alt text not null default '',
  caption text, title text,
  is_public boolean not null default false,
  owner_admin_id uuid references public.admins (user_id),
  created_at timestamptz not null default now()
);
alter table public.assets enable row level security;
drop policy if exists assets_select_public on public.assets;
drop policy if exists assets_all_admin on public.assets;
create policy assets_all_admin on public.assets for all using (public.is_admin()) with check (public.is_admin());

create table if not exists public.divisions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) > 0),
  description text not null default '',
  icon text not null default '',
  highlight boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.divisions enable row level security;
drop policy if exists divisions_select_public on public.divisions;
create policy divisions_select_public on public.divisions for select using (status = 'published');
drop policy if exists divisions_all_admin on public.divisions;
create policy divisions_all_admin on public.divisions for all using (public.is_admin()) with check (public.is_admin());
create index if not exists divisions_pub_sort on public.divisions (status, sort_order);

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  role text not null default '',
  photo_asset_id uuid references public.assets (id) on delete set null,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.members enable row level security;
drop policy if exists members_select_public on public.members;
create policy members_select_public on public.members for select using (status = 'published');
drop policy if exists members_all_admin on public.members;
create policy members_all_admin on public.members for all using (public.is_admin()) with check (public.is_admin());
create index if not exists members_pub_sort on public.members (status, sort_order);

create table if not exists public.research (
  id uuid primary key default gen_random_uuid(),
  category text not null default '',
  date date not null,
  title text not null check (length(trim(title)) > 0),
  description text not null default '',
  author text not null default '',
  action_label text not null default '',
  link_url text check (link_url is null or link_url ~* '^https://[^[:space:]]+$'),
  file_asset_id uuid references public.assets (id) on delete set null,
  cover_asset_id uuid references public.assets (id) on delete set null,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.research enable row level security;
drop policy if exists research_select_public on public.research;
create policy research_select_public on public.research for select using (status = 'published');
drop policy if exists research_all_admin on public.research;
create policy research_all_admin on public.research for all using (public.is_admin()) with check (public.is_admin());
create index if not exists research_pub_sort on public.research (status, sort_order);

-- Foto & Dokumentasi Kegiatan GIBEI. Section title/layout statis di kode. Tidak ada events.
create table if not exists public.documentation (
  id uuid primary key default gen_random_uuid(),
  image_asset_id uuid references public.assets (id) on delete set null,
  image_path text,                         -- static fallback `/images/...` atau URL aman; upload baru lewat assets
  alt text not null default '',            -- wajib untuk gambar; kosong hanya kalau dekoratif
  caption text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (image_asset_id is not null or image_path is not null)
);
alter table public.documentation enable row level security;
drop policy if exists documentation_select_public on public.documentation;
create policy documentation_select_public on public.documentation for select using (status = 'published');
drop policy if exists documentation_all_admin on public.documentation;
create policy documentation_all_admin on public.documentation for all using (public.is_admin()) with check (public.is_admin());
create index if not exists documentation_pub_sort on public.documentation (status, sort_order);

drop policy if exists assets_select_public on public.assets;
create policy assets_select_public on public.assets for select using (
  is_public = true
  and (
    exists (
      select 1 from public.members m
      where m.status = 'published' and m.photo_asset_id = assets.id
    )
    or exists (
      select 1 from public.research r
      where r.status = 'published'
        and (r.file_asset_id = assets.id or r.cover_asset_id = assets.id)
    )
    or exists (
      select 1 from public.documentation d
      where d.status = 'published' and d.image_asset_id = assets.id
    )
  )
);

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;

drop trigger if exists divisions_set_updated_at on public.divisions;
create trigger divisions_set_updated_at
  before update on public.divisions
  for each row execute function public.set_updated_at();

drop trigger if exists members_set_updated_at on public.members;
create trigger members_set_updated_at
  before update on public.members
  for each row execute function public.set_updated_at();

drop trigger if exists research_set_updated_at on public.research;
create trigger research_set_updated_at
  before update on public.research
  for each row execute function public.set_updated_at();

drop trigger if exists documentation_set_updated_at on public.documentation;
create trigger documentation_set_updated_at
  before update on public.documentation
  for each row execute function public.set_updated_at();

commit;

-- Keamanan (manual): 1 admin auth + insert admins via verified server/SQL; no password repo; storage bucket baru + RLS;
-- upload validasi; safe delete referensi; tidak ada service-role klien; mutasi server-side + RLS.
-- Rollback: drop triggers + documentation + research + members + divisions + assets + admins; drop functions is_admin + set_updated_at.
