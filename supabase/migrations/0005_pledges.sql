-- 0005_pledges.sql
-- pledges table + RLS + active-pledge contact policy

create table if not exists public.pledges (
  id uuid primary key default gen_random_uuid(),
  need_id uuid not null references public.needs(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  donor_profile_id uuid not null references public.profiles(id) on delete cascade,
  item_name text not null,
  quantity integer not null check (quantity between 1 and 10000),
  condition public.item_condition not null,
  condition_notes text check (char_length(condition_notes) <= 200),
  handoff public.handoff not null default 'dropoff',
  status public.pledge_status not null default 'pledged',
  photo_path text,
  ai_used boolean not null default false,
  ai_suggestion jsonb,
  acknowledged_unverified_at timestamptz not null,
  food_ack_at timestamptz,
  actual_quantity integer,
  reject_reason text,
  idempotency_key text not null,
  delivered_at timestamptz,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  unique (donor_profile_id, idempotency_key)
);

create index if not exists pledges_need_status_idx on public.pledges (need_id, status);
create index if not exists pledges_org_status_idx on public.pledges (organization_id, status);
create index if not exists pledges_donor_idx on public.pledges (donor_profile_id);

alter table public.pledges enable row level security;

create policy pledges_select_parties
  on public.pledges
  for select
  to authenticated
  using (
    donor_profile_id = public.current_profile_id()
    or exists (
      select 1 from public.organizations o
      where o.id = pledges.organization_id
        and o.owner_profile_id = public.current_profile_id()
    )
    or public.is_admin()
  );

-- Active pledge lets the organization owner read the donor's private contact
create policy private_contacts_active_pledge_org_select
  on public.private_contacts
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.pledges p
      join public.organizations o on o.id = p.organization_id
      where p.donor_profile_id = private_contacts.profile_id
        and p.status in ('pledged', 'delivered')
        and o.owner_profile_id = public.current_profile_id()
    )
  );

