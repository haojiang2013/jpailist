'use client';

interface Props {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: Props) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shares = [
    { label: 'X', href: `https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, icon: '𝕏', color: '#0f1419' },
    { label: 'LINE', href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`, icon: 'LINE', color: '#06C755' },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, icon: 'f', color: '#1877F2' },
    { label: 'はてブ', href: `https://b.hatena.ne.jp/entry/${encodedUrl}`, icon: 'B!', color: '#00A4DE' },
    { label: 'コピー', icon: '📋', color: 'var(--accent)', onClick: () => { navigator.clipboard.writeText(url); alert('URLをコピーしました'); } },
  ];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)' }}>共有：</span>
      {shares.map(s => s.onClick ? (
        <button key={s.label} onClick={s.onClick} style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '6px 14px', borderRadius: 'var(--radius)',
          border: '1px solid var(--border-default)', background: 'var(--bg-surface)',
          cursor: 'pointer', fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-sans)',
          color: 'var(--text-secondary)', transition: 'all .15s'
        }}>
          {s.icon} {s.label}
        </button>
      ) : (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '6px 14px', borderRadius: 'var(--radius)',
          border: '1px solid var(--border-default)', background: 'var(--bg-surface)',
          textDecoration: 'none', fontSize: 12, fontWeight: 600,
          color: 'var(--text-secondary)', transition: 'all .15s'
        }}>
          {s.icon} {s.label}
        </a>
      ))}
    </div>
  );
}
