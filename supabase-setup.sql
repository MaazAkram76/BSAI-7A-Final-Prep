-- Run this once in Supabase: SQL Editor > New query > paste everything > Run.
-- It is safe to run it again. It does not delete anybody's progress.

-- One row for each thing a student saved: a finished topic, a best quiz score or an exam date.
create table if not exists public.progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null,
  item text not null check (item ~ '^[a-z0-9-]{1,40}$'),
  value jsonb not null,
  primary key (user_id, kind, item),
  constraint progress_value_ok check (
    case kind
      when 'done' then jsonb_typeof(value) = 'boolean'
      when 'best' then value::text ~ '^([0-9]{1,2}|100)$'
      when 'date' then value::text ~ '^"([0-9]{4}-[0-9]{2}-[0-9]{2})?"$'
      else false
    end
  )
);

-- Lock the table. Visitors who are not signed in get nothing.
alter table public.progress enable row level security;
revoke all on table public.progress from anon, authenticated;
grant select, insert, update on table public.progress to authenticated;

-- A signed-in student can read and change only their own rows.
drop policy if exists "Read own progress" on public.progress;
create policy "Read own progress" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Add own progress" on public.progress;
create policy "Add own progress" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Change own progress" on public.progress;
create policy "Change own progress" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- ---------- Save highlights and drawings too ----------
alter table public.progress drop constraint if exists progress_value_ok;
alter table public.progress add constraint progress_value_ok check (
  case kind
    when 'done' then jsonb_typeof(value) = 'boolean'
    when 'best' then value::text ~ '^([0-9]{1,2}|100)$'
    when 'date' then value::text ~ '^"([0-9]{4}-[0-9]{2}-[0-9]{2})?"$'
    when 'marks' then jsonb_typeof(value) = 'object' and length(value::text) < 1000000
    else false
  end
);

-- ---------- Delete accounts that nobody opened for 3 days ----------
-- The app writes the time here each time a signed-in student opens it.
create table if not exists public.last_seen (
  user_id uuid primary key references auth.users (id) on delete cascade,
  seen_at timestamptz not null default now()
);
-- Accounts that must never be deleted, like the owner's.
create table if not exists public.never_delete (
  user_id uuid primary key references auth.users (id) on delete cascade
);
-- Nobody can read or change these two tables from the website.
alter table public.last_seen enable row level security;
alter table public.never_delete enable row level security;
revoke all on table public.last_seen, public.never_delete from anon, authenticated;

create or replace function public.i_am_here() returns void
  language sql security definer set search_path = ''
as $$
  insert into public.last_seen (user_id, seen_at)
  select auth.uid(), now() where auth.uid() is not null
  on conflict (user_id) do update set seen_at = now();
$$;
revoke all on function public.i_am_here() from public, anon;
grant execute on function public.i_am_here() to authenticated;

-- Deleting an account also deletes its progress. This cannot be undone.
-- Safety: while never_delete is empty, nobody is deleted.
create or replace function public.delete_old_accounts() returns void
  language sql security definer set search_path = ''
as $$
  delete from auth.users u
  where exists (select 1 from public.never_delete)
    and not exists (select 1 from public.never_delete n where n.user_id = u.id)
    and greatest(u.created_at, u.last_sign_in_at,
      (select l.seen_at from public.last_seen l where l.user_id = u.id)) < now() - interval '3 days';
$$;
revoke all on function public.delete_old_accounts() from public, anon, authenticated;

-- Check once every hour.
create extension if not exists pg_cron;
select cron.schedule('delete-old-accounts', '0 * * * *', 'select public.delete_old_accounts()');

-- AFTER you create your own account in the app, run this one line with your own username.
-- It protects you and switches the deleting on. 
-- insert into public.never_delete select id from auth.users where email = lower('YOUR_USERNAME') || '@maaz-akram.vercel.app' on conflict do nothing;
