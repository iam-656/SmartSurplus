-- 0012_s1_rpcs.sql
-- Slice S1 RPCs: admin approval/reject/suspend, create_need, update_need, close_need

create or replace function public.approve_organization(p_org_id uuid, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_admin_id uuid := public.current_profile_id();
  v_status public.org_status;
begin
  if not public.is_admin() then
    raise exception 'FORBIDDEN';
  end if;

  select status into v_status
  from public.organizations
  where id = p_org_id
  for update;

  if v_status is null then
    raise exception 'NOT_FOUND';
  end if;

  if v_status = 'approved' then
    return;
  end if;

  update public.organizations
  set status = 'approved', status_reason = p_note
  where id = p_org_id;

  insert into public.admin_actions (admin_id, action, target_type, target_id, note)
  values (v_admin_id, 'approve_organization', 'organization', p_org_id, p_note);
end;
$$;

create or replace function public.reject_organization(p_org_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_admin_id uuid := public.current_profile_id();
begin
  if not public.is_admin() then
    raise exception 'FORBIDDEN';
  end if;

  update public.organizations
  set status = 'rejected', status_reason = p_reason
  where id = p_org_id;

  if not found then
    raise exception 'NOT_FOUND';
  end if;

  insert into public.admin_actions (admin_id, action, target_type, target_id, note)
  values (v_admin_id, 'reject_organization', 'organization', p_org_id, p_reason);
end;
$$;

create or replace function public.suspend_organization(p_org_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_admin_id uuid := public.current_profile_id();
begin
  if not public.is_admin() then
    raise exception 'FORBIDDEN';
  end if;

  update public.organizations
  set status = 'suspended', status_reason = p_reason
  where id = p_org_id;

  if not found then
    raise exception 'NOT_FOUND';
  end if;

  insert into public.admin_actions (admin_id, action, target_type, target_id, note)
  values (v_admin_id, 'suspend_organization', 'organization', p_org_id, p_reason);
end;
$$;

create or replace function public.create_need(
  p_category public.item_category,
  p_item_name text,
  p_quantity_needed integer,
  p_deadline timestamptz,
  p_min_condition public.item_condition default 'worn',
  p_condition_rules text default null,
  p_dropoff_details text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile_id uuid := public.current_profile_id();
  v_org record;
  v_need_id uuid;
begin
  if v_profile_id is null then
    raise exception 'FORBIDDEN';
  end if;

  select id, status into v_org
  from public.organizations
  where owner_profile_id = v_profile_id;

  if v_org.id is null then
    raise exception 'FORBIDDEN';
  end if;

  if v_org.status <> 'approved' then
    raise exception 'ORG_NOT_APPROVED';
  end if;

  if p_quantity_needed < 1 or p_quantity_needed > 10000 then
    raise exception 'INVALID_INPUT: quantity must be between 1 and 10000';
  end if;

  if p_deadline <= now() then
    raise exception 'INVALID_INPUT: deadline must be in the future';
  end if;

  if char_length(trim(p_item_name)) < 1 or char_length(trim(p_item_name)) > 80 then
    raise exception 'INVALID_INPUT: item_name must be 1 to 80 characters';
  end if;

  insert into public.needs (
    organization_id, category, item_name, quantity_needed,
    deadline, min_condition, condition_rules, status
  )
  values (
    v_org.id, p_category, trim(p_item_name), p_quantity_needed,
    p_deadline, p_min_condition, p_condition_rules, 'open'
  )
  returning id into v_need_id;

  if p_dropoff_details is not null and char_length(trim(p_dropoff_details)) > 0 then
    insert into public.need_dropoff (need_id, details)
    values (v_need_id, left(trim(p_dropoff_details), 500));
  end if;

  return v_need_id;
end;
$$;

create or replace function public.update_need(
  p_need_id uuid,
  p_item_name text default null,
  p_quantity_needed integer default null,
  p_deadline timestamptz default null,
  p_min_condition public.item_condition default null,
  p_condition_rules text default null,
  p_dropoff_details text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile_id uuid := public.current_profile_id();
  v_need record;
  v_owner_id uuid;
  v_min_qty integer;
  v_new_qty integer;
  v_new_status public.need_status;
begin
  select n.*, o.owner_profile_id into v_need
  from public.needs n
  join public.organizations o on o.id = n.organization_id
  where n.id = p_need_id
  for update of n;

  if v_need.id is null then
    raise exception 'NOT_FOUND';
  end if;

  v_owner_id := v_need.owner_profile_id;
  if v_owner_id <> v_profile_id then
    raise exception 'FORBIDDEN';
  end if;

  v_min_qty := v_need.quantity_pledged + v_need.quantity_received;
  v_new_qty := coalesce(p_quantity_needed, v_need.quantity_needed);

  if v_new_qty < v_min_qty then
    raise exception 'INVALID_INPUT: minimum quantity is %', v_min_qty;
  end if;

  if v_new_qty > 10000 then
    raise exception 'INVALID_INPUT: quantity cannot exceed 10000';
  end if;

  v_new_status := v_need.status;
  if v_need.status = 'fulfilled' and v_new_qty > v_need.quantity_received then
    v_new_status := 'open';
  end if;

  update public.needs
  set
    item_name = coalesce(nullif(trim(p_item_name), ''), item_name),
    quantity_needed = v_new_qty,
    deadline = coalesce(p_deadline, deadline),
    min_condition = coalesce(p_min_condition, min_condition),
    condition_rules = coalesce(p_condition_rules, condition_rules),
    status = v_new_status
  where id = p_need_id;

  if p_dropoff_details is not null then
    insert into public.need_dropoff (need_id, details)
    values (p_need_id, left(trim(p_dropoff_details), 500))
    on conflict (need_id) do update set details = excluded.details;
  end if;
end;
$$;

create or replace function public.close_need(p_need_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile_id uuid := public.current_profile_id();
  v_need record;
begin
  select n.id, n.status, o.owner_profile_id into v_need
  from public.needs n
  join public.organizations o on o.id = n.organization_id
  where n.id = p_need_id
  for update of n;

  if v_need.id is null then
    raise exception 'NOT_FOUND';
  end if;

  if v_need.owner_profile_id <> v_profile_id then
    raise exception 'FORBIDDEN';
  end if;

  if v_need.status = 'closed' then
    return;
  end if;

  update public.needs
  set status = 'closed'
  where id = p_need_id;
end;
$$;

