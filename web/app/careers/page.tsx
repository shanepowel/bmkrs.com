import { notFound } from 'next/navigation';
import { getBmkMetadata, getBmkPage } from '../../lib/content/bmk-pages';
import { BmkPage } from '../../client/src/components/bmk/bmk-page';
import { careersSubmissionEnvironment } from '../../lib/careers/config';
import { FALLBACK_LINK } from '../../lib/careers/copy.mjs';

export const revalidate = 60;

export function generateMetadata() {
  return getBmkMetadata('careers');
}

export default async function Page() {
  const page = await getBmkPage('careers');
  if (!page) notFound();
  const action = careersSubmissionEnvironment()
    ? { href: '/careers/submit', label: 'Send your work' }
    : { href: FALLBACK_LINK, label: 'Email us your work' };
  return <BmkPage page={{ ...page, hero: { ...page.hero, primaryCta: action } }} closingAction={action} />;
}
