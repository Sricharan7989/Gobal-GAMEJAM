alter table public.registration_teams
  add column if not exists consent_at timestamptz not null default now();

revoke all on function public.create_team_registration(text, text, jsonb, jsonb)
  from public, anon, authenticated, service_role;
drop function public.create_team_registration(text, text, jsonb, jsonb);

create function public.create_team_registration(
  p_team_id text,
  p_team_name text,
  p_lead jsonb,
  p_members jsonb,
  p_consent boolean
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
  if p_consent is distinct from true then
    raise exception using errcode = '22023', message = 'invalid registration';
  end if;

  if jsonb_typeof(p_members) <> 'array' then
    raise exception using errcode = '22023', message = 'invalid registration';
  end if;

  participant_count := jsonb_array_length(p_members) + 1;
  if participant_count < 1 or participant_count > 4 then
    raise exception using errcode = '22023', message = 'invalid registration';
  end if;

  insert into public.registration_teams (team_id, team_name, consent_at)
  values (p_team_id, btrim(p_team_name), now())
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

revoke all on function public.create_team_registration(text, text, jsonb, jsonb, boolean)
  from public, anon, authenticated;
grant execute on function public.create_team_registration(text, text, jsonb, jsonb, boolean)
  to service_role;
