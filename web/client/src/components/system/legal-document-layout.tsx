import * as React from "react";
import { PageShell } from "./page-shell";
import { Section } from "./section";
import { Container } from "./container";
import { Stack } from "./stack";
import { Grid } from "./grid";

export type LegalDocumentSection = {
  title: string;
  body: string | null;
  list?: string[];
};

export interface LegalDocumentLayoutProps {
  title: React.ReactNode;
  titleTestId?: string;
  lastUpdated: string;
  lastUpdatedLine?: React.ReactNode;
  intro?: React.ReactNode;
  sections: LegalDocumentSection[];
  afterSections?: React.ReactNode;
  companyInfo: [string, string][];
}

const legalContainerClass = "max-w-[780px]";

const sectionId = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function LegalProseBlock({ section }: { section: LegalDocumentSection }) {
  return (
    <section id={sectionId(section.title)} className="scroll-mt-28">
      <h2 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B] sm:text-2xl">
        {section.title}
      </h2>
      {section.body ? (
        <div className="mt-3 space-y-4">
          {section.body.split("\n\n").map((para, i) => (
            <p key={i} className="text-base leading-[1.7] text-[#3E4460]">
              {para}
            </p>
          ))}
        </div>
      ) : null}
      {section.list ? (
        <ul className="mt-4 space-y-2.5">
          {section.list.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base leading-[1.65] text-[#3E4460]">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2354B]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function LegalDocumentLayout({
  title,
  titleTestId,
  lastUpdated,
  lastUpdatedLine,
  intro,
  sections,
  afterSections,
  companyInfo,
}: LegalDocumentLayoutProps) {
  return (
    <PageShell className="bg-[#F6F4EE]">
      <header className="bg-[#0D122B] py-16 text-[#F6F4EE] lg:py-20">
        <Container className={legalContainerClass}>
          <h1
            className="font-display text-[clamp(2.1rem,4.5vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] [font-stretch:105%]"
            data-testid={titleTestId}
          >
            {title}
          </h1>
          <div className="mt-4 font-mono text-xs text-[#F6F4EE]/65">
            {lastUpdatedLine ?? <>Last updated: {lastUpdated}</>}
          </div>
        </Container>
      </header>

      <Section tone="mist" padding="lg" containerClassName={legalContainerClass}>
        <Stack gap="2xl">
          {intro ? (
            <p className="text-base leading-[1.72] text-[#2A3050] sm:text-lg">{intro}</p>
          ) : null}
          <div className="space-y-10 divide-y divide-[#DCD7CA] [&>section+section]:pt-10">
            {sections.map((section) => (
              <LegalProseBlock key={section.title} section={section} />
            ))}
          </div>
          {afterSections}
        </Stack>
      </Section>

      <Section tone="white" padding="sm" containerClassName={legalContainerClass} className="border-t border-[#DCD7CA]">
        <h2 className="mb-5 font-display text-lg font-bold text-[#0D122B]">Company information</h2>
        <Grid cols={2} gap="md" equal={false}>
          {companyInfo.map(([label, value]) => (
            <div key={label}>
              <p className="font-mono text-xs text-[#5A607A]">{label}</p>
              <p className="mt-1 text-sm font-medium text-[#0D122B]">{value}</p>
            </div>
          ))}
        </Grid>
      </Section>
    </PageShell>
  );
}
