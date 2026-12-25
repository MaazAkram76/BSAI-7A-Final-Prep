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
