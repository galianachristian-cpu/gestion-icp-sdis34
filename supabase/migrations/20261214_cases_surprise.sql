-- Séance surprise du lundi : chaque pompier coche la surprise de la semaine (jour = le lundi)
alter table public.cases_perso drop constraint if exists cases_perso_type_check;
alter table public.cases_perso add constraint cases_perso_type_check check (type = any (array['avent','defi_jour','surprise']));
