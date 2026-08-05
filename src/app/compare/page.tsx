'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

interface Tool {
  id:string;name:string;domain:string;originLabel:string;originTag:string;icon:string;iconType:string;
  price:string;priceSub?:string;rating:number;stars:number;starsTotal:number;
  langSupport:string;categories:string[];platforms:string[];description:string;
  pros:string[];cons:string[];websiteUrl:string;
}

function CompareInner() {
  const searchParams = useSearchParams();
  const ids = searchParams.get('ids')?.split(',').filter(Boolean) || [];
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      setLoading(true);
      const results = await Promise.all(
        ids.map(async (id) => {
          try {
            const res = await fetch(`/api/tools/search?q=${id}&perPage=1`);
            const data = await res.json();
            return data.tools?.find((t:any) => t.id === id) || null;
          } catch { return null; }
        })
      );
      setTools(results.filter(Boolean) as Tool[]);
      setLoading(false);
    }
    if (ids.length > 0) fetchAll();
    else setLoading(false);
  }, [ids.join(',')]);

  if (loading) return <div style={{padding:60,textAlign:'center',color:'var(--text-tertiary)'}}>読み込み中…</div>;

  return (
    <>
      <div style={{maxWidth:'var(--container-w)',margin:'0 auto',padding:'20px'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
          <h1 style={{fontSize:22,fontWeight:900,margin:0}}>📊 ツール比較</h1>
          <Link href="/" className="btn btn-outline" style={{textDecoration:'none',fontSize:13}}>← 一覧に戻る</Link>
        </div>

        {tools.length < 2 ? (
          <div style={{textAlign:'center',padding:60,color:'var(--text-tertiary)'}}>
            <div style={{fontSize:40,marginBottom:12}}>📊</div>
            <div style={{fontSize:15,fontWeight:700,color:'var(--text-secondary)'}}>比較するツールを選択してください</div>
            <div style={{fontSize:13,marginTop:4}}>ツール一覧で「☐ 比較」ボタンを押して 2〜4 件選択</div>
            <Link href="/" className="btn btn-primary" style={{display:'inline-block',marginTop:20,textDecoration:'none',padding:'10px 24px'}}>ツールを見る</Link>
          </div>
        ) : (
          <div style={{overflowX:'auto'}}>
            <table style={{borderCollapse:'collapse',width:'100%',minWidth:600,background:'var(--bg-surface)',border:'1px solid var(--border-default)',borderRadius:'var(--radius)'}}>
              <thead>
                <tr style={{background:'var(--bg-muted)'}}>
                  <th style={thS}>項目</th>
                  {tools.map(t => (
                    <th key={t.id} style={{...thS,textAlign:'center'}}>
                      <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
                        <div style={{width:40,height:40,borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:16,
                          ...(t.iconType==='jp'?{background:'var(--jp-red-bg)',color:'var(--jp-red)'}:{background:'var(--fr-blue-bg)',color:'var(--fr-blue)'})}}>
                          {t.icon||t.name.charAt(0)}
                        </div>
                        <a href={`/tool/${t.id}`} style={{fontWeight:800,fontSize:14,color:'var(--accent)',textDecoration:'none'}}>{t.name}</a>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  {label:'価格',render:(t:Tool)=><><strong>{t.price}</strong>{t.priceSub&&<span style={{fontSize:11,color:'var(--text-tertiary)',marginLeft:4}}>{t.priceSub}</span>}</>},
                  {label:'評価',render:(t:Tool)=><span>⭐ {t.rating} / 5</span>},
                  {label:'日本語対応',render:(t:Tool)=><span className={`tag tag-lang`}>{t.langSupport||'?'}</span>},
                  {label:'製造国',render:(t:Tool)=><span className={`tag ${t.originTag||'tag-fr'}`}>{t.originLabel||'?'}</span>},
                  {label:'カテゴリ',render:(t:Tool)=><span style={{fontSize:11}}>{t.categories?.slice(0,4).join(' · ')}</span>},
                  {label:'対応プラットフォーム',render:(t:Tool)=><span style={{fontSize:11}}>{t.platforms?.join(' · ')}</span>},
                  {label:'メリット',render:(t:Tool)=><ul style={{margin:0,padding:'0 0 0 14px',fontSize:11,lineHeight:1.6}}>{t.pros?.slice(0,3).map((p,i)=><li key={i}>{p}</li>)}</ul>},
                  {label:'デメリット',render:(t:Tool)=><ul style={{margin:0,padding:'0 0 0 14px',fontSize:11,lineHeight:1.6}}>{t.cons?.slice(0,3).map((c,i)=><li key={i}>{c}</li>)}</ul>},
                  {label:'リンク',render:(t:Tool)=><a href={t.websiteUrl||`https://${t.domain}`} target="_blank" rel="noopener" style={{color:'var(--accent)',fontSize:13,textDecoration:'none'}}>公式サイト ↗</a>},
                ].map((row, i) => (
                  <tr key={i} style={{borderBottom:'1px solid var(--border-light)'}}>
                    <td style={{...tdS,fontWeight:700,fontSize:12,color:'var(--text-tertiary)',whiteSpace:'nowrap',background:'var(--bg-muted)'}}>{row.label}</td>
                    {tools.map(t => <td key={t.id} style={tdS}>{row.render(t)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

const thS:React.CSSProperties = {padding:'14px 16px',fontSize:12,fontWeight:700,borderBottom:'2px solid var(--border-default)',textAlign:'left'};
const tdS:React.CSSProperties = {padding:'12px 16px',fontSize:13,verticalAlign:'top'};

export default function ComparePage() {
  return (
    <>
      <Header />
      <NavBar />
      <Suspense fallback={<div style={{padding:60,textAlign:'center',color:'var(--text-tertiary)'}}>読み込み中…</div>}>
        <CompareInner />
      </Suspense>
      <Footer />
    </>
  );
}
