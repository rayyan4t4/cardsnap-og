'use client';

import { useMemo, useState } from 'react';

const THEMES = [
  { id: 'midnight', name: 'Midnight', css: 'linear-gradient(135deg,#0f2027,#2c5364)' },
  { id: 'sunset', name: 'Sunset', css: 'linear-gradient(135deg,#ff9966,#ff5e62)' },
  { id: 'forest', name: 'Forest', css: 'linear-gradient(135deg,#134e5e,#71b280)' },
  { id: 'royal', name: 'Royal', css: 'linear-gradient(135deg,#41295a,#2f0743)' },
  { id: 'crimson', name: 'Crimson', css: 'linear-gradient(135deg,#870000,#190a05)' },
  { id: 'mono', name: 'Mono', css: '#111111' },
];

const TEMPLATES = [
  { id: 'left', name: 'Left aligned' },
  { id: 'center', name: 'Centered' },
  { id: 'minimal', name: 'Minimal (title only)' },
];

export default function Home() {
  const [title, setTitle] = useState('How I shipped my first API in a weekend');
  const [subtitle, setSubtitle] = useState('A practical walkthrough — no fluff, just the steps that worked.');
  const [site, setSite] = useState('myblog.dev');
  const [theme, setTheme] = useState('midnight');
  const [template, setTemplate] = useState('left');
  const [toast, setToast] = useState('');

  const SITE_URL = 'https://cardsnap-og-rayyan4t4s-projects.vercel.app';
  const origin = typeof window !== 'undefined' ? window.location.origin : SITE_URL;
  const params = useMemo(() => {
    const p = new URLSearchParams();
    p.set('title', title || 'Your Page Title');
    if (subtitle) p.set('subtitle', subtitle);
    if (site) p.set('site', site);
    p.set('theme', theme);
    p.set('template', template);
    return p.toString();
  }, [title, subtitle, site, theme, template]);

  const imgUrl = `${origin}/api/og?${params}`;

  const metaSnippet = `<meta property="og:image" content="${imgUrl}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="${imgUrl}" />`;

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast('Copy failed — select and copy manually');
    }
  }

  return (
    <main>
      <header className="hero wrap">
        <div className="logo">CardSnap</div>
        <h1>The URL <span className="grad">is the image.</span></h1>
        <p>Free dynamic Open Graph images for developers and bloggers. No signup, no design tool, no uploads — put one link in your meta tags and every page gets a sharp 1200×630 share card, rendered on the fly.</p>
      </header>

      <section className="wrap" aria-label="What CardSnap does">
        <div className="summary">
          <p><strong>What CardSnap does:</strong> CardSnap is a free API that turns a URL into an Open Graph (OG) share image. Send a title — plus an optional subtitle, site label, theme and layout — as query parameters to <code>/api/og</code>, and it returns a 1200×630 PNG rendered on the fly. Paste that URL into your page&rsquo;s <code>og:image</code> meta tag and every share on X, Facebook, LinkedIn, WhatsApp, Slack or Discord shows a sharp, branded card. No signup, no API key, no design tool, no image uploads.</p>
        </div>
      </section>

      <section className="wrap">
        <div className="panel">
          <div className="grid">
            <div>
              <label htmlFor="title">Title</label>
              <input id="title" type="text" value={title} maxLength={110} onChange={(e) => setTitle(e.target.value)} placeholder="Your page title" />
              <label htmlFor="subtitle">Subtitle (optional)</label>
              <textarea id="subtitle" value={subtitle} maxLength={160} onChange={(e) => setSubtitle(e.target.value)} placeholder="A one-line description" />
              <label htmlFor="site">Site / brand label</label>
              <input id="site" type="text" value={site} maxLength={40} onChange={(e) => setSite(e.target.value)} placeholder="example.com" />
              <label>Theme</label>
              <div className="swatches">
                {THEMES.map((t) => (
                  <div key={t.id} title={t.name} className={`swatch ${theme === t.id ? 'on' : ''}`} style={{ background: t.css }} onClick={() => setTheme(t.id)} />
                ))}
              </div>
              <label htmlFor="template">Layout</label>
              <select id="template" value={template} onChange={(e) => setTemplate(e.target.value)}>
                {TEMPLATES.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="previewbox">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgUrl} alt="Live preview of your OG image" width={1200} height={630} />
              </div>
              <div className="urlbar">{imgUrl}</div>
              <div className="btns">
                <button onClick={() => copyText(imgUrl, 'Image URL copied')}>Copy image URL</button>
                <button className="secondary" onClick={() => copyText(metaSnippet, 'Meta tags copied')}>Copy meta tags</button>
                <a href={imgUrl} download="og-image.png" style={{ textDecoration: 'none' }}>
                  <button className="secondary" type="button">Download PNG</button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="cards3">
          <div className="mini">
            <h2>1. Build the URL</h2>
            <p>Add your title as a query parameter. Themes and layouts are parameters too — that is the whole API.</p>
          </div>
          <div className="mini">
            <h2>2. Paste it in og:image</h2>
            <p>One meta tag per page, or generate it from your blog engine, CMS or static-site template automatically.</p>
          </div>
          <div className="mini">
            <h2>3. Every share looks sharp</h2>
            <p>X, LinkedIn, Facebook, WhatsApp, Slack and Discord all render the same crisp 1200×630 card. Cached at the edge, so it loads fast.</p>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>API documentation</h2>
        <p className="muted">One endpoint. No key, no signup. Responses are PNG images with CDN cache headers.</p>
        <pre>{`GET ${origin}/api/og?title=Hello%20World&subtitle=My%20first%20card&site=example.com&theme=sunset&template=left`}</pre>
        <table>
          <thead>
            <tr><th>Parameter</th><th>Required</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td><code>title</code></td><td>No (has default)</td><td>Up to 110 characters; auto-shrinks for long titles</td></tr>
            <tr><td><code>subtitle</code></td><td>No</td><td>Up to 160 characters; hidden on the minimal layout</td></tr>
            <tr><td><code>site</code></td><td>No</td><td>Brand label shown in the top chip</td></tr>
            <tr><td><code>theme</code></td><td>No</td><td><code>midnight</code> · <code>sunset</code> · <code>forest</code> · <code>royal</code> · <code>crimson</code> · <code>mono</code></td></tr>
            <tr><td><code>template</code></td><td>No</td><td><code>left</code> · <code>center</code> · <code>minimal</code></td></tr>
          </tbody>
        </table>
        <h3 style={{ marginTop: 18 }}>Use it in Next.js</h3>
        <pre>{`export const metadata = {
  openGraph: {
    images: [\`${origin}/api/og?title=\${encodeURIComponent(title)}\`],
  },
};`}</pre>
        <h3 style={{ marginTop: 18 }}>Use it in plain HTML</h3>
        <pre>{metaSnippet}</pre>
      </section>

      <section className="wrap">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          <h3>What is an OG image?</h3>
          <p>An OG (Open Graph) image is the preview picture social platforms show when a link is shared. A page sets it with the <code>og:image</code> meta tag. The standard size is 1200×630 pixels, and X, Facebook, LinkedIn, WhatsApp, Slack and Discord all use it for link previews.</p>
          <h3>How do I generate an Open Graph image with an API?</h3>
          <p>Call <code>GET {SITE_URL}/api/og</code> with your text as query parameters — for example <code>?title=Hello%20World&amp;theme=sunset</code> — and the API returns a rendered 1200×630 PNG. Put that URL in your <code>og:image</code> and <code>twitter:image</code> meta tags. There is nothing to install and no image file to host.</p>
          <h3>Is CardSnap free?</h3>
          <p>Yes. CardSnap is completely free: no signup, no account and no API key. You can also use the playground on this page to preview a card, copy the image URL, copy ready-made meta tags, or download the PNG.</p>
          <h3>What parameters does the API accept?</h3>
          <p>Five optional parameters: <code>title</code> (up to 110 characters), <code>subtitle</code> (up to 160 characters), <code>site</code> (a brand label, up to 40 characters), <code>theme</code> (midnight, sunset, forest, royal, crimson or mono) and <code>template</code> (left, center or minimal). Unknown values fall back to the defaults.</p>
          <h3>What image size and format does the API return?</h3>
          <p>Every response is a 1200×630 PNG — the recommended Open Graph size — served with CDN cache headers (<code>Cache-Control: public, max-age=3600, s-maxage=86400</code>), so repeat requests are fast.</p>
          <h3>Can I use CardSnap images on my own website or blog?</h3>
          <p>Yes — that is exactly what it is for. Generate the URL from your page title in your CMS, blog engine or static-site template, and every page gets its own share card automatically. CardSnap uses its own API for the og:image of this very page.</p>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What is an OG image?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'An OG (Open Graph) image is the preview picture social platforms show when a link is shared. A page sets it with the og:image meta tag. The standard size is 1200×630 pixels, and X, Facebook, LinkedIn, WhatsApp, Slack and Discord all use it for link previews.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How do I generate an Open Graph image with an API?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: `Call GET ${SITE_URL}/api/og with your text as query parameters — for example ?title=Hello%20World&theme=sunset — and the API returns a rendered 1200×630 PNG. Put that URL in your og:image and twitter:image meta tags. There is nothing to install and no image file to host.`,
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Is CardSnap free?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. CardSnap is completely free: no signup, no account and no API key. You can also use the playground on the homepage to preview a card, copy the image URL, copy ready-made meta tags, or download the PNG.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What parameters does the API accept?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Five optional parameters: title (up to 110 characters), subtitle (up to 160 characters), site (a brand label, up to 40 characters), theme (midnight, sunset, forest, royal, crimson or mono) and template (left, center or minimal). Unknown values fall back to the defaults.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What image size and format does the API return?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Every response is a 1200×630 PNG — the recommended Open Graph size — served with CDN cache headers (Cache-Control: public, max-age=3600, s-maxage=86400), so repeat requests are fast.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I use CardSnap images on my own website or blog?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes — that is exactly what it is for. Generate the URL from your page title in your CMS, blog engine or static-site template, and every page gets its own share card automatically. CardSnap uses its own API for the og:image of its homepage.',
                  },
                },
              ],
            }),
          }}
        />
      </section>

      <footer className="wrap">
        CardSnap — free dynamic OG images. Built for the open web: if a page has a title, it deserves a share card.
      </footer>

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </main>
  );
}
