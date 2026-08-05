import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'JPAIList | 日本最大級のAIツール検索・比較サイト',
    template: '%s | JPAIList',
  },
  description: '日本最大級のAIツールナビゲーション。300以上のツールを日本製・海外別に紹介。カテゴリ・料金・日本語対応度で絞り込み可能。AIチャット・文字起こし・画像生成・動画編集・プログラミング支援など全カテゴリを網羅。',
  keywords: 'AIツール,AIナビ,AIツールナビ,人工知能,AIチャット,文字起こし,画像生成,日本製AI,AI比較,AI検索,AIランキング,AIまとめ',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'JPAIList',
    title: 'JPAIList | 日本最大級のAIツール検索・比較サイト',
    description: '300以上のAIツールを日本製・海外別に紹介。カテゴリ・料金・日本語対応度で絞り込み可能。',
    images: [{ url: 'https://jpailist.com/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPAIList | AIツール検索・比較',
    description: '日本最大級のAIツール検索・比較サイト',
    images: ['https://jpailist.com/og-image.png'],
  },
  alternates: {
    canonical: 'https://jpailist.com',
  },
  other: {
    'format-detection': 'telephone=no',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" data-theme="light">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800&display=swap" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var t = localStorage.getItem('jpailist-theme');
                  if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EMJDXV1JNY"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-EMJDXV1JNY');
          // Track search events
          document.addEventListener('ainavi-search', function(e) {
            gtag('event', 'search', { search_term: e.detail });
          });
          // Track tool clicks
          document.addEventListener('click', function(e) {
            var a = e.target.closest('a[href^=\"/tool/\"]');
            if (a) gtag('event', 'tool_click', { tool_url: a.getAttribute('href') });
            var ext = e.target.closest('a[target=\"_blank\"]');
            if (ext && ext.href.includes('://')) gtag('event', 'outbound_click', { url: ext.href });
          });
        `}} />
      </head>
      <body>
        {/* Bing Webmaster verification — replace with your code after registration */}
        {/* Go to bing.com/webmasters → Add site → Copy meta tag content */}
        <meta name="msvalidate.01" content="YOUR_BING_VERIFICATION_CODE" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://jpailist.com#organization',
                  name: 'JPAIList',
                  url: 'https://jpailist.com',
                  description: '日本最大級のAIツール検索・比較サイト',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://jpailist.com#website',
                  url: 'https://jpailist.com',
                  name: 'JPAIList',
                  inLanguage: 'ja',
                  publisher: { '@id': 'https://jpailist.com#organization' },
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: 'https://jpailist.com/?search={search_term_string}',
                    'query-input': 'required name=search_term_string',
                  },
                },
                {
                  '@type': 'CollectionPage',
                  '@id': 'https://jpailist.com#webpage',
                  url: 'https://jpailist.com',
                  name: 'JPAIList',
                  isPartOf: { '@id': 'https://jpailist.com#website' },
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
