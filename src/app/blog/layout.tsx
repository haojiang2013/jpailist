import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AIツール比較・使い方ガイド | ブログ',
  description: 'AIツールの比較記事・使い方ガイド・最新ニュース。あなたに最適なAIツール選びをサポート。',
  alternates: { canonical: 'https://jpailist.com/blog' },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
