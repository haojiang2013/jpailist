export default function HeroSection() {
  return (
    <section data-hero="true" style={{ textAlign: 'center', padding: '48px 20px 36px', maxWidth: 800, margin: '0 auto' }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '6px 14px', background: 'var(--accent-light)', color: 'var(--accent)',
        borderRadius: 99, fontSize: 13, fontWeight: 600, marginBottom: 16
      }}>
        <span style={{
          width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%',
          animation: 'pulse 2s infinite',
        }} />
        毎週50ツール追加中
      </div>

      <h1 style={{
        fontSize: 42, fontWeight: 800, letterSpacing: '-.03em',
        lineHeight: 1.2, marginBottom: 12
      }}>
        あなたに最適な<br />
        <span style={{
          background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          AIツール
        </span>
        が見つかる
      </h1>

      <p style={{
        fontSize: 17, color: 'var(--text-secondary)', maxWidth: 520,
        margin: '0 auto 24px'
      }}>
        日本製ツールから海外の人気ツールまで。カテゴリ別・目的別に最適なAIツールをナビゲートします。
      </p>

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', overflow: 'hidden',
        border: '2px solid var(--border-default)', borderRadius: 99,
        background: 'var(--bg-surface)', maxWidth: 560, margin: '0 auto',
        transition: 'border-color .2s'
      }}>
        <input
          type="text"
          placeholder="ツール名やキーワードで検索…（例：議事録、画像生成）"
          style={{
            flex: 1, border: 'none', outline: 'none', padding: '14px 20px',
            fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-primary)'
          }}
        />
        <button style={{
          width: 44, height: 44, borderRadius: '50%', background: 'var(--accent)',
          color: 'var(--text-on-accent)', border: 'none', cursor: 'pointer', fontSize: 18,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: 4, flexShrink: 0
        }}>
          🔍
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 28, flexWrap: 'wrap' }}>
        {[
          { num: '300+', label: '収録ツール' },
          { num: '18', label: 'カテゴリ' },
          { num: '🇯🇵 65+', label: '日本製ツール' },
          { num: '🔄 毎週更新', label: '最新情報を反映' },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-.02em' }}>{s.num}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
