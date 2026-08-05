import { getToolBySlug, getRelatedTools, getTools } from '@/lib/data';
import { Tool } from '@/lib/types';
import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Footer from '@/components/layout/Footer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ShareButtons from '@/components/home/ShareButtons';
import FavoriteButton from '@/components/shared/FavoriteButton';
import CompareButton from '@/components/shared/CompareButton';
import CompareBar from '@/components/shared/CompareBar';

export async function generateStaticParams() {
  const tools = await getTools();
  return tools.map(tool => ({ slug: tool.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);
  if (!tool) return { title: 'Not Found' };
  return {
    title: `${tool.name} | ${tool.categories[0]}`,
    description: `${tool.name}の詳細情報。${tool.description.slice(0, 120)}。料金・日本語対応・使い方・レビューを掲載。`,
    openGraph: {
      title: `${tool.name} - AIツール詳細 | JPAIList`,
      description: tool.description.slice(0, 160),
    },
    alternates: { canonical: `https://jpailist.com/tool/${tool.id}` },
  };
}

/* ══════════════════════════════════════════════
   Sub-components
   ══════════════════════════════════════════════ */

function StarRating({ stars, total, size }: { stars: number; total: number; size?: number }) {
  const s = size || 14;
  return (
    <span style={{ display: 'inline-flex', gap: 1 }}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < stars ? 'star-on' : 'star-off'} style={{ fontSize: s }}>
          ★
        </span>
      ))}
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{
      background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius)', padding: '24px 28px'
    }}>
      <h2 style={{
        fontSize: 16, fontWeight: 800, color: 'var(--accent)', margin: '0 0 16px',
        borderBottom: '2px solid var(--border-default)', paddingBottom: 10
      }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div data-proscons="grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <div style={{
        background: 'var(--green-bg)', borderRadius: 'var(--radius)',
        padding: '16px 20px', border: '1px solid #c8e0c8'
      }}>
        <h4 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 10px', color: 'var(--green)' }}>
          ✅ メリット
        </h4>
        <ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          {pros.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </div>
      <div style={{
        background: 'var(--jp-red-bg)', borderRadius: 'var(--radius)',
        padding: '16px 20px', border: '1px solid var(--jp-red-border)'
      }}>
        <h4 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 10px', color: 'var(--jp-red)' }}>
          ⚠️ デメリット
        </h4>
        <ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          {cons.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </div>
    </div>
  );
}

