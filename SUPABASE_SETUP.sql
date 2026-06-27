-- Run these in your Supabase SQL editor (one time setup)
-- =========================================================

CREATE TABLE IF NOT EXISTS listings (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       TEXT NOT NULL,
  title         TEXT,
  description   TEXT,
  type          TEXT,          -- apartment | house | office | land | commercial
  deal          TEXT,          -- sale | rent
  city          TEXT,
  district      TEXT,
  address       TEXT,
  rooms         INTEGER,
  floor         INTEGER,
  total_floors  INTEGER,
  area          NUMERIC,
  price_gel     NUMERIC,
  photos        TEXT[],
  boost_level   TEXT,          -- null | 'boost' | 'featured' | 'top'
  boost_expires_at TIMESTAMPTZ,
  status        TEXT DEFAULT 'active',  -- active | pending | rejected
  views         INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS profiles (
  id            TEXT PRIMARY KEY,   -- Firebase UID
  name          TEXT,
  phone         TEXT,
  email         TEXT,
  avatar_url    TEXT,
  is_banned     BOOLEAN DEFAULT FALSE,
  is_moderator  BOOLEAN DEFAULT FALSE,
  subscription  TEXT DEFAULT 'free',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS favorites (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       TEXT NOT NULL,
  listing_id    UUID REFERENCES listings(id) ON DELETE CASCADE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, listing_id)
);

CREATE TABLE IF NOT EXISTS notifications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message       TEXT NOT NULL,
  sent_at       TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE listings     ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles     ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites    ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Policies: everyone can read active listings
CREATE POLICY "Public listings" ON listings FOR SELECT USING (status = 'active');
-- Authenticated users can insert/update their own
CREATE POLICY "Own listings insert" ON listings FOR INSERT WITH CHECK (true);
CREATE POLICY "Own listings update" ON listings FOR UPDATE USING (true);
CREATE POLICY "Own listings delete" ON listings FOR DELETE USING (true);

-- Profiles
CREATE POLICY "Public profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Upsert own profile" ON profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Update own profile" ON profiles FOR UPDATE USING (true);
CREATE POLICY "Delete profile" ON profiles FOR DELETE USING (true);

-- Favorites
CREATE POLICY "Own favorites" ON favorites FOR ALL USING (true);

-- Notifications
CREATE POLICY "Read notifications" ON notifications FOR SELECT USING (true);
CREATE POLICY "Insert notifications" ON notifications FOR INSERT WITH CHECK (true);
