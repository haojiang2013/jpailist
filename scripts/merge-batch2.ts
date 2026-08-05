import * as fs from 'fs';

// 30 new verified tools from agent
const NEW_TOOLS = [
  // 法律
  { name:'Harvey AI',domain:'harvey.ai',desc:'Enterprise AI legal assistant for contract analysis, due diligence, and litigation strategy.',cats:['法律'],price:'要問合せ',origin:'米国'},
  { name:'Spellbook',domain:'spellbooklegal.com',desc:'AI contract drafting and redlining inside Microsoft Word, trained on 10M+ contracts.',cats:['法律'],price:'要問合せ',origin:'カナダ'},
  { name:'Ironclad',domain:'ironcladapp.com',desc:'Full-lifecycle AI contract lifecycle management with negotiation agents.',cats:['法律'],price:'$30K〜/年',origin:'米国'},
  { name:'法行宝',domain:'ailegal.baidu.com',desc:'Baidu free 24/7 AI legal consultant. 52 legal categories, 70M+ users.',cats:['法律'],price:'無料',origin:'中国'},
  { name:'合同嗖嗖',domain:'hetongsousou.com',desc:'AI contract generation and review with smart risk detection and clause comparison.',cats:['法律'],price:'要問合せ',origin:'中国'},
  // 教育
  { name:'Khanmigo',domain:'khanmigo.ai',desc:'GPT-4 powered Socratic AI tutor. Guides via hints, does not give answers.',cats:['教育'],price:'$4/月',origin:'米国'},
  { name:'Duolingo Max',domain:'duolingo.com/max',desc:'GPT-4 powered language learning with AI Roleplay and Explain My Answer.',cats:['教育'],price:'$30/月',origin:'米国'},
  { name:'Quizlet AI',domain:'quizlet.com',desc:'AI learning assistant with adaptive flashcards and personalized study paths.',cats:['教育'],price:'無料（〜$8/月）',origin:'米国'},
  { name:'YouLearn',domain:'youlearn.ai',desc:'YC-backed AI tutor converting lectures and PDFs into notes and quizzes.',cats:['教育'],price:'無料（〜$10/月）',origin:'米国'},
  // 金融
  { name:'FinChat',domain:'finchat.io',desc:'AI equity research terminal with conversational AI over 100K+ global companies.',cats:['金融'],price:'無料（〜$29/月）',origin:'カナダ'},
  { name:'Danelfin',domain:'danelfin.com',desc:'AI stock scoring platform with 1-10 AI Score predicting market-beating probability.',cats:['金融'],price:'無料（〜$39/月）',origin:'スペイン'},
  { name:'Kavout',domain:'kavout.com',desc:'Multi-agent AI investment research with 6 specialized agents across 30+ exchanges.',cats:['金融'],price:'$50/月〜',origin:'米国'},
  { name:'Addepar',domain:'addepar.com',desc:'AI natural-language portfolio analysis for wealth managers managing $9T in assets.',cats:['金融'],price:'要問合せ',origin:'米国'},
  // 客服
  { name:'Intercom Fin',domain:'intercom.com/fin',desc:'AI agent averaging 76% resolution rate. 1M+ conversations resolved weekly.',cats:['カスタマーサービス'],price:'$0.99/解決',origin:'米国'},
  { name:'Zendesk AI',domain:'zendesk.com',desc:'AI-powered customer service suite with autonomous agents and agent copilot.',cats:['カスタマーサービス'],price:'$19/月〜',origin:'米国'},
  { name:'Ada',domain:'ada.cx',desc:'AI-native customer service automation in 50+ languages. Used by Square, YETI.',cats:['カスタマーサービス'],price:'$70K〜/年',origin:'カナダ'},
  { name:'Decagon',domain:'decagon.ai',desc:'AI customer service agents handling 80M+ conversations for Notion, Duolingo, Rippling.',cats:['カスタマーサービス'],price:'要問合せ',origin:'米国'},
  // 3D游戏
  { name:'Meshy',domain:'meshy.ai',desc:'AI 3D model generator. 100M+ models by 10M+ users. Unity/Unreal/Blender export.',cats:['3D・ゲーム'],price:'無料（〜$20/月）',origin:'中国'},
  { name:'Scenario',domain:'scenario.com',desc:'Style-consistent AI game art platform. Used by Ubisoft, Scopely, Unity.',cats:['3D・ゲーム'],price:'無料（〜$30/月）',origin:'米国'},
  { name:'Inworld AI',domain:'inworld.ai',desc:'AI NPC platform with personality, memory, emotion. Partners: Xbox, NVIDIA, Ubisoft.',cats:['3D・ゲーム'],price:'無料（〜$20/月）',origin:'米国'},
  { name:'Promethean AI',domain:'prometheanai.com',desc:'AI assistant for 3D game level design and environment building from natural language.',cats:['3D・ゲーム'],price:'要問合せ',origin:'米国'},
  // 电商
  { name:'ViSenze',domain:'visenze.com',desc:'AI product discovery: Multi-Search, Smart Recommendations. Used by ASOS, Rakuten.',cats:['eコマース'],price:'要問合せ',origin:'シンガポール'},
  { name:'Vue.ai',domain:'vue.ai',desc:'Visual AI for fashion ecommerce: AI-generated on-model imagery, automated tagging.',cats:['eコマース'],price:'要問合せ',origin:'インド'},
  { name:'Clerk.io',domain:'clerk.io',desc:'AI sales assistant for personalized product recommendations across search and cart.',cats:['eコマース'],price:'$119/月〜',origin:'デンマーク'},
  { name:'Octane AI',domain:'octane.ai',desc:'Quiz-based product recommendation for Shopify. 20-40% AOV lift.',cats:['eコマース'],price:'$50〜$200/月',origin:'米国'},
  // 日本制追加
  { name:'SmartHR',domain:'smarthr.jp',desc:'Japan leading cloud HR SaaS with embedded AI assistant. Ranked #2 Japanese AI tool.',cats:['ビジネス効率'],price:'要問合せ',origin:'日本',iconType:'jp'},
  { name:'LayerX',domain:'layerx.co.jp',desc:'Japanese AI SaaS unicorn: end-to-end back-office automation. $192M total funding.',cats:['ビジネス効率'],price:'要問合せ',origin:'日本',iconType:'jp'},
  { name:'ELYZA',domain:'elyza.ai',desc:'Tokyo-based Japanese LLM developer building models optimized for Japanese language.',cats:['AIチャット','モデル・FW'],price:'要問合せ',origin:'日本',iconType:'jp'},
  { name:'PKSHA Chatbot',domain:'pkshatech.com',desc:'High-precision Japanese-language AI chatbot with industry-leading NLU accuracy.',cats:['AIチャット'],price:'要問合せ',origin:'日本',iconType:'jp'},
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
