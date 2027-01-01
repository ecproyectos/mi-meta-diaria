create table public.meta_diaria (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null check (id ~ '^(\d{4}-\d\d-\d\d|config|medidas)$'),
  data jsonb not null check (pg_column_size(data) < 100000),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.meta_diaria enable row level security;
revoke all on public.meta_diaria from anon, public;
grant select, insert, update, delete on public.meta_diaria to authenticated;
create policy "meta_diaria: solo lo propio" on public.meta_diaria for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
