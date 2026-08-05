import * as fs from 'fs';

const NEW_TOOLS = [
  { name:'AdCreative.ai',domain:'adcreative.ai',desc:'AI ad creative generation with conversion-scoring for Meta, Google, TikTok.',cats:['マーケティング'],price:'$29/月〜',origin:'フランス'},
  { name:'Pixis',domain:'pixis.ai',desc:'AI ad platform with brand governance and UGC-style video generation at SKU scale.',cats:['マーケティング'],price:'要問合せ',origin:'米国'},
  { name:'Celtra',domain:'celtra.com',desc:'Enterprise creative automation for cross-channel ad production. Used by Adidas, Nike.',cats:['マーケティング'],price:'要問合せ',origin:'米国'},
  { name:'Klaviyo',domain:'klaviyo.com',desc:'AI email/SMS marketing with predictive LTV and churn analytics for e-commerce.',cats:['マーケティング'],price:'無料（〜$45/月）',origin:'米国'},
  { name:'Manychat',domain:'manychat.com',desc:'AI chatbot for WhatsApp, Messenger, Instagram, SMS marketing automation.',cats:['マーケティング'],price:'無料（〜$15/月）',origin:'米国'},
  { name:'HubSpot Breeze',domain:'hubspot.com',desc:'AI agents across marketing, sales, and service with predictive lead scoring.',cats:['マーケティング','ビジネス効率'],price:'$50/月〜',origin:'米国'},
  { name:'Phenom',domain:'phenom.com',desc:'AI talent acquisition with AI hiring agents, career sites, CRM, automated scheduling.',cats:['人事・採用'],price:'要問合せ',origin:'米国'},
  { name:'SmartRecruiters',domain:'smartrecruiters.com',desc:'ATS with Winston AI suite (Chat, Match, Screen, Companion). 4000+ orgs.',cats:['人事・採用'],price:'要問合せ',origin:'米国'},
  { name:'Gojob',domain:'gojob.com',desc:'AI recruitment pre-screening with conversational agents, integrated into ATS.',cats:['人事・採用'],price:'要問合せ',origin:'フランス'},
  { name:'Zillow AI',domain:'zillow.com',desc:'AI Mode conversational home search with renovation cost estimation and insights.',cats:['不動産'],price:'無料',origin:'米国'},
  { name:'Cadastral',domain:'cadastral.ai',desc:'Vertical AI agents for commercial real estate: T-12 analysis, lease abstraction.',cats:['不動産'],price:'要問合せ',origin:'米国'},
  { name:'Matterport',domain:'matterport.com',desc:'AI Property Intelligence: automated measurements and generative redesign from digital twins.',cats:['不動産'],price:'$10/月〜',origin:'米国'},
  { name:'Cropin',domain:'cropin.com',desc:'Google-backed agentic AI platform (OrbitAI) across 103 countries and 1 billion acres.',cats:['農業'],price:'要問合せ',origin:'インド'},
  { name:'OneSoil',domain:'onesoil.ai',desc:'AI Agronomist conversational assistant for field-specific recommendations.',cats:['農業'],price:'無料',origin:'スイス'},
  { name:'Navan',domain:'navan.com',desc:'AI business travel and expense platform with embedded travel agents.',cats:['旅行'],price:'要問合せ',origin:'米国'},
  { name:'HotelPlanner',domain:'hotelplanner.com',desc:'Conversational AI voice and text booking agents, 250K+ daily interactions.',cats:['旅行'],price:'無料',origin:'米国'},
  { name:'Lighthouse',domain:'lighthouseplatform.com',desc:'AI assistant "Ernest" for hotel commercial teams, 500+ integrations.',cats:['旅行'],price:'要問合せ',origin:'英国'},
  { name:'Dropzone AI',domain:'dropzone.ai',desc:'Autonomous SOC threat hunting agent with 270+ MITRE ATT&CK-mapped hunt packs.',cats:['セキュリティ'],price:'要問合せ',origin:'米国'},
  { name:'Sophos',domain:'sophos.com',desc:'AI-native Fusion defense system across endpoint, network, identity, email, cloud.',cats:['セキュリティ'],price:'要問合せ',origin:'英国'},
  { name:'Lakera Guard',domain:'lakera.ai',desc:'Runtime AI prompt-defense API against injection, jailbreaks, and data leakage.',cats:['セキュリティ'],price:'要問合せ',origin:'スイス'},
  { name:'HiddenLayer',domain:'hiddenlayer.ai',desc:'Model-layer security: scanning model files for malware and adversarial manipulation.',cats:['セキュリティ'],price:'要問合せ',origin:'米国'},
  { name:'Wiz',domain:'wiz.io',desc:'Agentless AI security posture management across cloud with attack-path context.',cats:['セキュリティ'],price:'要問合せ',origin:'イスラエル'},
  { name:'OpenEvidence',domain:'openevidence.com',desc:'Evidence-based clinical AI used by 40%+ of US physicians, $12B valuation.',cats:['医療'],price:'無料',origin:'米国'},
  { name:'Tempus AI',domain:'tempus.com',desc:'AI precision medicine: gene models, digital pathology, FDA-cleared diagnostics.',cats:['医療'],price:'要問合せ',origin:'米国'},
  { name:'PathAI',domain:'pathai.com',desc:'AI-powered pathology platform for diagnostic accuracy in disease detection.',cats:['医療'],price:'要問合せ',origin:'米国'},
  { name:'Viz.ai',domain:'viz.ai',desc:'AI disease detection and care coordination for stroke, cardiovascular, pulmonary.',cats:['医療'],price:'要問合せ',origin:'米国'},
  { name:'Butterfly Network',domain:'butterflynetwork.com',desc:'AI-powered handheld whole-body ultrasound with cloud-based image analysis.',cats:['医療'],price:'$2,999+',origin:'米国'},
  { name:'Cinder',domain:'cinder.ai',desc:'AI moderation infrastructure for AI-generated content, 11.5M+ items reviewed.',cats:['コンテンツモデレーション'],price:'要問合せ',origin:'米国'},
  { name:'Sero AI',domain:'sero.ai',desc:'YC-backed workflow manager with AI copilot to boost human moderator efficiency.',cats:['コンテンツモデレーション'],price:'要問合せ',origin:'米国'},
  { name:'Scale AI',domain:'scale.com',desc:'Dominant managed workforce data labeling platform, $14.3B valuation.',cats:['データラベリング'],price:'要問合せ',origin:'米国'},
  { name:'Labelbox',domain:'labelbox.com',desc:'Self-service AI-assisted labeling with Annotate, Model, and Catalog tools.',cats:['データラベリング'],price:'無料（〜$500/月）',origin:'米国'},
  { name:'Encord',domain:'encord.com',desc:'AI-assisted data labeling with 5x throughput and 30% accuracy gains.',cats:['データラベリング'],price:'要問合せ',origin:'英国'},
  { name:'Yellow Blue Inc.',domain:'yellowblue.jp',desc:'Multi-AI-agent translation platform "Blue One" for document localization.',cats:['翻訳'],price:'要問合せ',origin:'日本',iconType:'jp'},
  { name:'Cinnamon AI',domain:'cinnamon.is',desc:'AI intelligent document processing and LLM document analysis for enterprises.',cats:['ビジネス効率'],price:'要問合せ',origin:'日本',iconType:'jp'},
  { name:'RWS Language Weaver Pro',domain:'rws.com',desc:'100B+ parameter enterprise translation model, #1 in 31 of 32 languages tested.',cats:['翻訳'],price:'要問合せ',origin:'英国'},
  { name:'Lokalise',domain:'lokalise.com',desc:'AI localization TMS with Figma plugin, in-context editing, automated QA.',cats:['翻訳'],price:'$50/月〜',origin:'ラトビア'},
  { name:'ABBYY',domain:'abbyy.com',desc:'IDC MarketScape Leader: 200+ pre-trained document skills, 10,000+ enterprises.',cats:['文書処理'],price:'要問合せ',origin:'米国'},
  { name:'Hyperscience',domain:'hyperscience.com',desc:'Gartner MQ Leader: best-in-class handwriting recognition and document processing.',cats:['文書処理'],price:'要問合せ',origin:'米国'},
];

