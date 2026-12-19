import { NextResponse } from 'next/server';
import { getInsights } from '../../lib/content/insights';

const SITE = 'https://www.bmkrs.com';

/** A plain-text map of the site for AI assistants and AI search (llms.txt convention). */
export async function GET() {
  let articles = '';
  try {
    const items = await getInsights();
    articles = items
      .filter((a) => a.slug)
      .map((a) => {
        const desc = (a.content as { description?: string })?.description;
        return `- [${a.title}](${SITE}/insights/${a.slug})${desc ? `: ${desc}` : ''}`;
      })
      .join('\n');
  } catch {
    articles = '';
  }

  const body = `# bmkrs

> bmkrs is a small, senior UK studio. We design and build digital products, then implement AI in them properly: readiness checked first, governed from day one with explainability, audit trails and approval gates, and costed so it pays its way (AI tokenomics). We also run EmberNest for governed AI-assisted software delivery.

## Digital products and services

- [What we do](${SITE}/services): Sprint, Build and Crew engagements.
- [Sprint](${SITE}/services/sprint): two weeks from idea to a working prototype and a costed plan.
- [Build](${SITE}/services/build): the first real version, live in 6 to 12 weeks.
- [Crew](${SITE}/services/crew): a senior team on a monthly rhythm.
- [Digital products](${SITE}/services/products): apps, portals and marketplaces, designed and built by a senior team.
- [Websites and platforms](${SITE}/services/websites): fast sites and platforms your team can run themselves.
- [Brand](${SITE}/services/brand)
- [Growth](${SITE}/services/growth)
- [Delivery](${SITE}/services/delivery)

## AI implementation, governance and costs

- [AI and automation](${SITE}/ai): readiness checks, AI features and agents implemented into live products with monitoring and guardrails.
- [AI tokenomics](${SITE}/ai/tokenomics): what AI tokenomics is, the six levers we use to cut AI token costs, a worked cost per outcome example, and our two-week token audit.
- [EmberNest](${SITE}/ai/embernest): governed AI-assisted software delivery, keeping AI coding spend on the work that matters.

## Guides

${articles}

## Company

- [What we've made](${SITE}/our-work): EmberNest, Landbank Finance, Lazelo, Viralyz, FreelanceNearMe and OneScope, plus client work.
- [Landbank Finance](${SITE}/our-work/landbank-finance): UK property development appraisal, site constraint screening and funding packs.
- [Lazelo](${SITE}/our-work/lazelo): daily lookalike domain alerts and UK cyber posture monitoring.
- [Viralyz](${SITE}/our-work/viralyz): on-brand Meta and TikTok ad creative with pre-flight placement QA.
- [Podcast Studio London](${SITE}/our-work/podcast-studio-london): client work, booking journey and showcase.
- [Kaizen Ed](${SITE}/our-work/kaizened): client work, brand, copy and website.
- [The Bench](${SITE}/bench): our vetted partner network for hiring senior specialists or applying to join (portal at https://app.bmkrs.com).
- [Careers](${SITE}/careers)
- [About](${SITE}/about)
- [How we work](${SITE}/how-we-work)
- [Press and brand kit](${SITE}/press)
- [Contact](${SITE}/contact): hello@bmkrs.com
`;

  return new NextResponse(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
