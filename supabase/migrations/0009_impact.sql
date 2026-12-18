-- 0009_impact.sql
-- weight_table (ASSUMPTION values labeled) and impact_stats()

create table if not exists public.weight_table (
  category public.item_category primary key,
  kg_per_item numeric not null check (kg_per_item >= 0),
  note text not null,
  created_at timestamptz not null default now()
);

alter table public.weight_table enable row level security;

create policy weight_table_select_all
  on public.weight_table
  for select
  to anon, authenticated
  using (true);

insert into public.weight_table (category, kg_per_item, note)
values
  ('clothing', 0.5, 'ASSUMPTION: ~0.5 kg per garment'),
  ('bedding', 2.0, 'ASSUMPTION: ~2.0 kg per blanket/sheet'),
  ('food', 1.0, 'ASSUMPTION: ~1.0 kg per dry food item'),
  ('other', 0.5, 'ASSUMPTION: ~0.5 kg per miscellaneous item')
on conflict (category) do nothing;

create or replace function public.impact_stats()
returns table (
  items_pledged bigint,
  items_received bigint,
  fulfilment_rate numeric,
  estimated_kg numeric
)
language sql
stable
security definer
set search_path = ''
as $$
  with totals as (
    select
      coalesce(sum(n.quantity_pledged + n.quantity_received), 0)::bigint as pledged,
      coalesce(sum(n.quantity_received), 0)::bigint as received,
      coalesce(sum(n.quantity_received * w.kg_per_item), 0)::numeric as kg
    from public.needs n
    join public.organizations o on o.id = n.organization_id
    left join public.weight_table w on w.category = n.category
    where o.status = 'approved'
  )
  select
    pledged as items_pledged,
    received as items_received,
    case when pledged = 0 then 0 else round((received::numeric / pledged::numeric) * 100, 1) end as fulfilment_rate,
    round(kg, 1) as estimated_kg
  from totals;
$$;

