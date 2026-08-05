import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AIツール人気ランキング',
  description: '日本市場でのAIツール総合ランキング。評価・利用者数・収益データに基づく人気順。毎週更新。',
  alternates: { canonical: 'https://jpailist.com/ranking' },
};

export default function RankingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
