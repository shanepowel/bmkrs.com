import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getInsightBySlug } from '../../../lib/content/insights';

/**
 * The card LinkedIn, Slack and X show when an article is shared: the title, its
 * topic and date on the bmkrs navy, so each article is recognisable in a feed
 * instead of every link showing the same generic image.
 */
export const runtime = 'nodejs';
export const revalidate = 3600;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'bmkrs insight';

const NAVY = '#181F4F';
const CORAL = '#F85C70';

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const [article, display, mono] = await Promise.all([
    getInsightBySlug(slug),
    readFile(join(process.cwd(), 'assets/og/archivo-latin-800-normal.woff')),
    readFile(join(process.cwd(), 'assets/og/ibm-plex-mono-latin-500-normal.woff')),
  ]);

  const title = article?.title ?? 'Notes from the studio';
  const content = (article?.content ?? {}) as { type?: string; date?: string; readTime?: string };
  const date = content.date
    ? new Date(content.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;
  const meta = ['Insights', date, content.readTime].filter(Boolean).join('  ·  ');
  // Long titles step down a size so they never run past three lines.
  const titleSize = title.length > 80 ? 54 : title.length > 52 ? 64 : 74;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: NAVY,
          backgroundImage:
            'radial-gradient(circle at 88% 8%, rgba(248,92,112,0.34) 0%, rgba(24,31,79,0) 46%), radial-gradient(circle at 4% 100%, rgba(139,63,160,0.38) 0%, rgba(24,31,79,0) 50%)',
          color: 'white',
          fontFamily: 'Archivo',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 44, letterSpacing: -1 }}>
            bmkrs<span style={{ color: CORAL }}>.</span>
          </div>
          {content.type && (
            <div
              style={{
                display: 'flex',
                fontFamily: 'Plex Mono',
                fontSize: 22,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'white',
                backgroundColor: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.22)',
                padding: '10px 18px',
              }}
            >
              {content.type}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', width: 96, height: 6, backgroundColor: CORAL, marginBottom: 32 }} />
          <div style={{ display: 'flex', fontSize: titleSize, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
        </div>

        <div
          style={{
            display: 'flex',
            fontFamily: 'Plex Mono',
            fontSize: 22,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.62)',
          }}
        >
          {meta}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Archivo', data: display, weight: 800, style: 'normal' },
        { name: 'Plex Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  );
}
