-- Multi-currency support: fx_rates table + exchange_rate_used on orders
-- Applies to both staging and production when ready.

create table if not exists public.fx_rates (
  id         uuid          primary key default gen_random_uuid(),
  pair       text          not null,
  rate       numeric(12,6) not null,
  source     text          not null,
  fetched_at timestamptz   not null default now()
);

alter table public.fx_rates enable row level security;

create policy "Service role manages fx_rates"
  on public.fx_rates for all
  using (true)
  with check (true);

create index if not exists fx_rates_pair_fetched_idx
  on public.fx_rates (pair, fetched_at desc);

alter table public.orders
  add column if not exists exchange_rate_used numeric(10,4);
