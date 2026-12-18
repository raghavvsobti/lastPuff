-- LastPuff cloud copy: one row per signed-in user, holding the whole app state as JSON.
-- Health answers are inside `state`, so only the owner can read or write the row (RLS below).

create table if not exists public.user_state (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb  not null,
  changed_at bigint not null,          -- when the user last changed anything (ms since 1970), set by the app
  updated_at timestamptz not null default now()
);

alter table public.user_state enable row level security;

create policy "read own state"   on public.user_state for select to authenticated using (auth.uid() = user_id);
create policy "insert own state" on public.user_state for insert to authenticated with check (auth.uid() = user_id);
create policy "update own state" on public.user_state for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own state" on public.user_state for delete to authenticated using (auth.uid() = user_id);

create or replace function public.touch_user_state() returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists user_state_touch on public.user_state;
create trigger user_state_touch before update on public.user_state
  for each row execute function public.touch_user_state();

-- "Delete my data" in Profile: removes the signed-in user. The row above goes with it (on delete cascade).
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
