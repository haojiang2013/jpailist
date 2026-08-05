import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="ja" data-theme="light">
      <body style={{
        fontFamily: "'Noto Sans JP', sans-serif", background: 'var(--bg-page)', color: 'var(--text-primary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh',
        margin: 0, textAlign: 'center'
      }}>
        <div style={{ padding: '48px 24px' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>ページが見つかりません</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 24px', fontSize: 14 }}>お探しのページは移動または削除された可能性があります。</p>
          <Link href="/" style={{
            display: 'inline-block', padding: '12px 28px', background: 'var(--accent)', color: 'var(--text-on-accent)',
            borderRadius: 4, fontWeight: 700, fontSize: 14, textDecoration: 'none'
          }}>
            ホームに戻る
          </Link>
        </div>
      </body>
    </html>
  );
}
