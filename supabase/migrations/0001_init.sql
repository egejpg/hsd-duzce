-- =====================================================================
-- HSD Düzce — Veritabanı şeması
-- Supabase Dashboard > SQL Editor'e yapıştırıp çalıştırın.
-- =====================================================================

-- ---------- Tipler ----------
create type public.user_role as enum ('admin', 'member');
create type public.stage_status as enum ('not_started', 'in_progress', 'passed', 'failed');

-- ---------- Ortak: updated_at tetikleyicisi ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- Profiller ----------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '',
  email       text,
  role        public.user_role not null default 'member',
  created_at  timestamptz not null default now()
);

-- Yeni kayıt olan her kullanıcı için otomatik profil
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Takımlar ----------
create table public.teams (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          text not null,
  category      text not null,
  summary       text not null default '',
  description   text not null default '',
  logo_url      text,
  photo_url     text,          -- takım fotoğrafı (kartlarda ve takım sayfasında)
  season        text not null default to_char(now(), 'YYYY'),
  advisor       text,
  is_published  boolean not null default true,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger teams_updated_at before update on public.teams
  for each row execute function public.set_updated_at();

-- Takım kadrosu (herkese açık liste)
create table public.team_members (
  id            uuid primary key default gen_random_uuid(),
  team_id       uuid not null references public.teams (id) on delete cascade,
  full_name     text not null,
  role          text not null default 'Üye',
  linkedin_url  text,
  sort_order    int not null default 0
);

-- Durum takibini kimin görebileceği (hesap <-> takım)
create table public.team_access (
  team_id     uuid not null references public.teams (id) on delete cascade,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  is_captain  boolean not null default false,
  created_at  timestamptz not null default now(),
  primary key (team_id, user_id)
);

-- Yarışma aşamaları (takım bazında esnek)
create table public.team_stages (
  id          uuid primary key default gen_random_uuid(),
  team_id     uuid not null references public.teams (id) on delete cascade,
  title       text not null,
  sort_order  int not null default 0,
  status      public.stage_status not null default 'not_started',
  due_date    date,
  note        text,
  updated_at  timestamptz not null default now()
);
create trigger team_stages_updated_at before update on public.team_stages
  for each row execute function public.set_updated_at();

-- ---------- Etkinlikler ----------
create table public.events (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique,
  title             text not null,
  category          text not null default 'Etkinlik',
  summary           text not null default '',
  description       text not null default '',
  starts_at         timestamptz not null,
  ends_at           timestamptz,
  location          text not null default '',
  cover_url         text,
  registration_url  text,
  is_featured       boolean not null default false,
  is_published      boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create trigger events_updated_at before update on public.events
  for each row execute function public.set_updated_at();

-- ---------- Yönetim ekibi ----------
create table public.board_members (
  id            uuid primary key default gen_random_uuid(),
  full_name     text not null,
  title         text not null,
  photo_url     text,
  linkedin_url  text,
  sort_order    int not null default 0
);

-- ---------- Rakamlarla HSD ----------
create table public.site_stats (
  id          uuid primary key default gen_random_uuid(),
  label       text not null,
  value       int not null default 0,
  suffix      text not null default '+',
  sort_order  int not null default 0
);

-- =====================================================================
-- Yetki yardımcıları (security definer: RLS döngüsünü önler)
-- =====================================================================
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.has_team_access(p_team uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin() or exists (
    select 1 from public.team_access where team_id = p_team and user_id = auth.uid()
  );
$$;

create or replace function public.is_team_captain(p_team uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin() or exists (
    select 1 from public.team_access
    where team_id = p_team and user_id = auth.uid() and is_captain
  );
$$;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.profiles      enable row level security;
alter table public.teams         enable row level security;
alter table public.team_members  enable row level security;
alter table public.team_access   enable row level security;
alter table public.team_stages   enable row level security;
alter table public.events        enable row level security;
alter table public.board_members enable row level security;
alter table public.site_stats    enable row level security;

-- Profiller: kişi kendini, admin herkesi görür. Sadece admin değiştirir.
create policy "profiles_select" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
create policy "profiles_admin_update" on public.profiles for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "profiles_admin_delete" on public.profiles for delete to authenticated
  using (public.is_admin());

-- Herkese açık içerik: yayındakiler herkese, tamamı admine
create policy "teams_public_read" on public.teams for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "teams_admin_write" on public.teams for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "team_members_public_read" on public.team_members for select to anon, authenticated
  using (true);
create policy "team_members_admin_write" on public.team_members for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "events_public_read" on public.events for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "events_admin_write" on public.events for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "board_public_read" on public.board_members for select to anon, authenticated
  using (true);
create policy "board_admin_write" on public.board_members for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "stats_public_read" on public.site_stats for select to anon, authenticated
  using (true);
create policy "stats_admin_write" on public.site_stats for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Takım erişimi: kişi kendi kayıtlarını görür, admin yönetir
create policy "team_access_select" on public.team_access for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "team_access_admin_write" on public.team_access for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Aşamalar: YALNIZCA takım üyeleri + admin görür; kaptan ve admin günceller
create policy "stages_select" on public.team_stages for select to authenticated
  using (public.has_team_access(team_id));
create policy "stages_captain_update" on public.team_stages for update to authenticated
  using (public.is_team_captain(team_id)) with check (public.is_team_captain(team_id));
create policy "stages_admin_insert" on public.team_stages for insert to authenticated
  with check (public.is_admin());
create policy "stages_admin_delete" on public.team_stages for delete to authenticated
  using (public.is_admin());

-- Tablo yetkileri (RLS yukarıdaki kurallarla süzer)
grant usage on schema public to anon, authenticated;
grant select on public.teams, public.team_members, public.events,
  public.board_members, public.site_stats to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on function public.is_admin(), public.has_team_access(uuid),
  public.is_team_captain(uuid) to anon, authenticated;

-- =====================================================================
-- Görsel deposu (Storage): herkes okur, sadece admin yükler
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "media_public_read" on storage.objects for select to anon, authenticated
  using (bucket_id = 'media');
create policy "media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());
create policy "media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());
