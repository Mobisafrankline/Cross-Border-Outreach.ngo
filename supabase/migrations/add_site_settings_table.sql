-- ── 11. Site Settings (Key-Value Store for CMS Settings) ─────
CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT PRIMARY KEY,
  value      JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read site_settings"   ON site_settings;
DROP POLICY IF EXISTS "Admins can manage site_settings" ON site_settings;

CREATE POLICY "Anyone can read site_settings"
  ON site_settings FOR SELECT USING (true);

CREATE POLICY "Admins can manage site_settings"
  ON site_settings FOR ALL USING (auth.role() = 'authenticated');
