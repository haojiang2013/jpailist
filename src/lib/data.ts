import { supabase } from './supabase';
import { Tool } from './types';

// Fallback static data while Supabase is populating
const FALLBACK: Tool[] = [];

/**
 * Fetch all active tools from Supabase, ordered by rank.
 * Falls back to static data if Supabase is unreachable.
 */
export async function getTools(): Promise<Tool[]> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('is_active', true)
    .order('rank', { ascending: true });

  if (error) {
    console.error('Supabase fetch error:', error.message);
    return FALLBACK;
  }

  return (data || []).map(mapTool);
}

/**
 * Fetch a single tool by slug/id.
 */
export async function getToolBySlug(slug: string): Promise<Tool | null> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('id', slug)
    .eq('is_active', true)
    .single();

  if (error || !data) return null;
  return mapTool(data);
}

/**
 * Fetch related tools by shared categories.
 */
export async function getRelatedTools(toolId: string, categories: string[], limit = 4): Promise<Tool[]> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('is_active', true)
    .neq('id', toolId)
    .order('rank', { ascending: true })
    .limit(20);

  if (error || !data) return [];

  return data
    .filter((t: any) => t.categories?.some((c: string) => categories.includes(c)))
    .slice(0, limit)
    .map(mapTool);
}

/** Total tool count for stats display */
export async function getToolCount(): Promise<{ total: number; domestic: number }> {
  const { count: total } = await supabase
    .from('tools')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true);

  const { count: domestic } = await supabase
    .from('tools')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true)
    .eq('is_domestic', true);

  return { total: total || 0, domestic: domestic || 0 };
}

function safeParse(val: any, fallback: any) {
  if (typeof val === 'string') { try { return JSON.parse(val); } catch { return fallback; } }
  return val || fallback;
}

/** Map Supabase row → Tool type */
function mapTool(row: any): Tool {
  return {
    id: row.id,
    name: row.name,
    domain: row.domain,
    icon: row.icon || row.name.charAt(0),
    iconType: row.icon_type || 'fr',
    origin: row.origin,
    originTag: row.origin_tag || 'tag-fr',
    originLabel: row.origin_label,
    categories: row.categories || [],
    stars: row.stars || 4,
    starsTotal: 5,
    rating: Number(row.rating) || 4.0,
    langSupport: row.lang_support || '○ 一部',
    price: row.price,
    priceSub: row.price_sub || undefined,
    description: row.description || '',
    rank: row.rank,
    pros: row.pros || [],
    cons: row.cons || [],
    bestFor: row.best_for || [],
    platforms: row.platforms || [],
    pricingTiers: safeParse(row.pricing_tiers, []),
    howToUse: safeParse(row.how_to_use, []),
    faq: safeParse(row.faq, []),
    screenshots: row.screenshots || [],
    websiteUrl: row.website_url || `https://${row.domain}`,
    supportedLanguages: row.supported_languages || [],
    monthlyVisits: row.monthly_visits || undefined,
    affiliateUrl: row.affiliate_url || undefined,
  };
}

// Static export for build time (keep existing TOOLS export for generateStaticParams)
export const TOOLS = FALLBACK;
