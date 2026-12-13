-- =====================================================================
-- HSD Düzce — Veritabanı şeması
-- Supabase Dashboard > SQL Editor'e yapıştırıp bir kez çalıştırın.
--
-- Roller
--   ziyaretçi : takım adı, alanı ve kadrosu, etkinlikler, yönetim ekibi
--   member    : kendi takım(lar)ının aşamaları ve son hareketleri
--   kaptan    : (team_members.is_captain) kendi takımının aşamalarını ve kadrosunu günceller
--   core      : tüm takımların aşamalarını GÖRÜR (salt okunur)
--   admin     : her şey
--
-- Kadro = erişim: team_members satırı bir hesaba (profile_id) bağlıysa
-- o kişi takımın durum takibini görür. Kadroya e-postayla eklenen kişi
-- henüz kayıtlı değilse davet saklanır; o e-postayla kayıt olup adresini
-- doğruladığı anda hesabı otomatik bağlanır.
-- =====================================================================

-- Uygulamaya (PostgREST) açılmayan iç fonksiyonlar için ayrı şema
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- ---------- Tipler ----------
create type public.user_role as enum ('admin', 'core', 'member');
create type public.stage_status as enum ('not_started', 'in_progress', 'passed', 'failed');

-- ---------- Ortak: updated_at tetikleyicisi ----------
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =====================================================================
-- Tablolar
-- =====================================================================

-- ---------- Profiller (auth.users ile 1-1) ----------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '',
  email       text,
  role        public.user_role not null default 'member',
  created_at  timestamptz not null default now()
);

-- ---------- Takımlar ----------
create table public.teams (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          text not null,
  category      text not null,
  summary       text not null default '',
  description   text not null default '',
  logo_url      text,
  photo_url     text,
  season        text not null default to_char(now(), 'YYYY'),
  advisor       text,
  is_published  boolean not null default true,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger teams_updated_at before update on public.teams
  for each row execute function private.set_updated_at();

-- ---------- Takım kadrosu (herkese açık liste + takip erişimi) ----------
create table public.team_members (
  id            uuid primary key default gen_random_uuid(),
  team_id       uuid not null references public.teams (id) on delete cascade,
  profile_id    uuid references public.profiles (id) on delete set null,
  full_name     text not null,
  role          text not null default 'Üye',
  linkedin_url  text,
  is_captain    boolean not null default false,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now(),
  constraint team_members_one_account_per_team unique (team_id, profile_id)
);
create index team_members_profile_idx on public.team_members (profile_id);

-- Henüz kayıtlı olmayan kişiler için bekleyen hesap bağlama (e-posta gizli tutulur)
create table public.team_member_invites (
  member_id   uuid primary key references public.team_members (id) on delete cascade,
  email       text not null check (email = lower(email) and position('@' in email) > 1),
  created_at  timestamptz not null default now()
);
create index team_member_invites_email_idx on public.team_member_invites (email);

-- ---------- Yarışma aşamaları ----------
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
create index team_stages_team_idx on public.team_stages (team_id, sort_order);
create trigger team_stages_updated_at before update on public.team_stages
  for each row execute function private.set_updated_at();

-- ---------- Aşama geçmişi (tetikleyici yazar, kimse elle yazamaz) ----------
create table public.stage_updates (
  id            bigint generated always as identity primary key,
  team_id       uuid not null references public.teams (id) on delete cascade,
  stage_id      uuid references public.team_stages (id) on delete set null,
  stage_title   text not null,
  actor_id      uuid references public.profiles (id) on delete set null,
  actor_name    text,
  old_status    public.stage_status,
  new_status    public.stage_status not null,
  old_due_date  date,
  new_due_date  date,
  note          text,
  note_changed  boolean not null default false,
  created_at    timestamptz not null default now()
);
create index stage_updates_team_idx on public.stage_updates (team_id, created_at desc);
create index stage_updates_created_idx on public.stage_updates (created_at desc);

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
  for each row execute function private.set_updated_at();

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
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

/** admin veya core: tüm takımların takibini görebilir */
create or replace function public.is_core()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'core'));
$$;

