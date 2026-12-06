# Careers submissions

The careers page offers a dedicated first-party submission path, independent from sales enquiries and job-board applications. It is disabled until the studio approves the receipt and the operator configures and tests the integrations. If disabled, both careers CTAs route to a tagged email instead of the sales contact form.

## Website receipt

**Subject:** Thanks for sending your work to bmkrs

> Hi,
>
> Thanks for sending your work to bmkrs. We’ve received it. Someone from the studio will take a look and get back to you, whether or not there’s a fit right now.
>
> Thanks,  
> The bmkrs team

The receipt does not quote the note, include a link or add the submitter to a mailing list. The team receives the work link and can reply via the original address. Resend must accept delivery to the team before the receipt is attempted. A receipt send failure does not tell the applicant to submit twice. The website path does not ingest CV files or fetch submitted links.

## Set up and test before activation

1. Use an isolated Neon database and mail test environment. Apply [the rate-limit SQL](../scripts/sql/careers-intake.sql) and confirm that the application role can execute the routine. It stores time-windowed keyed hashes (not raw IPs or email addresses); configure the cleanup statement in an authorised database job.
2. Configure a Cloudflare Turnstile widget constrained to the deployment's own domain. Set `NEXT_PUBLIC_CAREERS_TURNSTILE_SITE_KEY` (public) and `CAREERS_TURNSTILE_SECRET_KEY` (server only). Use the approved preview hostname for preview testing.
3. Configure `CAREERS_SITE_ORIGIN` (exact HTTPS origin with no slash) and `CAREERS_RATE_LIMIT_SECRET` (independent random secret of at least 32 characters). This app relies on Vercel's rewritten `x-vercel-forwarded-for`; fail with the email fallback if unavailable. Do not run this endpoint unmodified behind an origin that allows clients to spoof the header.
4. Set `CAREERS_FROM_EMAIL` to a verified and approved `@bmkrs.com` sender, and `CAREERS_REVIEW_INBOX` to the team-controlled `@bmkrs.com` inbox. Confirm that the inbox receives the site's initial submission and that mail addressed to `hello@bmkrs.com` is monitored. Supply the existing scoped `RESEND_API_KEY` and separate preview `DATABASE_URL`.
5. Subject/body approval: keep this transactional receipt separate from manual review decisions and outreach. Test the preview with only the studio's authorised test addresses. In preview set `BMKRS_CAREERS_SUBMISSIONS_ENABLED=true`; test each careers CTA, form tab order, failed Turnstile, successful studio routing and one receipt, the receipt failure experience, two concurrent requests and replay, per-recipient and per-IP limits, and disabled email fallback. Review provider acceptance and the actual recipient inbox, not merely the form banner.
6. Only then repeat those environment settings for production, explicitly set the flag, and redeploy. To disable, remove the flag and redeploy. No production flags or credentials are set by this patch.

Run mocked request-handler cases from the root with `node --test web/lib/careers/submission.test.mjs`. The harness does not send mail or touch the database.

### Candidate privacy gate

Before activating the form, have the studio approve a short recruitment and portfolio section in the public privacy notice. Do not apply the sales consultation retention period by default. Make the finished section easy to reach from the website form and careers email invitation, before people provide their details. Keep Bench and TalentHR disclosures accurate to their distinct workflows.

Suggested opening for review: “When you send work through our careers form or by email, we use your contact details, work samples and any note you include to assess your submission and respond.”

Confirm the controller and privacy contact, lawful basis and purpose, who reviews submissions and which service providers handle them, retention period or criteria and deletion owner, any transfers as applicable, and whether anything is kept for future roles or freelance work. Align the actual mailbox, provider and other applicable retention settings with the notice. Do not publish a retention or future-use promise the studio has not agreed and cannot implement. See the [ICO right-to-be-informed guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/) and [ICO recruitment guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/recruitment-and-selection).

### Receipt recovery gate

Before enabling the form, confirm someone at the studio can reconcile a submission that reached the review inbox but did not get a receipt. The current form reports that partial success to the applicant and does not ask them to resubmit. It does not currently provide a studio recovery record.

- In an isolated preview, use only approved test addresses and induce receipt rejection and an ambiguous timeout separately after the studio copy is accepted. Check that the studio still has the work and that a named reviewer can locate the receipt outcome using a shared submission reference. Check a normal accepted send in the test recipient's inbox.
- If the preview does not expose the outcome, add a minimal internal record or alert keyed by the submission reference. Retain only the outcome, timestamp and available provider message IDs; do not duplicate the applicant's address, note or work link. Distinguish accepted by Resend from delivered by the recipient's mail system. Treat a timeout as unknown, not as a confirmed rejection.
- Before any manual acknowledgement, check provider status and the studio's sent mail, then record any manual send once. Do not resend solely because a delivery event is delayed or the local call timed out. Resend idempotency keys expire after 24 hours; do not rely on replay after that point.

