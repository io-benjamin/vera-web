-- Contact form submissions from the marketing site (app/api/contact).
-- Run in the Supabase SQL editor. audit_requests already exists (supabase-migration.sql).

CREATE TABLE IF NOT EXISTS contact_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  business TEXT,
  website TEXT,
  interest TEXT,
  message TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'replied', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts" ON contact_requests
  FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Authenticated users can read" ON contact_requests
  FOR SELECT TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at ON contact_requests(created_at DESC);

-- Free website check: keep the full findings with the lead (visitors only see the score).
ALTER TABLE audit_requests ADD COLUMN IF NOT EXISTS score INT;
ALTER TABLE audit_requests ADD COLUMN IF NOT EXISTS issue_count INT;
ALTER TABLE audit_requests ADD COLUMN IF NOT EXISTS details JSONB;
