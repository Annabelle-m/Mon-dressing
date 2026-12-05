-- Les saisons passent à quatre valeurs (spring, summer, autumn, winter) : « mi-saison » disparaît.
update public.garments
set seasons = array_remove(seasons, 'mid_season') || array['spring', 'autumn']
where 'mid_season' = any(seasons);

update public.outfits
set season = null
where season = 'mid_season';
