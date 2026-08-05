'use client';

import { Tool } from '@/lib/types';
import { useState, useEffect, useMemo, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import FavoriteButton from '@/components/shared/FavoriteButton';
import CompareButton from '@/components/shared/CompareButton';

interface Props {
  totalCount: number;
}

type FilterKey = 'country' | 'category' | 'price' | 'lang' | 'sort';

function ToolTableInner({ totalCount }: Props) {
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get('search') || '';
  const urlCountry = searchParams.get('country') || 'all';
  const urlCategory = searchParams.get('category') || 'all';
  const urlPrice = searchParams.get('price') || 'all';
  const urlLang = searchParams.get('lang') || 'all';
  const urlSort = searchParams.get('sort') || 'rank';

  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');
  const [activeCountry, setActiveCountry] = useState(urlCountry);
  const [activeCategory, setActiveCategory] = useState(urlCategory);
  const [activePrice, setActivePrice] = useState(urlPrice);
  const [activeLang, setActiveLang] = useState(urlLang);
  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [sortBy, setSortBy] = useState(urlSort);
  const [page, setPage] = useState(1);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Data from API
  const [tools, setTools] = useState<Tool[]>([]);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const PER_PAGE = 20;

  // Fetch tools from API
  const fetchTools = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCountry !== 'all') params.set('country', activeCountry);
    if (activeCategory !== 'all') params.set('category', activeCategory);
    if (activePrice !== 'all') params.set('price', activePrice);
    if (activeLang !== 'all') params.set('lang', activeLang);
    if (searchTerm.length >= 2) params.set('q', searchTerm);
    params.set('sort', sortBy);
    params.set('page', String(page));
    params.set('perPage', String(PER_PAGE));

    try {
      const res = await fetch(`/api/tools/search?${params.toString()}`);
      const data = await res.json();
      if (data.tools) {
        setTools(data.tools);
        setFilteredTotal(data.total || 0);
      }
    } catch (e) {
      console.error('Failed to fetch tools:', e);
    } finally {
      setLoading(false);
    }
  }, [activeCountry, activeCategory, activePrice, activeLang, searchTerm, sortBy, page]);

  // Fetch on mount and when filters change
  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  // Back-to-top visibility
  useEffect(() => {
    function onScroll() { setShowTopBtn(window.scrollY > 400); }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  // Listen for sidebar/nav filter events
  useEffect(() => {
    function onFilter(e: Event) {
      const { key, value } = (e as CustomEvent).detail as { key: FilterKey; value: string };
      if (key === 'country') setActiveCountry(value);
      if (key === 'category') { setActiveCategory(value); setTimeout(() => { const el = document.getElementById('main-content'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100); }
      if (key === 'price') setActivePrice(value);
      if (key === 'lang') setActiveLang(value);
      if (key === 'sort') setSortBy(value);
    }
    window.addEventListener('ainavi-filter', onFilter);
    return () => window.removeEventListener('ainavi-filter', onFilter);
  }, []);

  const hasActiveFilter = activeCountry !== 'all' || activeCategory !== 'all' || activePrice !== 'all' || activeLang !== 'all' || searchTerm.length >= 2;

  // Reset page on filter change
  const filtersKey = `${activeCountry}|${activeCategory}|${activePrice}|${activeLang}|${searchTerm}|${sortBy}`;
  useEffect(() => { setPage(1); }, [filtersKey]);

  const totalPages = Math.max(1, Math.ceil(filteredTotal / PER_PAGE));

  if (viewMode === 'card') {
    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-tertiary)' }}>読み込み中…</div>;
    return <ToolCardGrid tools={tools} hasFilter={hasActiveFilter} onSwitchTable={() => setViewMode('table')} page={page} totalPages={totalPages} onPage={setPage} />;
  }

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          [data-col="country"], [data-col="categories"], [data-col="rating"], [data-col="lang"] { display: none !important; }
          [data-view="table"] table { min-width: 0 !important; }
        }
        @media (max-width: 480px) {
          [data-col="rank"] { display: none !important; }
        }
      `}</style>
      {/* Utility bar */}
      <div data-util="bar" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 14, padding: '10px 14px', background: 'var(--bg-surface)',
        borderRadius: 'var(--radius)', border: '1px solid var(--border-light)',
        fontSize: 12, flexWrap: 'wrap', gap: 8
      }}>
        <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap' }}>
          <button
            className="btn-ghost"
            style={sortBy === 'rank' ? { background: 'var(--accent)', color: 'var(--text-on-accent)', borderColor: 'var(--accent)' } : {}}
            onClick={() => setSortBy('rank')}
          >🔥 人気順</button>
          <button
            className="btn-ghost"
            style={sortBy === 'new' ? { background: 'var(--accent)', color: 'var(--text-on-accent)', borderColor: 'var(--accent)' } : {}}
            onClick={() => setSortBy('new')}
          >🆕 新着順</button>
          <button
            className="btn-ghost"
            style={sortBy === 'rating' ? { background: 'var(--accent)', color: 'var(--text-on-accent)', borderColor: 'var(--accent)' } : {}}
            onClick={() => setSortBy('rating')}
          >⭐ 評価順</button>
          <button
            className="btn-ghost"
            style={activeCountry === 'domestic' ? { background: 'var(--accent)', color: 'var(--text-on-accent)', borderColor: 'var(--accent)' } : {}}
            onClick={() => setActiveCountry(activeCountry === 'domestic' ? 'all' : 'domestic')}
          >🇯🇵 日本製のみ</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ color: 'var(--text-tertiary)' }}>
            全 {totalCount} 件中 {filteredTotal > 0 ? `${(page-1)*PER_PAGE+1}–${Math.min(page*PER_PAGE, filteredTotal)}` : '0'} 件
            {hasActiveFilter && (
              <button
                onClick={() => { setActiveCountry('all'); setActiveCategory('all'); setActivePrice('all'); setActiveLang('all'); setSearchTerm(''); }}
                style={{
                  marginLeft: 8, padding: '2px 10px', borderRadius: 99, border: '1px solid var(--border-default)',
                  background: 'var(--bg-surface)', cursor: 'pointer', fontSize: 11, color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-sans)'
                }}
              >
                フィルタをクリア
              </button>
            )}
          </span>
          <button className="btn-ghost" onClick={() => setViewMode('card')} style={{ fontSize: 11 }}>📋 カード</button>
        </div>
      </div>

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-tertiary)' }}>読み込み中…</div>
      ) : tools.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '60px 20px', color: 'var(--text-tertiary)',
          background: 'var(--bg-surface)', borderRadius: 'var(--radius)',
          border: '1px solid var(--border-default)'
        }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)' }}>該当するツールがありません</div>
          <div style={{ fontSize: 13, marginTop: 4 }}>フィルタ条件を変更してお試しください</div>
        </div>
      ) : (
        <div data-view="table" style={{ overflowX: 'auto' }}>
          <table className="w-full" style={{
            background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
            borderCollapse: 'collapse', minWidth: 700
          }}>
            <thead>
              <tr>
                <th style={thStyle} data-col="rank">順位</th><th style={thStyle} data-col="name">ツール名</th><th style={thStyle} data-col="country">製造国</th><th style={thStyle} data-col="categories">カテゴリ</th><th style={thStyle} data-col="rating">評価</th><th style={thStyle} data-col="lang">日本語対応</th><th style={thStyle} data-col="price">料金</th><th style={thStyle} data-col="actions">操作</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool, i) => (
                <tr
                  key={tool.id}
                  className="animate-fade-in"
                  style={{
                    borderBottom: '1px solid var(--border-light)',
                    background: i % 2 === 0 ? 'var(--bg-surface)' : 'transparent',
                    transition: 'background .15s', cursor: 'pointer'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                  onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'var(--bg-surface)' : 'transparent')}
                  onClick={() => window.location.href = `/tool/${tool.id}`}
                >
                  <td style={tdStyle} data-col="rank">
                    <span style={{
                      fontWeight: 800, fontSize: 15,
                      color: tool.rank && tool.rank <= 3 ? 'var(--gold)' : 'var(--text-tertiary)'
                    }}>
                      {tool.rank ?? ((page - 1) * PER_PAGE + i + 1)}
                    </span>
                  </td>
                  <td style={tdStyle} data-col="name"><ToolNameCell tool={tool} /></td>
                  <td style={tdStyle} data-col="country"><span className={`tag ${tool.originTag}`}>{tool.originLabel}</span></td>
                  <td style={tdStyle} data-col="categories">
                    {tool.categories.slice(0, 3).map(cat => (
                      <span key={cat} className="tag" style={{
                        background: 'var(--bg-muted)', color: 'var(--text-secondary)',
                        borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700,
                        padding: '2px 8px', margin: 1, display: 'inline-block'
                      }}>{cat}</span>
                    ))}
                  </td>
                  <td style={tdStyle} data-col="rating">
                    <StarRating stars={tool.stars} total={tool.starsTotal} />
                    <span className="rating-num" style={{ marginLeft: 4 }}>{tool.rating}</span>
                  </td>
                  <td style={tdStyle} data-col="lang"><span className="tag tag-lang">{tool.langSupport}</span></td>
                  <td style={tdStyle} data-col="price">
                    <span style={{ fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap' }}>{tool.price}</span>
                    {tool.priceSub && <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}> {tool.priceSub}</span>}
                  </td>
                  <td style={{ ...tdStyle, textAlign: 'center' }} data-col="actions" onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <FavoriteButton id={tool.id} size="sm" />
                      <CompareButton id={tool.id} />
                      <a href={`https://${tool.domain}`} target="_blank" rel="noopener noreferrer"
                        style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: 16, fontWeight: 700, flexShrink: 0 }}
                        title={tool.domain}>↗</a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />

      {/* Back to top */}
      {showTopBtn && (
        <button onClick={scrollToTop} style={{
          position: 'fixed', bottom: 32, right: 32, zIndex: 500,
          width: 44, height: 44, borderRadius: '50%',
          background: 'var(--accent)', color: 'var(--text-on-accent)',
          border: 'none', cursor: 'pointer', fontSize: 20,
          boxShadow: 'var(--shadow-elevated)', transition: 'opacity .2s',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} data-btn="top" aria-label="トップへ戻る">
          ↑
        </button>
      )}
    </>
  );
}

