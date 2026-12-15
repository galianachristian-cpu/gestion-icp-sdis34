-- Message du chef : affiché sur la télé et l'accueil jusqu'à la date choisie (lu par tous les comptes, écrit par l'admin)
create table if not exists public.messages_centre(
  id bigint generated always as identity primary key,
  texte text not null check (char_length(texte) between 1 and 200),
  jusqua date not null,
  cree_le timestamptz not null default now()
);
alter table public.messages_centre enable row level security;
drop policy if exists "Messages lecture" on public.messages_centre;
create policy "Messages lecture" on public.messages_centre for select using (type_compte_icp() is not null);
drop policy if exists "Messages admin" on public.messages_centre;
create policy "Messages admin" on public.messages_centre for all using (est_admin_icp()) with check (est_admin_icp());

-- Joker blessure / congés : la flamme de régularité ne s'éteint pas pendant la pause
create table if not exists public.flamme_pauses(
  id bigint generated always as identity primary key,
  pompier_id integer not null,
  debut date not null,
  fin date not null,
  motif text not null default 'blessure' check (motif in ('blessure','conges','stage','autre')),
  cree_le timestamptz not null default now(),
  check (fin >= debut and fin - debut <= 62)
);
alter table public.flamme_pauses enable row level security;
drop policy if exists "Pauses lecture" on public.flamme_pauses;
create policy "Pauses lecture" on public.flamme_pauses for select using (type_compte_icp() is not null);
drop policy if exists "Pauses ajout" on public.flamme_pauses;
create policy "Pauses ajout" on public.flamme_pauses for insert with check (est_admin_icp() or pompier_id = mon_pompier_id_icp());
drop policy if exists "Pauses modif" on public.flamme_pauses;
create policy "Pauses modif" on public.flamme_pauses for update using (est_admin_icp() or pompier_id = mon_pompier_id_icp()) with check (est_admin_icp() or pompier_id = mon_pompier_id_icp());
drop policy if exists "Pauses retrait" on public.flamme_pauses;
create policy "Pauses retrait" on public.flamme_pauses for delete using (est_admin_icp() or pompier_id = mon_pompier_id_icp());

-- Boîte à idées : chacun voit les siennes et les idées adoptées ; l'admin voit tout et répond
create table if not exists public.idees_boite(
  id bigint generated always as identity primary key,
  pompier_id integer not null,
  texte text not null check (char_length(texte) between 3 and 600),
  statut text not null default 'nouvelle' check (statut in ('nouvelle','lue','adoptee','pas_retenue')),
  reponse text check (reponse is null or char_length(reponse) <= 400),
  cree_le timestamptz not null default now()
);
alter table public.idees_boite enable row level security;
drop policy if exists "Idees lecture" on public.idees_boite;
create policy "Idees lecture" on public.idees_boite for select using (
  est_admin_icp() or pompier_id = mon_pompier_id_icp() or (statut = 'adoptee' and type_compte_icp() is not null));
drop policy if exists "Idees ajout" on public.idees_boite;
create policy "Idees ajout" on public.idees_boite for insert with check (
  est_admin_icp() or (pompier_id = mon_pompier_id_icp() and statut = 'nouvelle' and reponse is null));
drop policy if exists "Idees admin" on public.idees_boite;
create policy "Idees admin" on public.idees_boite for update using (est_admin_icp()) with check (est_admin_icp());
drop policy if exists "Idees retrait" on public.idees_boite;
create policy "Idees retrait" on public.idees_boite for delete using (est_admin_icp() or (pompier_id = mon_pompier_id_icp() and statut = 'nouvelle'));
