-- Relance du Sergent-Chef : notification aux pompiers sans séance depuis N jours (fonction envoyer-rappels).
-- Réglages de l'appli (lisibles par tous les comptes connectés, modifiables par l'admin).
create table if not exists public.reglages_icp (
  cle text primary key,
  valeur jsonb not null,
  maj timestamptz not null default now()
);
alter table public.reglages_icp enable row level security;
create policy "Lecture reglages" on public.reglages_icp for select to authenticated using (true);
create policy "Admin reglages" on public.reglages_icp for all to authenticated
  using (public.est_admin_icp()) with check (public.est_admin_icp());
insert into public.reglages_icp (cle, valeur) values ('relance', '{"actif": true, "jours": 7, "heure": "18:30"}')
  on conflict (cle) do nothing;
-- Date de la dernière relance envoyée à chaque pompier (écrite par la fonction, lue par l'admin).
create table if not exists public.relances_icp (
  pompier_id integer primary key references public.pompiers(id) on delete cascade,
  derniere date not null
);
alter table public.relances_icp enable row level security;
create policy "Admin relances" on public.relances_icp for all to authenticated
  using (public.est_admin_icp()) with check (public.est_admin_icp());
