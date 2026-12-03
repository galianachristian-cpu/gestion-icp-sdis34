-- Audit de décembre 2026 : index sur les clés étrangères des tables ICP (lectures plus rapides)
-- et règles d'accès réécrites avec (select auth.jwt()) : calculé une seule fois par requête au lieu d'une fois par ligne.
-- Le comportement (qui voit / qui écrit quoi) ne change pas.
create index if not exists comptes_app_pompier_id_idx on public.comptes_app (pompier_id);
create index if not exists defis_bravos_pompier_id_idx on public.defis_bravos (pompier_id);
create index if not exists defis_contrib_pompier_id_idx on public.defis_contrib (pompier_id);
create index if not exists duels_adversaire_idx on public.duels (adversaire);
create index if not exists duels_challenger_idx on public.duels (challenger);
create index if not exists duels_defi_id_idx on public.duels (defi_id);
create index if not exists inscriptions_icp_pompier_id_idx on public.inscriptions_icp (pompier_id);
create index if not exists photos_seances_pompier_id_idx on public.photos_seances (pompier_id);
create index if not exists rame_resultats_pompier_id_idx on public.rame_resultats (pompier_id);

drop policy if exists "Lecture propre" on public.comptes_app;
create policy "Lecture propre" on public.comptes_app for select to authenticated
  using (email = lower((select auth.jwt()) ->> 'email') or est_admin_icp());

drop policy if exists "Mes cases lecture" on public.cases_perso;
create policy "Mes cases lecture" on public.cases_perso for select to authenticated
  using (email = lower((select auth.jwt()) ->> 'email') or est_admin_icp());
drop policy if exists "Mes cases ajout" on public.cases_perso;
create policy "Mes cases ajout" on public.cases_perso for insert to authenticated
  with check (email = lower((select auth.jwt()) ->> 'email') and jour <= ((now() at time zone 'Europe/Paris')::date + 1));
drop policy if exists "Mes cases retrait" on public.cases_perso;
create policy "Mes cases retrait" on public.cases_perso for delete to authenticated
  using (email = lower((select auth.jwt()) ->> 'email'));

drop policy if exists "Signaler une panne" on public.pannes;
create policy "Signaler une panne" on public.pannes for insert to authenticated
  with check (type_compte_icp() is not null and signale_par = lower((select auth.jwt()) ->> 'email') and statut = 'ouverte' and notifie = false);

-- déclencheur interne : inutile de pouvoir l'appeler de l'extérieur
revoke execute on function public.verifier_inscription_icp() from anon, authenticated;