function PricingTable({ tiers }: { tiers: Tool['pricingTiers'] }) {
  return (
    <div data-pricing="grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(tiers.length, 3)}, 1fr)`, gap: 12 }}>
      {tiers.map((tier, i) => (
        <div key={i} style={{
          background: i === 0 ? 'var(--green-bg)' : i === tiers.length - 1 ? 'var(--accent-light)' : 'var(--bg-hover)',
          borderRadius: 'var(--radius)', padding: '18px 16px',
          border: i === 1 ? '2px solid var(--accent)' : '1px solid var(--border-light)',
          position: 'relative'
        }}>
          {i === 1 && (
            <span style={{
              position: 'absolute', top: -10, right: 12,
              background: 'var(--accent)', color: '#fff', fontSize: 10, fontWeight: 700,
              padding: '3px 10px', borderRadius: 99
            }}>
              おすすめ
            </span>
          )}
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{tier.name}</div>
          <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--accent)', marginBottom: 12 }}>{tier.price}</div>
          <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            {tier.features.map((f, j) => <li key={j}>{f}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

function HowToUse({ steps }: { steps: Tool['howToUse'] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
            background: 'var(--accent)', color: '#fff', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: 15
          }}>
            {s.step}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function FAQ({ items }: { items: Tool['faq'] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item, i) => (
        <details key={i} style={{
          background: 'var(--bg-hover)', borderRadius: 'var(--radius)',
          padding: '14px 18px', cursor: 'pointer'
        }}>
          <summary style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>
            {item.q}
          </summary>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, margin: '8px 0 0' }}>
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════
   Main Page
   ══════════════════════════════════════════════ */

export default async function ToolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);
  if (!tool) notFound();

  const relatedTools = await getRelatedTools(tool.id, tool.categories, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        '@context':'https://schema.org','@type':'SoftwareApplication',
        name:tool.name,description:tool.description,url:`https://jpailist.com/tool/${tool.id}`,
        offers:{'@type':'Offer',price:tool.price,priceCurrency:'JPY'},
        operatingSystem:tool.platforms.join(','),
        applicationCategory:tool.categories[0]||'AI',
        aggregateRating:{'@type':'AggregateRating',ratingValue:tool.rating,reviewCount:1}
      })}} />
      <TopBar />
      <Header />
      <NavBar />
      <Breadcrumb items={[
        { label: 'JPAIList', href: '/' },
        { label: 'ホーム', href: '/' },
        { label: tool.categories[0], href: '/' },
        { label: tool.name },
      ]} />

      <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px' }}>

        {/* ═══ HERO CARD ═══ */}
        <div style={{
          background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius)', padding: '28px 32px', marginBottom: 24
        }}>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
            {/* Icon */}
            <div style={{
              width: 80, height: 80, borderRadius: 14, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 32,
              ...(tool.iconType === 'jp'
                ? { background: 'var(--jp-red-bg)', color: 'var(--jp-red)', border: '2px solid var(--jp-red-border)' }
                : { background: 'var(--fr-blue-bg)', color: 'var(--fr-blue)', border: '2px solid var(--fr-blue-border)' }
              )
            }}>
              {tool.icon}
            </div>

            <div style={{ flex: 1, minWidth: 250 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
                <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, letterSpacing: '-.01em' }}>
                  {tool.name}
                </h1>
                <span className={`tag ${tool.originTag}`} style={{ fontSize: 12, padding: '4px 12px' }}>
                  {tool.originLabel}
                </span>
              </div>
              <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--text-link)', fontSize: 14, textDecoration: 'none' }}>
                {tool.domain} ↗
              </a>

              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <StarRating stars={tool.stars} total={5} size={18} />
                  <span style={{ fontSize: 18, fontWeight: 700 }}>{tool.rating}</span>
                </div>
                {tool.monthlyVisits && (
                  <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
                    📊 月間訪問数: <strong style={{ color: 'var(--text-primary)' }}>{tool.monthlyVisits}</strong>
                  </span>
                )}
                <div style={{ display: 'flex', gap: 6 }}>
                  {tool.platforms.slice(0, 4).map(p => (
                    <span key={p} className="tag" style={{ background: 'var(--bg-muted)', color: 'var(--text-secondary)', fontSize: 11, padding: '3px 8px' }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent)' }}>{tool.price}</span>
                {tool.priceSub && <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{tool.priceSub}</span>}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
              <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: 15, padding: '14px 28px', textDecoration: 'none' }}>
                🔗 公式サイトへ
              </a>
              <div style={{ display: 'flex', gap: 8 }}>
                <FavoriteButton id={tool.id} />
                <CompareButton id={tool.id} />
              </div>
              {tool.affiliateUrl && (
                <a href={tool.affiliateUrl} target="_blank" rel="nofollow sponsored"
                  style={{
                    fontSize: 12, color: 'var(--text-tertiary)', textAlign: 'center',
                    textDecoration: 'underline'
                  }}>
                    お得に始める →
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ═══ CONTENT GRID ═══ */}
        <div data-detail="grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>

          {/* ── LEFT: Rich sections ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* 1. こんな人におすすめ */}
            {tool.bestFor.length > 0 && (
            <Section title="🎯 こんな人におすすめ">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {tool.bestFor.map((b, i) => (
                  <span key={i} style={{
                    padding: '8px 16px', background: 'var(--accent-light)', color: 'var(--accent)',
                    borderRadius: 99, fontSize: 13, fontWeight: 600
                  }}>
                    {b}
                  </span>
                ))}
              </div>
            </Section>
            )}

            {/* 2. 概要 */}
            <Section title="📝 概要">
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.9, margin: 0 }}>
                {tool.description}
              </p>
            </Section>

            {/* 3. メリット・デメリット */}
            {(tool.pros.length > 0 || tool.cons.length > 0) && (
            <Section title="⚖️ メリット・デメリット">
              <ProsCons pros={tool.pros} cons={tool.cons} />
            </Section>
            )}

            {/* 4. 料金プラン */}
            {tool.pricingTiers.length > 0 && (
            <Section title="💰 料金プラン">
              <PricingTable tiers={tool.pricingTiers} />
            </Section>
            )}

            {/* 5. 使い方 */}
            {tool.howToUse.length > 0 && (
            <Section title="📖 使い方">
              <HowToUse steps={tool.howToUse} />
            </Section>
            )}

            {/* 6. よくある質問 */}
            {tool.faq.length > 0 && (
            <Section title="❓ よくある質問">
              <FAQ items={tool.faq} />
            </Section>
            )}

            {/* 7. 類似ツール */}
            {relatedTools.length > 0 && (
              <Section title="🔗 類似ツール">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {relatedTools.map(rt => (
                    <a key={rt.id} href={`/tool/${rt.id}`}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12, padding: 12,
                        borderRadius: 'var(--radius)', border: '1px solid var(--border-light)',
                        textDecoration: 'none', color: 'inherit', transition: 'border-color .15s'
                      }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: 14,
                        ...(rt.iconType === 'jp'
                          ? { background: 'var(--jp-red-bg)', color: 'var(--jp-red)', border: '1px solid var(--jp-red-border)' }
                          : { background: 'var(--fr-blue-bg)', color: 'var(--fr-blue)', border: '1px solid var(--fr-blue-border)' })
                      }}>{rt.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{rt.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{rt.domain}</div>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{rt.price}</span>
                      <span className={`tag ${rt.originTag}`} style={{ fontSize: 10 }}>{rt.originLabel}</span>
                    </a>
                  ))}
                </div>
              </Section>
            )}
          </div>

          {/* ── RIGHT: Sidebar ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Quick facts */}
            <div style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius)', padding: '20px'
            }} data-detail="sidebar">
              <h3 style={{ fontSize: 14, fontWeight: 800, margin: '0 0 14px', color: 'var(--accent)' }}>
                📋 基本情報
              </h3>
              {[
                { label: '製造国', value: tool.originLabel },
                { label: '日本語対応', value: tool.langSupport },
                { label: '料金タイプ', value: tool.price.includes('無料') ? '無料プランあり' : '有料' },
                { label: '対応プラットフォーム', value: tool.platforms.join(' · ') },
                { label: '対応言語', value: tool.supportedLanguages.slice(0, 4).join(' · ') + (tool.supportedLanguages.length > 4 ? ` 他${tool.supportedLanguages.length - 4}言語` : '') },
              ].map((row, i, arr) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  paddingBottom: i < arr.length - 1 ? 10 : 0,
                  borderBottom: i < arr.length - 1 ? '1px solid var(--border-light)' : 'none',
                  marginBottom: i < arr.length - 1 ? 10 : 0
                }}>
                  <span style={{ fontSize: 12, color: 'var(--text-tertiary)', flexShrink: 0 }}>{row.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', textAlign: 'right', marginLeft: 12 }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius)', padding: '20px'
            }}>
              <h3 style={{ fontSize: 14, fontWeight: 800, margin: '0 0 12px', color: 'var(--accent)' }}>
                🏷️ タグ
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {tool.categories.map(cat => (
                  <span key={cat} className="tag" style={{
                    background: 'var(--bg-muted)', color: 'var(--text-secondary)',
                    borderRadius: 'var(--radius-sm)', fontSize: 12, fontWeight: 600, padding: '5px 12px'
                  }}>{cat}</span>
                ))}
                <span className={`tag ${tool.originTag}`} style={{ fontSize: 12, padding: '5px 12px' }}>
                  {tool.originLabel}
                </span>
                <span className="tag tag-lang" style={{ fontSize: 12, padding: '5px 12px' }}>{tool.langSupport}</span>
                {tool.price.includes('無料') && (
                  <span className="tag tag-free" style={{ fontSize: 12, padding: '5px 12px' }}>無料プラン</span>
                )}
              </div>
            </div>

            {/* CTA */}
            <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15, textDecoration: 'none' }}>
              🔗 {tool.name}を試す
            </a>
            <div style={{ marginTop: 16 }}>
              <ShareButtons url={`https://jpailist.com/tool/${tool.id}`} title={`${tool.name} | AIツール詳細 | JPAIList`} />
            </div>
          </div>
        </div>
      </main>
      <CompareBar />
      <Footer />
    </>
  );
}
