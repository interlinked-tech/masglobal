-- ============================================================
-- UAIRA — Full Supabase Schema
-- Run this in the Supabase SQL editor (Dashboard > SQL Editor)
-- ============================================================

-- ─────────────────────────────────────────────
-- Extensions
-- ─────────────────────────────────────────────
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────
-- USERS (extends auth.users)
-- ─────────────────────────────────────────────
create table public.users (
  id              uuid primary key references auth.users(id) on delete cascade,
  email           text not null,
  full_name       text,
  phone           text,
  avatar_url      text,
  referral_code   text unique,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "Users can view own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- Auto-create user row on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.users (id, email, referral_code)
  values (
    new.id,
    new.email,
    lower(substring(replace(gen_random_uuid()::text, '-', ''), 1, 8))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─────────────────────────────────────────────
-- ESIM PACKAGES
-- ─────────────────────────────────────────────
create table public.esim_packages (
  id                  uuid primary key default gen_random_uuid(),
  provider            text not null,
  provider_package_id text not null,
  name                text not null,
  description         text,
  countries           text[] not null default '{}',
  regions             text[] not null default '{}',
  data_gb             numeric(8,3) not null,
  validity_days       int not null,
  price_usd           numeric(10,2) not null,
  currency            text not null default 'USD',
  is_active           boolean not null default true,
  metadata            jsonb,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  unique (provider, provider_package_id)
);

alter table public.esim_packages enable row level security;

create policy "Anyone can view active packages"
  on public.esim_packages for select
  using (is_active = true);

-- ─────────────────────────────────────────────
-- ORDERS
-- ─────────────────────────────────────────────
create type order_status as enum ('pending', 'paid', 'fulfilled', 'failed');

create table public.orders (
  id                        uuid primary key default gen_random_uuid(),
  user_id                   uuid not null references public.users(id) on delete restrict,
  status                    order_status not null default 'pending',
  total_usd                 numeric(10,2) not null,
  currency                  text not null default 'USD',
  stripe_payment_intent_id  text unique,
  stripe_session_id         text unique,
  referral_link_id          uuid,
  metadata                  jsonb,
  created_at                timestamptz not null default now(),
  updated_at                timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can create orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- ORDER ITEMS
-- ─────────────────────────────────────────────
create table public.order_items (
  id                uuid primary key default gen_random_uuid(),
  order_id          uuid not null references public.orders(id) on delete cascade,
  package_id        uuid not null references public.esim_packages(id) on delete restrict,
  quantity          int not null default 1 check (quantity > 0),
  unit_price_usd    numeric(10,2) not null,
  provider          text not null,
  provider_order_id text,
  created_at        timestamptz not null default now()
);

alter table public.order_items enable row level security;

create policy "Users can view own order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );

-- ─────────────────────────────────────────────
-- ESIMS
-- ─────────────────────────────────────────────
create type esim_status as enum ('active', 'inactive', 'expired', 'used');

create table public.esims (
  id               uuid primary key default gen_random_uuid(),
  order_item_id    uuid not null references public.order_items(id) on delete restrict,
  iccid            text not null unique,
  qr_url           text,
  qr_data          text,
  status           esim_status not null default 'inactive',
  activated_at     timestamptz,
  expires_at       timestamptz,
  provider         text not null,
  provider_esim_id text,
  metadata         jsonb,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

alter table public.esims enable row level security;

create policy "Users can view own esims"
  on public.esims for select
  using (
    exists (
      select 1 from public.order_items oi
      join public.orders o on o.id = oi.order_id
      where oi.id = order_item_id and o.user_id = auth.uid()
    )
  );

-- ─────────────────────────────────────────────
-- REFERRAL LINKS
-- ─────────────────────────────────────────────
create table public.referral_links (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  owner_user_id  uuid not null references public.users(id) on delete cascade,
  commission_pct numeric(5,2) not null default 10.00 check (commission_pct >= 0 and commission_pct <= 100),
  is_active      boolean not null default true,
  click_count    int not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

alter table public.referral_links enable row level security;

create policy "Users can view own referral links"
  on public.referral_links for select
  using (auth.uid() = owner_user_id);

create policy "Users can create referral links"
  on public.referral_links for insert
  with check (auth.uid() = owner_user_id);

create policy "Public can resolve active slugs"
  on public.referral_links for select
  using (is_active = true);

-- ─────────────────────────────────────────────
-- REFERRALS
-- ─────────────────────────────────────────────
create type referral_status as enum ('pending', 'paid');

create table public.referrals (
  id                  uuid primary key default gen_random_uuid(),
  link_id             uuid not null references public.referral_links(id) on delete restrict,
  referred_user_id    uuid references public.users(id) on delete set null,
  converted_order_id  uuid references public.orders(id) on delete set null,
  commission_amount   numeric(10,2),
  status              referral_status not null default 'pending',
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

alter table public.referrals enable row level security;

create policy "Owners can view their referrals"
  on public.referrals for select
  using (
    exists (
      select 1 from public.referral_links rl
      where rl.id = link_id and rl.owner_user_id = auth.uid()
    )
  );

-- ─────────────────────────────────────────────
-- REFERRAL BALANCE
-- ─────────────────────────────────────────────
create table public.referral_balance (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null unique references public.users(id) on delete cascade,
  pending     numeric(10,2) not null default 0.00,
  paid        numeric(10,2) not null default 0.00,
  updated_at  timestamptz not null default now()
);

alter table public.referral_balance enable row level security;

create policy "Users can view own balance"
  on public.referral_balance for select
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- COMPETITOR PRICES
-- ─────────────────────────────────────────────
create table public.competitor_prices (
  id               uuid primary key default gen_random_uuid(),
  competitor_name  text not null,
  package_name     text not null,
  countries        text[] not null default '{}',
  data_gb          numeric(8,3) not null,
  validity_days    int not null,
  price_usd        numeric(10,2) not null,
  currency         text not null default 'USD',
  scraped_at       timestamptz not null,
  created_at       timestamptz not null default now()
);

alter table public.competitor_prices enable row level security;

-- Only admins (service role) can write; public reads allowed for price comparisons
create policy "Anyone can view competitor prices"
  on public.competitor_prices for select
  using (true);

-- ─────────────────────────────────────────────
-- HELPER FUNCTIONS
-- ─────────────────────────────────────────────

-- Increment referral link click count
create or replace function public.increment_referral_clicks(link_id uuid)
returns void language sql security definer as $$
  update public.referral_links
  set click_count = click_count + 1, updated_at = now()
  where id = link_id;
$$;

-- Add pending referral balance to link owner
create or replace function public.add_referral_balance(p_user_id uuid, p_amount numeric)
returns void language plpgsql security definer as $$
begin
  insert into public.referral_balance (user_id, pending)
  values (p_user_id, p_amount)
  on conflict (user_id) do update
  set pending = referral_balance.pending + excluded.pending,
      updated_at = now();
end;
$$;

-- Auto-update updated_at on any table that has it
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_updated_at before update on public.users
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.esim_packages
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.orders
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.esims
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.referral_links
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.referrals
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.referral_balance
  for each row execute procedure public.set_updated_at();

-- ─────────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────────
create index on public.orders(user_id);
create index on public.orders(status);
create index on public.orders(stripe_payment_intent_id);
create index on public.order_items(order_id);
create index on public.esims(order_item_id);
create index on public.esims(iccid);
create index on public.referral_links(slug);
create index on public.referral_links(owner_user_id);
create index on public.referrals(link_id);
create index on public.referrals(converted_order_id);
create index on public.esim_packages(provider);
create index on public.competitor_prices(competitor_name);
