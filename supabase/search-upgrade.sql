-- Run this in Supabase SQL Editor to enable better Japanese search

-- Enable trigram extension for fuzzy matching
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create GIN index for faster ILIKE searches on name
CREATE INDEX IF NOT EXISTS idx_tools_name_trgm ON tools USING GIN (name gin_trgm_ops);

-- Create GIN index for description search
CREATE INDEX IF NOT EXISTS idx_tools_description_trgm ON tools USING GIN (description gin_trgm_ops);

-- Create a combined search index using tsvector for Japanese
ALTER TABLE tools ADD COLUMN IF NOT EXISTS search_vector tsvector;

-- Update trigger function for search vector
CREATE OR REPLACE FUNCTION tools_search_update() RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector :=
    setweight(to_tsvector('simple', COALESCE(NEW.name, '')), 'A') ||
    setweight(to_tsvector('simple', COALESCE(NEW.description, '')), 'B') ||
    setweight(to_tsvector('simple', COALESCE(array_to_string(NEW.categories, ' '), '')), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
DROP TRIGGER IF EXISTS trg_tools_search ON tools;
CREATE TRIGGER trg_tools_search BEFORE INSERT OR UPDATE ON tools
  FOR EACH ROW EXECUTE FUNCTION tools_search_update();

-- Update existing rows
UPDATE tools SET search_vector = NULL WHERE search_vector IS NULL;
UPDATE tools SET id = id;

-- Create index on search vector
CREATE INDEX IF NOT EXISTS idx_tools_search ON tools USING GIN (search_vector);