## Email submissions and TalentHR remain separate

- Keep the original email workflow for applicants using `hello@bmkrs.com` or any verified legacy recipient, including applicants who do not use the form. Do not send a blanket auto-reply from a general services/support inbox.
- Confirm which Exchange mailboxes and groups receive each public address. If the destination is a Microsoft 365 Group, its `Office 365 Groups Mail` new-email trigger is separate from a shared mailbox. Admin-controlled Exchange rules can route mail tagged `Work submission` (and the legacy `Careers` subject if tested) into a dedicated shared mailbox while leaving other mail alone.
- In Power Automate use a shared-mailbox arrival trigger scoped to that intake mailbox; deduplicate on the original Internet Message-ID and send only to the individual original sender from an approved mailbox with Send As rights. Exclude auto-replies, bounces, mailing lists, no-reply senders, the studio's own sender and `Website careers submission` notifications. Log state without duplicating work samples. Send vague or manually typed subject lines to a human review queue, and move to fully automatic only once controlled messages show no reply-all, duplicates or loops. Handle historical unanswered submissions individually.
- Assign someone to review genuine untagged submissions in the original inbox or group. Use a synthetic `Open application: Product design | Test Applicant` message to check that it remains available for human review without triggering an automatic reply. Outlook on the web’s Groups view is separate from the shared-mailbox route; group members can check historical application conversations there before anyone replies.
- First scope the rule to controlled recipients and run it in Exchange Online’s [Test without Policy Tips mode](https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/test-mail-flow-rules). Allow at least 30 minutes for propagation. Check traces for tagged positives, untagged applications, sales mail, replies and bounce/system negatives. A trace showing a rule match proves matching only. Then test actual routing and receipt in controlled mailboxes: two independent submissions in quick succession must both arrive and get one receipt each, and a retry of the same original message must not send a second. Confirm the copy preserves the original sender and identifier. Keep a reconciliation owner; do not rely on a group trigger alone for complete coverage.
- TalentHR is separate for advertised roles. Confirm the retained plan in the tenant. An Admin or HR Manager (or authorised notification manager) should check Settings → Notifications → History for an existing external applicant acknowledgement and inspect the available templates. A settings preview leaves smart tags and links blank; delivery must be checked with the next real opening or an isolated test tenant. Do not publish an artificial vacancy or add a second receipt.
- Native TalentHR workflows are employee-event based; their Send email action is not an ATS submission trigger and is unavailable on Free and the Premium trial. The separate [Zapier New ATS Application trigger](https://help.talenthr.io/hc/en-us/articles/20002084337565-How-to-integrate-TalentHR-with-third-party-applications-through-Zapier-Example-with-Google-Sheets) is a paid Essential feature. Do not add a paid integration just to test whether a native acknowledgement already works. The [trial reverts to Free](https://help.talenthr.io/hc/en-us/articles/8586084636189-How-to-start-your-subscription-to-TalentHR) unless a paid subscription was chosen; Free supports two published roles.
- References: [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys), [Vercel request headers](https://vercel.com/docs/headers/request-headers), [Microsoft Groups Mail](https://learn.microsoft.com/en-us/connectors/office365groupsmail/), [Microsoft Outlook shared mailbox actions](https://learn.microsoft.com/en-us/connectors/office365connector/), [TalentHR notifications](https://help.talenthr.io/hc/en-us/articles/34447284271517-How-to-customize-system-notifications-in-TalentHR).

## Bench freelance applications

The public [Bench application](https://app.bmkrs.com/apply) is served from the standalone [bmkrs-bench repository](https://github.com/shanepowel/bmkrs-bench), not this marketing repository. Confirm the current deployment alias and which careers links should point to it before any rollout.

- In the verified deployment, the public form saves a draft in browser session storage but shows “application received”. The authenticated application action saves the actual application and marks it ready for review; it does not send a receipt. Do not count a browser draft or a sign-up email as a submitted application.
- If Bench is retained as an intake path, describe the first step as a draft and make the remaining account and submission steps explicit. Verify the values carry forward before calling it a saved application; don't copy the reference contact details into messages or logs.
- Queue one approved receipt on the first successful transition to ready for review, using a durable receipt record with a unique application/event key. Retrying or editing an application must not send again. Keep past applications manual unless a separate backfill is approved.
- In an isolated preview, use a synthetic applicant and reference details. Check that the initial draft sends nothing, completed submission appears in the studio review queue and delivers exactly one receipt to the approved test mailbox, and retry or edit does not deliver another. This PR does not implement or activate Bench changes.