create or replace function public.has_team_access(p_team uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_core() or exists (
    select 1 from public.team_members where team_id = p_team and profile_id = auth.uid()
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
    select 1 from public.team_members
    where team_id = p_team and profile_id = auth.uid() and is_captain
  );
$$;

-- =====================================================================
-- Koruma tetikleyicileri
-- Not: Bu fonksiyonlar security INVOKER'dır. Uygulamadan gelen istekte
-- current_user = 'authenticated' olur; aşağıdaki güvenli RPC'ler (definer)
-- içinden gelen değişikliklerde current_user tablo sahibidir ve kontrol atlanır.
-- =====================================================================

-- Profiller: kullanıcı yalnızca kendi adını değiştirebilir; kimse kendi rolünü değiştiremez
create or replace function private.guard_profiles()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user not in ('authenticated', 'anon') then
    return new;
  end if;
  if new.id <> old.id then
    raise exception 'Profil kimliği değiştirilemez.' using errcode = '42501';
  end if;
  if new.role is distinct from old.role and (new.id = auth.uid() or not public.is_admin()) then
    raise exception 'Bu rol değişikliğine yetkiniz yok.' using errcode = '42501';
  end if;
  if new.email is distinct from old.email and not public.is_admin() then
    raise exception 'E-posta buradan değiştirilemez.' using errcode = '42501';
  end if;
  return new;
end;
$$;
create trigger profiles_guard before update on public.profiles
  for each row execute function private.guard_profiles();

-- Kadro: kaptanlık ve hesap bağlama yalnızca admin ya da güvenli RPC'lerle
create or replace function private.guard_team_members()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user not in ('authenticated', 'anon') or public.is_admin() then
    return new;
  end if;
  if tg_op = 'INSERT' then
    if new.is_captain or new.profile_id is not null then
      raise exception 'Kaptanlık ve hesap bağlama bu yolla yapılamaz.' using errcode = '42501';
    end if;
  elsif new.team_id <> old.team_id
     or new.is_captain is distinct from old.is_captain
     or new.profile_id is distinct from old.profile_id then
    raise exception 'Bu alanları değiştirme yetkiniz yok.' using errcode = '42501';
  end if;
  return new;
end;
$$;
create trigger team_members_guard before insert or update on public.team_members
  for each row execute function private.guard_team_members();

-- Aşamalar: kaptan yalnızca durum, not ve son tarihi değiştirebilir
create or replace function private.guard_team_stages()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user not in ('authenticated', 'anon') or public.is_admin() then
    return new;
  end if;
  if new.team_id <> old.team_id
     or new.title is distinct from old.title
     or new.sort_order is distinct from old.sort_order then
    raise exception 'Kaptanlar yalnızca durum, not ve son tarihi güncelleyebilir.' using errcode = '42501';
  end if;
  return new;
end;
$$;
create trigger team_stages_guard before update on public.team_stages
  for each row execute function private.guard_team_stages();

-- Aşama geçmişi: durum / not / son tarih değişince otomatik kayıt
create or replace function private.log_stage_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status is not distinct from old.status
     and new.note is not distinct from old.note
     and new.due_date is not distinct from old.due_date then
    return new;
  end if;
  insert into public.stage_updates (
    team_id, stage_id, stage_title, actor_id, actor_name,
    old_status, new_status, old_due_date, new_due_date, note, note_changed
  )
  values (
    new.team_id, new.id, new.title, auth.uid(),
    (select nullif(full_name, '') from public.profiles where id = auth.uid()),
    old.status, new.status, old.due_date, new.due_date, new.note,
    new.note is distinct from old.note
  );
  return new;
end;
$$;
create trigger team_stages_log after update on public.team_stages
  for each row execute function private.log_stage_update();

-- Hesabın adı değişince kadrodaki adı da güncellenir ("o hesabı kullansın")
create or replace function private.sync_member_names()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.full_name <> '' and new.full_name is distinct from old.full_name then
    update public.team_members set full_name = new.full_name where profile_id = new.id;
  end if;
  return new;
end;
$$;
create trigger profiles_sync_member_names after update of full_name on public.profiles
  for each row execute function private.sync_member_names();

-- =====================================================================
-- Kayıt ve otomatik hesap bağlama
-- =====================================================================

-- Doğrulanmış bir e-postaya ait bekleyen davetleri hesaba bağlar
create or replace function private.claim_team_invites(p_user uuid, p_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r record;
  v_name text;
begin
  select nullif(full_name, '') into v_name from public.profiles where id = p_user;
  for r in
    select i.member_id, m.team_id
    from public.team_member_invites i
    join public.team_members m on m.id = i.member_id
    where i.email = lower(p_email)
    order by i.created_at
  loop
    if not exists (
      select 1 from public.team_members where team_id = r.team_id and profile_id = p_user
    ) then
      update public.team_members
        set profile_id = p_user, full_name = coalesce(v_name, full_name)
        where id = r.member_id;
    end if;
    delete from public.team_member_invites where member_id = r.member_id;
  end loop;
end;
$$;

-- Yeni kullanıcı: profil oluştur, e-posta doğrulanmışsa davetleri bağla
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(trim(new.raw_user_meta_data ->> 'full_name'), ''), new.email);
  if new.email_confirmed_at is not null and new.email is not null then
    perform private.claim_team_invites(new.id, new.email);
  end if;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- E-posta doğrulandığında / değiştiğinde
create or replace function private.handle_user_updated()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is distinct from old.email then
    update public.profiles set email = new.email where id = new.id;
  end if;
  if new.email_confirmed_at is not null and new.email is not null
     and (old.email_confirmed_at is null or new.email is distinct from old.email) then
    perform private.claim_team_invites(new.id, new.email);
  end if;
  return new;
end;
$$;
create trigger on_auth_user_updated
  after update of email, email_confirmed_at on auth.users
  for each row execute function private.handle_user_updated();

-- =====================================================================
-- Kadro RPC'leri (kaptan ve admin) — uygulama bunları çağırır
-- =====================================================================

-- İç: bir kadro satırını e-postaya göre hesaba bağla ya da davet bırak
create or replace function private.link_member(p_member uuid, p_team uuid, p_email text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(trim(p_email));
  v_user uuid;
  v_name text;
begin
  if v_email is null or position('@' in v_email) < 2 then
    raise exception 'Geçerli bir e-posta adresi girin.' using errcode = '22023';
  end if;

  select u.id into v_user
  from auth.users u
  where lower(u.email) = v_email and u.email_confirmed_at is not null
  limit 1;

  if v_user is null then
    if exists (
      select 1 from public.team_member_invites i
      join public.team_members m on m.id = i.member_id
      where m.team_id = p_team and i.email = v_email and i.member_id <> p_member
    ) then
      raise exception 'Bu e-posta bu takımda zaten bekleyen bir üyeye ait.' using errcode = '23505';
    end if;
    insert into public.team_member_invites (member_id, email)
    values (p_member, v_email)
    on conflict (member_id) do update set email = excluded.email, created_at = now();
    return 'invited';
  end if;

  if exists (
    select 1 from public.team_members
    where team_id = p_team and profile_id = v_user and id <> p_member
  ) then
    raise exception 'Bu hesap bu takımın kadrosunda zaten var.' using errcode = '23505';
  end if;

  select nullif(full_name, '') into v_name from public.profiles where id = v_user;
  update public.team_members
    set profile_id = v_user, full_name = coalesce(v_name, full_name)
    where id = p_member;
  delete from public.team_member_invites where member_id = p_member;
  return 'linked';
end;
$$;

/**
 * Kadroya üye ekler. E-posta verilirse:
 *   - o e-postayla doğrulanmış bir hesap varsa hesaba bağlanır (ad hesaptan alınır) → 'linked'
 *   - yoksa davet saklanır, kişi kayıt olunca otomatik bağlanır → 'invited'
 * Dönüş: { id, status: 'linked' | 'invited' | 'name_only' }
 */
create or replace function public.add_team_member(
  p_team uuid,
  p_full_name text,
  p_role text default null,
  p_linkedin text default null,
  p_email text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
  v_status text := 'name_only';
  v_name text := nullif(trim(p_full_name), '');
  v_email text := nullif(lower(trim(p_email)), '');
  v_order int;
begin
  if not public.is_team_captain(p_team) then
    raise exception 'Bu takımın kadrosunu düzenleme yetkiniz yok.' using errcode = '42501';
  end if;
  if v_name is null and v_email is null then
    raise exception 'Ad soyad veya e-posta girin.' using errcode = '22023';
  end if;

  select coalesce(max(sort_order) + 1, 0) into v_order from public.team_members where team_id = p_team;

  insert into public.team_members (team_id, full_name, role, linkedin_url, sort_order)
  values (
    p_team,
    coalesce(v_name, split_part(v_email, '@', 1)),
    coalesce(nullif(trim(p_role), ''), 'Üye'),
    nullif(trim(p_linkedin), ''),
    v_order
  )
  returning id into v_id;

  if v_email is not null then
    v_status := private.link_member(v_id, p_team, v_email);
  end if;

  return jsonb_build_object('id', v_id, 'status', v_status);
end;
$$;

/** Var olan bir kadro satırını e-postayla hesaba bağlar (veya davet bırakır) */
create or replace function public.link_team_member(p_member uuid, p_email text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_team uuid;
  v_captain boolean;
begin
  select team_id, is_captain into v_team, v_captain from public.team_members where id = p_member;
  if v_team is null then
    raise exception 'Üye bulunamadı.' using errcode = 'P0002';
  end if;
  if not public.is_team_captain(v_team) or (v_captain and not public.is_admin()) then
    raise exception 'Bu üyeyi düzenleme yetkiniz yok.' using errcode = '42501';
  end if;
  return private.link_member(p_member, v_team, p_email);
end;
$$;

/** Hesap bağlantısını ve bekleyen daveti kaldırır (kişi kadroda kalır, takibi göremez) */
create or replace function public.unlink_team_member(p_member uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_team uuid;
  v_captain boolean;
begin
  select team_id, is_captain into v_team, v_captain from public.team_members where id = p_member;
  if v_team is null then
    raise exception 'Üye bulunamadı.' using errcode = 'P0002';
  end if;
  if not public.is_team_captain(v_team) or (v_captain and not public.is_admin()) then
    raise exception 'Bu üyeyi düzenleme yetkiniz yok.' using errcode = '42501';
  end if;
  update public.team_members set profile_id = null, is_captain = false where id = p_member;
  delete from public.team_member_invites where member_id = p_member;
end;
$$;

/** Kaptan veya admin takımın danışmanını ve proje açıklamasını günceller */
create or replace function public.update_team_details(
  p_team uuid,
  p_advisor text,
  p_summary text,
  p_description text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_team_captain(p_team) then
    raise exception 'Bu takımın bilgilerini düzenleme yetkiniz yok.' using errcode = '42501';
  end if;

  update public.teams
  set advisor = nullif(trim(coalesce(p_advisor, '')), ''),
      summary = trim(coalesce(p_summary, '')),
      description = trim(coalesce(p_description, ''))
  where id = p_team;
end;
$$;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.profiles            enable row level security;
alter table public.teams               enable row level security;
alter table public.team_members        enable row level security;
alter table public.team_member_invites enable row level security;
alter table public.team_stages         enable row level security;
alter table public.stage_updates       enable row level security;
alter table public.events              enable row level security;
alter table public.board_members       enable row level security;
alter table public.site_stats          enable row level security;

-- Profiller: kişi kendini, admin herkesi görür. Kişi kendi adını, admin herkesi günceller.
-- (Silme yok: hesabı kapatmak için rolü düşürmek / Supabase Auth'tan kullanıcıyı silmek yeterli.)
create policy "profiles_select" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
create policy "profiles_update" on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- Herkese açık içerik
create policy "teams_public_read" on public.teams for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "teams_admin_write" on public.teams for all to authenticated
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

-- Kadro: herkes okur; kaptan kendi takımında ekler/düzenler/çıkarır (kaptanları yalnızca admin çıkarır)
create policy "team_members_public_read" on public.team_members for select to anon, authenticated
  using (true);
create policy "team_members_captain_insert" on public.team_members for insert to authenticated
  with check (public.is_team_captain(team_id));
create policy "team_members_captain_update" on public.team_members for update to authenticated
  using (public.is_team_captain(team_id)) with check (public.is_team_captain(team_id));
create policy "team_members_captain_delete" on public.team_members for delete to authenticated
  using (public.is_admin() or (public.is_team_captain(team_id) and not is_captain));

-- Bekleyen davetler: yalnızca ilgili takımın kaptanı ve admin görür; yazma yalnızca RPC ile
create policy "invites_captain_read" on public.team_member_invites for select to authenticated
  using (exists (
    select 1 from public.team_members m
    where m.id = member_id and public.is_team_captain(m.team_id)
  ));

-- Aşamalar: takım üyeleri + core/admin görür; kaptan ve admin günceller; ekleme/silme admin
create policy "stages_select" on public.team_stages for select to authenticated
  using (public.has_team_access(team_id));
create policy "stages_captain_update" on public.team_stages for update to authenticated
  using (public.is_team_captain(team_id)) with check (public.is_team_captain(team_id));
create policy "stages_admin_insert" on public.team_stages for insert to authenticated
  with check (public.is_admin());
create policy "stages_admin_delete" on public.team_stages for delete to authenticated
  using (public.is_admin());

-- Aşama geçmişi: aşamaları görebilen herkes okur; yazma yalnızca tetikleyici
create policy "stage_updates_select" on public.stage_updates for select to authenticated
  using (public.has_team_access(team_id));

-- =====================================================================
-- Tablo ve fonksiyon yetkileri (RLS yukarıdaki kurallarla ayrıca süzer)
-- Supabase varsayılan olarak anon'a tüm tablolarda yetki verir; daraltıyoruz.
-- =====================================================================
grant usage on schema public to anon, authenticated;

revoke all on all tables in schema public from anon;
grant select on public.teams, public.events, public.board_members, public.site_stats to anon;
-- Kadroda hesap bağlantısı (profile_id) ziyaretçilere gösterilmez
grant select (id, team_id, full_name, role, linkedin_url, is_captain, sort_order)
  on public.team_members to anon;

grant select, insert, update, delete on all tables in schema public to authenticated;
revoke insert, update, delete on public.stage_updates, public.team_member_invites from authenticated;
revoke insert, delete on public.profiles from authenticated;

revoke execute on all functions in schema public from public, anon;
grant execute on function public.is_admin(), public.is_core(), public.has_team_access(uuid),
  public.is_team_captain(uuid) to anon, authenticated;
grant execute on function public.add_team_member(uuid, text, text, text, text),
  public.link_team_member(uuid, text), public.unlink_team_member(uuid),
  public.update_team_details(uuid, text, text, text) to authenticated;

-- =====================================================================
-- Görsel deposu (Storage): herkes okur, sadece admin yükler. 5 MB, yalnızca görsel.
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "media_public_read" on storage.objects for select to anon, authenticated
  using (bucket_id = 'media');
create policy "media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());
create policy "media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());
