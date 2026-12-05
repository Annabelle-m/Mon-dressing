-- Sous-catégories masquées par l'utilisatrice (Profil > Catégories masquées).
alter table public.style_profiles add column if not exists hidden_subcategories text[] not null default '{}';
