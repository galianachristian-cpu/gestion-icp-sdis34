-- Code de la boîte à clé de la salle : saisi par l'admin dans l'app, lu seulement par les comptes connectés
-- (pas le compte écran de la télé, pas les visiteurs). Jamais écrit dans le dépôt.
create table if not exists public.salle_code(
  id integer primary key default 1 check (id = 1),
  code text not null,
  maj timestamptz not null default now()
);
alter table public.salle_code enable row level security;
drop policy if exists "Code salle lecture" on public.salle_code;
create policy "Code salle lecture" on public.salle_code for select using (type_compte_icp() in ('admin','chef','pompier','equipe'));
drop policy if exists "Code salle admin" on public.salle_code;
create policy "Code salle admin" on public.salle_code for all using (est_admin_icp()) with check (est_admin_icp());
