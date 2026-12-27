alter table public.prospect_runs
  drop constraint if exists prospect_runs_search_kind_check,
  add constraint prospect_runs_search_kind_check
  check (search_kind in ('buyer', 'contract', 'reactions'));
