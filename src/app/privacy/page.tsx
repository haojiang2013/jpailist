import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';

export default function PrivacyPage() {
  return (
    <>
      <TopBar /><Header />
      <Breadcrumb items={[{ label: 'JPAIList', href: '/' }, { label: 'プライバシーポリシー' }]} />
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '32px 36px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 24px' }}>プライバシーポリシー</h1>
          <p>JPAIList（以下「当サイト」）は、個人情報の保護に関する法律を遵守し、以下の方針に基づき個人情報の取扱いに細心の注意を払います。</p>

          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>1. 収集する情報</h2>
          <p>当サイトは、以下の情報を収集する場合があります：</p>
          <ul style={{ paddingLeft: 20 }}>
            <li>お問い合わせ時のメールアドレス</li>
            <li>ツール掲載申請時の担当者情報</li>
            <li>Google Analytics によるアクセス解析データ（Cookie）</li>
          </ul>

          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>2. 情報の利用目的</h2>
          <p>収集した情報は以下の目的で利用します：</p>
          <ul style={{ paddingLeft: 20 }}>
            <li>お問い合わせへの回答</li>
            <li>ツール掲載審査および掲載に関する連絡</li>
            <li>サイト改善のためのアクセス解析</li>
          </ul>

          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>3. 第三者提供</h2>
          <p>当サイトは、法令に基づく場合を除き、事前の同意なく個人情報を第三者に提供しません。</p>

          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>4. アクセス解析</h2>
          <p>当サイトは Google Analytics を使用し、匿名のアクセスデータを収集しています。Google Analytics のデータ収集方法については Google 社のプライバシーポリシーをご確認ください。</p>

          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>5. お問い合わせ</h2>
          <p>個人情報に関するお問い合わせは <a href="mailto:hello@jpailist.com" style={{ color: 'var(--accent)' }}>hello@jpailist.com</a> までご連絡ください。</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
