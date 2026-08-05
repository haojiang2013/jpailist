const fs = require('fs');

const news = [
  {name:'Friz',domain:'friz.ai',desc:'AI social media manager for DTC brands.',cats:['マーケティング'],price:'要問合せ',origin:'米国'},
  {name:'AdaptlyPost',domain:'adaptlypost.com',desc:'AI scheduling across 9 platforms with AI Caption Copilot.',cats:['マーケティング'],price:'要問合せ',origin:'ポーランド'},
  {name:'Ikiform',domain:'ikiform.com',desc:'Open-source AI form builder with AI analytics chat.',cats:['ビジネス効率'],price:'無料（OSS）',origin:'海外'},
  {name:'FormRobin',domain:'formrobin.com',desc:'GPT-5-mini-powered form builder with unlimited responses.',cats:['ビジネス効率'],price:'無料',origin:'米国'},
  {name:'Saner.AI',domain:'saner.ai',desc:'AI-first note-taking turning brain-dumps into structured tasks.',cats:['ビジネス効率'],price:'要問合せ',origin:'ベトナム'},
  {name:'Granola',domain:'granola.so',desc:'Bot-free AI meeting notes capturing action items.',cats:['ビジネス効率','文字起こし'],price:'無料',origin:'英国'},
  {name:'Dim0',domain:'dim0.ai',desc:'Open-source AI canvas with code execution and live charts.',cats:['デザイン'],price:'無料（OSS）',origin:'海外'},
  {name:'Storyflow',domain:'storyflow.so',desc:'AI visual workspace with context-aware AI for brainstorming.',cats:['デザイン'],price:'要問合せ',origin:'米国'},
  {name:'Truewind',domain:'truewind.ai',desc:'AI bookkeeping for venture-backed startups.',cats:['ビジネス効率'],price:'要問合せ',origin:'米国'},
  {name:'Digits',domain:'digits.com',desc:'AI-native autonomous general ledger with continuous agents.',cats:['ビジネス効率'],price:'要問合せ',origin:'米国'},
  {name:'Zeni',domain:'zeni.ai',desc:'AI bookkeeping engine with real-time categorization and dashboards.',cats:['ビジネス効率'],price:'要問合せ',origin:'米国'},
  {name:'Auphonic',domain:'auphonic.com',desc:'AI audio post-production: leveling, noise reduction, loudness normalization.',cats:['音声合成'],price:'無料（〜$11/月）',origin:'オーストリア'},
  {name:'Alitu',domain:'alitu.com',desc:'AI podcast editing with automatic cleanup and 17-language transcription.',cats:['音声合成'],price:'$38/月',origin:'英国'},
  {name:'ThumbnailCreator',domain:'thumbnailcreator.com',desc:'AI thumbnails trained on high-performing YouTube thumbnails.',cats:['画像生成'],price:'要問合せ',origin:'米国'},
  {name:'Lovpics',domain:'lovpics.com',desc:'AI product visuals, social banners, and localized creatives.',cats:['画像生成'],price:'要問合せ',origin:'米国'},
  {name:'Humata',domain:'humata.ai',desc:'AI querying across multiple PDFs with inline citations.',cats:['文書処理'],price:'無料（〜$10/月）',origin:'米国'},
  {name:'PDF.ai',domain:'pdf.ai',desc:'Chat with any PDF with OCR, API, and embeddable widgets.',cats:['文書処理'],price:'無料（〜$15/月）',origin:'米国'},
  {name:'HARPA AI',domain:'harpa.ai',desc:'AI + web automation Chrome extension with page monitoring.',cats:['ビジネス効率'],price:'無料（〜$10/月）',origin:'米国'},
  {name:'Kotoba Technologies',domain:'kotoba.tech',desc:'Real-time speech AI for East Asian languages, 180K+ users.',cats:['翻訳'],price:'要問合せ',origin:'日本',iconType:'jp'},
  {name:'Langfuse',domain:'langfuse.com',desc:'Open-source LLM observability with tracing and prompt management.',cats:['モデル・FW'],price:'無料（OSS）',origin:'ドイツ'},
  {name:'TestSprite',domain:'testsprite.ai',desc:'Autonomous AI testing agent generating tests from natural language.',cats:['プログラミング'],price:'要問合せ',origin:'米国'},
  {name:'Dash0',domain:'dash0.com',desc:'AI-native observability with GenAI copilot for root cause analysis.',cats:['データ分析'],price:'要問合せ',origin:'ドイツ'},
  {name:'Hexabot',domain:'hexabot.ai',desc:'Self-hosted AI chatbot builder with managed memory and RAG.',cats:['AIチャット'],price:'無料（OSS）',origin:'チュニジア'},
];

const tools = JSON.parse(fs.readFileSync('data/tools.json','utf8'));
const seen = new Set(tools.map(t => t.domain.toLowerCase()));
let added = 0, skipped = 0;

for (const t of news) {
  if (seen.has(t.domain.toLowerCase())) { skipped++; continue; }
  seen.add(t.domain.toLowerCase());
  const id = t.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const isDomestic = t.iconType === 'jp';
  tools.push({
    id, name: t.name, domain: t.domain,
    icon: t.name.charAt(0), icon_type: isDomestic ? 'jp' : 'fr',
    origin: t.origin, origin_tag: isDomestic ? 'tag-jp' : 'tag-fr',
    origin_label: isDomestic ? '🇯🇵 日本' : `🌏 ${t.origin}`,
    categories: t.cats, stars: 4, rating: 4.0,
    lang_support: isDomestic ? '◎ 完全' : '△ 英語',
    price: t.price, price_sub: '',
    description: t.desc,
    is_domestic: isDomestic, is_popular_in_japan: false, rank: null,
    pros: [], cons: [], best_for: [], platforms: ['Web'],
    pricing_tiers: [], how_to_use: [], faq: [],
    supported_languages: [], monthly_visits: null,
    website_url: 'https://' + t.domain,
  });
  added++;
}

fs.writeFileSync('data/tools.json', JSON.stringify(tools, null, 2));
console.log('Added:', added, 'Skipped:', skipped, 'Total:', tools.length);
