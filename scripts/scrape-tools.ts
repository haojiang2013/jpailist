/**
 * AINavi Tool Scraper Pipeline v2 — Rich data support
 * Usage: npx tsx scripts/scrape-tools.ts
 */

import * as fs from 'fs';
import * as path from 'path';

// ── Types ──
interface RichFields {
  pros: string[];
  cons: string[];
  bestFor: string[];
  platforms: string[];
  pricingTiers: { name: string; price: string; features: string[] }[];
  howToUse: { step: number; title: string; desc: string }[];
  faq: { q: string; a: string }[];
  supportedLanguages: string[];
  monthlyVisits?: string;
  websiteUrl?: string;
  isPopularInJapan?: boolean;
}

interface RawTool {
  name: string;
  domain: string;
  description: string;
  categories: string[];
  pricing: string;
  iconType?: 'jp' | 'fr';
  origin?: string;
  stars?: number;
  rating?: number;
  langSupport?: string;
  rich?: RichFields;
}

// ── Rich data for key tools ──
const rich = {
  cursor: {
    pros: ['VS Code互換で移行が簡単', 'Tab補完が高速で正確', 'チャットでコード全体を理解して提案', '無料プランあり'],
    cons: ['大規模プロジェクトで遅延することがある', '有料プランは$20/月とやや高め'],
    bestFor: ['日常的なコーディング', 'コードレビュー', 'リファクタリング', '新規プロジェクトの立ち上げ'],
    platforms: ['Windows','macOS','Linux'],
    pricingTiers: [{ name: 'Hobby', price: '無料', features: ['2,000補完/月','50回のチャット'] }, { name: 'Pro', price: '$20/月', features: ['無制限補完','無制限チャット','エージェントモード'] }],
    howToUse: [{ step: 1, title: 'インストール', desc: 'cursor.comからダウンロード。VS Codeの設定をそのまま引き継げます。' }, { step: 2, title: 'Cmd+Kで編集', desc: 'コードを選択してCmd+K→修正指示を入力。「この関数をTypeScriptに変換して」' }, { step: 3, title: 'Cmd+Iで生成', desc: 'ファイル全体をAIと対話しながら生成。プロジェクト全体を理解して提案。' }],
    faq: [{ q: 'VS Codeと何が違う？', a: 'AIがIDEに深く統合されており、ファイル全体・プロジェクト全体を理解したコード提案が可能です。' }],
    supportedLanguages: ['日本語対応UI'],
  },
  bolt: {
    pros: ['プロンプト1つでフルスタックアプリが完成', 'デプロイまでワンクリック', 'Next.js/Reactアプリに最適', '無料プランあり'],
    cons: ['生成されたコードの品質にばらつき', '大規模アプリには不向き', '日本語のプロンプト精度は英語より落ちる'],
    bestFor: ['MVP・プロトタイプの高速開発', 'ランディングページ作成', '個人プロジェクト', 'AIアプリ開発の学習'],
    platforms: ['Web'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['毎日一定のトークン','基本的な生成','公開デプロイ'] }, { name: 'Pro', price: '$20/月', features: ['10倍のトークン','プライベートデプロイ','優先生成'] }],
    howToUse: [{ step: 1, title: 'プロンプトを入力', desc: 'bolt.newにアクセスし「Todoアプリを作って」のように指示。' }, { step: 2, title: 'AIがアプリを生成', desc: '数分でフルスタックアプリが生成され、ブラウザ上ですぐにプレビュー可能。' }, { step: 3, title: 'デプロイ', desc: '気に入ったらそのままデプロイ。URLが発行されすぐに共有可能。' }],
    faq: [{ q: '商用利用できる？', a: 'Proプランで生成したアプリは商用利用OK。無料プランは公開設定のみ。' }],
    supportedLanguages: ['英語プロンプト（日本語も部分的に対応）'],
  },
  gemini: {
    pros: ['Google検索と統合され最新情報に強い', 'Gmail・DocsなどGoogle製品と連携', '無料プランが非常に充実', 'マルチモーダル対応（画像・動画認識）'],
    cons: ['日本語の応答品質はChatGPT/Claudeに劣ることがある', 'クリエイティブな文章生成はやや苦手', '中国語圏では利用不可'],
    bestFor: ['Google Workspaceユーザー', '最新情報のリサーチ', 'YouTube動画の要約', 'Gmailの自動返信・整理'],
    platforms: ['Web','iOS','Android'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['Gemini 2.5 Flash','Google検索統合','Gmail/Docs連携'] }, { name: 'Advanced', price: '$20/月', features: ['Gemini 2.5 Pro','2TB Google One','優先機能アクセス'] }],
    howToUse: [{ step: 1, title: 'Googleアカウントでログイン', desc: 'gemini.google.comにアクセス。既存Googleアカウントで即利用開始。' }, { step: 2, title: '質問する', desc: 'チャット形式で質問。Gmailの「メールを要約して」などGoogle連携も強力。' }, { step: 3, title: '拡張機能を活用', desc: 'GmailやDocsのサイドパネルから直接Geminiを呼び出して文章作成・要約が可能。' }],
    faq: [{ q: 'ChatGPTとどっち？', a: 'Google連携と最新情報検索はGeminiが上。文章作成・コーディングはChatGPTが上。' }],
    supportedLanguages: ['日本語','英語','他40+言語'],
    monthlyVisits: '7億2300万',
  },
  copilot: {
    pros: ['Word・Excel・PPTに直接統合', '大企業の導入実績多数', 'エンタープライズセキュリティ', 'Copilot StudioでカスタムAI構築可能'],
    cons: ['個人向け価格が高め（$30/月）', 'Google Workspaceユーザーは使えない', '日本語の細かいニュアンスは改善の余地あり'],
    bestFor: ['Microsoft 365ユーザー', '大企業の業務効率化', 'PowerPoint資料作成', 'Excelデータ分析'],
    platforms: ['Web','Windows','macOS','iOS','Android'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['Web版Copilot','基本的なチャット','画像生成（制限付き）'] }, { name: 'Pro', price: '$30/月', features: ['Office統合','Copilot Studio','優先アクセス'] }],
    howToUse: [{ step: 1, title: 'ログイン', desc: 'copilot.microsoft.comでMicrosoftアカウントでログイン。' }, { step: 2, title: 'Officeで使う', desc: 'WordやPPTの「Copilot」ボタンから直接AIを呼び出し。「この文書を要約して」と指示。' }],
    faq: [{ q: 'ChatGPTとどっち？', a: 'Office製品と連携するならCopilot一択。単体のAIチャットとしてはChatGPTの方が高機能です。' }],
    supportedLanguages: ['日本語','英語','他多数'],
  },
  mistral: {
    pros: ['欧州発でGDPR対応', 'オープンソースモデルが充実', 'カスタマイズ性が高い', 'APIの価格が競合より安い'],
    cons: ['日本語のサポートは限定的', 'ChatGPTに比べて機能が少ない', '日本での知名度が低い'],
    bestFor: ['EU法規制対応が必要な企業', 'AIモデルのカスタマイズ', 'APIコストを抑えたい開発者'],
    platforms: ['Web','API'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['Le Chat（Web版）','基本的なチャット'] }, { name: 'API', price: '従量課金', features: ['オープンソースモデル','カスタムファインチューニング'] }],
    howToUse: [{ step: 1, title: 'Le Chatにアクセス', desc: 'chat.mistral.aiで無料チャット。フランス発のAIを試せる。' }, { step: 2, title: 'API利用', desc: 'La PlateformeでAPI登録。GPT-4より安価で高品質なLLMを利用可能。' }],
    faq: [{ q: 'ChatGPTと何が違う？', a: 'EUデータ保護基準に準拠しており、GDPR準拠が必須の欧州企業に選ばれています。日本ではAPIのコスパの良さで注目。' }],
    supportedLanguages: ['フランス語','英語','日本語（一部）'],
  },
  leonardo: {
    pros: ['ゲームアセット生成に特化', '高品質なコンセプトアート', 'コミュニティモデルが豊富', '無料プランが充実'],
    cons: ['実写系の画像生成はMidjourneyに劣る', '商用ライセンスに制限あり', '生成速度が混雑時に遅い'],
    bestFor: ['ゲーム開発のアセット作成', 'キャラクターデザイン', 'コンセプトアート', '背景イラスト'],
    platforms: ['Web','iOS','Android'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['毎日150トークン','基本的な生成'] }, { name: 'Pro', price: '$12/月', features: ['8,500トークン/月','高速生成','プライベート生成'] }],
    howToUse: [{ step: 1, title: '登録', desc: 'leonardo.aiで無料登録。すぐに生成開始。' }, { step: 2, title: 'モデル選択', desc: 'ゲームアセット向け・アニメ向けなど多数のモデルから選択。' }, { step: 3, title: '生成・微調整', desc: 'プロンプト＋ネガティブプロンプトで生成。Image Guidanceで参考画像のスタイルを反映可能。' }],
    faq: [{ q: 'Midjourneyとどっち？', a: 'ゲームアセットやコンセプトアートならLeonardo、汎用的な高品質画像ならMidjourney。' }],
    supportedLanguages: ['英語'],
  },
  krisp: {
    pros: ['オフライン処理で低遅延', '会議アプリを選ばず使える', '設定不要でワンクリック', '無料プランが実用的'],
    cons: ['AI要約機能は英語のみ', 'バッテリー消費がやや多い', '無料プランは1日60分まで'],
    bestFor: ['リモートワークのノイズ対策', 'カフェでのWeb会議', 'オープンオフィスでの通話'],
    platforms: ['Windows','macOS','iOS','Android'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['1日60分','ノイズキャンセル','全アプリ対応'] }, { name: 'Pro', price: '$8/月', features: ['無制限','AI要約','録音文字起こし'] }],
    howToUse: [{ step: 1, title: 'インストール', desc: 'krisp.aiからダウンロードしてインストール。' }, { step: 2, title: 'ワンクリックでON', desc: 'マイクとスピーカーのノイズ除去を個別にON/OFF。会議アプリの設定変更不要。' }],
    faq: [{ q: 'ZoomやTeamsで使える？', a: 'すべての会議アプリに対応。システムのオーディオ設定でKrispを選ぶだけです。' }],
    supportedLanguages: ['英語','日本語UI対応'],
  },
  codeium: {
    pros: ['完全無料', '40以上のプログラミング言語に対応', 'VS Code/JetBrains/Chrome対応', 'コンテキスト認識が優秀'],
    cons: ['GitHub Copilotに比べてブランド力が弱い', 'チャット機能は有料（Windsurf）', '大規模コードベースではやや遅い'],
    bestFor: ['予算を抑えたい個人開発者', '学生・教育機関', '複数IDEでの利用'],
    platforms: ['VS Code','JetBrains','Chrome','Vim/Neovim'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['無制限のコード補完','40+言語対応','全IDE対応'] }, { name: 'Windsurf', price: '$15/月', features: ['AIチャット','エージェントモード','Windsurf IDE'] }],
    howToUse: [{ step: 1, title: '拡張機能をインストール', desc: 'VS Codeの拡張機能マーケットプレイスでCodeiumを検索→インストール。' }, { step: 2, title: 'コードを書く', desc: 'いつも通りコードを書くと、AIが自動で補完候補を表示。Tabキーで確定。' }],
    faq: [{ q: '本当に完全無料？', a: '個人利用は完全無料。チーム向け有料プランもありますが、個人開発者には十分な機能が無料で使えます。' }],
    supportedLanguages: ['英語','日本語対応（コード補完は全言語）'],
  },
};

