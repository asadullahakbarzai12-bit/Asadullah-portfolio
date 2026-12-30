/*
# Harden public contact message intake

1. Purpose
- Keep the public contact form working without requiring visitors to sign in.
- Prevent visitors and ordinary authenticated accounts from reading, changing, or deleting submitted messages.
- Keep submitted messages available to the portfolio owner through the Supabase dashboard.

2. Data validation
- `name` must contain 2–100 non-space characters.
- `email` must contain a basic email-shaped value up to 200 characters.
- `subject` must contain 2–200 non-space characters.
- `message` must contain 10–2,000 characters.
- The checks are enforced by PostgreSQL, not only by the browser.

3. Security changes
- Keep RLS enabled on `contact_messages`.
- Replace the unrestricted public INSERT policy with a validation-backed policy.
- Remove Data API SELECT and DELETE policies so public or signed-in visitors cannot read or erase messages.
- Revoke broad table privileges and grant only INSERT on the four visitor-controlled fields.
- `id` and `created_at` remain database-controlled and cannot be supplied by the public form.

4. Important notes
- This is a single-tenant portfolio with no sign-in screen.
- The owner can review submitted messages in the Supabase dashboard; no message content is exposed through the public website.
- The migration is idempotent and preserves existing rows.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'contact_messages_name_length'
      AND conrelid = 'public.contact_messages'::regclass
  ) THEN
    ALTER TABLE public.contact_messages
      ADD CONSTRAINT contact_messages_name_length
      CHECK (char_length(btrim(name)) BETWEEN 2 AND 100);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'contact_messages_email_format'
      AND conrelid = 'public.contact_messages'::regclass
  ) THEN
    ALTER TABLE public.contact_messages
      ADD CONSTRAINT contact_messages_email_format
      CHECK (char_length(btrim(email)) BETWEEN 3 AND 200 AND email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'contact_messages_subject_length'
      AND conrelid = 'public.contact_messages'::regclass
  ) THEN
    ALTER TABLE public.contact_messages
      ADD CONSTRAINT contact_messages_subject_length
      CHECK (char_length(btrim(subject)) BETWEEN 2 AND 200);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'contact_messages_body_length'
      AND conrelid = 'public.contact_messages'::regclass
  ) THEN
    ALTER TABLE public.contact_messages
      ADD CONSTRAINT contact_messages_body_length
      CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000);
  END IF;
END $$;

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.contact_messages FROM anon, authenticated;
GRANT INSERT (name, email, subject, message) ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_messages" ON public.contact_messages;
CREATE POLICY "public_submit_valid_contact_messages" ON public.contact_messages
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 200
  AND email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  AND char_length(btrim(subject)) BETWEEN 2 AND 200
  AND char_length(btrim(message)) BETWEEN 10 AND 2000
);

DROP POLICY IF EXISTS "auth_select_messages" ON public.contact_messages;
DROP POLICY IF EXISTS "auth_delete_messages" ON public.contact_messages;
DROP POLICY IF EXISTS "auth_update_messages" ON public.contact_messages;