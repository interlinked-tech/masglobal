-- Fix infinite recursion in admin RLS policies.
-- The "Admins can read all users" policy on public.users was querying
-- public.users itself, causing infinite recursion for any anon/user client.
--
-- Fix: replace the inline subquery with a SECURITY DEFINER function that
-- bypasses RLS when checking the is_admin flag.

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select coalesce(
    (select is_admin from public.users where id = auth.uid()),
    false
  )
$$;

-- Drop the recursive policies
drop policy if exists "Admins can read all users"  on public.users;
drop policy if exists "Admins can read all orders" on public.orders;

-- Recreate them using the non-recursive function
create policy "Admins can read all users"
  on public.users for select
  using (public.is_admin());

create policy "Admins can read all orders"
  on public.orders for select
  using (public.is_admin());