function StarRating({ stars, total }: { stars: number; total: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1, verticalAlign: 'middle' }}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < stars ? 'star-on' : 'star-off'}>★</span>
      ))}
    </span>
  );
}

function ToolNameCell({ tool }: { tool: Tool }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 6, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 800, fontSize: 13,
        ...(tool.iconType === 'jp'
          ? { background: 'var(--jp-red-bg)', color: 'var(--jp-red)', border: '1px solid var(--jp-red-border)' }
          : { background: 'var(--fr-blue-bg)', color: 'var(--fr-blue)', border: '1px solid var(--fr-blue-border)' })
      }}>{tool.icon}</div>
      <div>
        <div style={{ fontWeight: 700, lineHeight: 1.3 }}>{tool.name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{tool.domain}</div>
      </div>
    </div>
  );
}

function ToolCardGrid({ tools, hasFilter, onSwitchTable, page, totalPages, onPage }: { tools: Tool[]; hasFilter: boolean; onSwitchTable: () => void; page: number; totalPages: number; onPage: (n: number) => void }) {
  return (
    <>
      <div style={{ marginBottom: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn-ghost" onClick={onSwitchTable}>📊 テーブル表示に戻る</button>
        <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{tools.length} 件</span>
      </div>
      {tools.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-tertiary)' }}>該当なし</div>
      ) : (
        <>
          <div data-view="card" id="cardView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
            {tools.map((tool, i) => (
              <Link key={tool.id} href={`/tool/${tool.id}`}
                className="animate-fade-in"
                style={{
                  background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius)', padding: 16, position: 'relative',
                  display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit',
                  transition: 'border-color .15s, box-shadow .15s', animationDelay: `${i * 0.04}s`
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = 'var(--shadow-elevated)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <span className={`tag ${tool.originTag}`} style={{ position: 'absolute', top: 12, right: 12 }}>{tool.originLabel}</span>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8, paddingRight: 60 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 6, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14,
                    ...(tool.iconType === 'jp'
                      ? { background: 'var(--jp-red-bg)', color: 'var(--jp-red)', border: '1px solid var(--jp-red-border)' }
                      : { background: 'var(--fr-blue-bg)', color: 'var(--fr-blue)', border: '1px solid var(--fr-blue-border)' })
                  }}>{tool.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>{tool.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{tool.domain}</div>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 10, flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tool.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
                  <span className="tag tag-lang">{tool.langSupport}</span>
                  {tool.price.includes('無料') && <span className="tag tag-free">無料</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--border-light)', fontSize: 12 }}>
                  <span><StarRating stars={tool.stars} total={5} /><span className="rating-num">{tool.rating}</span></span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span><span style={{ fontWeight: 700, fontSize: 13 }}>{tool.price}</span>{tool.priceSub && <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}> {tool.priceSub}</span>}</span>
                    <a href={`https://${tool.domain}`} target="_blank" rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: 16, fontWeight: 700 }}>↗</a>
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border-light)' }}>
                  <FavoriteButton id={tool.id} size="sm" />
                  <CompareButton id={tool.id} />
                </div>
              </Link>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPage={onPage} />
        </>
      )}
    </>
  );
}

