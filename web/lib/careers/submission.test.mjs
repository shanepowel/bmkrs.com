import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTION, RECEIPT_TEXT } from "./copy.mjs";
import { handleCareerSubmission } from "./submission.mjs";

const origin = "https://www.bmkrs.com";
const headers = { "Content-Type": "application/json", "Origin": origin, "x-vercel-forwarded-for": "192.0.2.1" };
const valid = {
  name: "Example Person", email: "Example@EXAMPLE.com", work: "https://example.com/work",
  note: "I’m interested in product design.", token: "test-token", website: "",
  requestId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
};

function request(body = valid, overrides = headers) {
  return new Request(origin + "/api/careers/submit", {
    method: "POST", headers: overrides, body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function setup(extra = {}) {
  const calls = [];
  return { calls, config: {
    origin, hostname: "www.bmkrs.com", key: "unit-test-key",
    async verify(token, ip) { calls.push(["verify", token, ip]); return { success: true, action: ACTION, hostname: "www.bmkrs.com" }; },
    async reserve(ip, email, key) { calls.push(["reserve", ip, email, key]); return true; },
    async sendReview(entry, key) { calls.push(["review", entry, key]); return true; },
    async sendReceipt(email, key) { calls.push(["receipt", email, key]); return true; },
    ...extra,
  } };
}

test("disabled endpoint is unavailable and does not read inputs", async () => {
  const res = await handleCareerSubmission(request(), null);
  assert.equal(res.status, 503);
  assert.equal(res.headers.get("cache-control"), "no-store");
});

test("rejects a different origin and requests without a trusted client IP", async () => {
  const { config, calls } = setup();
  const originRes = await handleCareerSubmission(request(valid, { ...headers, "Origin": "https://example.com" }), config);
  const ipRes = await handleCareerSubmission(request(valid, { ...headers, "x-vercel-forwarded-for": "garbage" }), config);
  assert.equal(originRes.status, 403);
  assert.equal(ipRes.status, 503);
  assert.deepEqual(calls, []);
});

test("rejects malformed, oversized, bot-filled, and email injection inputs", async () => {
  const { config, calls } = setup();
  for (const input of ["malformed", { ...valid, website: "filled" }, { ...valid, email: "a@example.com,b@example.com" },
    { ...valid, email: "a@example.com\nb@example.com" }, { ...valid, work: "javascript:alert(1)" }, { ...valid, requestId: "uncontrolled" }]) {
    assert.equal((await handleCareerSubmission(request(input), config)).status, 400);
  }
  assert.equal((await handleCareerSubmission(request("a".repeat(13_000)), config)).status, 413);
  assert.deepEqual(calls, []);
});

test("checks both browser verification action and hostname before doing any work", async () => {
  for (const verification of [
    { success: true, action: "wrong", hostname: "www.bmkrs.com" },
    { success: true, action: ACTION, hostname: "unrelated.example" },
    { success: false, action: ACTION, hostname: "www.bmkrs.com" },
  ]) {
    const { config, calls } = setup({ verify: async () => verification });
    assert.equal((await handleCareerSubmission(request(), config)).status, 403);
    assert.deepEqual(calls, []);
  }
});

test("fails closed on quota exhaustion or storage outage", async () => {
  for (const [reserve, status] of [[async () => false, 429], [async () => { throw Error(); }, 503]]) {
    const { config, calls } = setup({ reserve });
    assert.equal((await handleCareerSubmission(request(), config)).status, status);
    assert.deepEqual(calls.map(([label]) => label), ["verify"]);
  }
});

test("delivers studio copy before offering a static receipt and derives retry-safe, distinct keys", async () => {
  const { config, calls } = setup();
  const result = await handleCareerSubmission(request(), config);
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { accepted: true, receiptAccepted: true });
  assert.deepEqual(calls.map(([label]) => label), ["verify", "reserve", "review", "receipt"]);
  assert.equal(calls[3][1], "example@example.com");
  assert.equal(calls[1][1].length, 64);
  assert.equal(calls[1][2].length, 64);
  assert.notEqual(calls[2][2], calls[3][2]);
  assert.equal(calls[1][3], calls[2][2].split("career-review-")[1]);
  assert.equal(RECEIPT_TEXT.includes(valid.work), false);
  await handleCareerSubmission(request({ ...valid, token: "fresh-single-use-token" }), config);
  assert.equal(calls[6][2], calls[2][2]);
  assert.equal(calls[7][2], calls[3][2]);
  await handleCareerSubmission(request({ ...valid, note: "Updated note" }), config);
  assert.notEqual(calls[10][2], calls[2][2]);
});

test("no receipt if reviewer notification fails; a receipt outage does not cause resubmission", async () => {
  const service = setup({ sendReview: async () => false });
  assert.equal((await handleCareerSubmission(request(), service.config)).status, 503);
  assert.deepEqual(service.calls.map(([label]) => label), ["verify", "reserve"]);
  const replyService = setup({ sendReceipt: async () => { throw Error(); } });
  const result = await handleCareerSubmission(request(), replyService.config);
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { accepted: true, receiptAccepted: false });
  assert.deepEqual(replyService.calls.map(([label]) => label), ["verify", "reserve", "review"]);
});
