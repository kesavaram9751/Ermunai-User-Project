-- Run once in the Supabase SQL editor: creates the "clients" table used by
-- checkout (server writes with the service role) and the admin Clients page.
create table if not exists public.clients (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_clients_updated_at on public.clients;
create trigger set_clients_updated_at
before update on public.clients
for each row execute function public.set_updated_at();

alter table public.clients enable row level security;

drop policy if exists "admin manage clients" on public.clients;
create policy "admin manage clients" on public.clients
for all using (public.has_admin_role(array['Super Admin','Admin','Support Staff','Marketing Team']))
with check (public.has_admin_role(array['Super Admin','Admin','Support Staff','Marketing Team']));
