import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';

export default function TokushohoPage() {
  return (
    <>
      <TopBar /><Header />
      <Breadcrumb items={[{ label: 'JPAIList', href: '/' }, { label: '特定商取引法に基づく表記' }]} />
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '32px 36px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 24px' }}>特定商取引法に基づく表記</h1>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            {[
              ['販売業者', 'JPAIList 運営事務局'],
              ['運営統括責任者', 'JPAIList 管理者'],
              ['所在地', 'お問い合わせよりご請求ください'],
              ['メールアドレス', 'hello@jpailist.com'],
              ['販売価格', '各ツール掲載プランに表示（無料プランあり）'],
              ['支払方法', 'クレジットカード（Stripe）'],
              ['支払時期', '掲載申込時に都度課金'],
              ['商品引渡時期', '審査完了後2営業日以内に掲載'],
              ['返品・キャンセル', '掲載前：全額返金 / 掲載後：返金不可'],
              ['中途解約', '月額プランはいつでも解約可能。日割り精算なし'],
            ].map(([label, value], i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <th style={{ padding: '12px 14px', textAlign: 'left', fontWeight: 700, color: 'var(--text-primary)', width: '40%', background: 'var(--bg-muted)', verticalAlign: 'top' }}>{label}</th>
                <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>{value}</td>
              </tr>
            ))}
          </table>
        </div>
      </main>
      <Footer />
    </>
  );
}
