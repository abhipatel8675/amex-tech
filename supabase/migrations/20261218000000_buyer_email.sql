-- One conditional claim per request. Ambiguous SMTP outcomes stay locked for review.
alter table public.prospects add column if not exists buyer_email jsonb;
notify pgrst, 'reload schema';