// ── Tool Definitions ──
const JP_DOMESTIC: RawTool[] = [
  { name: 'Notta', domain: 'notta.ai', description: '日本発の高精度AI文字起こし。会議・インタビューをリアルタイムでテキスト化。', categories: ['文字起こし','議事録'], pricing: '無料（〜¥1,500/月）', iconType: 'jp', origin: '日本', stars: 4, rating: 4.3, langSupport: '◎ 完全', rich: {
    pros: ['日本語の音声認識精度が非常に高い','リアルタイム文字起こし','Zoom・Teams連携','話者識別','104言語の翻訳'],
    cons: ['無料プランは月120分まで','専門用語が多いと精度低下','オフライン不可'],
    bestFor: ['会議の議事録作成','インタビュー文字起こし','リモート会議のドキュメント化'],
    platforms: ['Web','iOS','Android','Chrome'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['月120分','リアルタイム文字起こし','Zoom/Teams連携'] },{ name: 'Pro', price: '¥1,500/月', features: ['月1,800分','録音ファイル文字起こし','話者識別','AI要約'] }],
    howToUse: [{ step: 1, title: '会議にNottaボットを招待', desc: 'Zoom/Teamsの会議URLをNottaに連携。ボットが自動参加し録音・文字起こしを開始。' },{ step: 2, title: 'リアルタイム確認', desc: '会議中に文字起こし結果をリアルタイム確認。話者ごとに色分け。' },{ step: 3, title: 'AI要約を取得', desc: '会議後、AIが自動で議事録を作成。TODO・決定事項を自動抽出。' }],
    faq: [{ q: '無料でどこまで？', a: '月120分までのリアルタイム文字起こしが無料。' },{ q: 'Plaudとどう違う？', a: 'Nottaはソフトのみで安価、Plaudはハード付きで高機能。' }],
    supportedLanguages: ['日本語','英語','中国語','他104言語'],
    monthlyVisits: '4500万',
  }},
  { name: 'chichi-pui', domain: 'chichi-pui.com', description: '日本発のAIイラスト生成・共有PF。国内トラフィック96%超。', categories: ['画像生成','イラスト','二次元'], pricing: '無料', iconType: 'jp', origin: '日本', stars: 4, rating: 4.4, langSupport: '◎ 完全', rich: {
    pros: ['日本向けに特化したAIイラスト生成','無料で使える','作品共有・コミュニティ機能','LoRA対応'],
    cons: ['海外ユーザー向け英語対応は限定的','実写系や3D系は不得意','混雑時に生成遅延'],
    bestFor: ['二次元イラスト作成','SNSアイコン作成','創作活動のアイデア出し'],
    platforms: ['Web','iOS','Android'],
    pricingTiers: [{ name: '無料', price: '無料', features: ['1日30枚','基本生成','作品投稿'] },{ name: 'プレミアム', price: '¥980/月', features: ['無制限生成','高画質','優先生成'] }],
    howToUse: [{ step: 1, title: '会員登録', desc: 'chichi-pui.comでメール登録。Twitter連携も可能。' },{ step: 2, title: 'プロンプト入力', desc: '「白いワンピースの少女、桜並木、夕暮れ」のように日本語でイメージを入力。' },{ step: 3, title: '生成・投稿', desc: '数秒で生成。気に入った作品はサイト内に投稿可能。' }],
    faq: [{ q: '完全無料？', a: '1日30枚まで無料。無制限は¥980/月。' }],
    supportedLanguages: ['日本語'],
    monthlyVisits: '1900万',
  }},
  { name: 'CoeFont', domain: 'coefont.cloud', description: '10,000種類以上のAI音声。プロ声優の声も収録。', categories: ['音声合成','声優'], pricing: '無料（〜¥3,000/月）', iconType: 'jp', origin: '日本', stars: 4, rating: 4.5, langSupport: '◎ 完全', rich: {
    pros: ['10,000種類以上の音声ライブラリ','プロ声優の声をAI化','感情・抑揚の細かい調整可能','商用利用ライセンス明確'],
    cons: ['無料プランは月10,000文字','英語音声品質は日本語に劣る','リアルタイム合成非対応'],
    bestFor: ['YouTubeナレーション','企業研修教材','オーディオブック','ゲームキャラクターボイス'],
    platforms: ['Web','API'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['月10,000文字','基本音声合成'] },{ name: 'Pro', price: '¥3,000/月', features: ['月100,000文字','全声優ボイス','感情調整','商用ライセンス'] }],
    howToUse: [{ step: 1, title: 'テキスト入力', desc: 'coefont.cloudで読み上げたいテキストを入力。' },{ step: 2, title: '声を選ぶ', desc: '10,000種類から性別・年齢層・雰囲気で絞り込み。' },{ step: 3, title: '感情調整', desc: '喜怒哀楽パラメータ・話速・ピッチをスライダーで調整。' }],
    faq: [{ q: 'YouTubeで使える？', a: 'Proプラン以上なら商用利用OK。多くのクリエイターが利用中。' }],
    supportedLanguages: ['日本語','英語'],
    monthlyVisits: '800万',
  }},
  { name: 'Rimo', domain: 'rimo.app', description: '音声を構造化された日本語文章に変換。話し言葉→書き言葉。', categories: ['文字起こし','音声→文章'], pricing: '無料', iconType: 'jp', origin: '日本', stars: 4, rating: 4.1, langSupport: '◎ 完全', rich: {
    pros: ['話し言葉→書き言葉の変換が突出','無料','構造化文章を自動生成','シンプルUI'],
    cons: ['日本語以外非対応','長時間音声は処理遅延','専門用語に弱い'],
    bestFor: ['音声メモ→ブログ記事','ブレスト→企画書','インタビュー→記事'],
    platforms: ['Web','iOS','Android'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['月10回変換','基本文章化'] }],
    howToUse: [{ step: 1, title: '音声を録音', desc: 'アプリで録音または音声ファイルをアップロード。' },{ step: 2, title: 'AIが文章化', desc: 'フィラーを除去しながら自然な文章に変換。段落・見出し自動付与。' }],
    faq: [{ q: 'Nottaと何が違う？', a: 'Nottaは文字起こし、Rimoは文章化。議事録→Notta、ブログ→Rimo。' }],
    supportedLanguages: ['日本語'],
  }},
  { name: 'VOICEVOX', domain: 'voicevox.hiroshiba.jp', description: '無料・OSSの日本語読み上げソフト。商用利用無料。', categories: ['音声合成','読み上げ'], pricing: '無料（OSS）', iconType: 'jp', origin: '日本', stars: 4, rating: 4.6, langSupport: '◎ 完全', rich: {
    pros: ['完全無料・OSS','商用利用無料','音声権利100%利用者帰属','インストール簡単'],
    cons: ['Web版なし（PCインストール必須）','モバイル非対応','英語非対応'],
    bestFor: ['YouTubeナレーション','VTuber声素材','ゲームキャラクターボイス'],
    platforms: ['Windows','macOS','Linux'],
    pricingTiers: [{ name: '完全無料', price: '¥0', features: ['全機能無料','商用OK','クレジット不要','音声権利は利用者に'] }],
    howToUse: [{ step: 1, title: 'ダウンロード', desc: '公式サイトからインストーラをDL。Windows/Mac/Linux対応。' },{ step: 2, title: 'テキスト入力', desc: '読み上げたいテキストを入力。漢字の読みは自動変換。' },{ step: 3, title: '話者選択・書き出し', desc: '複数話者から選択し話速・ピッチ調整。WAV出力。' }],
    faq: [{ q: '本当に完全無料？', a: 'はい。商用・非商用問わず無料。クレジット表記も不要。' }],
    supportedLanguages: ['日本語'],
  }},
  { name: 'AIのべりすと', domain: 'ai-novelist.jp', description: 'AI小説執筆支援。日本語ラノベ・小説作成に特化。', categories: ['文章作成','小説'], pricing: '無料', iconType: 'jp', origin: '日本', stars: 4, rating: 4.0, langSupport: '◎ 完全' },
  { name: 'Sakana AI', domain: 'sakana.ai', description: '日本発の大規模言語モデル開発。評価額2,650億円。国産LLMの旗手。', categories: ['モデル・FW','AIチャット'], pricing: '要問合せ', iconType: 'jp', origin: '日本', stars: 4, rating: 4.3, langSupport: '◎ 完全' },
  { name: 'Ubie', domain: 'ubie.life', description: 'AI症状チェッカー。質問に答えるだけで関連疾患を提示。医療機関向けにも展開。', categories: ['医療','AIチャット'], pricing: '無料', iconType: 'jp', origin: '日本', stars: 4, rating: 4.2, langSupport: '◎ 完全' },
  { name: 'PKSHA Technology', domain: 'pkshatech.com', description: '東大松尾研発AI企業。MUFG銀行チャットボット等を開発。', categories: ['AIチャット','ビジネス効率'], pricing: '要問合せ', iconType: 'jp', origin: '日本' },
  { name: 'HEROZ', domain: 'heroz.co.jp', description: '将棋AI技術を応用したB2B AIソリューション。異常検知・需要予測。', categories: ['データ分析','ビジネス効率'], pricing: '要問合せ', iconType: 'jp', origin: '日本' },
];

