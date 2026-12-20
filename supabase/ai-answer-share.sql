-- Applied to the project database; keep as the schema reference for future restorations.
create table if not exists public.ai_answer_shares (
  id uuid primary key,
  snapshot jsonb not null check (jsonb_typeof(snapshot)='object' and octet_length(snapshot::text) between 30 and 96000),
  created_at timestamptz not null default now()
);
alter table public.ai_answer_shares enable row level security;
revoke all on public.ai_answer_shares from public, anon, authenticated;
grant select (id,snapshot,created_at), insert (id,snapshot) on public.ai_answer_shares to anon, authenticated;
create policy ai_share_read_by_link on public.ai_answer_shares for select to anon, authenticated using
(id::text = (coalesce(nullif(current_setting('request.headers',true),''),'{}')::jsonb->>'x-vietmap-share-id'));
create policy ai_share_create_by_link on public.ai_answer_shares for insert to anon, authenticated with check
(id::text = (coalesce(nullif(current_setting('request.headers',true),''),'{}')::jsonb->>'x-vietmap-share-id'));
comment on table public.ai_answer_shares is 'Immutable, explicitly shared AI result snapshots. Select only by possession of the unguessable share id; no listing, editing, or deleting through public roles.';
