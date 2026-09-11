-- CMR RH (SR Consulting) - esquema Supabase v3
-- Ejecutar en: Supabase Dashboard -> SQL Editor -> New query -> Run

create table if not exists public.cmr_data (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.cmr_data enable row level security;

-- La app no tiene login de usuarios (se dejó así a propósito, ver conversación).
-- Esta política permite que cualquiera con la anon key lea y escriba esta tabla.
-- No compartas la URL de la app públicamente.
drop policy if exists "cmr_data_anon_all" on public.cmr_data;
create policy "cmr_data_anon_all"
on public.cmr_data
for all
to anon
using (true)
with check (true);
