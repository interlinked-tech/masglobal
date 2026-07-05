-- Guest checkout: make user_id nullable on orders
-- Orders can now be created without a user account.
-- guest_email stores the email Stripe collects at checkout for notification delivery.

alter table public.orders alter column user_id drop not null;

alter table public.orders add column if not exists guest_email text;

-- Allow service-role inserts with null user_id (existing policies use auth.uid(),
-- but checkout API uses service client which bypasses RLS entirely — no policy change needed).

-- Index for looking up guest orders by email (e.g. post-purchase account linking later)
create index if not exists orders_guest_email_idx on public.orders (guest_email) where guest_email is not null;
