-- Mon Dressing — schéma Supabase (à exécuter dans SQL Editor)

create table if not exists public.garments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  category text not null check (category in (
    'tops','sweater','sweatshirt','jacket','pants','jeans','shorts','skirt','dress','coat','accessories','shoes')),
  subcategory text check (subcategory is null or subcategory in (
    'tshirt_short','tshirt_long','tank','blouse','top','shirt','polo','bodysuit','crop_top','sweater_light','sweater_warm','turtleneck','cardigan','sweat_hooded','sweat_no_hood','sweat_sport','sweat_zip','blazer','leather_jacket','denim_jacket','bomber','tailored_pants','wide_pants','straight_pants','cargo','jogger','leggings','skinny_jeans','straight_jeans','wide_jeans','mom_jeans','flare_jeans','denim_shorts','chic_shorts','sport_shorts','bermuda','mini_skirt','midi_skirt','long_skirt','pleated_skirt','mini_dress','midi_dress','maxi_dress','evening_dress','shirt_dress','knit_dress','long_coat','trench','puffer','parka','belt','beanie','cap','glasses','bag','earrings','ring','necklace','scarf','gloves','hat','watch','bracelet','hair_accessory','boots','ankle_boots','sneakers','ballerinas','sandals','heels','loafers','mules','derbies','espadrilles')),
  colors text[] not null default '{}',
  formality smallint not null default 3 check (formality between 1 and 5),
  seasons text[] not null default '{}',
  occasions text[] not null default '{}',
  brand text not null default '',
  size text not null default '',
  is_active boolean not null default true,
  image_path text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.outfits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  description text not null default '',
  garment_ids uuid[] not null,
  occasion text,
  season text,
  score numeric,
  is_favorite boolean not null default false,
  source text not null default 'ai' check (source in ('ai','manual')),
  created_at timestamptz not null default now()
);

create index if not exists garments_user_idx on public.garments(user_id, created_at desc);
create index if not exists outfits_user_idx on public.outfits(user_id, created_at desc);

-- Row Level Security : chaque utilisatrice ne voit que ses données
alter table public.garments enable row level security;
alter table public.outfits enable row level security;

create policy "garments_own" on public.garments
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "outfits_own" on public.outfits
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Storage : bucket privé, un dossier par utilisatrice (<user_id>/fichier.jpg)
insert into storage.buckets (id, name, public)
values ('garments', 'garments', false)
on conflict (id) do nothing;

create policy "garments_files_select" on storage.objects
  for select using (bucket_id = 'garments' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "garments_files_insert" on storage.objects
  for insert with check (bucket_id = 'garments' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "garments_files_delete" on storage.objects
  for delete using (bucket_id = 'garments' and (storage.foldername(name))[1] = auth.uid()::text);
-- Tenues proposées par l'IA que l'utilisatrice n'aime pas : l'IA apprend à les éviter.
create table if not exists public.disliked_outfits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  garment_ids uuid[] not null,
  created_at timestamptz not null default now()
);

create index if not exists disliked_outfits_user_idx on public.disliked_outfits(user_id, created_at desc);

alter table public.disliked_outfits enable row level security;

create policy "disliked_outfits_own" on public.disliked_outfits
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Suppression de compte en libre-service : la personne connectée supprime son propre compte.
-- Les vêtements, tenues et refus sont supprimés en cascade (on delete cascade sur user_id).
-- Les photos du stockage sont supprimées côté application avant l'appel (l'API de stockage l'exige).
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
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
alter table public.style_profiles add column if not exists hidden_categories text[] not null default '{}';

-- Sous-catégories masquées (Profil > Catégories masquées).
alter table public.style_profiles add column if not exists hidden_subcategories text[] not null default '{}';
