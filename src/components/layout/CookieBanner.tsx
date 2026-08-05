'use client';

import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cookie-consent')) setShow(true);
  }, []);

  if (!show) return null;

  function accept() {
    localStorage.setItem('cookie-consent', 'true');
    setShow(false);
  }

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)',
      padding: '16px 24px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', gap: 20, flexWrap: 'wrap',
      boxShadow: '0 -4px 20px rgba(0,0,0,.08)'
    }}>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', maxWidth: 600 }}>
        🍪 当サイトでは利便性向上のためCookieを使用しています。個人情報は収集しません。
        <a href="/privacy" style={{ color: 'var(--accent)', marginLeft: 8 }}>プライバシーポリシー</a>
      </p>
      <button onClick={accept} className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
        同意する
      </button>
    </div>
  );
}
