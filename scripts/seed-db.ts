/**
 * Bulk seed Supabase from tools.json v2 (with rich fields)
 */
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { resolve } from 'path';
import * as fs from 'fs';

config({ path: resolve(__dirname, '..', '.env.local') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

async function main() {
  const jsonPath = resolve(__dirname, '..', 'data', 'tools.json');
  if (!fs.existsSync(jsonPath)) { console.log('❌ tools.json not found'); process.exit(1); }

  const tools = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  let ok = 0, fail = 0;

  for (const t of tools) {
    const row = {
      id: t.id, name: t.name, domain: t.domain, icon: t.icon, icon_type: t.icon_type,
      origin: t.origin, origin_tag: t.origin_tag, origin_label: t.origin_label,
      categories: t.categories || [], stars: t.stars || 4, rating: t.rating || 4.0,
      lang_support: t.lang_support || '○ 一部', price: t.price || '', price_sub: t.price_sub || null,
      description: t.description || '', website_url: t.website_url || `https://${t.domain}`,
      pros: t.pros || [], cons: t.cons || [], best_for: t.best_for || [],
      platforms: t.platforms || ['Web'], pricing_tiers: t.pricing_tiers || [],
      how_to_use: t.how_to_use || [], faq: t.faq || [],
      supported_languages: t.supported_languages || [], monthly_visits: t.monthly_visits || null,
      is_active: true, is_domestic: t.is_domestic || false,
      is_popular_in_japan: t.is_popular_in_japan || false, rank: t.rank || null,
    };

    const { error } = await supabase.from('tools').upsert(row, { onConflict: 'id' });
    if (error) { console.log(`❌ ${t.id}: ${error.message}`); fail++; } else { ok++; }
  }

  console.log(`\n✅ ${ok} upserted, ${fail} failed`);
}

main().catch(console.error);
