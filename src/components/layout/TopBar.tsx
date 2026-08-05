'use client';

import { useState, useEffect } from 'react';

export default function TopBar() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch('/api/tools/counts').then(r => r.json()).then(d => setTotal(d.total)).catch(() => {});
  }, []);

  return (
    <div style={{
      background: 'var(--bg-accent)', color: 'var(--text-on-accent)',
      fontSize: 11, padding: '6px 0'
    }}>
      <div style={{
        maxWidth: 'var(--container-w)', margin: '0 auto',
        padding: '0 20px', display: 'flex', justifyContent: 'space-between'
      }}>
        <span>🇯🇵 日本最大級のAIツールナビゲーション — 全{total || '...'}ツール掲載中 · 毎週更新</span>
        <span className="hidden md:inline">
          <a href="/submit" style={{ color: 'rgba(255,255,255,.65)', marginLeft: 20, fontSize: 11 }}>ツール掲載のご案内</a>
          <a href="mailto:hello@jpailist.com" style={{ color: 'rgba(255,255,255,.65)', marginLeft: 20, fontSize: 11 }}>お問い合わせ</a>
        </span>
      </div>
    </div>
  );
}