const existing = JSON.parse(fs.readFileSync('data/tools.json','utf8'));
const seen = new Set(existing.map((t:any)=>t.domain.toLowerCase()));
let added=0, skipped=0;

for(const t of NEW_TOOLS){
  if(seen.has(t.domain.toLowerCase())){skipped++;continue;}
  seen.add(t.domain.toLowerCase());
  const id=t.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const isDomestic=t.iconType==='jp';
  existing.push({
    id,name:t.name,domain:t.domain,icon:t.name.charAt(0),icon_type:isDomestic?'jp':'fr',
    origin:t.origin,origin_tag:isDomestic?'tag-jp':'tag-fr',
    origin_label:isDomestic?'🇯🇵 日本':`🌏 ${t.origin}`,
    categories:t.cats,stars:4,rating:4.0,lang_support:isDomestic?'◎ 完全':'△ 英語',
    price:t.price,price_sub:'',description:t.desc,
    is_domestic:isDomestic,is_popular_in_japan:false,rank:null,
    pros:[],cons:[],best_for:[],platforms:['Web'],pricing_tiers:[],how_to_use:[],faq:[],
    supported_languages:[],monthly_visits:null,website_url:`https://${t.domain}`,
  });
  added++;
}

fs.writeFileSync('data/tools.json',JSON.stringify(existing,null,2));
console.log(`Added: ${added}, Skipped: ${skipped}, Total: ${existing.length}`);
