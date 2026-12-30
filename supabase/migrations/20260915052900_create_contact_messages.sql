/*
# Contact messages table for portfolio

Stores messages submitted via the contact form on Asadullah Akbarzai's portfolio website.
Uses RLS with anon + authenticated access so the public form can submit messages
without requiring a login. Only INSERT is allowed for anon (they can submit but not read).
Authenticated users (site owner) can read and delete messages.

1. New Tables
- `contact_messages`
- `id` (uuid, primary key)
- `name` (text, not null)
- `email` (text, not null)
- `subject` (text, not null)
- `message` (text, not null)
- `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Anon + authenticated can INSERT (public contact form).
- Authenticated can SELECT and DELETE (site owner reads messages).
- No UPDATE needed.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_messages" ON contact_messages;
CREATE POLICY "anon_insert_messages" ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_select_messages" ON contact_messages;
CREATE POLICY "auth_select_messages" ON contact_messages FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_delete_messages" ON contact_messages;
CREATE POLICY "auth_delete_messages" ON contact_messages FOR DELETE
TO authenticated USING (true);