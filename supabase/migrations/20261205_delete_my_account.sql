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
