export default function FeatureBanner() {
  return (
    <div data-banner="feature" style={{
      background: 'linear-gradient(135deg, #1e3548, #2c5068)', color: 'var(--text-on-accent)',
      padding: '18px 24px', borderRadius: 'var(--radius)', marginBottom: 18,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: 16, flexWrap: 'wrap'
    }}>
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 800, margin: 0 }}>🔧 AIツールを掲載しませんか？</h2>
        <p style={{ fontSize: 12, color: 'var(--banner-text)', margin: '2px 0 0' }}>
          月間15万人が訪れる日本最大級AIツール検索。初回掲載は無料です。
        </p>
      </div>
      <a href="/submit" style={{
        background: 'var(--text-on-accent)', color: 'var(--accent)', padding: '9px 20px',
        borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 12,
        whiteSpace: 'nowrap', textDecoration: 'none', display: 'inline-block'
      }}>
        ツールを掲載する →
      </a>
    </div>
  );
}
