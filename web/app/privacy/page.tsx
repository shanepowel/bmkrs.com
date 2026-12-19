import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | bmkrs',
  description: 'How bmkrs collects, uses and protects personal data under UK GDPR: enquiry and newsletter forms, analytics cookies set only with consent, and your rights.',
  openGraph: {
    title: 'Privacy Policy | bmkrs',
    description: 'How bmkrs collects, uses and protects personal data under UK GDPR: enquiry and newsletter forms, analytics cookies set only with consent, and your rights.',
    url: 'https://www.bmkrs.com/privacy',
    siteName: 'bmkrs',
    type: 'website',
    locale: 'en_GB',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'bmkrs' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Privacy Policy | bmkrs',
    description: 'How bmkrs collects, uses and protects personal data under UK GDPR: enquiry and newsletter forms, analytics cookies set only with consent, and your rights.',
  },
  alternates: {
    canonical: 'https://www.bmkrs.com/privacy',
  },
};

import Privacy from '../../client/src/pages/privacy';

export default function Page() {
  return <Privacy />;
}
