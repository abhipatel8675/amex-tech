alter table public.prospect_runs
  add column if not exists search_kind text not null default 'buyer'
  check (search_kind in ('buyer', 'contract'));
