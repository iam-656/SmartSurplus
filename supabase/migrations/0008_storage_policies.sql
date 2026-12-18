-- 0008_storage_policies.sql
-- Private bucket pledge-photos and RLS policies on storage.objects

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'pledge-photos',
  'pledge-photos',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy pledge_photos_insert_own
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'pledge-photos'
    and (storage.foldername(name))[1] = public.current_profile_id()::text
  );

create policy pledge_photos_select_parties
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'pledge-photos'
    and (
      (storage.foldername(name))[1] = public.current_profile_id()::text
      or exists (
        select 1
        from public.pledges p
        join public.organizations o on o.id = p.organization_id
        where p.photo_path = storage.objects.name
          and p.status in ('pledged', 'delivered')
          and o.owner_profile_id = public.current_profile_id()
      )
    )
  );

