import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  serverExternalPackages: ['isomorphic-dompurify', 'pdfkit'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      // One canonical host: send every bmkrs.co.uk address to the same page on www.bmkrs.com,
      // so Google never sees two copies of the site.
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: '(?:www\\.)?bmkrs\\.co\\.uk' }],
        destination: 'https://www.bmkrs.com/:path*',
        permanent: true,
      },
      r('/ai-governance', '/ai/embernest'),
      r('/ai-implementation', '/ai'),
      r('/structured-delivery', '/services/delivery'),
      r('/capability', '/services'),
      r('/coaching', '/services'),
      r('/org-design', '/services'),
      r('/transformation', '/services/products'),
      r('/engagements', '/services'),
      r('/engagements/:slug*', '/services'),
      r('/sectors/technology', '/for/scale-ups'),
      r('/sectors/:slug*', '/for/ctos'),
      r('/for-cios', '/for/ctos'),
      r('/for-delivery-directors', '/for/ctos'),
      r('/for-digital-leads', '/for/ctos'),
      r('/teams', '/services/delivery'),
      r('/amp-store', '/our-work'),
      r('/what-we-believe', '/about'),
      r('/about/team', '/about'),
      r('/about/methodology', '/how-we-work'),
      // URLs from the previous bmkrs.com site, so indexed pages and links keep working after go-live.
      r('/motion', '/services'),
      r('/network', '/about'),
      r('/work', '/our-work'),
      // Case studies that now have their own page go straight to it.
      r('/work/:slug(viralyz|kaizened|podcast-studio-london)', '/our-work/:slug'),
      r('/work/:slug(freelance-near-me|three18-media|data-deep-clean)', '/our-work'),
      r('/work/:slug*', '/our-work'),
      // Track record now lives on the Work page.
      r('/case-studies', '/our-work'),
      r('/journal', '/insights'),
      r('/journal/feed.xml', '/insights'),
      r('/journal/category/:slug*', '/insights'),
      r('/journal/:slug/:rest+', '/insights/:slug'),
      r('/journal/:slug', '/insights/:slug'),
      r('/legal/privacy', '/privacy'),
      r('/legal/terms', '/terms'),
      r('/legal/cookies', '/privacy'),
      r('/legal', '/privacy'),
      // URLs from the earlier WordPress site that Google still has on file.
      r('/about-us', '/about'),
      r('/privacy-policy', '/privacy'),
      r('/ai-integration-consulting', '/ai'),
      r('/expertise', '/services'),
      r('/industries-served', '/services'),
      r('/portfolio-project-:slug', '/our-work'),
      // Leftovers from the app that used to run on bmkrs.co.uk (Search Console 404 / soft 404).
      r('/feed', '/insights'),
      r('/discover', '/our-work'),
      r('/bookmarklet', '/'),
      // Files and folders from the old static site (archive/legacy-public-site).
      r('/index.html', '/'),
      r('/index.php', '/'),
      r('/blog', '/insights'),
      r('/blog/:path*', '/insights'),
      r('/dashboard', '/'),
      r('/dashboard/:path*', '/'),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
        ],
      },
      {
        // Brand source files are for people, not search results.
        source: '/brand/:file*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  turbopack: {
    resolveAlias: {
      '@/*': ['./client/src/*'],
      '@assets/*': ['./client/src/assets/*'],
      '@shared/*': ['./shared/*'],
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'client/src'),
      '@assets': path.resolve(__dirname, 'client/src/assets'),
      '@shared': path.resolve(__dirname, 'shared'),
    };
    return config;
  },
};

export default nextConfig;
