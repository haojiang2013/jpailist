'use client';

const NAVS = [
  { label: '🏠 ホーム', filter: null },
  { label: '📊 人気', filter: null, href: '/ranking' },
  { label: '📝 ブログ', filter: null, href: '/blog' },
  { label: '🆕 新着', filter: { key: 'sort', value: 'new' }, badge: null as string | null },
  { label: '🇯🇵 日本製', filter: { key: 'country', value: 'domestic' } },
  { label: '💬 AIチャット', filter: { key: 'category', value: 'chat' } },
  { label: '🎤 文字起こし', filter: { key: 'category', value: 'transcription' } },
  { label: '🎨 画像生成', filter: { key: 'category', value: 'image' } },
  { label: '✍️ 文章作成', filter: { key: 'category', value: 'writing' } },
  { label: '💻 プログラミング', filter: { key: 'category', value: 'coding' } },
  { label: '📹 動画', filter: { key: 'category', value: 'video' } },
  { label: '🎵 音声', filter: { key: 'category', value: 'audio' } },
  { label: '🌐 翻訳', filter: { key: 'category', value: 'translation' } },
];

function emitFilter(key: string, value: string) {
  window.dispatchEvent(new CustomEvent('ainavi-filter', { detail: { key, value } }));
}

export default function NavBar() {
  const isHome = typeof window !== 'undefined' && window.location.pathname === '/';

  function handleClick(e: React.MouseEvent, nav: typeof NAVS[0]) {
    if (nav.href) return; // real navigation
    if (!nav.filter) return; // home link
    e.preventDefault();

    // If not on homepage, navigate there with a filter intent
    if (!isHome) {
      window.location.href = '/';
      return;
    }

    // On homepage: emit filter event
    emitFilter(nav.filter.key, nav.filter.value);
  }

  return (
    <nav data-nav="bar" style={{
      background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)',
      overflowX: 'auto', WebkitOverflowScrolling: 'touch', position: 'sticky', top: 60, zIndex: 50
    }}>
      <div style={{
        maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 20px',
        display: 'flex', alignItems: 'center', gap: 0
      }}>
        {NAVS.map((nav, i) => (
          <a
            key={i}
            href={nav.href || (nav.filter ? '#' : '/')}
            onClick={e => handleClick(e, nav)}
            style={{
              display: 'block', padding: '11px 16px', fontSize: 12, fontWeight: 600,
              color: 'var(--text-secondary)',
              borderBottom: '3px solid transparent',
              whiteSpace: 'nowrap', flexShrink: 0, textDecoration: 'none',
              transition: 'color .12s, border-color .12s', cursor: 'pointer'
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            {nav.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
