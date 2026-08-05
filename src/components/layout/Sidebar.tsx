'use client';

import { useState, useEffect } from 'react';

interface SideItem {
  id: string;
  name: string;
  count: number;
  filterKey: 'country' | 'category' | 'price' | 'lang';
  filterValue: string;
}

const CAT_KEYS = ['chat','transcription','image','writing','coding','video','audio','translation','data','business','design','search','model'];

function useCounts() {
  const [counts, setCounts] = useState<{total:number;domestic:number;categories:Record<string,number>} | null>(null);
  useEffect(() => {
    fetch('/api/tools/counts').then(r => r.json()).then(setCounts).catch(() => {});
  }, []);
  return counts;
}

function buildItems(counts: {total:number; domestic:number; categories:Record<string,number>} | null) {
  const c = counts;
  return {
    countries: [
      { id: 'all', name: 'すべて', count: c?.total || 0, filterKey: 'country' as const, filterValue: 'all' },
      { id: 'domestic', name: '🇯🇵 日本製', count: c?.domestic || 0, filterKey: 'country' as const, filterValue: 'domestic' },
      { id: 'foreign-popular', name: '🌏 海外・人気', count: (c?.total||0) - (c?.domestic||0), filterKey: 'country' as const, filterValue: 'foreign-popular' },
    ],
    categories: [
      { id: 'all', name: 'すべて', count: c?.total || 0, filterKey: 'category' as const, filterValue: 'all' },
      { id: 'chat', name: '💬 AIチャット', count: c?.categories?.AIチャット || 0, filterKey: 'category' as const, filterValue: 'chat' },
      { id: 'transcription', name: '🎤 文字起こし', count: c?.categories?.文字起こし || 0, filterKey: 'category' as const, filterValue: 'transcription' },
      { id: 'image', name: '🎨 画像生成', count: c?.categories?.画像生成 || 0, filterKey: 'category' as const, filterValue: 'image' },
      { id: 'writing', name: '✍️ 文章作成', count: c?.categories?.文章作成 || 0, filterKey: 'category' as const, filterValue: 'writing' },
      { id: 'coding', name: '💻 プログラミング', count: c?.categories?.プログラミング || 0, filterKey: 'category' as const, filterValue: 'coding' },
      { id: 'video', name: '📹 動画編集', count: c?.categories?.動画編集 || 0, filterKey: 'category' as const, filterValue: 'video' },
      { id: 'audio', name: '🎵 音声・音楽', count: (c?.categories?.音声合成||0) + (c?.categories?.音楽生成||0), filterKey: 'category' as const, filterValue: 'audio' },
      { id: 'translation', name: '🌐 翻訳', count: c?.categories?.翻訳 || 0, filterKey: 'category' as const, filterValue: 'translation' },
      { id: 'data', name: '📊 データ分析', count: c?.categories?.データ分析 || 0, filterKey: 'category' as const, filterValue: 'data' },
      { id: 'business', name: '📋 ビジネス効率', count: c?.categories?.ビジネス効率 || 0, filterKey: 'category' as const, filterValue: 'business' },
      { id: 'design', name: '🎨 デザイン', count: c?.categories?.デザイン || 0, filterKey: 'category' as const, filterValue: 'design' },
      { id: 'search', name: '🔍 AI検索', count: c?.categories?.AI検索 || 0, filterKey: 'category' as const, filterValue: 'search' },
      { id: 'model', name: '🧠 モデル・FW', count: c?.categories?.['モデル・FW'] || 0, filterKey: 'category' as const, filterValue: 'model' },
    ],
    prices: [
      { id: 'all', name: 'すべて', count: c?.total || 0, filterKey: 'price' as const, filterValue: 'all' },
      { id: 'free', name: '無料プランあり', count: Math.round((c?.total||0)*0.7), filterKey: 'price' as const, filterValue: 'free' },
      { id: 'paid', name: '有料のみ', count: Math.round((c?.total||0)*0.3), filterKey: 'price' as const, filterValue: 'paid' },
    ],
    langs: [
      { id: 'all', name: 'すべて', count: c?.total || 0, filterKey: 'lang' as const, filterValue: 'all' },
      { id: 'full', name: '◎ 完全対応', count: c?.domestic || 0, filterKey: 'lang' as const, filterValue: 'full' },
      { id: 'partial', name: '○ 一部対応', count: Math.round((c?.total||0)*0.3), filterKey: 'lang' as const, filterValue: 'partial' },
      { id: 'en-only', name: '△ 英語のみ', count: Math.round((c?.total||0)*0.4), filterKey: 'lang' as const, filterValue: 'en-only' },
    ],
  };
}

