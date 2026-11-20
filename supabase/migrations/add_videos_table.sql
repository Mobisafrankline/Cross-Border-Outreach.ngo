-- ── 10. Videos (Google Drive hosted) ─────────────────────────
-- Videos are stored on Google Drive; we store the Drive file ID
-- so we can generate embed and thumbnail URLs on the fly.
CREATE TABLE IF NOT EXISTS videos (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  drive_url   TEXT NOT NULL,           -- original shareable link pasted by admin
  drive_file_id TEXT,                  -- extracted Drive file ID for embed
  category    TEXT DEFAULT 'general',
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view videos"              ON videos;
DROP POLICY IF EXISTS "Authenticated users can manage videos" ON videos;

CREATE POLICY "Anyone can view videos"
  ON videos FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage videos"
  ON videos FOR ALL USING (auth.role() = 'authenticated');
