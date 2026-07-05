-- Add fields returned by Roamify /api/esim/order/instant
ALTER TABLE public.esims
  ADD COLUMN IF NOT EXISTS lpa_code             TEXT,
  ADD COLUMN IF NOT EXISTS ios_quick_install    TEXT,
  ADD COLUMN IF NOT EXISTS android_quick_install TEXT;

-- Add new order statuses to the constraint (if one exists)
-- and new esim status value
DO $$
BEGIN
  -- Extend esim status check to include 'cancelled'
  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'esims_status_check'
  ) THEN
    ALTER TABLE public.esims DROP CONSTRAINT esims_status_check;
    ALTER TABLE public.esims ADD CONSTRAINT esims_status_check
      CHECK (status IN ('active','inactive','expired','used','cancelled'));
  END IF;

  -- Extend order status check to include 'cancelled' and 'refunded'
  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'orders_status_check'
  ) THEN
    ALTER TABLE public.orders DROP CONSTRAINT orders_status_check;
    ALTER TABLE public.orders ADD CONSTRAINT orders_status_check
      CHECK (status IN ('pending','paid','fulfilled','failed','cancelled','refunded'));
  END IF;
END $$;
