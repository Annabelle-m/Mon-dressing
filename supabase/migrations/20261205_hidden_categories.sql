-- Catégories de vêtements masquées par l'utilisatrice (Profil > Catégories masquées).
alter table public.style_profiles add column if not exists hidden_categories text[] not null default '{}';
