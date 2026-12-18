create table if not exists public.registration_teams (
  id uuid primary key default gen_random_uuid(),
  team_id text not null unique,
  team_name text not null,
  team_name_normalized text generated always as (lower(btrim(team_name))) stored,
  status text not null default 'submitted' check (status = 'submitted'),
  created_at timestamptz not null default now(),
  constraint registration_team_name_unique unique (team_name_normalized),
  constraint registration_team_name_length check (char_length(btrim(team_name)) between 2 and 120)
);

create table if not exists public.registration_participants (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.registration_teams(id) on delete cascade,
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  email text not null,
  email_normalized text generated always as (lower(btrim(email))) stored,
  college_name text not null check (char_length(btrim(college_name)) between 2 and 160),
  is_lead boolean not null default false,
  whatsapp_number text,
  created_at timestamptz not null default now(),
  constraint registration_email_unique unique (email_normalized),
  constraint registration_lead_whatsapp check (
    (is_lead and whatsapp_number is not null and char_length(whatsapp_number) between 8 and 16)
    or (not is_lead and whatsapp_number is null)
  )
);

create unique index if not exists registration_one_lead_per_team
  on public.registration_participants (team_id) where is_lead;
create index if not exists registration_participants_team_id_idx
  on public.registration_participants (team_id);
create index if not exists registration_teams_created_at_idx
  on public.registration_teams (created_at desc);

alter table public.registration_teams enable row level security;
alter table public.registration_participants enable row level security;

revoke all on public.registration_teams from anon, authenticated;
revoke all on public.registration_participants from anon, authenticated;
grant select on public.registration_teams, public.registration_participants to service_role;
create or replace function public.create_team_registration(
  p_team_id text,
  p_team_name text,
  p_lead jsonb,
  p_members jsonb
) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  participant jsonb;
  participant_count integer;
  new_team_id uuid;
begin
  if jsonb_typeof(p_members) <> 'array' then
    raise exception using errcode = '22023', message = 'invalid registration';
  end if;

  participant_count := jsonb_array_length(p_members) + 1;
  if participant_count < 1 or participant_count > 4 then
    raise exception using errcode = '22023', message = 'invalid registration';
  end if;

  insert into public.registration_teams (team_id, team_name)
  values (p_team_id, btrim(p_team_name))
  returning id into new_team_id;

  insert into public.registration_participants
    (team_id, full_name, email, college_name, is_lead, whatsapp_number)
  values
    (new_team_id, btrim(p_lead->>'fullName'), lower(btrim(p_lead->>'email')),
     btrim(p_lead->>'collegeName'), true, p_lead->>'whatsappNumber');

  for participant in select value from jsonb_array_elements(p_members)
  loop
    insert into public.registration_participants
      (team_id, full_name, email, college_name, is_lead, whatsapp_number)
    values
      (new_team_id, btrim(participant->>'fullName'), lower(btrim(participant->>'email')),
       btrim(participant->>'collegeName'), false, null);
  end loop;
end;
$$;

revoke all on function public.create_team_registration(text, text, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.create_team_registration(text, text, jsonb, jsonb) to service_role;

create or replace function public.get_public_team_directory(p_offset integer, p_limit integer)
returns table(team_name text, member_count bigint, total_count bigint)
language sql
security definer
set search_path = ''
stable
as $$
  select t.team_name, count(p.id), count(*) over ()
  from public.registration_teams as t
  left join public.registration_participants as p on p.team_id = t.id
  group by t.id
  order by t.created_at desc
  offset greatest(p_offset, 0)
  limit least(greatest(p_limit, 1), 100);
$$;

revoke all on function public.get_public_team_directory(integer, integer) from public;
grant execute on function public.get_public_team_directory(integer, integer) to anon, authenticated, service_role;
