/**
 * Merge agent-found tools into tools.json with dedup
 */
import * as fs from 'fs';

interface ToolRow {
  id: string; name: string; domain: string; icon: string; icon_type: string;
  origin: string; origin_tag: string; origin_label: string;
  categories: string[]; stars: number; rating: number; lang_support: string;
  price: string; price_sub: string; description: string;
  is_domestic: boolean; is_popular_in_japan: boolean; rank: number | null;
  pros: string[]; cons: string[]; best_for: string[];
  platforms: string[]; pricing_tiers: any[]; how_to_use: any[]; faq: any[];
  supported_languages: string[]; monthly_visits: string | null;
  website_url: string;
}

interface BatchItem {
  name: string; domain: string; desc: string; cats: string[];
  price: string; origin: string; stars?: number; rating?: number;
}

const BATCH: BatchItem[] = [
  // ── CODING ──
  { name: 'Continue', domain: 'continue.dev', desc: 'Open-source AI coding assistant framework with custom AI models for any IDE.', cats: ['プログラミング'], price: '無料（OSS）', origin: '米国' },
  { name: 'Cline', domain: 'cline.bot', desc: 'VS Code autonomous coding agent. Creates/edits files, executes commands with human approval.', cats: ['プログラミング'], price: '無料（OSS）', origin: '米国' },
  { name: 'Pythagora', domain: 'pythagora.io', desc: '14 specialized AI agents for coding via VS Code, based on GPT Pilot.', cats: ['プログラミング'], price: '無料', origin: 'クロアチア' },
  { name: 'Devin', domain: 'devin.ai', desc: "Cognition's autonomous AI software engineer agent that plans, codes, and deploys entire projects.", cats: ['プログラミング'], price: '$500/月〜', origin: '米国', stars: 5, rating: 4.5 },
  { name: 'Poolside', domain: 'poolside.ai', desc: 'Well-funded AI coding platform training proprietary models on enterprise codebases.', cats: ['プログラミング'], price: '要問合せ', origin: 'フランス' },
  { name: 'Augment', domain: 'augmentcode.com', desc: 'AI coding platform for deep codebase understanding at enterprise scale.', cats: ['プログラミング'], price: '要問合せ', origin: '米国' },
  { name: 'Codium', domain: 'codium.ai', desc: 'AI automated test case generation and code review. Edge-case tests made easy.', cats: ['プログラミング'], price: '無料（〜$19/月）', origin: 'イスラエル' },
  { name: 'CodeRabbit', domain: 'coderabbit.ai', desc: 'AI-powered code review platform with line-by-line PR feedback and summaries.', cats: ['プログラミング'], price: '無料（〜$12/月）', origin: '米国' },
  { name: 'PearAI', domain: 'trypear.ai', desc: 'Open-source AI code editor (YC F24) with smart model routing to best LLM.', cats: ['プログラミング'], price: '無料', origin: '米国' },
  { name: 'Aider', domain: 'aider.chat', desc: 'Open-source AI pair programming CLI with tight git integration and tree-sitter.', cats: ['プログラミング'], price: '無料（OSS）', origin: '米国' },
  { name: 'Sourcegraph Cody', domain: 'sourcegraph.com/cody', desc: 'AI coding assistant with code-graph context for precise answers in large monorepos.', cats: ['プログラミング'], price: '無料（〜$9/月）', origin: '米国' },
  // ── AUDIO ──
  { name: 'Udio', domain: 'udio.com', desc: 'AI music generation by ex-Google DeepMind researchers. Stem downloads and remixing.', cats: ['音楽生成'], price: '無料（〜$10/月）', origin: '米国', stars: 5, rating: 4.6 },
  { name: 'Wondercraft', domain: 'wondercraft.ai', desc: 'AI audio studio creating podcasts, audiobooks, ads with 1000+ voices in 50+ languages.', cats: ['音声合成'], price: '無料（〜$34/月）', origin: '英国' },
  { name: 'Beatoven', domain: 'beatoven.ai', desc: 'Royalty-free AI music generator trained on 100% licensed data with 3M+ songs.', cats: ['音楽生成'], price: '無料（〜$10/月）', origin: 'インド' },
  { name: 'Moises', domain: 'moises.ai', desc: 'AI stem separation, chord detection, and music production tools for 65M+ users.', cats: ['音声合成'], price: '無料（〜$10/月）', origin: 'ブラジル' },
  { name: 'PlayHT', domain: 'play.ht', desc: 'AI text-to-speech and voice cloning with 800+ voices across 142 languages.', cats: ['音声合成'], price: '無料（〜$39/月）', origin: '米国' },
  { name: 'Resemble AI', domain: 'resemble.ai', desc: 'AI voice cloning with open-source Chatterbox model. Watermarking and deepfake detection.', cats: ['音声合成'], price: '無料（〜$30/月）', origin: 'カナダ' },
  { name: 'Cleanvoice', domain: 'cleanvoice.ai', desc: 'AI podcast editor removing filler words, mouth sounds, background noise in 20+ languages.', cats: ['音声合成'], price: '無料（〜$10/月）', origin: 'フランス' },
  { name: 'Riffusion', domain: 'riffusion.com', desc: 'AI music generator using spectrogram-based Stable Diffusion with real-time generation.', cats: ['音楽生成'], price: '無料', origin: '米国' },
  { name: 'Speechify', domain: 'speechify.com', desc: 'AI TTS reader with 1000+ voices. 2025 Apple Design Award winner, 50M+ users.', cats: ['音声合成'], price: '無料（〜$12/月）', origin: '米国' },
  { name: 'Audo', domain: 'audo.ai', desc: 'One-click AI audio cleaning: background noise removal, dereverberation, auto leveling.', cats: ['音声合成'], price: '無料（〜$12/月）', origin: '米国' },
  // ── WRITING ──
  { name: 'Rytr', domain: 'rytr.me', desc: 'Budget-friendly AI writer with 20+ tone presets and 35+ language support.', cats: ['文章作成'], price: '無料（〜$9/月）', origin: 'インド' },
  { name: 'Anyword', domain: 'anyword.com', desc: 'AI copywriting platform with predictive performance scoring for marketers.', cats: ['文章作成', 'マーケティング'], price: '$49/月〜', origin: '米国' },
  { name: 'Wordtune', domain: 'wordtune.com', desc: 'Sentence-level AI rewriting and tone refinement via Chrome extension.', cats: ['文章作成'], price: '無料（〜$10/月）', origin: 'イスラエル' },
  { name: 'Surfer SEO', domain: 'surferseo.com', desc: 'AI visibility platform combining SEO content optimization with AI writing tools.', cats: ['文章作成', 'マーケティング'], price: '$89/月〜', origin: 'ポーランド' },
  { name: 'Sudowrite', domain: 'sudowrite.com', desc: 'AI fiction writing partner for novelists with proprietary Muse storytelling model.', cats: ['文章作成', '小説'], price: '$19/月〜', origin: '米国' },
  { name: 'Hypotenuse AI', domain: 'hypotenuse.ai', desc: 'AI ecommerce content platform for bulk product descriptions and catalog management.', cats: ['文章作成', 'マーケティング'], price: '$29/月〜', origin: 'シンガポール' },
  { name: 'Scalenut', domain: 'scalenut.com', desc: 'Full-stack AI GEO/SEO content writing and optimization platform.', cats: ['文章作成', 'マーケティング'], price: '$39/月〜', origin: 'インド' },
  { name: 'ContentBot', domain: 'contentbot.ai', desc: 'AI content automation with custom workflows, 110+ languages, and WordPress plugin.', cats: ['文章作成'], price: '無料（〜$19/月）', origin: '英国' },
  { name: 'NeuronWriter', domain: 'neuronwriter.com', desc: 'Semantic SEO content optimization with NLP-based AI writing assistant.', cats: ['文章作成', 'マーケティング'], price: '$23/月〜', origin: 'ポーランド' },
  { name: 'SEOWriting.ai', domain: 'seowriting.ai', desc: 'One-click AI blog post generation with auto-publishing to WordPress.', cats: ['文章作成'], price: '$12/月〜', origin: 'ドイツ' },
  { name: 'Simplified', domain: 'simplified.com', desc: 'All-in-one AI writer, graphic designer, video editor, and social scheduler.', cats: ['文章作成', 'デザイン'], price: '無料（〜$30/月）', origin: '米国' },
  { name: 'Blaze', domain: 'blaze.ai', desc: 'AI marketing copilot that plans campaigns, creates content, and auto-posts.', cats: ['文章作成', 'マーケティング'], price: '$27/月〜', origin: '米国' },
  { name: 'Frase', domain: 'frase.io', desc: 'Agentic SEO/GEO platform that researches, writes, and optimizes content for AI search.', cats: ['文章作成', 'マーケティング'], price: '$45/月〜', origin: '米国' },
  // ── VIDEO ──
  { name: 'Pika', domain: 'pika.art', desc: 'Fast AI video generator with scene extension, lip sync, and keyframe transitions.', cats: ['動画編集'], price: '無料（〜$10/月）', origin: '米国', stars: 4, rating: 4.3 },
  { name: 'InvVideo', domain: 'invideo.io', desc: 'AI video platform aggregating 200+ models (Veo, Kling, Seedance) for serious creatives.', cats: ['動画編集'], price: '無料（〜$30/月）', origin: 'インド' },
  { name: 'VEED', domain: 'veed.io', desc: 'Browser-based AI video editor with auto-subtitles and proprietary Fabric 1.0 model.', cats: ['動画編集'], price: '無料（〜$18/月）', origin: '英国' },
  { name: 'Pictory', domain: 'pictory.ai', desc: 'AI video generator from scripts, blogs, and URLs with auto-captions.', cats: ['動画編集'], price: '$19/月〜', origin: '米国' },
  { name: 'Fliki', domain: 'fliki.ai', desc: 'Text-to-video with 2000+ AI voices across 80+ languages and bulk CSV-to-video.', cats: ['動画編集', '音声合成'], price: '無料（〜$28/月）', origin: 'インド' },
  { name: 'Wisecut', domain: 'wisecut.ai', desc: 'Automatic video editor using AI for silence removal, auto-captions, smart BGM.', cats: ['動画編集'], price: '無料（〜$15/月）', origin: '米国' },
  { name: 'FlexClip', domain: 'flexclip.com', desc: 'All-in-one browser video maker with 6000+ templates and integrated AI tools.', cats: ['動画編集'], price: '無料（〜$12/月）', origin: '中国' },
  { name: 'Clipchamp', domain: 'clipchamp.com', desc: "Microsoft's free AI video editor built into Windows 11 with auto-compose and captions.", cats: ['動画編集'], price: '無料', origin: '米国' },
  { name: 'Steve AI', domain: 'steve.ai', desc: 'AI video generator converting text/images/audio to video with free 4K exports.', cats: ['動画編集'], price: '無料（〜$15/月）', origin: 'インド' },
  { name: 'Elai.io', domain: 'elai.io', desc: 'AI text-to-video platform with digital presenters supporting 75+ languages.', cats: ['動画編集'], price: '$23/月〜', origin: 'ウクライナ' },
  { name: 'Kaiber', domain: 'kaiber.ai', desc: 'AI creative lab for artists with beat-synced music videos and animation tools.', cats: ['動画編集'], price: '$5/月〜', origin: '米国' },
  { name: 'DeepBrain AI', domain: 'deepbrain.io', desc: 'AI Studios text-to-video platform with custom avatars and TikTok auto-posting.', cats: ['動画編集'], price: '$29/月〜', origin: '韓国' },
  { name: 'D-ID', domain: 'd-id.com', desc: 'Digital human platform for creating talking avatar videos with voice cloning.', cats: ['動画編集'], price: '$6/月〜', origin: 'イスラエル' },
  // ── PRODUCTIVITY ──
  { name: 'Granola', domain: 'granola.ai', desc: 'AI meeting notepad transcribing audio locally and enhancing notes with AI context.', cats: ['ビジネス効率', '文字起こし'], price: '無料（〜$20/月）', origin: '米国' },
  { name: 'Napkin AI', domain: 'napkin.ai', desc: 'Turns paragraphs of text into diagrams, flowcharts, and infographics in seconds.', cats: ['ビジネス効率', 'デザイン'], price: '無料', origin: '米国' },
  { name: 'n8n', domain: 'n8n.io', desc: 'Open-source workflow automation platform with 500+ integrations and AI nodes.', cats: ['ビジネス効率'], price: '無料（OSS）', origin: 'ドイツ' },
  { name: 'Lindy', domain: 'lindy.ai', desc: 'No-code AI executive assistant chaining multiple agents for multi-step workflows.', cats: ['ビジネス効率'], price: '無料（〜$20/月）', origin: '米国' },
  { name: 'Glean', domain: 'glean.com', desc: 'Enterprise AI semantic search across Slack, Jira, Google Drive for company knowledge.', cats: ['AI検索', 'ビジネス効率'], price: '要問合せ', origin: '米国' },
  { name: 'Wispr Flow', domain: 'wisprflow.ai', desc: 'System-level AI voice dictation that removes filler words and adapts tone per app.', cats: ['ビジネス効率'], price: '$12/月〜', origin: '米国' },
  { name: 'Skyvern', domain: 'skyvern.com', desc: 'Open-source AI browser automation using computer vision and LLMs.', cats: ['ビジネス効率'], price: '無料（OSS）', origin: '米国' },
  { name: 'ResearchRabbit', domain: 'researchrabbit.ai', desc: 'AI citation-mapping tool for discovering related papers and tracking research trends.', cats: ['AI検索'], price: '無料', origin: '米国' },
  { name: 'Motion', domain: 'usemotion.com', desc: 'AI calendar and task manager auto-scheduling your day by priority dynamically.', cats: ['ビジネス効率'], price: '$19/月〜', origin: '米国' },
];

