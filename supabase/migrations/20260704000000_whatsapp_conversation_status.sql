-- ============================================================
-- WhatsApp conversation lifecycle: status, survey, opt-in
-- ============================================================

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
