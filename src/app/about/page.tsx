import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JPAIListについて | JPAIList',
  description: 'JPAIListは日本最大級のAIツール検索・比較サイトです。300以上のAIツールを日本語で紹介しています。',
  alternates: { canonical: 'https://jpailist.com/about' },
};

export default function AboutPage() {
  return (
    <>
      <TopBar /><Header />
      <Breadcrumb items={[{ label: 'JPAIList', href: '/' }, { label: 'JPAIListについて' }]} />
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '32px 36px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 24px' }}>JPAIListについて</h1>
          <p>JPAIList（ジェイピーエーアイリスト）は、日本最大級のAIツール検索・比較サイトです。</p>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>🎯 ミッション</h2>
          <p>AIツールが急増する中、「どれを使えばいいかわからない」という声に応えるため、日本語で使えるAIツールを網羅的に紹介し、比較できる場を提供します。</p>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>📊 掲載データ</h2>
          <ul style={{ paddingLeft: 20 }}>
            <li>300以上のAIツールを掲載</li>
            <li>18カテゴリ（AIチャット・文字起こし・画像生成・プログラミング・動画編集など）</li>
            <li>日本製ツールと海外ツールの両方をカバー</li>
            <li>毎週新しいツールを追加中</li>
          </ul>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>👤 運営者</h2>
          <p>個人開発者（Steven）が運営。AIツールの実利用経験に基づき、公平な情報提供を心がけています。</p>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>📬 お問い合わせ</h2>
          <p>ツールの掲載希望・修正依頼・お問い合わせは <a href="/submit" style={{ color: 'var(--accent)' }}>掲載フォーム</a> または <a href="mailto:hello@jpailist.com" style={{ color: 'var(--accent)' }}>hello@jpailist.com</a> まで。</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
