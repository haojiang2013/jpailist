import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { count: total } = await supabase
    .from('tools').select('*', { count: 'exact', head: true }).eq('is_active', true);

  const { count: domestic } = await supabase
    .from('tools').select('*', { count: 'exact', head: true }).eq('is_active', true).eq('is_domestic', true);

  // Category counts
  const cats = ['AIチャット','文字起こし','画像生成','文章作成','プログラミング','動画編集','音声合成','翻訳','データ分析','ビジネス効率','デザイン','AI検索','モデル・FW','マーケティング','法律','教育','金融','カスタマーサービス','3D・ゲーム','eコマース','人事・採用','不動産','農業','旅行','セキュリティ','医療','音楽生成','文書処理'];
  const { data: all } = await supabase.from('tools').select('categories').eq('is_active', true);

  const catCounts: Record<string,number> = {};
  cats.forEach(c => { catCounts[c] = 0; });
  (all||[]).forEach((t:any) => {
    (t.categories||[]).forEach((c:string) => {
      if (catCounts[c] !== undefined) catCounts[c]++;
    });
  });

  return NextResponse.json({ total: total||0, domestic: domestic||0, categories: catCounts });
}
