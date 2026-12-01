import './globals.css';

const SITE_URL = 'https://cardsnap-og-rayyan4t4s-projects.vercel.app';
const base = process.env.NEXT_PUBLIC_BASE_URL || SITE_URL;

const DESCRIPTION =
  'CardSnap is a free dynamic Open Graph (OG) image API. Put one URL in your og:image meta tag and it returns a 1200×630 PNG share card rendered on the fly — no signup, no API key, no design tool.';

const ogUrl = `${base}/api/og?title=${encodeURIComponent('CardSnap — the URL is the image')}&subtitle=${encodeURIComponent('Free dynamic Open Graph images. No signup, no design tool — just a link.')}&site=CardSnap&theme=midnight`;

export const metadata = {
  metadataBase: new URL(base),
  title: {
    default: 'CardSnap — Free Dynamic OG Image API',
    template: '%s | CardSnap',
  },
  description: DESCRIPTION,
  keywords: [
    'og image generator',
    'open graph image api',
    'dynamic og image',
    'free og image generator',
    'og image api',
    'social share image generator',
    'twitter card generator',
    'meta tag image',
    'og:image',
    '1200x630 png generator',
  ],
  authors: [{ name: 'CardSnap' }],
  creator: 'CardSnap',
  publisher: 'CardSnap',
  applicationName: 'CardSnap',
  category: 'Developer Tools',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-touch-icon',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'CardSnap',
    locale: 'en_US',
    title: 'CardSnap — Free Dynamic OG Image API',
    description: 'The URL is the image. Free dynamic Open Graph images for developers and bloggers.',
    images: [{ url: ogUrl, width: 1200, height: 630, alt: 'CardSnap — the URL is the image' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CardSnap — Free Dynamic OG Image API',
    description: 'The URL is the image. Free dynamic Open Graph images for developers and bloggers.',
    images: [{ url: ogUrl, alt: 'CardSnap — the URL is the image' }],
  },
};

export const viewport = {
  themeColor: '#0b1220',
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CardSnap',
    url: SITE_URL,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    description: DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList:
      'Dynamic OG image generation from a URL, 1200×630 PNG output, 6 themes, 3 layouts, no signup or API key, CDN-cached responses',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CardSnap',
    url: SITE_URL,
    description: DESCRIPTION,
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
