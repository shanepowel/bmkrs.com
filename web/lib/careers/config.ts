/** A complete, explicit environment is required; preview and production default to off. */
export function careersSubmissionEnvironment() {
  const siteKey = process.env.NEXT_PUBLIC_CAREERS_TURNSTILE_SITE_KEY?.trim();
  const turnstileSecret = process.env.CAREERS_TURNSTILE_SECRET_KEY?.trim();
  const rateSecret = process.env.CAREERS_RATE_LIMIT_SECRET?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CAREERS_FROM_EMAIL?.trim();
  const reviewInbox = process.env.CAREERS_REVIEW_INBOX?.trim();
  const siteOrigin = process.env.CAREERS_SITE_ORIGIN?.trim();

  if (process.env.BMKRS_CAREERS_SUBMISSIONS_ENABLED !== "true"
    || !siteKey || !turnstileSecret || !rateSecret || rateSecret.length < 32
    || !resendApiKey || !from || !reviewInbox || !siteOrigin || !process.env.DATABASE_URL?.trim()
    || !/^[A-Z0-9._%+-]+@bmkrs\.com$/i.test(from)
    || !/^[A-Z0-9._%+-]+@bmkrs\.com$/i.test(reviewInbox)) return null;

  try {
    const site = new URL(siteOrigin);
    if (site.protocol !== "https:" || site.origin !== siteOrigin) return null;
    return { siteKey, turnstileSecret, rateSecret, resendApiKey, from, reviewInbox, site };
  } catch {
    return null;
  }
}
