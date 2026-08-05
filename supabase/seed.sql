-- AINavi — Seed Data
-- Run after schema.sql

-- ============================================
-- CATEGORIES
-- ============================================
INSERT INTO categories (id, name_ja, icon, sort_order) VALUES
  ('chat',           'AIチャット',      '💬', 1),
  ('transcription',  '文字起こし',      '🎤', 2),
  ('image',          '画像生成',        '🎨', 3),
  ('writing',        '文章作成',        '✍️', 4),
  ('coding',         'プログラミング',  '💻', 5),
  ('video',          '動画編集',        '📹', 6),
  ('audio',          '音声・音楽',      '🎵', 7),
  ('translation',    '翻訳',            '🌐', 8),
  ('data',           'データ分析',      '📊', 9),
  ('business',       'ビジネス効率',    '📋', 10),
  ('design',         'デザイン',        '🎨', 11),
  ('legal',          '法律',            '⚖️', 12),
  ('education',      '学習・教育',      '🎓', 13),
  ('search',         'AI検索',          '🔍', 14),
  ('model',          'モデル・FW',      '🧠', 15);

-- ============================================
-- TOOLS (12 seed entries)
-- ============================================
INSERT INTO tools (id, name, domain, icon, icon_type, origin, origin_tag, origin_label,
  categories, stars, rating, lang_support, price, price_sub, description, is_domestic, is_popular_in_japan, rank, pricing_tier)
VALUES
  ('chatgpt', 'ChatGPT', 'chatgpt.com', 'C', 'fr', '米国', 'tag-fr', '🌏 米国',
   ARRAY['AIチャット','文章','開発'], 4, 4.8, '○ 一部', '無料', '〜$20/月',
   '世界最大の対話型AI。日本は米国に次ぐ第2の市場。文章作成・翻訳・開発支援に幅広く対応。無料プランで十分使える。',
   false, true, 1, 'freemium'),

  ('notta', 'Notta', 'notta.ai', 'N', 'jp', '日本', 'tag-jp', '🇯🇵 日本',
   ARRAY['文字起こし','議事録'], 4, 4.3, '◎ 完全', '無料', '〜¥1,500/月',
   '日本発の高精度AI文字起こし。日本語の会議・インタビューをリアルタイムでテキスト化。iOS効率系ランキング常連。',
   true, true, 2, 'freemium'),

  ('plaud', 'Plaud', 'plaud.ai', 'P', 'fr', '中国（日本市場）', 'tag-fr', '🌏 中国（日本市場）',
   ARRAY['文字起こし','議事録','ハード'], 5, 4.7, '◎ 完全', '年¥40,000〜', NULL,
   'AI録音×ハードウェア。日本が世界最大市場。ビックカメラ等280店舗で販売。議事録自動作成でビジネス効率を革新。',
   false, true, 3, 'paid'),

  ('claude', 'Claude', 'claude.ai', 'C', 'fr', '米国', 'tag-fr', '🌏 米国',
   ARRAY['AIチャット','文章','分析'], 5, 4.7, '○ 一部', '無料', '〜$20/月',
   'Anthropic社の高性能対話AI。長文の分析・作成に強く、日本語の文章品質で定評あり。',
   false, true, 4, 'freemium'),

  ('deepl', 'DeepL', 'deepl.com', 'D', 'fr', 'ドイツ', 'tag-fr', '🌏 ドイツ',
   ARRAY['翻訳'], 5, 4.8, '◎ 完全', '無料', '〜¥1,500/月',
   'ドイツ発の高精度翻訳。日⇔英の翻訳品質でGoogle翻訳を凌駕。ビジネス文書翻訳の定番。',
   false, true, 5, 'freemium'),

  ('chichi-pui', 'chichi-pui', 'chichi-pui.com', 'ち', 'jp', '日本', 'tag-jp', '🇯🇵 日本',
   ARRAY['画像生成','イラスト','二次元'], 4, 4.4, '◎ 完全', '無料', NULL,
   '日本発のAIイラスト生成・共有PF。国内トラフィック96%超。独自モデルで高品質な二次元イラストを生成。',
   true, true, 6, 'free'),

  ('pixai', 'PixAI', 'pixai.art', 'P', 'fr', '中国（日本市場）', 'tag-fr', '🌏 中国（日本市場）',
   ARRAY['画像生成','二次元','SNS'], 4, 4.2, '○ 一部', '無料', '〜¥1,200/月',
   '二次元特化のAI画像生成コミュニティ。自社モデル＋LoRA対応。日本収益ランキングTop6。初心者にも使いやすいUI。',
   false, true, 7, 'freemium'),

  ('coefont', 'CoeFont', 'coefont.cloud', '声', 'jp', '日本', 'tag-jp', '🇯🇵 日本',
   ARRAY['音声合成','声優'], 4, 4.5, '◎ 完全', '無料', '〜¥3,000/月',
   '10,000種類以上の自然なAI音声。有名声優の声も収録。日本語音声品質は業界トップクラス。',
   true, true, 8, 'freemium'),

  ('midjourney', 'Midjourney', 'midjourney.com', 'M', 'fr', '米国', 'tag-fr', '🌏 米国',
   ARRAY['画像生成','デザイン'], 5, 4.7, '△ 英語', '$10〜$60/月', NULL,
   '最高峰のAI画像生成。アーティスト・デザイナーに圧倒的支持。V7で品質さらに向上。',
   false, false, 9, 'paid'),

  ('suno', 'Suno', 'suno.com', 'S', 'fr', '米国', 'tag-fr', '🌏 米国',
   ARRAY['音楽生成'], 4, 4.5, '△ 英語', '無料', '〜$10/月',
   'AIで作曲・編曲・ボーカル生成。日本でも音楽生成AIの代表格として急成長中。',
   false, true, 10, 'freemium'),

  ('rimo', 'Rimo', 'rimo.app', 'R', 'jp', '日本', 'tag-jp', '🇯🇵 日本',
   ARRAY['文字起こし','音声→文章'], 4, 4.1, '◎ 完全', '無料', NULL,
   '音声を構造化された日本語文章に変換する日本製AI。話し言葉を自然な書き言葉に整える。',
   true, true, 11, 'free'),

  ('voicevox', 'VOICEVOX', 'voicevox.hiroshiba.jp', 'V', 'jp', '日本', 'tag-jp', '🇯🇵 日本',
   ARRAY['音声合成','読み上げ'], 4, 4.6, '◎ 完全', '無料', '（オープンソース）',
   '無料の日本語テキスト読み上げソフト。オープンソースで商用利用も可能。YouTuberや動画クリエイターに人気。',
   true, true, 12, 'free');

-- ============================================
-- TOOL_CATEGORIES (link tools to categories)
-- ============================================
INSERT INTO tool_categories (tool_id, category_id) VALUES
  ('chatgpt',    'chat'), ('chatgpt',    'writing'), ('chatgpt',    'coding'),
  ('notta',      'transcription'),
  ('plaud',      'transcription'),
  ('claude',     'chat'), ('claude',     'writing'),
  ('deepl',      'translation'),
  ('chichi-pui', 'image'),
  ('pixai',      'image'),
  ('coefont',    'audio'),
  ('midjourney', 'image'), ('midjourney', 'design'),
  ('suno',       'audio'),
  ('rimo',       'transcription'),
  ('voicevox',   'audio');