// Load existing
const existing: ToolRow[] = JSON.parse(fs.readFileSync('data/tools.json', 'utf8'));
const seen = new Set(existing.map(t => t.domain.toLowerCase()));

let added = 0, skipped = 0;
for (const t of BATCH) {
  const key = t.domain.toLowerCase();
  if (seen.has(key)) { skipped++; continue; }
  seen.add(key);

  const id = t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  existing.push({
    id, name: t.name, domain: t.domain, icon: t.name.charAt(0), icon_type: 'fr',
    origin: t.origin || '海外', origin_tag: 'tag-fr', origin_label: `🌏 ${t.origin || '海外'}`,
    categories: t.cats, stars: t.stars || 4, rating: t.rating || 4.0,
    lang_support: '△ 英語', price: t.price, price_sub: '', description: t.desc,
    is_domestic: false, is_popular_in_japan: false, rank: null,
    pros: [], cons: [], best_for: [], platforms: ['Web'],
    pricing_tiers: [], how_to_use: [], faq: [], supported_languages: [],
    monthly_visits: null, website_url: `https://${t.domain}`,
  });
  added++;
}

fs.writeFileSync('data/tools.json', JSON.stringify(existing, null, 2));
console.log(`Added: ${added}, Skipped (dup): ${skipped}, Total: ${existing.length}`);
