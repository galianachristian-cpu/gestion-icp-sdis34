-- Défis en binôme : chacun invite un collègue, l'invité accepte ; l'admin tire au sort ceux qui restent seuls.
-- statut « attente » = invitation envoyée par pompier_a à pompier_b ; « ok » = binôme formé (pompier_c : trio éventuel).
create table if not exists public.defis_binomes(
  id bigint generated always as identity primary key,
  defi_id bigint not null references public.defis(id) on delete cascade,
  pompier_a integer not null,
  pompier_b integer not null,
  pompier_c integer,
  statut text not null default 'attente' check (statut in ('attente','ok')),
  cree_le timestamptz not null default now(),
  check (pompier_a <> pompier_b)
);
create index if not exists defis_binomes_defi on public.defis_binomes(defi_id);
alter table public.defis_binomes enable row level security;

-- choix possible tant que le défi n'a pas commencé (l'admin, lui, peut toujours corriger)
create or replace function public.defi_pas_commence(p_defi bigint) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from defis where id = p_defi and debut > (now() at time zone 'Europe/Paris')::date)
$$;

-- une personne ne peut être que dans un seul binôme formé par défi
create or replace function public.defis_binomes_verif() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.statut = 'ok' and exists(
    select 1 from defis_binomes x where x.defi_id = new.defi_id and x.statut = 'ok' and x.id <> new.id
      and (x.pompier_a in (new.pompier_a,new.pompier_b,coalesce(new.pompier_c,-1))
        or x.pompier_b in (new.pompier_a,new.pompier_b,coalesce(new.pompier_c,-1))
        or coalesce(x.pompier_c,-2) in (new.pompier_a,new.pompier_b,coalesce(new.pompier_c,-1)))) then
    raise exception 'Cette personne a déjà un binôme pour ce défi';
  end if;
  if tg_op = 'UPDATE' and not est_admin_icp() and (new.pompier_a <> old.pompier_a or new.pompier_b <> old.pompier_b
     or new.pompier_c is distinct from old.pompier_c or new.defi_id <> old.defi_id) then
    raise exception 'Seule la réponse à l''invitation peut être modifiée';
  end if;
  return new;
end $$;
drop trigger if exists defis_binomes_verif on public.defis_binomes;
create trigger defis_binomes_verif before insert or update on public.defis_binomes for each row execute function public.defis_binomes_verif();

drop policy if exists "Binomes lecture" on public.defis_binomes;
create policy "Binomes lecture" on public.defis_binomes for select using (type_compte_icp() is not null);
drop policy if exists "Binomes invitation" on public.defis_binomes;
create policy "Binomes invitation" on public.defis_binomes for insert with check (
  est_admin_icp() or (pompier_a = mon_pompier_id_icp() and statut = 'attente' and pompier_c is null and defi_pas_commence(defi_id)));
drop policy if exists "Binomes reponse" on public.defis_binomes;
create policy "Binomes reponse" on public.defis_binomes for update using (
  est_admin_icp() or (pompier_b = mon_pompier_id_icp() and defi_pas_commence(defi_id)))
  with check (est_admin_icp() or (pompier_b = mon_pompier_id_icp() and defi_pas_commence(defi_id)));
drop policy if exists "Binomes retrait" on public.defis_binomes;
create policy "Binomes retrait" on public.defis_binomes for delete using (
  est_admin_icp() or (mon_pompier_id_icp() in (pompier_a,pompier_b) and defi_pas_commence(defi_id)));
