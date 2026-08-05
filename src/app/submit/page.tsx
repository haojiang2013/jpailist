'use client';

import { useState } from 'react';
import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Footer from '@/components/layout/Footer';

export default function SubmitPage() {
  const [form, setForm] = useState({ name:'', domain:'', origin:'日本', category:'AIチャット', price:'', lang:'◎ 完全対応', description:'' });
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle');

  const update = (field:string, value:string) => setForm(f => ({...f, [field]:value}));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.domain) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/tools/submit', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) });
      if (res.ok) setStatus('sent');
      else setStatus('error');
    } catch { setStatus('error'); }
  }

  if (status === 'sent') return (
    <>
      <TopBar /><Header /><NavBar />
      <main style={{ maxWidth:680, margin:'0 auto', padding:'40px 20px', textAlign:'center' }}>
        <div style={{ background:'var(--bg-surface)', border:'1px solid var(--border-default)', borderRadius:'var(--radius)', padding:'48px 36px' }}>
          <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
          <h1 style={{ fontSize:22, fontWeight:800, marginBottom:8 }}>送信完了</h1>
          <p style={{ color:'var(--text-secondary)', marginBottom:24 }}>審査後、2営業日以内に反映されます。</p>
          <a href="/" className="btn-primary" style={{ textDecoration:'none', padding:'12px 28px' }}>ホームに戻る</a>
        </div>
      </main>
      <Footer />
    </>
  );

  const inputStyle: React.CSSProperties = { width:'100%', padding:'10px 14px', border:'1px solid var(--border-default)', borderRadius:'var(--radius)', fontFamily:'var(--font-sans)', fontSize:14, color:'var(--text-primary)', background:'var(--bg-surface)', outline:'none' };

  return (
    <>
      <TopBar /><Header /><NavBar />
      <Breadcrumb items={[{ label:'JPAIList', href:'/' }, { label:'ツールを掲載' }]} />
      <main style={{ maxWidth:680, margin:'0 auto', padding:'20px' }}>
        <div style={{ background:'var(--bg-surface)', border:'1px solid var(--border-default)', borderRadius:'var(--radius)', padding:'32px 36px' }}>
          <h1 style={{ fontSize:24, fontWeight:800, margin:'0 0 8px' }}>🔧 AIツールを掲載</h1>
          <p style={{ fontSize:14, color:'var(--text-secondary)', margin:'0 0 24px' }}>あなたのAIツールをJPAIListに掲載しませんか？審査後、2営業日以内に反映されます。</p>
          <form style={{ display:'flex', flexDirection:'column', gap:18 }} onSubmit={handleSubmit}>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>ツール名 *</label><input type="text" value={form.name} onChange={e=>update('name',e.target.value)} required placeholder="例：ChatGPT" style={inputStyle} /></div>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>URL（ドメイン）*</label><input type="text" value={form.domain} onChange={e=>update('domain',e.target.value)} required placeholder="例：chatgpt.com" style={inputStyle} /></div>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>製造国</label><select value={form.origin} onChange={e=>update('origin',e.target.value)} style={inputStyle}><option>日本</option><option>米国</option><option>中国</option><option>韓国</option><option>ドイツ</option><option>その他</option></select></div>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>カテゴリ</label><select value={form.category} onChange={e=>update('category',e.target.value)} style={inputStyle}><option>AIチャット</option><option>文字起こし</option><option>画像生成</option><option>文章作成</option><option>プログラミング</option><option>動画編集</option><option>音声・音楽</option><option>翻訳</option><option>データ分析</option><option>ビジネス効率</option><option>その他</option></select></div>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>料金</label><input type="text" value={form.price} onChange={e=>update('price',e.target.value)} placeholder="例：無料（〜$20/月）" style={inputStyle} /></div>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>日本語対応</label><select value={form.lang} onChange={e=>update('lang',e.target.value)} style={inputStyle}><option>◎ 完全対応</option><option>○ 一部対応</option><option>△ 英語のみ</option></select></div>
            <div><label style={{ display:'block', fontSize:13, fontWeight:700, marginBottom:6, color:'var(--text-primary)' }}>説明（任意）</label><textarea rows={4} value={form.description} onChange={e=>update('description',e.target.value)} placeholder="このツールの特徴や日本での利用シーンを教えてください" style={{ ...inputStyle, resize:'vertical' }} /></div>
            {status==='error' && <div style={{ color:'var(--jp-red)', fontSize:13, fontWeight:600 }}>送信に失敗しました。時間をおいて再度お試しください。</div>}
            <button type="submit" className="btn-primary" disabled={status==='sending'} style={{ padding:'14px 28px', fontSize:15, alignSelf:'flex-start', opacity:status==='sending'?0.6:1 }}>{status==='sending'?'送信中…':'送信する'}</button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius)', fontFamily: 'var(--font-sans)', fontSize: 14,
  color: 'var(--text-primary)', background: 'var(--bg-surface)', outline: 'none'
};
