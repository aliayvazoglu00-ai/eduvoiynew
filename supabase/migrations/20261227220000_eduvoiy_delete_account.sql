-- Kullanıcı yalnız kendi hesabını siler. Yedeği (eduvoiy_backups) "on delete cascade" ile birlikte gider.
-- Dikkat: aynı Supabase projesini başka bir uygulama da kullanıyorsa hesap orada da silinir.
create function public.eduvoiy_delete_account() returns void
 language sql security definer set search_path = ''
 as $$ delete from auth.users where id = (select auth.uid()) $$;
revoke all on function public.eduvoiy_delete_account() from public, anon, authenticated;
grant execute on function public.eduvoiy_delete_account() to authenticated;
