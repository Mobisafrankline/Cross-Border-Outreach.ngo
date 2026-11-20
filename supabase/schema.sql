-- ============================================================
-- Cross-Border Outreach NGO — Supabase Database Schema (IDEMPOTENT)
-- Safe to re-run: drops existing policies before recreating them.
-- ============================================================

-- ── 1. Donors ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS donors (
  id              UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email           TEXT UNIQUE NOT NULL,
  first_name      TEXT NOT NULL,
  last_name       TEXT NOT NULL,
  phone           TEXT,
  address         TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  total_donated   NUMERIC DEFAULT 0,
  donation_count  INTEGER DEFAULT 0,
  status          TEXT DEFAULT 'active' CHECK (status IN ('active','inactive'))
);

ALTER TABLE donors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Donors can view own profile"   ON donors;
DROP POLICY IF EXISTS "Donors can insert own profile" ON donors;
DROP POLICY IF EXISTS "Donors can update own profile" ON donors;

CREATE POLICY "Donors can view own profile"
  ON donors FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Donors can insert own profile"
  ON donors FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Donors can update own profile"
  ON donors FOR UPDATE USING (auth.uid() = id);


-- ── 2. Donations ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS donations (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  donor_id          UUID REFERENCES donors(id) ON DELETE SET NULL,
  amount            NUMERIC NOT NULL CHECK (amount > 0),
  program           TEXT NOT NULL,
  date              TIMESTAMPTZ DEFAULT NOW(),
  status            TEXT DEFAULT 'pending' CHECK (status IN ('pending','completed','failed')),
  payment_method    TEXT,
  stripe_payment_id TEXT,
  receipt_number    TEXT UNIQUE
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Donors can view own donations"   ON donations;
DROP POLICY IF EXISTS "Donors can insert own donations" ON donations;

CREATE POLICY "Donors can view own donations"
  ON donations FOR SELECT USING (auth.uid() = donor_id);

CREATE POLICY "Donors can insert own donations"
  ON donations FOR INSERT
  WITH CHECK (auth.uid() = donor_id);


-- ── 3. Gallery Images ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS gallery_images (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  url         TEXT NOT NULL,
  alt         TEXT,
  title       TEXT,
  category    TEXT DEFAULT 'general',
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view gallery"              ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can insert gallery" ON gallery_images;
DROP POLICY IF EXISTS "Uploader can delete their images"    ON gallery_images;

CREATE POLICY "Anyone can view gallery"
  ON gallery_images FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert gallery"
  ON gallery_images FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Uploader can delete their images"
  ON gallery_images FOR DELETE USING (auth.uid() = uploaded_by);


-- ── 4. Articles ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS articles (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type           TEXT NOT NULL CHECK (type IN ('article','news','blog','story','events')),
  title          TEXT NOT NULL,
  excerpt        TEXT,
  content        TEXT,
  author         TEXT,
  category       TEXT,
  featured_image TEXT,
  video_embed    TEXT,
  tags           TEXT[] DEFAULT '{}',
  status         TEXT DEFAULT 'draft' CHECK (status IN ('draft','published')),
  published_at   TIMESTAMPTZ,
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW(),
  -- Event-specific fields
  event_date     TEXT,
  event_time     TEXT,
  event_location TEXT,
  event_address  TEXT,
  event_capacity INTEGER DEFAULT 0,
  event_registered INTEGER DEFAULT 0,
  ticket_price   TEXT DEFAULT 'Free',
  event_status   TEXT DEFAULT 'upcoming' CHECK (event_status IN ('upcoming','past')),
  organizer      TEXT,
  contact_email  TEXT,
  contact_phone  TEXT
);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read published articles"      ON articles;
DROP POLICY IF EXISTS "Authenticated users can manage articles" ON articles;

CREATE POLICY "Anyone can read published articles"
  ON articles FOR SELECT USING (status = 'published');

CREATE POLICY "Authenticated users can manage articles"
  ON articles FOR ALL USING (auth.role() = 'authenticated');


-- ── 5. Admins ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS admins (
  id         UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  first_name TEXT,
  last_name  TEXT,
  phone      TEXT,
  location   TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can view own record"   ON admins;
DROP POLICY IF EXISTS "Admins can insert own record" ON admins;
DROP POLICY IF EXISTS "Admins can update own record" ON admins;

CREATE POLICY "Admins can view own record"
  ON admins FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can insert own record"
  ON admins FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can update own record"
  ON admins FOR UPDATE USING (auth.uid() = id);


-- ── 5a. register_admin RPC ────────────────────────────────────
CREATE OR REPLACE FUNCTION register_admin(
  secret_code  TEXT,
  p_first_name TEXT DEFAULT NULL,
  p_last_name  TEXT DEFAULT NULL,
  p_phone      TEXT DEFAULT NULL,
  p_location   TEXT DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF secret_code = 'Cr055-B0rder5@2s4' THEN
    INSERT INTO admins (id, first_name, last_name, phone, location)
    VALUES (auth.uid(), p_first_name, p_last_name, p_phone, p_location)
    ON CONFLICT (id) DO UPDATE SET
      first_name = EXCLUDED.first_name,
      last_name  = EXCLUDED.last_name,
      phone      = EXCLUDED.phone,
      location   = EXCLUDED.location;
  ELSE
    RAISE EXCEPTION 'Invalid admin code';
  END IF;
END;
$$;

-- ── 5b. get_all_system_users RPC ────────────────────────────────────
-- Allows fetching all auth users and joining with admins/donors tables to determine role.
CREATE OR REPLACE FUNCTION get_all_system_users()
RETURNS TABLE (
  id UUID,
  email TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ,
  last_sign_in_at TIMESTAMPTZ,
  user_type TEXT,
  first_name TEXT,
  last_name TEXT
)
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT 
    au.id,
    au.email::text,
    COALESCE(a.phone, d.phone, au.phone::text, au.raw_user_meta_data->>'phone') AS phone,
    au.created_at,
    au.last_sign_in_at,
    CASE 
      WHEN a.id IS NOT NULL THEN 'Admin'
      WHEN d.id IS NOT NULL THEN 'Donor'
      ELSE 'User'
    END AS user_type,
    COALESCE(a.first_name, d.first_name, au.raw_user_meta_data->>'first_name') AS first_name,
    COALESCE(a.last_name, d.last_name, au.raw_user_meta_data->>'last_name') AS last_name
  FROM auth.users au
  LEFT JOIN admins a ON au.id = a.id
  LEFT JOIN donors d ON au.id = d.id
  ORDER BY au.created_at DESC;
$$;


-- ── 6. RPC: increment_donor_totals ────────────────────────────
CREATE OR REPLACE FUNCTION increment_donor_totals(
  p_donor_id UUID,
  p_amount   NUMERIC
) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  UPDATE donors
  SET
    total_donated  = total_donated + p_amount,
    donation_count = donation_count + 1
  WHERE id = p_donor_id;
END;
$$;


-- ── 7. Storage Buckets ────────────────────────────────────────
-- Create these manually in Supabase Dashboard → Storage → New Bucket:
--   Name: images    | Public: true   (gallery uploads)
--   Name: receipts  | Public: false  (donation receipts)

-- ── 8. Jobs ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT,
  requirements TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can view active jobs" ON jobs;
DROP POLICY IF EXISTS "Admins can manage jobs" ON jobs;

CREATE POLICY "Anyone can view active jobs" ON jobs FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage jobs" ON jobs FOR ALL USING (auth.role() = 'authenticated');

-- ── 9. Applications ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('volunteer', 'job')),
  job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  interest_or_position TEXT,
  availability TEXT,
  about TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can insert applications" ON applications;
DROP POLICY IF EXISTS "Admins can view applications" ON applications;
DROP POLICY IF EXISTS "Admins can update applications" ON applications;

CREATE POLICY "Anyone can insert applications" ON applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view applications" ON applications FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can update applications" ON applications FOR UPDATE USING (auth.role() = 'authenticated');


-- ── 10. Videos (Google Drive hosted) ─────────────────────────
CREATE TABLE IF NOT EXISTS videos (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  drive_url   TEXT NOT NULL,
  drive_file_id TEXT,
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
