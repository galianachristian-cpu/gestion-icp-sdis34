-- Rame en direct : résultats des séances (pour les records perso et du centre).
-- Chacun n'écrit que ses propres résultats ; tous les comptes connectés peuvent lire (records affichés en salle).
create table if not exists public.rame_resultats (
  id bigint generated always as identity primary key,
  pompier_id integer not null default public.mon_pompier_id_icp() references public.pompiers(id) on delete cascade,
  machine text not null default 'rameur' check (machine in ('rameur','skierg')),
  distance integer not null check (distance > 0),
  temps numeric not null check (temps > 0),
  cree_le timestamptz not null default now()
);
create index if not exists rame_resultats_idx on public.rame_resultats (machine, distance, temps);
alter table public.rame_resultats enable row level security;
create policy "Lecture rame" on public.rame_resultats for select to authenticated using (true);
create policy "Mon resultat rame" on public.rame_resultats for insert to authenticated
  with check (pompier_id = public.mon_pompier_id_icp());
create policy "Admin rame" on public.rame_resultats for all to authenticated
  using (public.est_admin_icp()) with check (public.est_admin_icp());
