import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const CATEGORY_MAP: Record<string, string[]> = {
  chat: ['AIチャット'],
  transcription: ['文字起こし', '議事録'],
  image: ['画像生成', 'イラスト', '二次元'],
  writing: ['文章作成', '文章', '小説'],
  coding: ['プログラミング', '開発'],
  video: ['動画編集'],
  audio: ['音声合成', '音楽生成', '読み上げ', '音声→文章'],
  translation: ['翻訳'],
  data: ['データ分析'],
  business: ['ビジネス効率', 'マーケティング'],
  design: ['デザイン'],
  search: ['AI検索', 'リサーチ'],
  model: ['モデル・FW'],
};

export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const q = url.searchParams.get('q') || '';
  const country = url.searchParams.get('country') || 'all';
  const category = url.searchParams.get('category') || 'all';
  const price = url.searchParams.get('price') || 'all';
  const lang = url.searchParams.get('lang') || 'all';
  const sort = url.searchParams.get('sort') || 'rank';
  const page = parseInt(url.searchParams.get('page') || '1');
  const perPage = parseInt(url.searchParams.get('perPage') || '20');

  // Build query
  let query = supabase
    .from('tools')
    .select('*', { count: 'exact' })
    .eq('is_active', true);

  // Search — uses pg_trgm ILIKE (fast with GIN index) + tsvector for Japanese
  if (q.length >= 1) {
    // tsvector full-text for Japanese/Kanji (falls back gracefully if column missing)
    const tsquery = q.split(/[\s　]+/).filter(Boolean).map(w => `${w}:*`).join(' & ');
    query = query.or(
      `search_vector.phfts.${q},name.ilike.%${q}%,domain.ilike.%${q}%,description.ilike.%${q}%,categories.cs.{${q}}`
    );
  }

  const { data, error, count } = await query.order('rank', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  let results = (data || []).map(mapTool);

  // Country filter
  if (country === 'domestic') {
    results = results.filter((t: any) => t.iconType === 'jp');
  } else if (country === 'foreign-popular') {
    results = results.filter((t: any) => t.iconType === 'fr');
  }

  // Category filter
  if (category !== 'all') {
    const targets = CATEGORY_MAP[category] || [category];
    results = results.filter((t: any) =>
      t.categories.some((c: string) => targets.includes(c))
    );
  }

  // Price filter
  if (price === 'free') {
    results = results.filter((t: any) => t.price.includes('無料'));
  } else if (price === 'paid') {
    results = results.filter((t: any) => !t.price.includes('無料'));
  }

  // Language filter
  if (lang === 'full') {
    results = results.filter((t: any) => t.langSupport === '◎ 完全');
  } else if (lang === 'partial') {
    results = results.filter((t: any) => t.langSupport === '○ 一部');
  } else if (lang === 'en-only') {
    results = results.filter((t: any) => t.langSupport === '△ 英語');
  }

  // Sort
  if (sort === 'rating') {
    results.sort((a: any, b: any) => b.rating - a.rating);
  } else if (sort === 'new') {
    results.reverse();
  }
  // default: rank order (already sorted by Supabase)

  const total = results.length;
  const start = (page - 1) * perPage;
  const paged = results.slice(start, start + perPage);

  return NextResponse.json({ tools: paged, total });
}

function safeParse(val: any, fallback: any) {
  if (typeof val === 'string') { try { return JSON.parse(val); } catch { return fallback; } }
  return val || fallback;
}

function mapTool(row: any) {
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
