// AINavi — Shared types

export interface Tool {
  id: string;
  name: string;
  domain: string;
  icon: string;          // single char or emoji
  iconType: 'jp' | 'fr';  // domestic vs foreign
  origin: string;        // "日本", "米国", "中国（日本市場）", etc.
  originTag: 'tag-jp' | 'tag-fr';
  originLabel: string;   // "🇯🇵 日本", "🌏 米国", etc.
  categories: string[];
  stars: number;         // 1-5
  starsTotal: number;    // always 5
  rating: number;        // e.g. 4.3
  langSupport: '◎ 完全' | '○ 一部' | '△ 英語';
  price: string;         // "無料" | "年¥40,000〜" | "$10〜$60/月"
  priceSub?: string;     // "〜¥1,500/月" etc.
  description: string;
  rank?: number;
  // Rich detail fields
  pros: string[];
  cons: string[];
  bestFor: string[];
  platforms: string[];
  pricingTiers: { name: string; price: string; features: string[] }[];
  howToUse: { step: number; title: string; desc: string }[];
  faq: { q: string; a: string }[];
  screenshots: string[];  // URLs, empty = placeholder
  websiteUrl: string;     // Full https:// URL for outbound link
  supportedLanguages: string[];
  monthlyVisits?: string;  // "45M" etc
  affiliateUrl?: string;   // Affiliate/referral link
}

export interface ToolCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
  children?: ToolCategory[];
}

export const SIDEBAR_COUNTRIES: ToolCategory[] = [
  { id: 'all', name: 'すべて', icon: '', count: 512 },
  { id: 'domestic', name: '🇯🇵 日本製', icon: '', count: 65 },
  { id: 'foreign-popular', name: '🌏 海外・人気', icon: '', count: 185 },
  { id: 'foreign-other', name: '🌏 海外・その他', icon: '', count: 262 },
];

export const SIDEBAR_CATEGORIES: ToolCategory[] = [
  { id: 'all', name: 'すべて', icon: '', count: 512 },
  { id: 'chat', name: '💬 AIチャット', icon: '', count: 42 },
  { id: 'transcription', name: '🎤 文字起こし', icon: '', count: 24 },
  { id: 'image', name: '🎨 画像生成', icon: '', count: 56 },
  { id: 'writing', name: '✍️ 文章作成', icon: '', count: 38 },
  { id: 'coding', name: '💻 プログラミング', icon: '', count: 45 },
  { id: 'video', name: '📹 動画編集', icon: '', count: 31 },
  { id: 'audio', name: '🎵 音声・音楽', icon: '', count: 28 },
  { id: 'translation', name: '🌐 翻訳', icon: '', count: 19 },
  { id: 'data', name: '📊 データ分析', icon: '', count: 35 },
  { id: 'business', name: '📋 ビジネス効率', icon: '', count: 52 },
];

export const SIDEBAR_PRICE: ToolCategory[] = [
  { id: 'free', name: '無料プランあり', icon: '', count: 312 },
  { id: 'paid', name: '有料のみ', icon: '', count: 200 },
];

export const SIDEBAR_LANG: ToolCategory[] = [
  { id: 'full', name: '◎ 完全対応', icon: '', count: 180 },
  { id: 'partial', name: '○ 一部対応', icon: '', count: 145 },
  { id: 'en-only', name: '△ 英語のみ', icon: '', count: 187 },
];

export const NAV_LINKS = [
  { href: '#', label: '🏠 ホーム', active: true },
  { href: '#', label: '📊 人気' },
  { href: '#', label: '🆕 新着', badge: 'NEW' },
  { href: '#', label: '🇯🇵 日本製' },
  { href: '#', label: '💬 AIチャット' },
  { href: '#', label: '🎤 文字起こし' },
  { href: '#', label: '🎨 画像生成' },
  { href: '#', label: '✍️ 文章作成' },
  { href: '#', label: '💻 プログラミング' },
  { href: '#', label: '📹 動画' },
  { href: '#', label: '🎵 音声' },
  { href: '#', label: '🌐 翻訳' },
  { href: '#', label: '📋 カテゴリ一覧 ▾' },
];
