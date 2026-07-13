-- ============================================================
-- WhatsApp conversation lifecycle: status, survey, opt-in
-- ============================================================

-- Create base table if this is a fresh install (not in initial_schema.sql)
CREATE TABLE IF NOT EXISTS public.whatsapp_conversations (
  id             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number   text        NOT NULL UNIQUE,
  messages       jsonb       NOT NULL DEFAULT '[]',
  attempt_count  int         NOT NULL DEFAULT 0,
  escalated      boolean     NOT NULL DEFAULT false,
  last_wamid     text,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.whatsapp_conversations ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS whatsapp_conversations_phone_idx
  ON public.whatsapp_conversations (phone_number);

ALTER TABLE public.whatsapp_conversations
  ADD COLUMN IF NOT EXISTS status                  text        NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'closing', 'closed')),
  ADD COLUMN IF NOT EXISTS last_message_at         timestamptz,
  ADD COLUMN IF NOT EXISTS closed_at               timestamptz,
  ADD COLUMN IF NOT EXISTS resolved                boolean,
  ADD COLUMN IF NOT EXISTS ease_score              integer     CHECK (ease_score BETWEEN 1 AND 5),
  ADD COLUMN IF NOT EXISTS feedback_text           text,
  ADD COLUMN IF NOT EXISTS topic                   text,
  ADD COLUMN IF NOT EXISTS marketing_optin         boolean,
  ADD COLUMN IF NOT EXISTS marketing_optin_asked_at timestamptz;

-- Used by the cron to find inactive open conversations efficiently
CREATE INDEX IF NOT EXISTS whatsapp_conversations_status_last_msg_idx
  ON public.whatsapp_conversations (status, last_message_at);
