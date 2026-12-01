# CardSnap — Free Dynamic OG Image API

**Live:** https://cardsnap-og-rayyan4t4s-projects.vercel.app

CardSnap turns a URL into a social-share image. Put one URL in your `og:image`
meta tag and the API returns a 1200×630 PNG share card rendered on the fly —
no signup, no API key, no design tool, no image uploads.

## API

```
GET https://cardsnap-og-rayyan4t4s-projects.vercel.app/api/og?title=Hello%20World&subtitle=My%20first%20card&site=example.com&theme=sunset&template=left
```

| Parameter  | Required | Notes |
|------------|----------|-------|
| `title`    | No (has default) | Up to 110 characters; auto-shrinks for long titles |
| `subtitle` | No | Up to 160 characters; hidden on the minimal layout |
| `site`     | No | Brand label shown in the top chip (up to 40 characters) |
| `theme`    | No | `midnight` · `sunset` · `forest` · `royal` · `crimson` · `mono` |
| `template` | No | `left` · `center` · `minimal` |

Responses are PNG images (1200×630) with CDN cache headers
(`Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`).

### Use it in plain HTML

```html
<meta property="og:image" content="https://cardsnap-og-rayyan4t4s-projects.vercel.app/api/og?title=Hello%20World" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://cardsnap-og-rayyan4t4s-projects.vercel.app/api/og?title=Hello%20World" />
```

### Use it in Next.js

```js
export const metadata = {
  openGraph: {
    images: [`https://cardsnap-og-rayyan4t4s-projects.vercel.app/api/og?title=${encodeURIComponent(title)}`],
  },
};
```

The homepage includes a playground (live preview, themes and layouts,
copy image URL / copy meta tags / download PNG), full API docs, an FAQ,
`robots.txt`, `sitemap.xml`, a web manifest, and an
[`llms.txt`](https://cardsnap-og-rayyan4t4s-projects.vercel.app/llms.txt)
describing the API for AI crawlers. CardSnap uses its own API for its own
`og:image`.

## Run locally

```bash
npm install
npm run dev    # http://localhost:3000
npm run build && npm start
```

## Stack

Next.js 15 (App Router) + React 19, `next/og` (`ImageResponse`, edge runtime)
for rendering. No database, no auth, no external APIs.
