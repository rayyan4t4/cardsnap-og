import { ImageResponse } from 'next/og';

export const runtime = 'edge';

const THEMES = {
  midnight: { bg: 'linear-gradient(135deg, #0f2027 0%, #203a43 55%, #2c5364 100%)', fg: '#ffffff', sub: '#b8d4e3', accent: '#38bdf8', chip: 'rgba(56,189,248,0.16)' },
  sunset: { bg: 'linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)', fg: '#ffffff', sub: '#ffe3d3', accent: '#fff7ed', chip: 'rgba(255,255,255,0.18)' },
  forest: { bg: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)', fg: '#ffffff', sub: '#d9ecdd', accent: '#bbf7d0', chip: 'rgba(255,255,255,0.15)' },
  royal: { bg: 'linear-gradient(135deg, #41295a 0%, #2f0743 100%)', fg: '#ffffff', sub: '#d8c9ec', accent: '#c084fc', chip: 'rgba(192,132,252,0.18)' },
  crimson: { bg: 'linear-gradient(135deg, #870000 0%, #190a05 100%)', fg: '#ffffff', sub: '#f3c1c1', accent: '#f87171', chip: 'rgba(248,113,113,0.18)' },
  mono: { bg: '#111111', fg: '#ffffff', sub: '#a3a3a3', accent: '#ffffff', chip: 'rgba(255,255,255,0.12)' },
};

function clamp(text, max) {
  if (!text) return '';
  const t = String(text).trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = clamp(searchParams.get('title'), 110) || 'Your Page Title';
  const subtitle = clamp(searchParams.get('subtitle'), 160);
  const site = clamp(searchParams.get('site'), 40);
  const themeKey = (searchParams.get('theme') || 'midnight').toLowerCase();
  const theme = THEMES[themeKey] || THEMES.midnight;
  const template = (searchParams.get('template') || 'left').toLowerCase();

  const titleSize = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
  const align = template === 'center' ? 'center' : 'flex-start';
  const textAlign = template === 'center' ? 'center' : 'left';

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: theme.bg,
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: template === 'center' ? 'center' : 'flex-start' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: theme.chip,
              color: theme.accent,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '2px',
              padding: '10px 22px',
              borderRadius: '999px',
              textTransform: 'uppercase',
            }}
          >
            {site || 'CardSnap'}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: align, gap: '24px' }}>
          <div
            style={{
              color: theme.fg,
              fontSize: titleSize,
              fontWeight: 800,
              lineHeight: 1.12,
              textAlign,
              maxWidth: '1000px',
            }}
          >
            {title}
          </div>
          {subtitle && template !== 'minimal' ? (
            <div style={{ color: theme.sub, fontSize: 32, lineHeight: 1.35, textAlign, maxWidth: '920px' }}>
              {subtitle}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: template === 'center' ? 'center' : 'flex-start',
            gap: '14px',
            color: theme.sub,
            fontSize: 22,
          }}
        >
          <div style={{ width: '34px', height: '6px', borderRadius: '3px', background: theme.accent, display: 'flex' }} />
          <div style={{ display: 'flex' }}>Generated with CardSnap · free OG image API</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
      },
    }
  );
}
