-- Member accounts use random passwordless login codes, and separate revocable session tokens.
-- No login-code, session-token, or existing device credential is readable by admin statistics.
create table if not exists map_private.member_accounts (
 member_id uuid primary key references map_private.members(id) on delete restrict,
 login_hash text not null unique check (login_hash ~ '^[a-f0-9]{64}$'),
 created_at timestamptz not null default now(),
 last_login_at timestamptz not null default now(),
 last_seen_at timestamptz not null default now()
);
create table if not exists map_private.member_account_sessions (
 token_hash text primary key check (token_hash ~ '^[a-f0-9]{64}$'),
 member_id uuid not null references map_private.member_accounts(member_id) on delete cascade,
 created_at timestamptz not null default now(),
 expires_at timestamptz not null
);
create index if not exists member_account_sessions_member_idx on map_private.member_account_sessions(member_id);
create table if not exists map_private.member_choices (
 member_id uuid not null references map_private.member_accounts(member_id) on delete cascade,
 place_id uuid not null references public.places(id) on delete cascade,
 kind text not null check (kind in ('favorite','hidden')),
 created_at timestamptz not null default now(),
 primary key(member_id,place_id,kind)
);
create index if not exists member_choices_place_idx on map_private.member_choices(place_id);
create table if not exists map_private.traffic_daily (
 day date not null, browser_hash text not null check(browser_hash ~ '^[a-f0-9]{64}$'),
 primary key(day,browser_hash)
);
create index if not exists traffic_daily_browser_idx on map_private.traffic_daily(browser_hash);
create table if not exists map_private.map_load_events (
 id uuid primary key, created_at timestamptz not null default now()
);
create index if not exists map_load_events_created_idx on map_private.map_load_events(created_at);
alter table map_private.member_accounts enable row level security;
alter table map_private.member_account_sessions enable row level security;
alter table map_private.member_choices enable row level security;
alter table map_private.traffic_daily enable row level security;
alter table map_private.map_load_events enable row level security;
revoke all on map_private.member_accounts,map_private.member_account_sessions,map_private.member_choices,map_private.traffic_daily,map_private.map_load_events from public,anon,authenticated;

create or replace function map_private.account_profile(p_member uuid)
returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object(
 'id',m.id,'nickname',m.nickname,'created_at',a.created_at,
 'favorites',(select coalesce(jsonb_agg(c.place_id order by c.created_at desc),'[]'::jsonb) from map_private.member_choices c where c.member_id=m.id and c.kind='favorite'),
 'hidden',(select coalesce(jsonb_agg(c.place_id order by c.created_at desc),'[]'::jsonb) from map_private.member_choices c where c.member_id=m.id and c.kind='hidden'),
 'reviews',(select coalesce(jsonb_agg(to_jsonb(q)),'[]'::jsonb) from (select r.id,r.place_id,p.name,r.rating,left(coalesce(r.body,''),2000) body,r.created_at from public.reviews r join public.places p on p.id=r.place_id where exists(select 1 from map_private.devices d where d.member_id=m.id and d.device_hash=r.created_by_hash) order by r.created_at desc limit 200) q),
 'review_count',(select count(*) from public.reviews r where exists(select 1 from map_private.devices d where d.member_id=m.id and d.device_hash=r.created_by_hash))
 ) from map_private.member_accounts a join map_private.members m on m.id=a.member_id where a.member_id=p_member;
$$;
revoke all on function map_private.account_profile(uuid) from public,anon,authenticated;

