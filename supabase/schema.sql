-- AINavi — Supabase Schema
-- Run this in Supabase SQL Editor to create tables

-- ============================================
-- 1. TOOLS TABLE
-- ============================================
CREATE TABLE tools (
  id          TEXT PRIMARY KEY,          -- slug: "chatgpt", "notta"
  name        TEXT NOT NULL,             -- "ChatGPT"
  name_ja     TEXT,                      -- Japanese display name if different
  domain      TEXT NOT NULL,             -- "chatgpt.com"
  icon        TEXT DEFAULT '',           -- single char or emoji
  icon_type   TEXT DEFAULT 'fr',         -- 'jp' | 'fr'
  origin      TEXT NOT NULL,             -- "米国", "日本", "中国（日本市場）"
  origin_tag  TEXT DEFAULT 'tag-fr',     -- 'tag-jp' | 'tag-fr'
  origin_label TEXT NOT NULL,            -- "🇯🇵 日本", "🌏 米国"
  categories  TEXT[] DEFAULT '{}',       -- ["AIチャット", "文章", "開発"]
  stars       INTEGER DEFAULT 3,         -- 1-5
  rating      DECIMAL(2,1) DEFAULT 3.0,  -- 4.8
  lang_support TEXT DEFAULT '○ 一部',     -- "◎ 完全" | "○ 一部" | "△ 英語"
  price       TEXT NOT NULL,             -- "無料", "年¥40,000〜"
  price_sub   TEXT,                      -- "〜¥1,500/月"
  description TEXT,                      -- Full description
  description_ja TEXT,                   -- Japanese description
  description_en TEXT,                   -- English description (source)
  description_es TEXT,                   -- Spanish description
  description_pt TEXT,                   -- Portuguese description
  screenshot_url TEXT,                   -- Screenshot CDN URL
  website_url  TEXT,                     -- Full URL including https://
  affiliate_url TEXT,                    -- Affiliate link if any
  is_active   BOOLEAN DEFAULT true,      -- Soft delete
  is_domestic BOOLEAN DEFAULT false,     -- true = Japan-made
  is_popular_in_japan BOOLEAN DEFAULT false, --海外 but popular in Japan
  rank        INTEGER,                   -- Current ranking position
  rank_week   INTEGER,                   -- Weekly rank
  rank_month  INTEGER,                   -- Monthly rank
  monthly_visits BIGINT,                 -- Estimated traffic
  growth_rate  DECIMAL(5,2),             -- Growth rate %
  pricing_tier TEXT DEFAULT 'free',      -- 'free' | 'freemium' | 'paid'
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_tools_origin       ON tools(origin_tag);
CREATE INDEX idx_tools_categories   ON tools USING GIN(categories);
CREATE INDEX idx_tools_lang_support ON tools(lang_support);
CREATE INDEX idx_tools_pricing_tier ON tools(pricing_tier);
CREATE INDEX idx_tools_is_active    ON tools(is_active);
CREATE INDEX idx_tools_rank         ON tools(rank) WHERE rank IS NOT NULL;
CREATE INDEX idx_tools_updated      ON tools(updated_at DESC);

-- ============================================
-- 2. CATEGORIES TABLE
-- ============================================
CREATE TABLE categories (
  id          TEXT PRIMARY KEY,          -- "chat", "transcription", "image"
  name_ja     TEXT NOT NULL,             -- "AIチャット"
  icon        TEXT DEFAULT '',           -- "💬"
  parent_id   TEXT REFERENCES categories(id), -- for sub-categories
  sort_order  INTEGER DEFAULT 0,
  tool_count  INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 3. TOOL_CATEGORIES (junction)
-- ============================================
CREATE TABLE tool_categories (
  tool_id     TEXT REFERENCES tools(id) ON DELETE CASCADE,
  category_id TEXT REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (tool_id, category_id)
);

-- ============================================
-- 4. TOOL_UPDATES (changelog)
-- ============================================
CREATE TABLE tool_updates (
  id          SERIAL PRIMARY KEY,
  tool_id     TEXT REFERENCES tools(id) ON DELETE CASCADE,
  field       TEXT NOT NULL,             -- "price", "rating", "description"
  old_value   TEXT,
  new_value   TEXT,
  source      TEXT,                      -- "manual", "scraper", "api"
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 5. SUBMISSIONS (user-submitted tools)
-- ============================================
CREATE TABLE submissions (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  domain      TEXT NOT NULL,
  description TEXT,
  submitter_email TEXT,
  status      TEXT DEFAULT 'pending',    -- 'pending' | 'approved' | 'rejected'
  notes       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ
);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_tools_updated_at
  BEFORE UPDATE ON tools
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Update category tool_count
CREATE OR REPLACE FUNCTION update_category_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE categories c SET tool_count = (
    SELECT COUNT(*) FROM tool_categories WHERE category_id = c.id
  );
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_category_count
  AFTER INSERT OR DELETE ON tool_categories
  FOR EACH STATEMENT
  EXECUTE FUNCTION update_category_count();

-- ============================================
-- RLS (Row Level Security)
-- ============================================
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- Public read access for active tools
CREATE POLICY "Public read active tools" ON tools
  FOR SELECT USING (is_active = true);

-- Anyone can submit
CREATE POLICY "Anyone can submit tools" ON submissions
  FOR INSERT WITH CHECK (true);
