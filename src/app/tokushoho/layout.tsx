import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記',
  description: 'JPAIListの特定商取引法に基づく表記。販売業者・返品条件等。',
  alternates: { canonical: 'https://jpailist.com/tokushoho' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
