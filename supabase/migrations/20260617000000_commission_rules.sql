-- ============================================================
-- Commission Rules — configurable, time-bounded, priority-based
-- ============================================================

-- 1. Store the exact % used at conversion time for historical accuracy
alter table public.referrals
  add column if not exists commission_pct_used numeric(5,2);

-- 2. Commission rules table
create table public.commission_rules (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  target_type     text not null check (target_type in ('global', 'user')),
  target_user_id  uuid references public.users(id) on delete cascade,
  commission_pct  numeric(5,2) not null check (commission_pct >= 0 and commission_pct <= 100),
  priority        int not null default 0,
  starts_at       timestamptz,
  ends_at         timestamptz,
  is_active       boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  constraint user_required_for_user_type
    check (target_type = 'global' or target_user_id is not null)
);

alter table public.commission_rules enable row level security;

-- Admins (service role) manage rules; partners can read active global ones
create policy "Service role manages commission rules"
  on public.commission_rules for all
  using (true)
  with check (true);

create index on public.commission_rules (target_type, target_user_id);
create index on public.commission_rules (priority desc);
create index on public.commission_rules (is_active, starts_at, ends_at);

create trigger set_updated_at before update on public.commission_rules
  for each row execute function public.set_updated_at();

-- 3. Resolver function — returns the winning commission_pct for a given
--    partner (owner_user_id) at a given point in time.
--    Falls back to NULL if no rule matches (caller uses link.commission_pct).
create or replace function public.resolve_commission_pct(
  p_owner_user_id uuid,
  p_at            timestamptz default now()
)
returns numeric
language sql
stable
as $$
  select commission_pct
  from   public.commission_rules
  where  is_active = true
    and  (target_type = 'global'
          or (target_type = 'user' and target_user_id = p_owner_user_id))
    and  (starts_at is null or starts_at <= p_at)
    and  (ends_at   is null or ends_at   >  p_at)
  order by
    priority   desc,   -- explicit priority wins
    target_type desc,  -- tie-break: 'user'(u=117) > 'global'(g=103)
    created_at  desc   -- final tie-break: most recently created
  limit 1;
$$;

-- 4. Seed the permanent global default so existing links keep working
insert into public.commission_rules
  (name, target_type, commission_pct, priority, is_active)
values
  ('Default global 10%', 'global', 10.00, 0, true);