create or replace function map_private.account_api(p_action text,p_token text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_member uuid; v_login text; v_session text; v_device text; v_hash text; v_nick text; v_kind text; v_place uuid; v_active boolean; v_expires timestamptz; v_codes jsonb;
begin
 if octet_length(coalesce(p_payload,'{}'::jsonb)::text)>140000 then raise exception '요청이 너무 큽니다.'; end if;
 if p_action='register' then
  v_device:=p_payload->>'device';v_nick:=btrim(coalesce(p_payload->>'nickname',''));
  if v_device is null or v_device !~* '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' or char_length(v_nick) not between 1 and 30 or v_nick ~ '[[:cntrl:]]' then raise exception '닉네임과 기기 정보를 확인해 주세요.';end if;
  perform map_private.membership('profile',v_device,jsonb_build_object('nickname',v_nick));
  select member_id into v_member from map_private.devices where device_hash=encode(extensions.digest(v_device::bytea,'sha256'),'hex');
  perform id from map_private.members where id=v_member for update;
  if exists(select 1 from map_private.member_accounts where member_id=v_member) then raise exception '이미 등록된 회원입니다. 기존 로그인 코드를 사용해 주세요.'; end if;
  v_login:='VT-'||encode(extensions.gen_random_bytes(24),'hex');
  insert into map_private.member_accounts(member_id,login_hash) values(v_member,encode(extensions.digest(lower(v_login)::bytea,'sha256'),'hex'));
  update map_private.members set nickname=v_nick where id=v_member;
  -- Only migrate existing selections when enrolling the current verified device.
  for v_kind in select unnest(array['favorite','hidden']) loop
   v_codes:=coalesce(p_payload->(case when v_kind='favorite' then 'favorites' else 'hidden' end),'[]'::jsonb);
   if jsonb_typeof(v_codes) <> 'array' or jsonb_array_length(v_codes)>5000 then raise exception '저장 목록이 너무 큽니다.';end if;
   insert into map_private.member_choices(member_id,place_id,kind)
    select v_member,p.id,v_kind from public.places p where p.id::text in(select value from jsonb_array_elements_text(v_codes)) on conflict do nothing;
  end loop;
 elsif p_action='login' then
  v_login:=lower(btrim(coalesce(p_payload->>'code','')));
  if v_login !~ '^vt-[a-f0-9]{48}$' then raise exception '로그인 코드를 확인해 주세요.'; end if;
  select member_id into v_member from map_private.member_accounts where login_hash=encode(extensions.digest(v_login::bytea,'sha256'),'hex');
  if v_member is null then raise exception '로그인 코드를 확인해 주세요.';end if;
  v_login:=null;
 else
  if p_token is null or p_token !~ '^VS-[a-f0-9]{64}$' then raise exception '회원 로그인이 필요합니다.' using errcode='28000';end if;
  v_hash:=encode(extensions.digest(p_token::bytea,'sha256'),'hex');
  select s.member_id into v_member from map_private.member_account_sessions s where s.token_hash=v_hash and s.expires_at>now();
  if v_member is null then raise exception '회원 로그인 세션이 만료되었습니다.' using errcode='28000';end if;
  update map_private.member_accounts set last_seen_at=now() where member_id=v_member and last_seen_at<now()-interval '1 minute';
  if p_action='logout' then delete from map_private.member_account_sessions where token_hash=v_hash;return jsonb_build_object('ok',true);
  elsif p_action='profile' then return map_private.account_profile(v_member);
  elsif p_action='choice' then
   v_kind:=p_payload->>'kind';v_active:=(p_payload->>'active')::boolean;
   if v_kind is null or v_kind not in ('favorite','hidden') or v_active is null or coalesce(p_payload->>'place_id','') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then raise exception '저장 항목을 확인해 주세요.';end if;
   v_place:=(p_payload->>'place_id')::uuid;
   perform id from map_private.members where id=v_member for update;
   if v_active then
    if not exists(select 1 from public.places where id=v_place) then raise exception '등록된 업소만 저장할 수 있습니다.';end if;
    if (select count(*) from map_private.member_choices where member_id=v_member and kind=v_kind)>=5000 and not exists(select 1 from map_private.member_choices where member_id=v_member and place_id=v_place and kind=v_kind) then raise exception '저장 목록 한도에 도달했습니다.';end if;
    insert into map_private.member_choices(member_id,place_id,kind) values(v_member,v_place,v_kind) on conflict do nothing;
   else delete from map_private.member_choices where member_id=v_member and place_id=v_place and kind=v_kind;end if;
   return jsonb_build_object('ok',true,'active',v_active,'favorites',(select coalesce(jsonb_agg(place_id order by created_at desc),'[]'::jsonb) from map_private.member_choices where member_id=v_member and kind='favorite'),'hidden',(select coalesce(jsonb_agg(place_id order by created_at desc),'[]'::jsonb) from map_private.member_choices where member_id=v_member and kind='hidden'));
  elsif p_action='rotate' then
   v_login:='VT-'||encode(extensions.gen_random_bytes(24),'hex');
   update map_private.member_accounts set login_hash=encode(extensions.digest(lower(v_login)::bytea,'sha256'),'hex') where member_id=v_member;
   return jsonb_build_object('code',v_login);
  else raise exception '지원하지 않는 회원 요청입니다.';end if;
 end if;
 -- New random credential per login. No account credentials are returned in a profile or analytics response.
 v_device:=gen_random_uuid()::text;
 insert into map_private.devices(device_hash,device_key,member_id) values(encode(extensions.digest(v_device::bytea,'sha256'),'hex'),v_device,v_member);
 v_session:='VS-'||encode(extensions.gen_random_bytes(32),'hex');v_expires:=now()+interval '30 days';
 delete from map_private.member_account_sessions where member_id=v_member and expires_at<=now();
 insert into map_private.member_account_sessions(token_hash,member_id,expires_at) values(encode(extensions.digest(v_session::bytea,'sha256'),'hex'),v_member,v_expires);
 update map_private.member_accounts set last_login_at=now(),last_seen_at=now() where member_id=v_member;
 return jsonb_build_object('token',v_session,'device',v_device,'expires_at',v_expires,'code',v_login,'profile',map_private.account_profile(v_member));
end;$$;
revoke all on function map_private.account_api(text,text,jsonb) from public,anon,authenticated;
grant execute on function map_private.account_api(text,text,jsonb) to anon,authenticated;
create or replace function public.map_account(p_action text,p_token text default null,p_payload jsonb default '{}'::jsonb)
returns jsonb language sql security invoker set search_path='' as $$select map_private.account_api(p_action,p_token,p_payload)$$;
revoke all on function public.map_account(text,text,jsonb) from public;
grant execute on function public.map_account(text,text,jsonb) to anon,authenticated;

create or replace function map_private.record_traffic(p_browser uuid,p_event uuid,p_kind text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_browser is null or p_event is null or p_kind not in ('visit','map_load') or p_kind is null then return false;end if;
 insert into map_private.traffic_daily(day,browser_hash) values((now() at time zone 'Asia/Ho_Chi_Minh')::date,encode(extensions.digest(p_browser::text::bytea,'sha256'),'hex')) on conflict do nothing;
 if p_kind='map_load' then insert into map_private.map_load_events(id) values(p_event) on conflict do nothing;end if;
 return true;
end;$$;
revoke all on function map_private.record_traffic(uuid,uuid,text) from public,anon,authenticated;
grant execute on function map_private.record_traffic(uuid,uuid,text) to anon,authenticated;
create or replace function public.map_traffic(p_browser uuid,p_event uuid,p_kind text)
returns boolean language sql security invoker set search_path='' as $$select map_private.record_traffic(p_browser,p_event,p_kind)$$;
revoke all on function public.map_traffic(uuid,uuid,text) from public;
grant execute on function public.map_traffic(uuid,uuid,text) to anon,authenticated;

create or replace function map_private.operator_dashboard(p_admin_key text,p_offset integer,p_search text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare d date:=(now() at time zone 'Asia/Ho_Chi_Minh')::date; day_start timestamptz; month_start timestamptz; result jsonb; needle text:=left(coalesce(p_search,''),60);
begin
 if not coalesce(public.admin_verify(p_admin_key),false) then raise exception '관리자 인증이 필요합니다.' using errcode='28000';end if;
 day_start:=d::timestamp at time zone 'Asia/Ho_Chi_Minh';
 month_start:=date_trunc('month',d::timestamp) at time zone 'Asia/Ho_Chi_Minh';
 select jsonb_build_object(
 'day',d,'timezone','Asia/Ho_Chi_Minh',
 'visits_today',(select count(*) from public.site_visits where created_at>=day_start),
 'visits_total',(select count(*) from public.site_visits),
 'unique_today',(select count(*) from map_private.traffic_daily where day=d),
 'unique_total',(select count(distinct browser_hash) from map_private.traffic_daily),
 'tracking_since',(select min(day) from map_private.traffic_daily),
 'map_today',(select count(*) from map_private.map_load_events where created_at>=day_start),
 'map_month',(select count(*) from map_private.map_load_events where created_at>=month_start),
 'map_total',(select count(*) from map_private.map_load_events),
 'map_since',(select min(created_at) from map_private.map_load_events),
 'members_total',(select count(*) from map_private.member_accounts),
 'members_today',(select count(*) from map_private.member_accounts where created_at>=day_start),
 'members_active_today',(select count(*) from map_private.member_accounts where last_seen_at>=day_start),
 'members_active_30',(select count(*) from map_private.member_accounts where last_seen_at>=now()-interval '30 days'),
 'legacy_profiles',(select count(*) from map_private.members),
 'places_total',(select count(*) from public.places),
 'reviews_total',(select count(*) from public.reviews),
 'saved_total',(select count(*) from map_private.member_choices where kind='favorite'),
 'hidden_total',(select count(*) from map_private.member_choices where kind='hidden'),
 'member_matches',(select count(*) from map_private.member_accounts a join map_private.members m on m.id=a.member_id where needle='' or m.nickname ilike '%'||needle||'%' or m.id::text ilike needle||'%'),
 'members',(select coalesce(jsonb_agg(to_jsonb(q)),'[]'::jsonb) from (
  select m.id,m.nickname,a.created_at,a.last_login_at,a.last_seen_at,
  (select count(*) from map_private.member_choices c where c.member_id=m.id and c.kind='favorite') saved,
  (select count(*) from map_private.member_choices c where c.member_id=m.id and c.kind='hidden') hidden,
  (select count(*) from public.reviews r where exists(select 1 from map_private.devices x where x.member_id=m.id and x.device_hash=r.created_by_hash)) reviews,
  (select count(*) from public.places p where exists(select 1 from map_private.devices x where x.member_id=m.id and x.device_hash=p.owner_key_hash)) places,
  (select count(*) from map_private.contributions c where c.actor=m.id::text) contributions
  from map_private.member_accounts a join map_private.members m on m.id=a.member_id
  where needle='' or m.nickname ilike '%'||needle||'%' or m.id::text ilike needle||'%'
  order by a.last_seen_at desc,m.id limit 50 offset greatest(0,least(coalesce(p_offset,0),100000))
 ) q),
 'daily',(select jsonb_agg(to_jsonb(k) order by k.day desc) from (
  select dd::date AS "day",(select count(*) from public.site_visits v where (v.created_at at time zone 'Asia/Ho_Chi_Minh')::date=dd::date) visits,
  (select count(*) from map_private.traffic_daily t where t.day=dd::date) visitors,
  (select count(*) from map_private.map_load_events e where (e.created_at at time zone 'Asia/Ho_Chi_Minh')::date=dd::date) maps,
  (select count(*) from map_private.member_accounts a where (a.created_at at time zone 'Asia/Ho_Chi_Minh')::date=dd::date) new_members
  from generate_series(d-6,d,interval '1 day') dd
 ) k)
 ) into result;
 return result;
end;$$;
revoke all on function map_private.operator_dashboard(text,integer,text) from public,anon,authenticated;
grant execute on function map_private.operator_dashboard(text,integer,text) to anon,authenticated;
create or replace function public.map_operator_dashboard(p_admin_key text,p_offset integer default 0,p_search text default '')
returns jsonb language sql stable security invoker set search_path='' as $$select map_private.operator_dashboard(p_admin_key,p_offset,p_search)$$;
revoke all on function public.map_operator_dashboard(text,integer,text) from public;
grant execute on function public.map_operator_dashboard(text,integer,text) to anon,authenticated;
