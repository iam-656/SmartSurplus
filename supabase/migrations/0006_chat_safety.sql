-- 0006_chat_safety.sql
-- messages, blocks, reports with RLS enabled

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  pledge_id uuid not null references public.pledges(id) on delete cascade,
  sender_profile_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_pledge_created_idx on public.messages (pledge_id, created_at);

alter table public.messages enable row level security;

create table if not exists public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

alter table public.blocks enable row level security;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type public.report_target not null,
  target_id uuid not null,
  reason public.report_reason not null,
  details text check (char_length(details) <= 500),
  status public.report_status not null default 'open',
  created_at timestamptz not null default now(),
  unique (reporter_id, target_type, target_id)
);

create index if not exists reports_status_created_idx on public.reports (status, created_at);

alter table public.reports enable row level security;

create policy messages_select_parties
  on public.messages
  for select
  to authenticated
  using (
    exists (
      select 1 from public.pledges p
      left join public.organizations o on o.id = p.organization_id
      where p.id = messages.pledge_id
        and (
          p.donor_profile_id = public.current_profile_id()
          or o.owner_profile_id = public.current_profile_id()
        )
    )
    or (
      public.is_admin()
      and exists (
        select 1 from public.reports r
        where r.target_type = 'message'
          and r.target_id = messages.id
          and r.status = 'open'
      )
    )
  );

create policy blocks_owner_all
  on public.blocks
  for all
  to authenticated
  using (blocker_id = public.current_profile_id())
  with check (blocker_id = public.current_profile_id());

create policy reports_select_own_or_admin
  on public.reports
  for select
  to authenticated
  using (reporter_id = public.current_profile_id() or public.is_admin());

