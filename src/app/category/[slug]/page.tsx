import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Footer from '@/components/layout/Footer';
import { getTools } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const CATEGORY_META: Record<string, { name: string; icon: string; desc: string; keywords: string[] }> = {
  chat:           { name: 'AIチャット', icon: '💬', desc: '対話型AI・チャットボット。文章作成からアイデア出しまで、会話形式で使えるAIツール。', keywords: ['AIチャット', 'チャット', '対話'] },
  transcription:  { name: '文字起こし・議事録', icon: '🎤', desc: '音声をテキスト化するAIツール。会議の議事録作成、インタビュー文字起こしに。', keywords: ['文字起こし', '議事録', '音声→文章'] },
  image:          { name: '画像生成', icon: '🎨', desc: 'テキストから画像を生成するAI。イラスト・写真・デザイン素材の作成に。', keywords: ['画像生成', 'イラスト', '二次元'] },
  writing:        { name: '文章作成', icon: '✍️', desc: 'ブログ記事・広告コピー・小説など、あらゆる文章作成を支援するAIツール。', keywords: ['文章作成', '文章', '小説'] },
  coding:         { name: 'プログラミング', icon: '💻', desc: 'コード補完・生成・デバッグをAIが支援。開発効率を飛躍的に向上。', keywords: ['プログラミング', '開発'] },
  video:          { name: '動画編集・生成', icon: '📹', desc: 'AIで動画を生成・編集。テキスト→動画変換、自動字幕、ショートクリップ作成。', keywords: ['動画編集'] },
  audio:          { name: '音声・音楽', icon: '🎵', desc: '音声合成・AI作曲・ナレーション作成。日本語対応の高品質ツールを厳選。', keywords: ['音声合成', '音楽生成', '読み上げ'] },
  translation:    { name: '翻訳', icon: '🌐', desc: 'AI翻訳ツール。ビジネス文書からWebサイトまで、高精度な多言語翻訳。', keywords: ['翻訳'] },
  data:           { name: 'データ分析', icon: '📊', desc: 'データの可視化・分析をAIが支援。SQL不要でインサイトを得られる。', keywords: ['データ分析'] },
  business:       { name: 'ビジネス効率化', icon: '📋', desc: 'プレゼン作成・会議整理・自動化など、ビジネスを効率化するAIツール。', keywords: ['ビジネス効率', 'マーケティング'] },
  design:         { name: 'デザイン', icon: '🎨', desc: 'UIデザイン・ロゴ作成・3DモデリングをAIで。デザイナーの強力なパートナー。', keywords: ['デザイン'] },
  search:         { name: 'AI検索', icon: '🔍', desc: 'リサーチ・論文検索をAIが効率化。エビデンスベースの意思決定をサポート。', keywords: ['AI検索', 'リサーチ'] },
  model:          { name: 'モデル・フレームワーク', icon: '🧠', desc: 'AI開発に使えるモデル・FW。オープンソースから商用APIまで。', keywords: ['モデル・FW'] },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = CATEGORY_META[slug];
  return {
    title: meta ? `${meta.name}のAIツール一覧` : 'カテゴリ',
    description: meta?.desc || 'カテゴリ別AIツール一覧',
    alternates: { canonical: `https://jpailist.com/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = CATEGORY_META[slug];
  if (!meta) notFound();
  const catMap: Record<string, string[]> = {
    chat: ['AIチャット'], transcription: ['文字起こし', '議事録'], image: ['画像生成', 'イラスト', '二次元'],
    writing: ['文章作成', '文章', '小説'], coding: ['プログラミング', '開発'], video: ['動画編集'],
    audio: ['音声合成', '音楽生成', '読み上げ', '音声→文章'], translation: ['翻訳'],
    data: ['データ分析'], business: ['ビジネス効率', 'マーケティング'], design: ['デザイン'],
    search: ['AI検索', 'リサーチ'], model: ['モデル・FW'],
  };
  const targets = catMap[slug] || [slug];

  let tools: any[] = [];
  try {
    const allTools = await getTools();
    tools = allTools.filter(t => t.categories?.some((c: string) => targets.includes(c)));
  } catch {
    tools = [];
  }

  return (
    <>
      <TopBar />
      <Header />
      <NavBar />
      <Breadcrumb items={[
        { label: 'JPAIList', href: '/' },
        { label: 'カテゴリ', href: '/' },
        { label: meta?.name || slug },
      ]} />

      <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px' }}>
        {/* Category hero */}
        <div style={{
          background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius)', padding: '28px 32px', marginBottom: 24
        }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>
            {meta?.icon || ''} {meta?.name || slug}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>{meta?.desc || ''}</p>
          <div style={{ marginTop: 12, fontSize: 13, color: 'var(--text-tertiary)' }}>
            {tools.length} ツールが見つかりました
          </div>
        </div>

        {/* Tool grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
          {tools.map(tool => (
            <Link key={tool.id} href={`/tool/${tool.id}`}
              className="card"
              style={{
                padding: '18px 20px', textDecoration: 'none',
                color: 'inherit', display: 'flex', alignItems: 'center', gap: 14
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 8, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 16,
                ...(tool.iconType === 'jp'
                  ? { background: 'var(--jp-red-bg)', color: 'var(--jp-red)', border: '1px solid var(--jp-red-border)' }
                  : { background: 'var(--fr-blue-bg)', color: 'var(--fr-blue)', border: '1px solid var(--fr-blue-border)' })
              }}>{tool.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{tool.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{tool.domain}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {tool.description.slice(0, 60)}…
                </div>
              </div>
              <span className={`tag ${tool.originTag}`} style={{ flexShrink: 0 }}>{tool.originLabel}</span>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
