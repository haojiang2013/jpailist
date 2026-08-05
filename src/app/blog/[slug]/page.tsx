'use client';

import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Footer from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/lib/blog-data';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import ShareButtons from '@/components/home/ShareButtons';

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) notFound();

  // Simple markdown → HTML (handles ##, |, -, **, listing)
  const html = post.body
    .replace(/^## (.+)$/gm, '<h2 style="font-size:20px;font-weight:800;margin:32px 0 12px;color:var(--accent);border-bottom:2px solid var(--border-default);padding-bottom:8px">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 style="font-size:16px;font-weight:700;margin:24px 0 8px">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p style="margin:0 0 14px">')
    .replace(/^\| (.+) \|$/gm, (line: string) => {
      const cells = line.split('|').filter(c => c.trim()).map(c => `<td style="padding:8px 14px;border:1px solid var(--border-light);font-size:13px;${line.includes('---')?'font-weight:700;background:var(--bg-muted)':''}">${c.trim()}</td>`).join('');
      return `<tr>${cells}</tr>`;
    })
    .replace(/(<tr>.*<\/tr>\n?)+/g, '<table style="width:100%;border-collapse:collapse;margin:16px 0;background:var(--bg-surface);border:1px solid var(--border-default)"><tbody>$&</tbody></table>');

  return (
    <>
      <TopBar />
      <Header />
      <NavBar />
      <Breadcrumb items={[{ label: 'JPAIList', href: '/' }, { label: 'ブログ', href: '/blog' }, { label: post.title }]} />

      <main style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
        <article style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '32px 36px' }}>
          <div style={{ marginBottom: 20 }}>
            <span className="tag" style={{ background: 'var(--accent-light)', color: 'var(--accent)', fontSize: 12, padding: '4px 12px' }}>
              {post.category === 'comparison' ? '🔍 比較記事' : post.category === 'guide' ? '📖 ガイド' : '📰 ニュース'}
            </span>
            <span style={{ fontSize: 13, color: 'var(--text-tertiary)', marginLeft: 12 }}>{post.date}</span>
            <span style={{ fontSize: 13, color: 'var(--text-tertiary)', marginLeft: 8 }}>⏱ {post.readTime}</span>
          </div>

          <h1 style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.35, margin: '0 0 24px', letterSpacing: '-.01em' }}>
            {post.title}
          </h1>

          <div
            style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.9 }}
            dangerouslySetInnerHTML={{ __html: '<p>' + html + '</p>' }}
          />

          {/* Related tools */}
          {post.tools.length > 0 && (
            <div style={{ marginTop: 32, padding: '20px 24px', background: 'var(--bg-hover)', borderRadius: 'var(--radius)' }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>🔗 関連ツール</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {post.tools.map(tid => (
                  <Link key={tid} href={`/tool/${tid}`} className="btn-ghost" style={{ textDecoration: 'none', fontSize: 13 }}>
                    {tid} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>

        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
          <ShareButtons url={`https://jpailist.com/blog/${post.slug}`} title={post.title} />
        </div>
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <Link href="/blog" className="btn-ghost" style={{ textDecoration: 'none' }}>
            ← ブログ一覧に戻る
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
