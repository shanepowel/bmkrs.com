import { createHmac } from "node:crypto";
import { isIP } from "node:net";

import { ACTION } from "./copy.mjs";
const MAX_BYTES = 12_000;
const EMAIL = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const json = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const failure = (status, error) => json(status, { error });
const clean = (value, max) => typeof value === "string" && value.length <= max ? value.trim() : "";
const unavailable = () => failure(503, "The form is temporarily unavailable. Please send your work by email.");

async function readBody(request) {
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return { tooLarge: true };
  const reader = request.body?.getReader();
  if (!reader) return {};
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let size = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return { tooLarge: true };
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    const data = JSON.parse(text + decoder.decode());
    return data && typeof data === "object" && !Array.isArray(data) ? { data } : {};
  } catch {
    return {};
  } finally {
    reader.releaseLock();
  }
}

function parse(data) {
  const name = clean(data.name, 100);
  const email = clean(data.email, 254).toLowerCase();
  const work = clean(data.work, 2048);
  const note = clean(data.note, 2000);
  const token = clean(data.token, 2048);
  const requestId = clean(data.requestId, 36);
  if (!name || !email || !work || !token || !UUID.test(requestId)) return null;
  if (!EMAIL.test(email) || email.split("@")[0].length > 64
    || email.split("@")[0].split(".").some((part) => !part)) return null;
  if (typeof data.note !== "string" || data.note.length > 2000) return null;
  if (/[\u0000-\u001f\u007f]/.test(name) || typeof data.website !== "string" || data.website.length) return null;
  try {
    const url = new URL(work);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname || url.username || url.password) return null;
    return { name, email, work: url.href, note, token, requestId };
  } catch {
    return null;
  }
}

/**
 * @param {Request} request
 * @param {{
 *  origin: string, hostname: string, key: string,
 *  verify: (token: string, ip: string) => Promise<{success?: boolean, hostname?: string, action?: string}>,
 *  reserve: (ipKey: string, emailKey: string, submissionKey: string) => Promise<boolean>,
 *  sendReview: (submission: NonNullable<ReturnType<typeof parse>>, key: string) => Promise<boolean>,
 *  sendReceipt: (email: string, key: string) => Promise<boolean>
 * } | null} config
 */
export async function handleCareerSubmission(request, config) {
  if (!config) return unavailable();
  if (request.headers.get("origin") !== config.origin) return failure(403, "Please use the bmkrs careers form.");
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return failure(415, "Please use the bmkrs careers form.");
  }
  const ip = request.headers.get("x-vercel-forwarded-for");
  if (!ip || !isIP(ip)) return unavailable();

  const body = await readBody(request);
  if (body.tooLarge) return failure(413, "Your submission is too large. Please send a link and a short note.");
  const entry = body.data && parse(body.data);
  if (!entry) return failure(400, "Please check your name, email and work link, then try again.");

  const hash = (value) => createHmac("sha256", config.key).update(value).digest("hex");
  let verified;
  try {
    verified = await config.verify(entry.token, ip);
  } catch {
    return unavailable();
  }
  if (!verified.success || verified.hostname !== config.hostname || verified.action !== ACTION) {
    return failure(403, "Verification didn’t complete. Please try again, or send your work by email.");
  }

  const sendKey = hash(JSON.stringify([entry.requestId, entry.email, entry.name, entry.work, entry.note]));
  try {
    if (!await config.reserve(hash("ip:" + ip), hash("email:" + entry.email), sendKey)) {
      return failure(429, "Too many recent submissions. Please try again later or send your work by email.");
    }
    if (!await config.sendReview(entry, "career-review-" + sendKey)) return unavailable();
  } catch {
    return unavailable();
  }

  let receiptAccepted = false;
  try {
    receiptAccepted = await config.sendReceipt(entry.email, "career-receipt-" + sendKey);
  } catch {
    // The studio copy has already been accepted. Do not ask the applicant to resubmit.
  }
  return json(200, { accepted: true, receiptAccepted });
}
