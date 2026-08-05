'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Footer from '@/components/layout/Footer';
import { Tool } from '@/lib/types';
import Link from 'next/link';

export default function RankingPage() {
  const [tools, setTools] = useState<Tool[]>([]);

  useEffect(() => {
    fetch('/api/tools/search?q=&limit=122')
      .then(r => r.json())
      .then(data => setTools(data.sort((a: Tool, b: Tool) => (a.rank || 999) - (b.rank || 999))));
  }, []);

  return (
    <>
      <TopBar />
      <Header />
      <NavBar />
      <Breadcrumb items={[
        { label: 'JPAIList', href: '/' },
        { label: '人気ランキング' },
      ]} />

      <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px' }}>
        <div style={{
          background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius)', padding: '28px 32px', marginBottom: 24
        }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>
            📊 AIツール人気ランキング
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
            評価・利用者数・収益データに基づく日本市場でのAIツール総合ランキング。毎週更新。
          </p>
        </div>

        {/* Top 3 spotlight */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 24 }}>
          {tools.slice(0, 3).map((tool, i) => (
            <Link key={tool.id} href={`/tool/${tool.id}`}
              style={{
                background: i === 0 ? 'linear-gradient(135deg, #fef3c7, #fde68a)' :
                           i === 1 ? 'linear-gradient(135deg, #e5e7eb, #d1d5db)' :
                                     'linear-gradient(135deg, #fed7aa, #fb923c)',
                borderRadius: 'var(--radius)', padding: '24px 20px', textDecoration: 'none',
                color: 'inherit', textAlign: 'center', position: 'relative', overflow: 'hidden'
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 8 }}>{['🥇','🥈','🥉'][i]}</div>
              <div style={{
                width: 56, height: 56, borderRadius: 14, margin: '0 auto 12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 24,
                background: tool.iconType === 'jp' ? 'var(--jp-red-bg)' : 'var(--fr-blue-bg)',
                color: tool.iconType === 'jp' ? 'var(--jp-red)' : 'var(--fr-blue)',
                border: `1px solid ${tool.iconType === 'jp' ? 'var(--jp-red-border)' : 'var(--fr-blue-border)'}`
              }}>{tool.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 18 }}>{tool.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{tool.domain}</div>
            </Link>
          ))}
        </div>

        {/* Full ranking table */}
        <div data-view="table" style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
            borderCollapse: 'collapse', minWidth: 700
          }}>
            <thead>
              <tr style={{ background: 'var(--bg-muted)' }}>
                <th style={th}>順位</th><th style={th}>ツール名</th><th style={th}>製造国</th><th style={th}>カテゴリ</th><th style={th}>評価</th><th style={th}>日本語</th><th style={th}>料金</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool, i) => (
                <tr key={tool.id}
                  style={{ borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background .15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}
                  onClick={() => window.location.href = `/tool/${tool.id}`}
                >
                  <td style={td}>
                    <span style={{
                      fontWeight: 800, fontSize: 16,
                      color: i < 3 ? 'var(--gold)' : 'var(--text-tertiary)'
                    }}>{i + 1}</span>
                  </td>
                  <td style={td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 6, flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: 12,
                        background: tool.iconType === 'jp' ? 'var(--jp-red-bg)' : 'var(--fr-blue-bg)',
                        color: tool.iconType === 'jp' ? 'var(--jp-red)' : 'var(--fr-blue)'
                      }}>{tool.icon}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{tool.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{tool.domain}</div>
                      </div>
                    </div>
                  </td>
                  <td style={td}><span className={`tag ${tool.originTag}`}>{tool.originLabel}</span></td>
                  <td style={td}>{tool.categories.slice(0, 2).map(c => <span key={c} className="tag" style={{ background: 'var(--bg-muted)', padding: '2px 8px', fontSize: 10, margin: 1 }}>{c}</span>)}</td>
                  <td style={td}><span className="star-on" style={{ color: 'var(--gold)' }}>★</span> <strong>{tool.rating}</strong></td>
                  <td style={td}><span className="tag tag-lang">{tool.langSupport}</span></td>
                  <td style={td}><strong style={{ fontSize: 13 }}>{tool.price}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </>
  );
}

const th: React.CSSProperties = { padding: '12px 14px', fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)', textAlign: 'left', borderBottom: '2px solid var(--border-default)', whiteSpace: 'nowrap' };
const td: React.CSSProperties = { padding: 14, verticalAlign: 'middle', fontSize: 13 };