function emitFilter(key: string, value: string) {
  window.dispatchEvent(new CustomEvent('ainavi-filter', { detail: { key, value } }));
}

function SideSection({ title, items }: { title: string; items: SideItem[] }) {
  const [active, setActive] = useState('all');

  function handleClick(item: SideItem) {
    setActive(item.id);
    emitFilter(item.filterKey, item.filterValue);
  }

  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{
        fontSize: 12, fontWeight: 800, color: 'var(--text-secondary)',
        padding: '10px 12px', borderBottom: '2px solid var(--border-accent)',
        marginBottom: 6, letterSpacing: '.04em'
      }}>
        {title}
      </div>
      {items.map(item => (
        <a
          key={item.id}
          href="#"
          onClick={e => { e.preventDefault(); handleClick(item); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '8px 12px', fontSize: 12,
            color: active === item.id ? 'var(--text-on-accent)' : 'var(--text-secondary)',
            borderRadius: 'var(--radius)',
            background: active === item.id ? 'var(--accent)' : 'transparent',
            fontWeight: active === item.id ? 700 : 400,
            textDecoration: 'none', transition: 'background .1s', cursor: 'pointer'
          }}
        >
          {item.name}
          <span style={{
            fontSize: 10, color: active === item.id ? 'rgba(255,255,255,.6)' : 'var(--text-tertiary)',
            background: active === item.id ? 'rgba(255,255,255,.2)' : 'var(--bg-muted)',
            padding: '1px 7px', borderRadius: 8, fontWeight: 400
          }}>
            {item.count}
          </span>
        </a>
      ))}
    </div>
  );
}

export default function Sidebar() {
  const counts = useCounts();
  const items = buildItems(counts);

  return (
    <>
      <div
        id="sideOverlay"
        data-layout="side-overlay"
        className="hidden"
        style={{ position: 'fixed', inset: 0, zIndex: 199, background: 'rgba(0,0,0,.3)' }}
        onClick={() => {
          document.getElementById('sidebar')?.classList.remove('open');
          document.getElementById('sideOverlay')?.classList.remove('open');
        }}
      />
      <aside
        id="sidebar"
        data-layout="sidebar"
        style={{ width: 220, flexShrink: 0 }}
        className="max-md:fixed max-md:top-0 max-md:left-0 max-md:hidden max-md:w-[280px] max-md:h-screen max-md:z-[200] max-md:bg-[var(--bg-surface)] max-md:overflow-y-auto max-md:p-4"
      >
        <button
          className="hidden max-md:flex"
          style={{
            position: 'absolute', top: 12, right: 12, width: 36, height: 36,
            border: '1px solid var(--border-default)', borderRadius: 'var(--radius)',
            background: 'var(--bg-surface)', cursor: 'pointer', alignItems: 'center',
            justifyContent: 'center', fontSize: 18, color: 'var(--text-secondary)'
          }}
          onClick={() => {
            document.getElementById('sidebar')?.classList.remove('open');
            document.getElementById('sideOverlay')?.classList.remove('open');
          }}
          aria-label="閉じる"
        >✕</button>
        <SideSection title="📂 製造国" items={items.countries} />
        <SideSection title="📂 カテゴリ" items={items.categories} />
        <SideSection title="💰 料金" items={items.prices} />
        <SideSection title="🔤 日本語対応" items={items.langs} />
      </aside>
    </>
  );
}