const FOREIGN_POPULAR: RawTool[] = [
  { name: 'ChatGPT', domain: 'chatgpt.com', description: '世界最大の対話型AI。日本は米国に次ぐ第2の収益市場。', categories: ['AIチャット','文章','開発'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国', stars: 4, rating: 4.8, langSupport: '○ 一部', rich: {
    pros: ['無料でGPT-4o mini使い放題','マルチモーダル対応','GPTsで機能拡張可能','日本語会話品質が高い','API連携可能'],
    cons: ['無料プランは混雑時に遅い','最新情報は2025年6月まで','機密情報の入力要注意'],
    bestFor: ['文章作成・校正','プログラミング学習','アイデア出し','翻訳・語学学習','データ分析'],
    platforms: ['Web','iOS','Android','macOS','Windows','API'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['GPT-4o mini無制限','GPT-4o制限付き','画像・ファイル'] },{ name: 'Plus', price: '$20/月', features: ['GPT-4o 5倍上限','DALL-E画像生成','高度なデータ分析'] },{ name: 'Pro', price: '$200/月', features: ['GPT-5無制限','Advanced Voice Mode'] }],
    howToUse: [{ step: 1, title: 'アカウント作成', desc: 'chatgpt.comでメール登録。電話番号認証が必要。' },{ step: 2, title: 'プロンプト入力', desc: '「〜を教えて」「〜を作成して」と日本語で話しかけるだけ。' },{ step: 3, title: 'ファイルも活用', desc: 'PDF/Excelをアップロードして「分析して」「要約して」と指示可能。' }],
    faq: [{ q: '無料と有料の違い？', a: '無料はGPT-4o mini無制限。PlusはGPT-4o 5倍＋画像生成＋データ分析。' },{ q: '日本語は？', a: '非常に高品質。ビジネス文書も十分使えます。' }],
    supportedLanguages: ['日本語','英語','中国語','他50+言語'],
    monthlyVisits: '58億',
  }},
  { name: 'Plaud', domain: 'plaud.ai', description: 'AI録音ハードウェア。日本が世界最大市場。全国280店舗。', categories: ['文字起こし','議事録','ハード'], pricing: '年¥40,000〜', iconType: 'fr', origin: '中国（日本市場）', stars: 5, rating: 4.7, langSupport: '◎ 完全', rich: {
    pros: ['ワンタップ録音','オフライン録音可能','電話通話録音対応','AI議事録自動作成'],
    cons: ['ハード購入費¥19,800','AI機能は年額¥40,000','充電が必要'],
    bestFor: ['営業電話の記録','対面打合せ','出張インタビュー'],
    platforms: ['iOS','Android','ハードウェア'],
    pricingTiers: [{ name: 'デバイス', price: '¥19,800（買切）', features: ['Plaud NotePin','30時間連続録音','64GB'] },{ name: 'AIプラン', price: '¥40,000/年', features: ['無制限文字起こし','AI要約','57言語翻訳'] }],
    howToUse: [{ step: 1, title: 'デバイス装着', desc: 'MagSafeでスマホ背面に貼り付け。' },{ step: 2, title: 'ワンタップ録音', desc: '中央ボタンを押すだけ。会議中いつでも録音開始。' },{ step: 3, title: 'アプリで文字起こし', desc: 'クラウドに自動アップロード→AI文字起こし・要約。95%以上の認識精度。' }],
    faq: [{ q: 'Nottaとどっち？', a: '録音の手軽さ・オフライン→Plaud、コスト→Notta。' }],
    supportedLanguages: ['日本語','英語','中国語','他57言語'],
    monthlyVisits: '2000万',
  }},
  { name: 'Claude', domain: 'claude.ai', description: 'Anthropicの高性能AI。日本語文章品質に定評。', categories: ['AIチャット','文章','分析'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国', stars: 5, rating: 4.7, langSupport: '○ 一部', rich: {
    pros: ['20万トークンの超長文','日本語文章が自然','長文分析が正確','Artifactsプレビュー'],
    cons: ['無料プラン時間制限厳しい','画像生成なし','Web検索未対応','拡張機能少ない'],
    bestFor: ['長文分析','契約書レビュー','創作・小説','研究論文読解'],
    platforms: ['Web','iOS','Android','API'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['Claude 4.5 Sonnet制限付き','ファイルUP'] },{ name: 'Pro', price: '$20/月', features: ['5倍上限','Opus制限付き','プロジェクト管理'] }],
    howToUse: [{ step: 1, title: '登録', desc: 'claude.aiでGoogleアカウント登録。' },{ step: 2, title: 'ファイル分析', desc: 'PDFをアップロード→「リスク分析して」。20万トークン一括処理。' }],
    faq: [{ q: 'ChatGPTとどっち？', a: '長文分析・日本語自然さ→Claude、多機能・画像生成→ChatGPT。' }],
    supportedLanguages: ['日本語','英語','他多数'],
    monthlyVisits: '1.5億',
  }},
  { name: 'DeepL', domain: 'deepl.com', description: '独発AI翻訳。日⇔英品質はGoogle翻訳超え。', categories: ['翻訳'], pricing: '無料（〜¥1,500/月）', iconType: 'fr', origin: 'ドイツ', stars: 5, rating: 4.8, langSupport: '◎ 完全', rich: {
    pros: ['日⇔英品質No.1','敬語処理が優秀','PDF/Wordレイアウト保持','DeepL Write'],
    cons: ['無料は月50万文字','33言語のみ','スラング苦手','OCR翻訳未対応'],
    bestFor: ['ビジネス文書翻訳','海外メール','論文翻訳','Web多言語化'],
    platforms: ['Web','iOS','Android','Windows','macOS','API'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['月50万文字','33言語'] },{ name: 'Pro', price: '¥1,500/月', features: ['無制限','ファイル翻訳無制限','用語集'] }],
    howToUse: [{ step: 1, title: 'テキスト入力', desc: 'deepl.comで原文入力。言語自動検出。' },{ step: 2, title: '翻訳確認', desc: '単語クリックで別訳語候補→ワンクリック置換。' },{ step: 3, title: 'ファイル翻訳', desc: 'PDF/Word/PPTドラッグ＆ドロップ。レイアウト保持翻訳。' }],
    faq: [{ q: 'Google翻訳とどっち？', a: '翻訳品質→DeepL、対応言語数→Google翻訳。' }],
    supportedLanguages: ['日本語','英語','ドイツ語','他33言語'],
    monthlyVisits: '2.5億',
  }},
  { name: 'PixAI', domain: 'pixai.art', description: '中国発二次元特化AI画像生成。日本収益ランキングTop6。', categories: ['画像生成','二次元','SNS'], pricing: '無料（〜¥1,200/月）', iconType: 'fr', origin: '中国（日本市場）', stars: 4, rating: 4.2, langSupport: '○ 一部', rich: {
    pros: ['二次元イラスト特化','豊富なLoRAライブラリ','活発なコミュニティ','無料で十分使える'],
    cons: ['混雑時遅延','日本語UI改善余地あり','実写系非対応'],
    bestFor: ['二次元イラスト入門','SNSアイコン','創作のアイデア出し'],
    platforms: ['Web','iOS','Android'],
    pricingTiers: [{ name: '無料', price: '無料', features: ['1日数枚','基本モデル'] },{ name: 'プレミアム', price: '¥1,200/月', features: ['枚数UP','高画質','優先キュー'] }],
    howToUse: [{ step: 1, title: '登録', desc: 'pixai.artで登録。日本語表示に切替可能。' },{ step: 2, title: 'モデル選択', desc: '多数のモデルからスタイルに合ったものを選択。' },{ step: 3, title: '生成', desc: 'LoRA追加でキャラ指定も。' }],
    faq: [{ q: 'chichi-puiとどう違う？', a: 'モデル/LoRAの豊富さ→PixAI、日本語UI/国内感→chichi-pui。' }],
    supportedLanguages: ['日本語','英語','中国語'],
  }},
  { name: 'Suno', domain: 'suno.com', description: 'AI作曲・編曲・ボーカル生成。日本でも急成長。', categories: ['音楽生成'], pricing: '無料（〜$10/月）', iconType: 'fr', origin: '米国', stars: 4, rating: 4.5, langSupport: '△ 英語', rich: {
    pros: ['テキスト→本格楽曲が数十秒','日本語歌詞対応','ジャンル細かく指定可能','無料1日10曲'],
    cons: ['曲の長さ約2分','無料は商用不可','たまに不自然な発音'],
    bestFor: ['BGM作成','歌ものデモ','SNS音楽コンテンツ','作曲アイデア出し'],
    platforms: ['Web','iOS','Android'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['1日10曲','基本生成'] },{ name: 'Pro', price: '$10/月', features: ['1日500曲','商用ライセンス','4分モード','WAV'] }],
    howToUse: [{ step: 1, title: 'スタイル指定', desc: '「J-pop」「lo-fi hip hop」などジャンル入力。' },{ step: 2, title: '歌詞入力', desc: 'オリジナル歌詞入力orAI自動生成。日本語OK。' },{ step: 3, title: '生成', desc: 'Createで数十秒→2曲同時生成。気に入った方を選択。' }],
    faq: [{ q: '日本語歌詞は？', a: 'かなり自然に。英語よりたまに不自然なイントネーションあり。' }],
    supportedLanguages: ['日本語（歌詞）','英語','他50+言語'],
    monthlyVisits: '8000万',
  }},
  { name: 'Perplexity', domain: 'perplexity.ai', description: 'AI検索エンジン。ソース付き回答でリサーチ信頼性向上。', categories: ['AI検索','リサーチ'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国', stars: 4, rating: 4.6, langSupport: '○ 一部', rich: {
    pros: ['ソース付き回答','学術論文検索','Pro検索で深掘り','日本語対応'],
    cons: ['無料は1日5回Pro検索','回答速度がやや遅い','日本語の自然さ改善余地'],
    bestFor: ['リサーチ','論文調査','ファクトチェック','市場調査'],
    platforms: ['Web','iOS','Android','Chrome'],
    pricingTiers: [{ name: 'Free', price: '無料', features: ['無制限クイック検索','1日5回Pro'] },{ name: 'Pro', price: '$20/月', features: ['無制限Pro検索','ファイルUP','AIモデル選択'] }],
    howToUse: [{ step: 1, title: '質問入力', desc: 'perplexity.aiで「〜について調べて」と入力。' },{ step: 2, title: 'ソース確認', desc: '回答の各文に引用元リンク付き。クリックで原文確認。' }],
    faq: [{ q: 'Google検索とどう違う？', a: 'Perplexityは回答をAIが要約＋ソース付き。調べものの時短に最適。' }],
    supportedLanguages: ['日本語','英語','他多数'],
  }},
  { name: 'Notion AI', domain: 'notion.so', description: 'ノート・知識管理にAI機能統合。日本スタートアップで人気。', categories: ['ビジネス効率','文章'], pricing: '$10/月〜', iconType: 'fr', origin: '米国', stars: 4, rating: 4.4, langSupport: '○ 一部' },
  { name: 'Midjourney', domain: 'midjourney.com', description: 'AI画像生成の金字塔。V7で品質さらに向上。', categories: ['画像生成','デザイン'], pricing: '$10〜$60/月', iconType: 'fr', origin: '米国', stars: 5, rating: 4.7, langSupport: '△ 英語', rich: {
    pros: ['品質・美しさ業界トップ','V7でさらに向上','アーティストコミュニティ活発'],
    cons: ['無料プランなし','Discord操作に慣れ必要','日本語プロンプト限定的'],
    bestFor: ['プロ品質ビジュアル','コンセプトアート','広告素材','プロダクトモックアップ'],
    platforms: ['Web','Discord'],
    pricingTiers: [{ name: 'Basic', price: '$10/月', features: ['月200分GPU','基本生成'] },{ name: 'Standard', price: '$30/月', features: ['月15時間','高速生成','無制限リラックス'] },{ name: 'Pro', price: '$60/月', features: ['月30時間','ステルスモード'] }],
    howToUse: [{ step: 1, title: 'Discord参加', desc: 'Midjourney Discord→/imagineで生成。' },{ step: 2, title: '4枚から選択', desc: '4候補→Upscale/Variationで調整。' }],
    faq: [{ q: '日本語プロンプトは？', a: '英語推奨。簡単な日本語＋英単語混合なら可。' }],
    supportedLanguages: ['英語（プロンプト）'],
    monthlyVisits: '1.2億',
  }},
];

