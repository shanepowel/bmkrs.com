import { sql } from "drizzle-orm";
import { Resend } from "resend";
import { getDb } from "../../../../lib/db";
import { INTAKE_EMAIL, RECEIPT_SUBJECT, RECEIPT_TEXT } from "../../../../lib/careers/copy.mjs";
import { handleCareerSubmission } from "../../../../lib/careers/submission.mjs";
import { careersSubmissionEnvironment } from "../../../../lib/careers/config";

export const runtime = "nodejs";
export const maxDuration = 30;
export const dynamic = "force-dynamic";

export function POST(request: Request) {
  const env = careersSubmissionEnvironment();
  if (!env) return handleCareerSubmission(request, null);

  const resend = new Resend(env.resendApiKey);
  return handleCareerSubmission(request, {
    origin: env.site.origin,
    hostname: env.site.hostname,
    key: env.rateSecret,
    async verify(token, ip) {
      const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: env.turnstileSecret, response: token, remoteip: ip }),
        signal: AbortSignal.timeout(7000),
        cache: "no-store",
      });
      if (!verification.ok) throw new Error("Verification unavailable");
      return verification.json();
    },
    async reserve(ipKey, emailKey, submissionKey) {
      const result = await getDb().execute(sql`select careers_reserve_submission(${ipKey}, ${emailKey}, ${submissionKey}) as allowed`);
      return result.rows[0]?.allowed === true;
    },
    async sendReview(entry, idempotencyKey) {
      const { data, error } = await resend.emails.send({
        from: env.from,
        to: env.reviewInbox,
        replyTo: entry.email,
        subject: "Website careers submission",
        text: [
          "Name: " + entry.name,
          "Email: " + entry.email,
          "Work link: " + entry.work,
          "",
          entry.note || "(No note supplied)",
          "",
          "Only open links you trust.",
        ].join("\n"),
      }, { idempotencyKey });
      return !error && Boolean(data?.id);
    },
    async sendReceipt(email, idempotencyKey) {
      const { data, error } = await resend.emails.send({
        from: env.from,
        to: email,
        replyTo: INTAKE_EMAIL,
        subject: RECEIPT_SUBJECT,
        text: RECEIPT_TEXT,
      }, { idempotencyKey });
      return !error && Boolean(data?.id);
    },
  });
}
