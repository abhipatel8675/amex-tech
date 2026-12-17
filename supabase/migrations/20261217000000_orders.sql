-- Create only when absent. If an existing relation is hidden from PostgREST,
-- inspect its schema and grants separately before changing customer access.
do $migration$
begin
  if to_regclass('public.orders') is not null then
    raise notice 'Existing orders relation left unchanged';
    return;
  end if;
  create table public.orders (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    stripe_session_id text not null unique,
    client_email text not null check (length(trim(client_email)) > 0),
    service text,
    package_name text,
    price numeric(12,2) not null check (price >= 0),
    status text not null default 'pending' check (status in ('pending','in_progress','completed','cancelled')),
    project_details text check (length(project_details) <= 10000),
    deliverable_url text check (deliverable_url ~ '^https://')
  );
  create index orders_client_created on public.orders (client_email,created_at desc);
  alter table public.orders enable row level security;
  revoke all on public.orders from public, anon, authenticated;
  grant select, update(project_details) on public.orders to authenticated;
  grant select, insert, update on public.orders to service_role;
  create policy orders_read_own on public.orders for select to authenticated
    using (client_email = (select auth.jwt()->>'email'));
  create policy orders_brief on public.orders for update to authenticated
    using (client_email = (select auth.jwt()->>'email') and status = 'pending' and project_details is null)
    with check (client_email = (select auth.jwt()->>'email') and status = 'pending' and length(trim(project_details)) > 0);
end
$migration$;
notify pgrst, 'reload schema';
