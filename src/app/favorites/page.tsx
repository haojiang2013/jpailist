'use client';

import { useEffect, useState } from 'react';
import { useSavedTools } from '@/hooks/useSavedTools';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import FavoriteButton from '@/components/shared/FavoriteButton';
import CompareButton from '@/components/shared/CompareButton';
import CompareBar from '@/components/shared/CompareBar';

interface Tool {
  id:string;name:string;domain:string;originLabel:string;originTag:string;icon:string;iconType:string;
  price:string;priceSub?:string;rating:number;stars:number;starsTotal:number;
  langSupport:string;categories:string[];description:string;
}

export default function FavoritesPage() {
  const { state } = useSavedTools();
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      if (state.favorites.length === 0) { setLoading(false); return; }
      setLoading(true);
      try {
        const res = await fetch(`/api/tools/search?perPage=300`);
        const data = await res.json();
        const favIds = new Set(state.favorites);
        setTools((data.tools || []).filter((t:any) => favIds.has(t.id)));
      } catch {}
      setLoading(false);
    }
    fetchAll();
  }, [state.favorites.join(',')]);

  return (
    <>
      <Header />
      <NavBar />
      <CompareBar />
      <main style={{maxWidth:'var(--container-w)',margin:'0 auto',padding:'20px'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
          <h1 style={{fontSize:22,fontWeight:900,margin:0}}>❤️ お気に入り</h1>
          <Link href="/" className="btn btn-outline" style={{textDecoration:'none',fontSize:13}}>← 一覧に戻る</Link>
        </div>

        {loading ? (
          <div style={{padding:60,textAlign:'center',color:'var(--text-tertiary)'}}>読み込み中…</div>
        ) : tools.length === 0 ? (
          <div style={{textAlign:'center',padding:60,color:'var(--text-tertiary)'}}>
            <div style={{fontSize:40,marginBottom:12}}>🤍</div>
            <div style={{fontSize:15,fontWeight:700,color:'var(--text-secondary)'}}>お気に入りがありません</div>
            <div style={{fontSize:13,marginTop:4}}>ツール一覧で 🤍 ボタンを押して追加</div>
            <Link href="/" className="btn btn-primary" style={{display:'inline-block',marginTop:20,textDecoration:'none',padding:'10px 24px'}}>ツールを見る</Link>
          </div>
        ) : (
          <div data-view="card" style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))',gap:14}}>
            {tools.map(t => (
              <Link key={t.id} href={`/tool/${t.id}`}
                style={{background:'var(--bg-surface)',border:'1px solid var(--border-default)',borderRadius:'var(--radius)',padding:16,textDecoration:'none',color:'inherit',position:'relative',transition:'border-color .15s,box-shadow .15s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.boxShadow='var(--shadow-elevated)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border-default)';e.currentTarget.style.boxShadow='none'}}
              >
                <span className={`tag ${t.originTag}`} style={{position:'absolute',top:12,right:12}}>{t.originLabel}</span>
                <div style={{display:'flex',alignItems:'flex-start',gap:10,marginBottom:8,paddingRight:60}}>
                  <div style={{width:40,height:40,borderRadius:6,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:14,
                    ...(t.iconType==='jp'?{background:'var(--jp-red-bg)',color:'var(--jp-red)',border:'1px solid var(--jp-red-border)'}:{background:'var(--fr-blue-bg)',color:'var(--fr-blue)',border:'1px solid var(--fr-blue-border)'})}}>
                    {t.icon}
                  </div>
                  <div>
                    <div style={{fontWeight:700,fontSize:14,lineHeight:1.3}}>{t.name}</div>
                    <div style={{fontSize:11,color:'var(--text-tertiary)'}}>{t.domain}</div>
                  </div>
                </div>
                <p style={{fontSize:12,color:'var(--text-secondary)',lineHeight:1.55,marginBottom:12,flex:1,display:'-webkit-box',WebkitLineClamp:3,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{t.description}</p>
                <div style={{display:'flex',flexWrap:'wrap',gap:4,marginBottom:8}}>
                  <span className="tag tag-lang">{t.langSupport}</span>
                  {t.price?.includes('無料') && <span className="tag tag-free">無料</span>}
                </div>
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:8,borderTop:'1px solid var(--border-light)'}}>
                  <FavoriteButton id={t.id} size="sm" />
                  <CompareButton id={t.id} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
