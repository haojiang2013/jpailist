'use client';

import { useState, useEffect, useRef } from 'react';
import { Tool } from '@/lib/types';

function emitSearch(term: string) {
  window.dispatchEvent(new CustomEvent('ainavi-filter', { detail: { key: 'search', value: term } }));
}

export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<Tool[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Fetch suggestions from API
  useEffect(() => {
    if (searchTerm.length < 2) { setSuggestions([]); return; }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/tools/search?q=${encodeURIComponent(searchTerm)}&limit=6`);
        if (res.ok) setSuggestions(await res.json());
      } catch { /* offline fallback */ }
    }, 200);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Close suggestions on outside click
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    // Always navigate to homepage with search param
    window.location.href = `/?search=${encodeURIComponent(searchTerm)}`;
  }

  function handleSuggestionClick(tool: Tool) {
    window.location.href = `/tool/${tool.id}`;
  }

  function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('jpailist-theme', next); } catch {}
  }

  return (
    <header style={{
      background: 'var(--bg-surface)', borderBottom: '2px solid var(--border-accent)',
      position: 'sticky', top: 0, zIndex: 100
    }}>
      <div data-header="inner" style={{
        maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 60, gap: 20
      }}>
        <button
          data-hamburger="true"
          className="btn-ghost"
          style={{ minWidth: 44, minHeight: 44, justifyContent: 'center', display: 'none' }}
          onClick={() => {
            document.getElementById('sidebar')?.classList.add('open');
            document.getElementById('sideOverlay')?.classList.add('open');
          }}
          aria-label="メニュー"
        >☰</button>

        <a href="/" style={{
          fontSize: 22, fontWeight: 800, letterSpacing: '.02em',
          color: 'var(--accent)', whiteSpace: 'nowrap', textDecoration: 'none'
        }}>
          JPAIList<span data-header-logo-sub style={{ fontWeight: 400, fontSize: 13, color: 'var(--text-secondary)', marginLeft: 8 }}>AIツール検索</span>
        </a>

        {/* Search */}
        <div ref={searchRef} style={{ flex: 1, maxWidth: 480, position: 'relative' }}>
          <form onSubmit={handleSubmit} style={{
            display: 'flex', alignItems: 'center', overflow: 'hidden',
            border: '2px solid var(--border-default)', borderRadius: 'var(--radius)',
            background: 'var(--bg-surface)', transition: 'border-color .2s'
          }}>
            <input
              type="text"
              placeholder="ツール名・キーワードから探す"
              value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setShowSuggestions(true); }}
              onFocus={() => searchTerm.length >= 2 && setShowSuggestions(true)}
              style={{
                flex: 1, border: 'none', outline: 'none', padding: '10px 16px',
                fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--text-primary)',
                minWidth: 0
              }}
            />
            <button type="submit" data-header-search-btn style={{
              border: 'none', background: 'var(--accent)', color: 'var(--text-on-accent)',
              padding: '10px 18px', fontFamily: 'var(--font-sans)', fontSize: 13,
              fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap'
            }}>🔍 <span data-header-search-text>検索</span></button>
          </form>

          {/* Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4,
              background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-elevated)',
              zIndex: 300, overflow: 'hidden'
            }}>
              {suggestions.map(tool => (
                <a
                  key={tool.id}
                  href={`/tool/${tool.id}`}
                  onClick={() => setShowSuggestions(false)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
                    textDecoration: 'none', color: 'inherit', transition: 'background .1s',
                    borderBottom: '1px solid var(--border-light)'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span className={`tag ${tool.originTag}`} style={{ fontSize: 9, flexShrink: 0 }}>{tool.originLabel}</span>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{tool.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-tertiary)', marginLeft: 'auto' }}>{tool.domain}</span>
                </a>
              ))}
              <a
                href={`/?search=${encodeURIComponent(searchTerm)}`}
                onClick={() => setShowSuggestions(false)}
                style={{
                  display: 'block', padding: '10px 14px', textAlign: 'center',
                  fontSize: 12, color: 'var(--accent)', fontWeight: 600, textDecoration: 'none',
                  background: 'var(--accent-light)'
                }}
              >
                「{searchTerm}」の検索結果をすべて見る →
              </a>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a data-header-fav href="/favorites" style={{ fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600 }} title="お気に入り">
            ❤️
          </a>
          <a data-header-submit href="/submit" className="btn-primary" style={{ fontSize: 12, padding: '8px 16px', textDecoration: 'none' }}>
            ＋ ツールを掲載
          </a>
          <button
            data-header-theme
            onClick={toggleTheme}
            style={{
              width: 36, height: 36, border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius)', background: 'var(--bg-surface)',
              cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: 'var(--text-secondary)'
            }}
            aria-label="ダークモード"
          >🌓</button>
        </div>
      </div>
    </header>
  );
}
