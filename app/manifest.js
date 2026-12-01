const SITE_URL = 'https://cardsnap-og-rayyan4t4s-projects.vercel.app';

export default function manifest() {
  return {
    name: 'CardSnap — Free Dynamic OG Image API',
    short_name: 'CardSnap',
    description:
      'Turn a URL into a social-share image. Free dynamic Open Graph image API — no signup, no design tool, just a link that returns a 1200×630 PNG.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b1220',
    theme_color: '#0b1220',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/apple-touch-icon', sizes: '180x180', type: 'image/png', purpose: 'any' },
    ],
  };
}
