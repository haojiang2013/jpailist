import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AIツールを掲載',
  description: 'あなたのAIツールをJPAIListに掲載しませんか？審査後2営業日以内に反映。初回掲載無料。',
  alternates: { canonical: 'https://jpailist.com/submit' },
};

export default function SubmitLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
