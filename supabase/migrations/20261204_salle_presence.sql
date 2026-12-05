-- « Qui est à la salle ? » : chacun signale qu'il s'entraîne (efface tout seul après 90 min).
create table if not exists public.salle_presence(
  pompier_id bigint primary key references public.pompiers(id) on delete cascade,
  depuis timestamptz not null default now(),
  jusqua timestamptz not null default now()+interval '90 minutes',
  activite text check (activite is null or length(activite)<=40)
);
alter table public.salle_presence enable row level security;
create policy "Lecture presence" on public.salle_presence for select to authenticated using (type_compte_icp() is not null);
create policy "Ma presence" on public.salle_presence for all to authenticated using (pompier_id = mon_pompier_id_icp()) with check (pompier_id = mon_pompier_id_icp() and jusqua <= now()+interval '3 hours');
create policy "Admin presence" on public.salle_presence for all to authenticated using (est_admin_icp()) with check (est_admin_icp());
grant select,insert,update,delete on public.salle_presence to authenticated;
