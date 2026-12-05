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
