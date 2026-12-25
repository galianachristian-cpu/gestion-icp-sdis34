-- Défis proposés par les pompiers, puis choisis par un vote nominatif visible de tous les comptes connectés.
-- N'ajoute que trois tables : aucune table existante n'est modifiée. Elles ne contiennent que le numéro du pompier,
-- sa proposition et son vote (aucun résultat ICP, aucun e-mail).
-- Pas de clé étrangère vers pompiers, comme pour idees_boite : une réécriture des fiches ne doit pas effacer les votes.

-- Un tour de vote : ouvert jusqu'au soir de la date « fin », ou jusqu'à ce que l'admin le ferme (clos)
create table if not exists public.defis_tours(
  id bigint generated always as identity primary key,
  fin date not null,
  clos boolean not null default false,
  cree_le timestamptz not null default now()
);
create unique index if not exists defis_tours_un_seul on public.defis_tours((true)) where not clos;

create table if not exists public.defis_propositions(
  id bigint generated always as identity primary key,
  pompier_id integer not null,
  titre text not null check (char_length(titre) between 3 and 60),
  theme text not null check (theme in ('rameur','ski','velo','course','gainage','pompes','tractions','escaliers','seances','libre')),
  unite text not null check (char_length(unite) between 1 and 20),
  objectif numeric not null check (objectif > 0 and objectif <= 10000000),
  duree_jours integer not null default 30 check (duree_jours between 7 and 31),
  pourquoi text check (pourquoi is null or char_length(pourquoi) <= 200),
  statut text not null default 'attente' check (statut in ('attente','retenue','ecartee','gagnante')),
  reponse text check (reponse is null or char_length(reponse) <= 200),
  tour_id bigint references public.defis_tours(id) on delete set null,
  defi_id bigint references public.defis(id) on delete set null,
  cree_le timestamptz not null default now()
);
-- une seule proposition en cours par personne (une idée gagnante ou écartée laisse la place à une nouvelle)
create unique index if not exists defis_propositions_une on public.defis_propositions(pompier_id) where statut in ('attente','retenue');

-- une voix par personne et par tour
create table if not exists public.defis_votes(
  tour_id bigint not null references public.defis_tours(id) on delete cascade,
  pompier_id integer not null,
  proposition_id bigint not null references public.defis_propositions(id) on delete cascade,
  cree_le timestamptz not null default now(),
  primary key (tour_id, pompier_id)
);
create index if not exists defis_votes_prop on public.defis_votes(proposition_id);

alter table public.defis_tours enable row level security;
alter table public.defis_propositions enable row level security;
alter table public.defis_votes enable row level security;

-- le vote est ouvert et la proposition fait bien partie de ce tour
create or replace function public.defi_vote_possible(p_tour bigint, p_prop bigint) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.defis_tours t join public.defis_propositions p on p.tour_id = t.id
    where t.id = p_tour and p.id = p_prop and p.statut = 'retenue'
      and not t.clos and t.fin >= (now() at time zone 'Europe/Paris')::date)
$$;
-- l'auteur peut retirer son idée tant qu'elle n'est pas dans un vote dont le gagnant reste à désigner
create or replace function public.defi_prop_retirable(p_tour bigint) returns boolean
language sql stable security definer set search_path = '' as $$
  select p_tour is null or exists(select 1 from public.defis_propositions where tour_id = p_tour and statut = 'gagnante')
$$;

-- rien pour les visiteurs non connectés, en plus des règles ci-dessous ; aucun compte de l'appli ne peut vider une table
revoke all on public.defis_tours, public.defis_propositions, public.defis_votes from anon;
revoke truncate, references, trigger on public.defis_tours, public.defis_propositions, public.defis_votes from authenticated;
revoke all on function public.defi_vote_possible(bigint, bigint), public.defi_prop_retirable(bigint) from public, anon;
grant execute on function public.defi_vote_possible(bigint, bigint), public.defi_prop_retirable(bigint) to authenticated, service_role;

drop policy if exists "Tours lecture" on public.defis_tours;
create policy "Tours lecture" on public.defis_tours for select to authenticated using (type_compte_icp() is not null);
drop policy if exists "Tours admin" on public.defis_tours;
create policy "Tours admin" on public.defis_tours for all to authenticated using (est_admin_icp()) with check (est_admin_icp());

-- une idée en attente ou écartée n'est vue que par son auteur et l'admin ; validée, elle est vue de tous
drop policy if exists "Propositions lecture" on public.defis_propositions;
create policy "Propositions lecture" on public.defis_propositions for select to authenticated using (
  est_admin_icp() or pompier_id = mon_pompier_id_icp() or (statut in ('retenue','gagnante') and type_compte_icp() is not null));
drop policy if exists "Propositions ajout" on public.defis_propositions;
create policy "Propositions ajout" on public.defis_propositions for insert to authenticated with check (
  pompier_id = mon_pompier_id_icp() and statut = 'attente' and reponse is null and tour_id is null and defi_id is null);
drop policy if exists "Propositions retrait" on public.defis_propositions;
create policy "Propositions retrait" on public.defis_propositions for delete to authenticated using (
  pompier_id = mon_pompier_id_icp() and statut in ('attente','retenue') and defi_prop_retirable(tour_id));
drop policy if exists "Propositions admin" on public.defis_propositions;
create policy "Propositions admin" on public.defis_propositions for all to authenticated using (est_admin_icp()) with check (est_admin_icp());

-- votes : vus de tous, chacun ne pose et ne change que le sien, tant que le vote est ouvert.
-- L'admin passe par la même règle de date (son compte n'est pas relié à une fiche, d'où est_admin_icp()).
drop policy if exists "Votes lecture" on public.defis_votes;
create policy "Votes lecture" on public.defis_votes for select to authenticated using (type_compte_icp() is not null);
drop policy if exists "Votes ajout" on public.defis_votes;
create policy "Votes ajout" on public.defis_votes for insert to authenticated with check (
  (pompier_id = mon_pompier_id_icp() or est_admin_icp()) and defi_vote_possible(tour_id, proposition_id));
drop policy if exists "Votes modif" on public.defis_votes;
create policy "Votes modif" on public.defis_votes for update to authenticated using (
  pompier_id = mon_pompier_id_icp() or est_admin_icp())
  with check ((pompier_id = mon_pompier_id_icp() or est_admin_icp()) and defi_vote_possible(tour_id, proposition_id));
