-- Additive diagnostics only. Historical rows are deliberately left unattributed.
alter table public.prospect_runs
  add column if not exists search_criteria jsonb,
  add column if not exists diagnostics jsonb,
  add column if not exists finished_at timestamptz;

alter table public.prospects
  add column if not exists discovery_run_id uuid references public.prospect_runs(id) on delete set null,
  add column if not exists discovered_at timestamptz,
  add column if not exists qualified_at timestamptz,
  add column if not exists visible_at timestamptz,
  add column if not exists screening_retry_at timestamptz,
  add column if not exists manual_feedback jsonb,
  add column if not exists canonical_key text;

create index if not exists prospects_discovery_run_idx on public.prospects(discovery_run_id) where discovery_run_id is not null;
create index if not exists prospects_source_identity_idx on public.prospects(platform, external_id) where external_id is not null;
create index if not exists prospects_canonical_key_idx on public.prospects(canonical_key) where canonical_key is not null;
create index if not exists prospects_screening_retry_idx on public.prospects(screening_retry_at) where status='pending_ai';

-- No data deletion, no policy changes, no new service permissions.
