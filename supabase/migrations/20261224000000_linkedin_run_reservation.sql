-- A dashboard click and a cron tick can arrive together. Reserve one paid run.
create unique index if not exists prospect_runs_linkedin_active_idx
  on public.prospect_runs (source)
  where source = 'linkedin' and status = 'running';