function Pagination({ page, totalPages, onPage }: { page: number; totalPages: number; onPage: (n: number) => void }) {
  if (totalPages <= 1) return null;
  const nums: number[] = [];
  for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) nums.push(i);
  if (nums[0] > 1) { nums.unshift(1); if (nums[1] > 2) nums.splice(1, 0, -1); }
  if (nums[nums.length - 1] < totalPages) {
    if (nums[nums.length - 1] < totalPages - 1) nums.push(-1);
    nums.push(totalPages);
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 28, flexWrap: 'wrap' }}>
      <button onClick={() => onPage(page - 1)} disabled={page <= 1} style={{ ...pageStyle, opacity: page <= 1 ? .4 : 1, cursor: page <= 1 ? 'default' : 'pointer' }}>← 前へ</button>
      {nums.map((n, i) => n === -1
        ? <span key={i} style={{ ...pageStyle, borderColor: 'transparent', background: 'transparent' }}>…</span>
        : <button key={i} onClick={() => onPage(n)} style={{ ...pageStyle, background: n === page ? 'var(--accent)' : 'var(--bg-surface)', color: n === page ? 'var(--text-on-accent)' : 'var(--text-secondary)', borderColor: n === page ? 'var(--accent)' : 'var(--border-default)', cursor: 'pointer' }}>{n}</button>
      )}
      <button onClick={() => onPage(page + 1)} disabled={page >= totalPages} style={{ ...pageStyle, opacity: page >= totalPages ? .4 : 1, cursor: page >= totalPages ? 'default' : 'pointer' }}>次へ →</button>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '12px 14px', fontSize: 11, fontWeight: 700,
  color: 'var(--text-tertiary)', textAlign: 'left',
  borderBottom: '2px solid var(--border-default)',
  background: 'var(--bg-muted)', whiteSpace: 'nowrap', letterSpacing: '.04em'
};
const tdStyle: React.CSSProperties = { padding: 14, verticalAlign: 'middle', fontSize: 13 };
const pageStyle: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  minWidth: 36, height: 36, padding: '0 12px', borderRadius: 'var(--radius)',
  fontSize: 13, fontWeight: 600, border: '1px solid var(--border-default)',
  color: 'var(--text-secondary)', background: 'var(--bg-surface)',
  transition: 'all .15s', cursor: 'pointer', fontFamily: 'var(--font-sans)'
};

// Wrap with Suspense for useSearchParams
export default function ToolTable(props: Props) {
  return (
    <Suspense fallback={<div style={{ padding: 40, textAlign: 'center', color: 'var(--text-tertiary)' }}>読み込み中…</div>}>
      <ToolTableInner {...props} />
    </Suspense>
  );
}
