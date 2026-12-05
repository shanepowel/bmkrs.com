import Link from "next/link";
import { Container, PageShell } from "@/components/system";
import { careersSubmissionEnvironment } from "../../../lib/careers/config";
import { FALLBACK_LINK, INTAKE_EMAIL } from "../../../lib/careers/copy.mjs";
import { SubmitWorkForm } from "./submit-work-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Send us your work | bmkrs" };

export default function SubmitWorkPage() {
  const env = careersSubmissionEnvironment();

  return (
    <PageShell className="bg-[#181F4F]">
      <div className="bg-[#181F4F] py-12 text-white sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <Link href="/careers" className="text-sm underline underline-offset-4">Back to careers</Link>
            <h1 className="mt-5 font-display text-4xl font-extrabold">Send us your work.</h1>
            <p className="mt-4 text-lg leading-relaxed">
              Share a link to something you’ve made and a little about what you’d like to do next.
            </p>
            {env && <SubmitWorkForm siteKey={env.siteKey} />}
            <p className="mt-6 text-white/85">
              {env ? "Prefer email? " : "Send your link and a short note to "}<a
                className="underline underline-offset-4"
                href={FALLBACK_LINK}
              >{INTAKE_EMAIL}</a>.
            </p>
            <p className="mt-3 text-sm text-white/85">
              We use your details to review and respond to your submission. See our{" "}
              <Link href="/privacy" className="underline underline-offset-4">privacy notice</Link>.
              Please do not send private or confidential work.
            </p>
          </div>
        </Container>
      </div>
    </PageShell>
  );
}
