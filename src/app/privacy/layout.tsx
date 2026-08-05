import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: 'JPAIListのプライバシーポリシー。個人情報の取扱いについて。',
  alternates: { canonical: 'https://jpailist.com/privacy' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
