interface FooterLink { label: string; href: string; }

const FOOTER_COLS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'カテゴリから探す',
    links: [
      { label: 'AIチャット', href: '/category/chat' },
      { label: '文字起こし・議事録', href: '/category/transcription' },
      { label: '画像生成・編集', href: '/category/image' },
      { label: '文章作成・校正', href: '/category/writing' },
      { label: 'プログラミング', href: '/category/coding' },
      { label: 'すべてのカテゴリ →', href: '/category/chat' },
    ],
  },
  {
    title: '製造国から探す',
    links: [
      { label: '🇯🇵 日本製AIツール', href: '/?country=domestic' },
      { label: '🌏 海外（日本で人気）', href: '/?country=foreign-popular' },
      { label: '全ツール一覧', href: '/' },
    ],
  },
  {
    title: 'ランキング',
    links: [
      { label: '人気ランキング', href: '/ranking' },
      { label: 'カテゴリ別', href: '/category/chat' },
    ],
  },
  {
    title: 'JPAIListについて',
    links: [
      { label: 'JPAIListについて', href: '/about' },
      { label: '🇪🇸 スペイン語版 (TodasIA)', href: 'https://todasia.com' },
      { label: '🇧🇷 ポルトガル語版 (SiglAI)', href: 'https://siglai.com' },
      { label: 'ツール掲載ガイド', href: '/submit' },
      { label: 'プライバシーポリシー', href: '/privacy' },
      { label: '特定商取引法に基づく表記', href: '/tokushoho' },
      { label: 'お問い合わせ', href: 'mailto:hello@jpailist.com' },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)',
      padding: '40px 0 20px', marginTop: 20
    }}>
      <div data-footer="cols" style={{
        maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 20px',
        display: 'flex', gap: 60, flexWrap: 'wrap'
      }}>
        {FOOTER_COLS.map((col, i) => (
          <div key={i}>
            <h3 style={{ fontSize: 13, fontWeight: 800, marginBottom: 12, color: 'var(--accent)' }}>
              {col.title}
            </h3>
            {col.links.map((link, j) => (
              <a
                key={j}
                href={link.href}
                style={{
                  display: 'block', fontSize: 12, color: 'var(--text-secondary)',
                  padding: '3px 0', textDecoration: 'none'
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div style={{
        maxWidth: 'var(--container-w)', margin: '20px auto 0', padding: '16px 20px 0',
        borderTop: '1px solid var(--border-light)', textAlign: 'center',
        fontSize: 11, color: 'var(--text-tertiary)'
      }}>
        © 2026 JPAIList — AIツールナビゲーション
      </div>
    </footer>
  );
}
