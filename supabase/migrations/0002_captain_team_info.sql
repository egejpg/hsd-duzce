-- =====================================================================
-- HSD Düzce — Kaptanların takım danışmanı ve proje açıklamasını güncellemesi
-- Mevcut kurulumda Supabase > SQL Editor'de bir kez çalıştırın.
-- =====================================================================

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

revoke execute on function public.update_team_details(uuid, text, text, text) from public, anon;
grant execute on function public.update_team_details(uuid, text, text, text) to authenticated;
