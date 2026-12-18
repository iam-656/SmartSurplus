-- 0004_needs.sql
-- needs, need_dropoff, needs_board view

create table if not exists public.needs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  category public.item_category not null,
  item_name text not null check (char_length(item_name) between 1 and 80),
  quantity_needed integer not null check (quantity_needed between 1 and 10000),
  quantity_pledged integer not null default 0 check (quantity_pledged >= 0),
  quantity_received integer not null default 0 check (quantity_received >= 0),
  deadline timestamptz not null,
  min_condition public.item_condition not null default 'worn',
  condition_rules text check (char_length(condition_rules) <= 500),
  status public.need_status not null default 'open',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  constraint needs_quantities_valid check (quantity_pledged + quantity_received <= quantity_needed)
);

create index if not exists needs_org_idx on public.needs (organization_id);
create index if not exists needs_status_deadline_idx on public.needs (status, deadline);
create index if not exists needs_category_idx on public.needs (category);

alter table public.needs enable row level security;

create table if not exists public.need_dropoff (
  need_id uuid primary key references public.needs(id) on delete cascade,
  details text check (char_length(details) <= 500),
  created_at timestamptz not null default now()
);

alter table public.need_dropoff enable row level security;

-- RLS: needs (writes via RPC functions only in Slice S1)
create policy needs_select_public
  on public.needs
  for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.organizations o
      where o.id = needs.organization_id
        and (
          (o.status = 'approved' and needs.status = 'open')
          or o.owner_profile_id = public.current_profile_id()
          or public.is_admin()
        )
    )
  );

-- RLS: need_dropoff (authenticated only; never anon)
create policy need_dropoff_select_auth
  on public.need_dropoff
  for select
  to authenticated
  using (
    exists (
      select 1 from public.needs n
      join public.organizations o on o.id = n.organization_id
      where n.id = need_dropoff.need_id
        and (
          (o.status = 'approved' and n.status = 'open')
          or o.owner_profile_id = public.current_profile_id()
          or public.is_admin()
        )
    )
  );

create or replace view public.needs_board
with (security_invoker = true) as
select
  n.*,
  (n.quantity_needed - n.quantity_pledged - n.quantity_received) as quantity_remaining,
  o.name as organization_name,
  o.city as organization_city
from public.needs n
join public.organizations o on o.id = n.organization_id
where o.status = 'approved' and n.status = 'open';

