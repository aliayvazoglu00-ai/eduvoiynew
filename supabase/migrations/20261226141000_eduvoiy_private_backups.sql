create table public.eduvoiy_backups (
 user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload)='object' and payload @> '{"eduvoiy":1}'::jsonb and octet_length(payload::text)<=262144)
);
alter table public.eduvoiy_backups enable row level security;
revoke all on public.eduvoiy_backups from public, anon, authenticated;
grant select, insert, update, delete on public.eduvoiy_backups to authenticated;
create policy own_backup on public.eduvoiy_backups for all to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
