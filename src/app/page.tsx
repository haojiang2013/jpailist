import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import NavBar from '@/components/layout/NavBar';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import FeatureBanner from '@/components/home/FeatureBanner';
import HeroSection from '@/components/home/HeroSection';
import CookieBanner from '@/components/layout/CookieBanner';
import ToolTable from '@/components/home/ToolTable';
import CompareBar from '@/components/shared/CompareBar';
import NewsletterBanner from '@/components/home/NewsletterBanner';
import { getToolCount } from '@/lib/data';

export default async function HomePage() {
  const counts = await getToolCount();

  return (
    <>
      <TopBar />
      <Header />
      <NavBar />
      <Breadcrumb items={[
        { label: 'JPAIList', href: '/' },
        { label: 'ホーム', href: '/' },
        { label: '人気ランキング' },
      ]} />

      <HeroSection />

      <main id="main-content" data-layout="main" style={{
        maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px',
        display: 'flex', gap: 20, scrollMarginTop: 170
      }}>
        <Sidebar />
        <div style={{ flex: 1, minWidth: 0 }}>
          <FeatureBanner />

          <div style={{
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
            borderBottom: '3px double var(--border-default)', paddingBottom: 10,
            marginBottom: 16
          }}>
            <h2 style={{
              fontSize: 17, fontWeight: 800, color: 'var(--accent)',
              letterSpacing: '.01em', margin: 0
            }}>
              🔥 人気AIツールランキング（週間）
            </h2>
            <a href="/ranking" style={{ fontSize: 11, color: 'var(--text-link)', textDecoration: 'none' }}>
              すべて見る →
            </a>
          </div>

          <ToolTable totalCount={counts.total} />
        </div>
      </main>

      <NewsletterBanner />
      <CompareBar />
      <Footer />
      <CookieBanner />
    </>
  );
}
