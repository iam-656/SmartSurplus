-- 0011_ping.sql
-- Lightweight health ping function for GET /api/health (B-53)

create or replace function public.ping()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select true;
$$;

