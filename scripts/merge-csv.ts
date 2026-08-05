import * as fs from 'fs';

const csv = fs.readFileSync('h:/cc-test/ai-tools-100-new.csv', 'utf8');
const lines = csv.trim().split('\n').slice(1); // skip header

const CAT_MAP: Record<string,string[]> = {
  'AI Image Editing': ['画像生成'],
  'AI Presentation': ['ビジネス効率'],
  'AI Research / Academic': ['AI検索'],
  'AI Sales': ['マーケティング'],
  'AI Interior Design': ['デザイン'],
  'AI Fashion / Beauty': ['eコマース'],
  'AI Japanese Startup': ['ビジネス効率'],
  'AI Kids / Family': ['教育'],
  'AI Accessibility': ['アクセシビリティ'],
  'AI Event / Meeting Scheduling': ['ビジネス効率'],
  'AI Email': ['マーケティング'],
  'AI Spreadsheet / Data': ['データ分析'],
  'AI Project Management': ['ビジネス効率'],
  'AI Flowchart / Diagram': ['ビジネス効率'],
  'AI Writing': ['文章作成'],
  'AI Logo Maker': ['デザイン'],
  'AI Website Builder': ['プログラミング'],
  'AI Analytics / BI': ['データ分析'],
  'AI Meeting': ['文字起こし'],
};

const existing = JSON.parse(fs.readFileSync('data/tools.json','utf8'));
const seen = new Set(existing.map((t:any)=>t.domain.toLowerCase()));
let added=0, skipped=0;

for(const line of lines){
  const parts = line.split('|').map(s=>s.trim());
  if(parts.length<5) continue;
  const [name, domain, desc, catRaw, origin] = parts;
  if(seen.has(domain.toLowerCase())){skipped++;continue;}
  seen.add(domain.toLowerCase());

  const id = name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const cats = CAT_MAP[catRaw] || [catRaw];
  const isDomestic = catRaw === 'AI Japanese Startup' || origin === 'Japan';

  existing.push({
    id, name, domain,
    icon: name.charAt(0),
    icon_type: isDomestic?'jp':'fr',
    origin: origin||'海外',
    origin_tag: isDomestic?'tag-jp':'tag-fr',
    origin_label: isDomestic?'🇯🇵 日本':`🌏 ${origin||'海外'}`,
    categories: cats,
    stars: 4, rating: 4.0,
    lang_support: isDomestic?'◎ 完全':'△ 英語',
    price: '要確認',
    price_sub: '',
    description: desc,
    is_domestic: isDomestic,
    is_popular_in_japan: false,
    rank: null,
    pros:[], cons:[], best_for:[], platforms:['Web'],
    pricing_tiers:[], how_to_use:[], faq:[],
    supported_languages:[], monthly_visits:null,
    website_url: `https://${domain}`,
  });
  added++;
}

fs.writeFileSync('data/tools.json',JSON.stringify(existing,null,2));
console.log(`Added: ${added}, Skipped: ${skipped}, Total: ${existing.length}`);
