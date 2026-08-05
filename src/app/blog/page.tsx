'use client';

import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Footer from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/lib/blog-data';
import Link from 'next/link';

const CAT_LABELS: Record<string, string> = { comparison: '🔍 比較記事', guide: '📖 ガイド', news: '📰 ニュース' };

export default function BlogPage() {
  return (
    <>
      <TopBar />
      <Header />
      <NavBar />
      <Breadcrumb items={[{ label: 'JPAIList', href: '/' }, { label: 'ブログ' }]} />

      <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px' }}>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '28px 32px', marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>📝 JPAIListブログ</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
            AIツールの比較・使い方ガイド・最新ニュース。あなたに最適なAIツール選びをサポートします。
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {BLOG_POSTS.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              style={{
                background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius)', padding: '20px 24px', textDecoration: 'none',
                color: 'inherit', transition: 'border-color .15s, box-shadow .15s'
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = 'var(--shadow-elevated)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span className="tag" style={{ background: 'var(--accent-light)', color: 'var(--accent)', fontSize: 11, padding: '3px 10px' }}>
                  {CAT_LABELS[post.category] || post.category}
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{post.date}</span>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{post.readTime}</span>
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 6px', lineHeight: 1.4 }}>{post.title}</h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
