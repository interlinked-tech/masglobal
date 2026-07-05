-- ============================================================
-- Admin access: is_admin flag, RLS policies, Realtime, RPCs
-- ============================================================

-- 1. Admin flag
alter table public.users
  add column if not exists is_admin boolean not null default false;

update public.users set is_admin = true where email = 'od@interlinked.mx';

-- 2. Full replica identity so UPDATE events include old row data
alter table public.orders replica identity full;

-- 3. Admin RLS policies
create policy "Admins can read all orders"
  on public.orders for select
  using (exists (
    select 1 from public.users u where u.id = auth.uid() and u.is_admin = true
  ));

-- Users: admins can read all (needed for JOIN when new order arrives via Realtime)
create policy "Admins can read all users"
  on public.users for select
  using (exists (
    select 1 from public.users u where u.id = auth.uid() and u.is_admin = true
  ));

-- 4. Enable Realtime on orders
alter publication supabase_realtime add table public.orders;

-- ============================================================
-- RPC: top destinations (requires unnest — can't run from JS client)
-- ============================================================
create or replace function public.get_top_destinations(p_limit int default 10)
returns table(country text, units_sold bigint)
language sql stable as $$
  select unnest(p.countries) as country,
         sum(oi.quantity)    as units_sold
  from   public.order_items oi
  join   public.esim_packages p on p.id = oi.package_id
  join   public.orders o        on o.id = oi.order_id
  where  o.status in ('paid', 'fulfilled')
  group  by country
  order  by units_sold desc
  limit  p_limit;
$$;

-- ============================================================
-- RPC: top packages
-- ============================================================
create or replace function public.get_top_packages(p_limit int default 10)
returns table(
  package_name  text,
  data_gb       numeric,
  validity_days int,
  units_sold    bigint,
  revenue       numeric
)
language sql stable as $$
  select p.name            as package_name,
         p.data_gb,
         p.validity_days,
         sum(oi.quantity)                     as units_sold,
         sum(oi.unit_price_usd * oi.quantity) as revenue
  from   public.order_items oi
  join   public.esim_packages p on p.id = oi.package_id
  join   public.orders o        on o.id = oi.order_id
  where  o.status in ('paid', 'fulfilled')
  group  by p.id, p.name, p.data_gb, p.validity_days
  order  by units_sold desc
  limit  p_limit;
$$;

-- ============================================================
-- RPC: top referrers
-- ============================================================
create or replace function public.get_top_referrers(p_limit int default 10)
returns table(
  email             text,
  full_name         text,
  slug              text,
  conversions       bigint,
  total_commission  numeric
)
language sql stable as $$
  select u.email,
         u.full_name,
         rl.slug,
         count(r.id)                         as conversions,
         coalesce(sum(r.commission_amount), 0) as total_commission
  from   public.referrals r
  join   public.referral_links rl on rl.id = r.link_id
  join   public.users u           on u.id  = rl.owner_user_id
  group  by u.email, u.full_name, rl.slug
  order  by total_commission desc
  limit  p_limit;
$$;
