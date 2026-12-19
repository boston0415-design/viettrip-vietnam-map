create or replace function map_private.record_visit_session(p_visit uuid)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_visit is null then return false;end if;
 insert into public.site_visits(id) values(p_visit) on conflict do nothing;
 return true;
end;$$;
revoke all on function map_private.record_visit_session(uuid) from public,anon,authenticated;
grant execute on function map_private.record_visit_session(uuid) to anon,authenticated;
create or replace function public.map_visit_session(p_visit uuid)
returns boolean language sql security invoker set search_path='' as $$select map_private.record_visit_session(p_visit)$$;
revoke all on function public.map_visit_session(uuid) from public;
grant execute on function public.map_visit_session(uuid) to anon,authenticated;
