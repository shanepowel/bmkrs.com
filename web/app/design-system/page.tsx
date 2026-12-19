import type { Metadata } from "next";
import Link from "next/link";
import { BmkCard, BmkFaq, SpecTag } from "@/components/bmk/ui";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogExample } from "./dialog-example";

export const metadata: Metadata = {
  title: "Design system | bmkrs",
  description: "Working reference for the components, tokens and typography across bmkrs.com and app.bmkrs.com.",
  robots: { index: false, follow: false },
};

const sections = [
  { id: "foundations", label: "Foundations" },
  { id: "components", label: "Components" },
  { id: "patterns", label: "Patterns" },
];

export default function DesignSystemPage() {
  return (
    <div className="bg-[#F6F4EE] text-[#0D122B]">
      <header className="bg-[#0D122B] py-16 text-[#F6F4EE] lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Studio specification
          </h1>
          <p className="mt-4 max-w-xl text-base leading-[1.68] text-[#F6F4EE]/78 sm:text-lg">
            Shared design tokens, controls and editorial patterns across bmkrs.com and The Bench (app.bmkrs.com).
          </p>
          <nav aria-label="On this page" className="mt-6">
            <ul className="flex flex-wrap gap-3">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex h-10 items-center rounded-lg border border-[#F6F4EE]/18 px-4 text-sm font-medium text-[#F6F4EE] hover:border-[#F85C70]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1240px] space-y-16 px-5 py-16 sm:px-8 lg:px-10">
        <section aria-labelledby="foundations">
          <h2 id="foundations" tabIndex={-1} className="scroll-mt-28 font-display text-3xl font-bold tracking-[-0.02em]">
            Foundations
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#464C68]">
            Archivo sets display headings and running copy; IBM Plex Mono sets tabular figures, dates and specification badges.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#DCD7CA] bg-[#F6F4EE] p-5 text-[#0D122B]">
              <dt className="font-semibold">Paper ground</dt>
              <dd className="mt-2 font-mono text-xs text-[#5A607A]">#F6F4EE / #0D122B</dd>
            </div>
            <div className="rounded-xl border border-[#DCD7CA] bg-[#FCFBF8] p-5 text-[#0D122B]">
              <dt className="font-semibold">Elevated sheet</dt>
              <dd className="mt-2 font-mono text-xs text-[#5A607A]">#FCFBF8 / #0D122B</dd>
            </div>
            <div className="rounded-xl border border-[#0D122B] bg-[#0D122B] p-5 text-[#F6F4EE]">
              <dt className="font-semibold">Midnight</dt>
              <dd className="mt-2 font-mono text-xs text-[#F6F4EE]/70">#0D122B / #F6F4EE</dd>
            </div>
            <div className="rounded-xl border border-[#F85C70] bg-[#F85C70] p-5 text-[#0D122B]">
              <dt className="font-semibold">Signal coral</dt>
              <dd className="mt-2 font-mono text-xs text-[#0D122B]/80">#F85C70 / #0D122B</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="components">
          <h2 id="components" tabIndex={-1} className="scroll-mt-28 font-display text-3xl font-bold tracking-[-0.02em]">
            Components
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Card className="rounded-xl border-[#DCD7CA] bg-[#FCFBF8] shadow-none">
              <CardHeader>
                <h3 className="font-display text-xl font-bold">Actions</h3>
                <p className="text-sm text-[#464C68]">Buttons respond with tactile 98% press scale.</p>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <DialogExample />
                <Button asChild variant="outline">
                  <Link href="#patterns">View patterns</Link>
                </Button>
                <Button variant="secondary" type="button" disabled>
                  Unavailable
                </Button>
              </CardContent>
            </Card>
            <Card className="rounded-xl border-[#DCD7CA] bg-[#FCFBF8] shadow-none">
              <CardHeader>
                <h3 className="font-display text-xl font-bold">Field states</h3>
                <p className="text-sm text-[#464C68]">Connected labels, descriptions and error hints.</p>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="example-name">Project name</Label>
                  <Input id="example-name" placeholder="Platform rebuild" aria-describedby="example-name-help" />
                  <p id="example-name-help" className="text-xs text-[#5A607A]">Use a short, recognisable name.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="example-email">Work email (error state)</Label>
                  <Input
                    id="example-email"
                    type="email"
                    value="hello@"
                    readOnly
                    aria-invalid="true"
                    aria-describedby="example-email-error"
                    className="border-[color:var(--error-text)]"
                  />
                  <p id="example-email-error" className="text-xs font-medium text-[color:var(--error-text)]">
                    Enter a complete email address.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section aria-labelledby="patterns">
          <h2 id="patterns" tabIndex={-1} className="scroll-mt-28 font-display text-3xl font-bold tracking-[-0.02em]">
            Patterns
          </h2>
          <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
            <BmkCard interactive className="p-7">
              <SpecTag>Case study</SpecTag>
              <h3 className="mt-4 font-display text-xl font-bold">Project card</h3>
              <p className="mt-2 text-sm text-[#464C68]">Clean 12px sheet surface with subtle border elevation.</p>
            </BmkCard>
            <BmkFaq
              items={[
                {
                  q: "Where do the primitives live?",
                  a: "shadcn/ui primitives live in components/ui; bmkrs wrappers compose them across both bmkrs.com and app.bmkrs.com.",
                },
                {
                  q: "How do I navigate with a keyboard?",
                  a: "Tab to any control for the high-contrast coral and midnight dual focus ring.",
                },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