const GLOBAL: RawTool[] = [
  { name: 'Cursor', domain: 'cursor.com', description: 'AIファーストコードエディタ。VS Codeベースで日本語対応。', categories: ['プログラミング'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国', rich: rich.cursor },
  { name: 'GitHub Copilot', domain: 'github.com/features/copilot', description: 'GitHubのAIコード補完。IDE統合でリアルタイム提案。', categories: ['プログラミング'], pricing: '$10〜$39/月', iconType: 'fr', origin: '米国' },
  { name: 'v0.dev', domain: 'v0.dev', description: 'VercelのAIデザイン→コード変換。テキスト指示でUI生成。', categories: ['プログラミング','デザイン'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国' },
  { name: 'Canva', domain: 'canva.com', description: 'AIデザインツール。Magic Designで簡単プロ品質デザイン。', categories: ['デザイン','画像生成'], pricing: '無料（〜$15/月）', iconType: 'fr', origin: '豪州' },
  { name: 'Runway', domain: 'runwayml.com', description: 'AI動画生成・編集。Gen-3でテキスト→高品質動画。', categories: ['動画編集'], pricing: '無料（〜$15/月）', iconType: 'fr', origin: '米国' },
  { name: 'ElevenLabs', domain: 'elevenlabs.io', description: 'AI音声合成。11言語対応、日本語も高品質。無料月1万文字。', categories: ['音声合成'], pricing: '無料（〜$22/月）', iconType: 'fr', origin: '米国' },
  { name: 'Descript', domain: 'descript.com', description: 'テキスト編集感覚で動画・音声編集。文字起こし→編集が革新的。', categories: ['動画編集','文字起こし'], pricing: '無料（〜$24/月）', iconType: 'fr', origin: '米国' },
  { name: 'Opus Clip', domain: 'opus.pro', description: '長尺動画→AIがSNS向けショートクリップ自動生成。', categories: ['動画編集'], pricing: '無料（〜$19/月）', iconType: 'fr', origin: '米国' },
  { name: 'Jasper', domain: 'jasper.ai', description: 'マーケ向けAI文章作成。ブログ・広告コピー・SNS投稿効率化。', categories: ['文章作成','マーケティング'], pricing: '$49/月〜', iconType: 'fr', origin: '米国' },
  { name: 'Grammarly', domain: 'grammarly.com', description: '英文校閲AI。文法・トーン・明瞭さをリアルタイム改善。', categories: ['文章作成'], pricing: '無料（〜$12/月）', iconType: 'fr', origin: '米国' },
  { name: 'Google Gemini', domain: 'gemini.google.com', description: 'GoogleのマルチモーダルAI。Gmail/Docs連携。', categories: ['AIチャット','文章'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国', rich: rich.gemini },
  { name: 'Microsoft Copilot', domain: 'copilot.microsoft.com', description: 'Office統合AI。Word/Excel/PPTで直接使える。', categories: ['AIチャット','ビジネス効率'], pricing: '無料（〜$30/月）', iconType: 'fr', origin: '米国', rich: rich.copilot },
  { name: 'Gamma', domain: 'gamma.app', description: 'AIプレゼン資料自動生成。日本企業の資料作成を革新。', categories: ['ビジネス効率','文章'], pricing: '無料（〜$10/月）', iconType: 'fr', origin: '米国' },
  { name: 'Stable Diffusion', domain: 'stability.ai', description: 'OSS画像生成AI。ローカル実行可能・カスタマイズ自由度高い。', categories: ['画像生成'], pricing: '無料（OSS）', iconType: 'fr', origin: '英国' },
  { name: 'DALL-E', domain: 'openai.com/dall-e', description: 'OpenAIの画像生成。ChatGPT Plusで利用可。', categories: ['画像生成'], pricing: 'ChatGPT Plusに含む', iconType: 'fr', origin: '米国' },
  { name: 'Leonardo AI', domain: 'leonardo.ai', description: 'ゲームアセット向け画像生成。日本ゲーム業界で注目。', categories: ['画像生成','デザイン'], pricing: '無料（〜$12/月）', iconType: 'fr', origin: '豪州', rich: rich.leonardo },
  { name: 'Adobe Firefly', domain: 'firefly.adobe.com', description: 'AdobeのAI画像生成。Photoshop統合。商用利用安心。', categories: ['画像生成','デザイン'], pricing: '無料（〜$5/月）', iconType: 'fr', origin: '米国' },
  { name: 'Remove.bg', domain: 'remove.bg', description: 'AI背景除去。5秒で完了。日本eコマース向けに人気。', categories: ['画像生成'], pricing: '無料（〜$10/月）', iconType: 'fr', origin: 'オーストリア' },
  { name: 'Synthesia', domain: 'synthesia.io', description: 'AIアバター動画生成。140言語対応。研修動画を数分で。', categories: ['動画編集'], pricing: '$22/月〜', iconType: 'fr', origin: '英国' },
  { name: 'HeyGen', domain: 'heygen.com', description: 'AIアバター動画。日本語話者アバターも高品質。', categories: ['動画編集'], pricing: '無料（〜$24/月）', iconType: 'fr', origin: '中国' },
  { name: 'CapCut', domain: 'capcut.com', description: 'ByteDanceの無料動画編集。AI字幕・切り抜きで日本SNSクリエイターに人気。', categories: ['動画編集'], pricing: '無料（〜$8/月）', iconType: 'fr', origin: '中国' },
  { name: 'Otter.ai', domain: 'otter.ai', description: '英語に強いAI文字起こし。Zoom連携でグローバル会議記録に。', categories: ['文字起こし'], pricing: '無料（〜$17/月）', iconType: 'fr', origin: '米国' },
  { name: 'Fireflies.ai', domain: 'fireflies.ai', description: '会議録音・文字起こし・要約自動化。CRM連携で営業チームに。', categories: ['文字起こし','ビジネス効率'], pricing: '無料（〜$19/月）', iconType: 'fr', origin: '米国' },
  { name: 'Zapier', domain: 'zapier.com', description: '7,000以上のアプリ連携自動化PF。AIでノーコード自動化。', categories: ['ビジネス効率'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国' },
  { name: 'Make', domain: 'make.com', description: 'ビジュアル自動化PF。複雑ワークフローをGUI構築。', categories: ['ビジネス効率'], pricing: '無料（〜$9/月）', iconType: 'fr', origin: 'チェコ' },
  { name: 'Bolt.new', domain: 'bolt.new', description: 'AIでWebアプリをゼロから生成。プロンプト→フルスタック。', categories: ['プログラミング'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: '米国', rich: rich.bolt },
  { name: 'Lovable', domain: 'lovable.dev', description: 'AIアプリビルダー。React+TSアプリをチャットで構築。', categories: ['プログラミング'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: 'スウェーデン' },
  { name: 'Replit', domain: 'replit.com', description: 'ブラウザ完結開発環境。AI Agentがコード生成→デプロイ。', categories: ['プログラミング'], pricing: '無料（〜$25/月）', iconType: 'fr', origin: '米国' },
  { name: 'Windsurf', domain: 'windsurf.com', description: 'Codeium社のAIファーストIDE。自律的コーディング。', categories: ['プログラミング'], pricing: '無料（〜$15/月）', iconType: 'fr', origin: '米国' },
  { name: 'Codeium', domain: 'codeium.com', description: '無料AIコード補完。40言語以上対応。Copilot代替として人気。', categories: ['プログラミング'], pricing: '無料', iconType: 'fr', origin: '米国', rich: rich.codeium },
  { name: 'Tabnine', domain: 'tabnine.com', description: 'AIコード補完の老舗。エンタープライズセキュリティ。', categories: ['プログラミング'], pricing: '無料（〜$12/月）', iconType: 'fr', origin: 'イスラエル' },
  { name: 'Hugging Face', domain: 'huggingface.co', description: 'AIモデルのGitHub。50万以上のモデル共有。', categories: ['モデル・FW','プログラミング'], pricing: '無料（〜$9/月）', iconType: 'fr', origin: '米国' },
  { name: 'Replicate', domain: 'replicate.com', description: 'クラウドでAIモデル実行。APIで画像生成・LLM利用。', categories: ['モデル・FW'], pricing: '従量課金', iconType: 'fr', origin: '米国' },
  { name: 'LangChain', domain: 'langchain.com', description: 'LLMアプリ開発のデファクト標準。RAG・エージェント開発。', categories: ['モデル・FW','プログラミング'], pricing: '無料（OSS）', iconType: 'fr', origin: '米国' },
  { name: 'Mistral', domain: 'mistral.ai', description: 'フランス発オープンLLM。GDPR対応で欧州から注目。', categories: ['AIチャット','モデル・FW'], pricing: '無料（〜有料API）', iconType: 'fr', origin: 'フランス', rich: rich.mistral },
  { name: 'Elicit', domain: 'elicit.com', description: '学術論文AI検索・分析。文献レビュー時間90%削減。', categories: ['AI検索','データ分析'], pricing: '無料（〜$10/月）', iconType: 'fr', origin: '米国' },
  { name: 'Consensus', domain: 'consensus.app', description: '論文ベース質問応答AI。エビデンス付き回答。', categories: ['AI検索'], pricing: '無料（〜$9/月）', iconType: 'fr', origin: '米国' },
  { name: 'Jenni', domain: 'jenni.ai', description: '学術論文執筆支援AI。引用管理・アウトライン生成。', categories: ['文章作成'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: 'シンガポール' },
  { name: 'QuillBot', domain: 'quillbot.com', description: '英文パラフレーズ・要約AI。留学生・英語学習者の定番。', categories: ['文章作成'], pricing: '無料（〜$10/月）', iconType: 'fr', origin: '米国' },
  { name: 'Copy.ai', domain: 'copy.ai', description: 'セールス・マーケ特化AI文章。営業メール・LP高速生成。', categories: ['文章作成','マーケティング'], pricing: '無料（〜$49/月）', iconType: 'fr', origin: '米国' },
  { name: 'Writesonic', domain: 'writesonic.com', description: 'SEO最適化記事をAI生成。ブログ・広告・商品説明。', categories: ['文章作成','マーケティング'], pricing: '無料（〜$16/月）', iconType: 'fr', origin: 'インド' },
  { name: 'Krisp', domain: 'krisp.ai', description: 'AIノイズキャンセル。オンライン会議の背景騒音を除去。', categories: ['音声合成','ビジネス効率'], pricing: '無料（〜$8/月）', iconType: 'fr', origin: '米国', rich: rich.krisp },
  { name: 'Murf AI', domain: 'murf.ai', description: 'AIナレーション作成。20言語対応。eラーニングに最適。', categories: ['音声合成'], pricing: '無料（〜$29/月）', iconType: 'fr', origin: 'インド' },
  { name: 'Luma AI', domain: 'lumalabs.ai', description: 'AI 3Dモデル生成。スマホ撮影→高品質3D。', categories: ['画像生成','デザイン'], pricing: '無料（〜$30/月）', iconType: 'fr', origin: '米国' },
  { name: 'Galileo AI', domain: 'galileo.ai', description: 'テキスト→UIデザイン生成。Figma連携。', categories: ['デザイン'], pricing: '$16/月〜', iconType: 'fr', origin: '米国' },
  { name: 'Miro AI', domain: 'miro.com', description: 'オンラインホワイトボードAI。ブレスト・図解支援。', categories: ['ビジネス効率','デザイン'], pricing: '無料（〜$20/月）', iconType: 'fr', origin: 'フィンランド' },
  { name: 'Beautiful.ai', domain: 'beautiful.ai', description: 'AIデザインプレゼン資料。レイアウト自動調整。', categories: ['ビジネス効率'], pricing: '$12/月〜', iconType: 'fr', origin: '米国' },
];

// ── Processing ──
function processTool(raw: RawTool) {
  const id = raw.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  const iconType = raw.iconType || 'fr';
  const isDomestic = iconType === 'jp';
  return {
    id,
    name: raw.name,
    domain: raw.domain,
    icon: raw.name.charAt(0),
    icon_type: iconType,
    origin: raw.origin || (isDomestic ? '日本' : '海外'),
    origin_tag: isDomestic ? 'tag-jp' : 'tag-fr',
    origin_label: isDomestic ? '🇯🇵 日本' : `🌏 ${raw.origin || '海外'}`,
    categories: raw.categories,
    stars: raw.stars || 4,
    rating: raw.rating || 4.0,
    lang_support: raw.langSupport || '○ 一部',
    price: raw.pricing,
    price_sub: '',
    description: raw.description,
    is_domestic: isDomestic,
    is_popular_in_japan: raw.origin === '日本' || !!raw.rich?.isPopularInJapan || (iconType === 'fr' && ['米国','中国（日本市場）','ドイツ'].includes(raw.origin || '')),
    rank: null,
    // Rich fields
    pros: raw.rich?.pros || [],
    cons: raw.rich?.cons || [],
    best_for: raw.rich?.bestFor || [],
    platforms: raw.rich?.platforms || ['Web'],
    pricing_tiers: raw.rich?.pricingTiers || [],
    how_to_use: raw.rich?.howToUse || [],
    faq: raw.rich?.faq || [],
    supported_languages: raw.rich?.supportedLanguages || [],
    monthly_visits: raw.rich?.monthlyVisits || null,
    website_url: raw.rich?.websiteUrl || `https://${raw.domain}`,
  };
}

// ── Main ──
async function main() {
  const allRaw = [...JP_DOMESTIC, ...FOREIGN_POPULAR, ...GLOBAL];
  const tools = allRaw.map(processTool);

  // Deduplicate
  const seen = new Set<string>();
  const deduped = tools.filter(t => seen.has(t.id) ? false : (seen.add(t.id), true));

  const domestic = deduped.filter(t => t.is_domestic);
  const withRich = deduped.filter(t => t.pros.length > 0);

  console.log('🔧 AINavi Scraper v2');
  console.log(`📊 ${deduped.length} tools (🇯🇵 ${domestic.length} domestic, 🌏 ${deduped.length - domestic.length} foreign)`);
  console.log(`📝 ${withRich.length} with full rich content\n`);

  const outPath = path.join(__dirname, '..', 'data', 'tools.json');
  const outDir = path.dirname(outPath);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(deduped, null, 2), 'utf-8');
  console.log(`✅ Written to ${outPath}`);
}

main().catch(console.error);
