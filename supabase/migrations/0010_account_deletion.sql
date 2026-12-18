-- 0010_account_deletion.sql
-- delete_account_data() placeholder for Slice S3 (service-role/owner scoped)

create or replace function public.delete_account_data(p_profile_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if current_setting('role', true) <> 'service_role'
     and p_profile_id <> public.current_profile_id() then
    raise exception 'FORBIDDEN';
  end if;

  update public.profiles
  set deleted_at = now(),
      display_name = 'Deleted member',
      city = null
  where id = p_profile_id;

  delete from public.private_contacts where profile_id = p_profile_id;
  delete from public.blocks where blocker_id = p_profile_id or blocked_id = p_profile_id;

  return true;
end;
$$;

