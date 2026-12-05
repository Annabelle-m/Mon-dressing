-- Morphologie de chaque utilisatrice (une ligne par compte), utilisée par la styliste IA.
create table if not exists public.style_profiles (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  height text check (height in ('petite', 'average', 'tall')),
  build text check (build in ('slim', 'in_shape', 'average', 'curvy')),
  body_shape text check (body_shape in ('h', 'x', 'a', 'v', 'o', 'unknown')),
  highlight text[] not null default '{}',
  downplay text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.style_profiles enable row level security;

create policy "style_profiles_select_own" on public.style_profiles
  for select using (user_id = auth.uid());
create policy "style_profiles_insert_own" on public.style_profiles
  for insert with check (user_id = auth.uid());
create policy "style_profiles_update_own" on public.style_profiles
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "style_profiles_delete_own" on public.style_profiles
  for delete using (user_id = auth.uid());
