'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { AmpButton, Container, PageShell } from "@/components/system";
import { SectionHead } from "@/components/bmk/primitives";
import { BmkCard, FilterChips, filterOptions } from "@/components/bmk/ui";
import { SectionNav } from "@/components/bmk/section-nav";
import { WorkCarousel } from "@/components/bmk/work-carousel";
import { benchPreviewRoster, benchUrls } from "@/lib/bench";

import imgWorkshop from "@assets/68_1760470836673.webp";

const partnerSteps = [
  {
    n: "01",
    title: "Apply once, properly",
    body: "Share your work, your core disciplines, your day-rate band and two people who can vouch for what you shipped.",
  },
  {
    n: "02",
    title: "A human reads every word",
    body: "Someone who does your craft reviews your work and replies directly. Sometimes we start with a short paid trial brief.",
  },
  {
    n: "03",
    title: "Real briefs find you",
    body: "No public job boards and zero bidding wars. When a brief fits your skill and dates, we bring it straight to you.",
  },
  {
    n: "04",
    title: "History, not star ratings",
    body: "Every completed engagement builds your verified bmkrs track record inside the studio.",
  },
];

const hirerSteps = [
  {
    n: "01",
    title: "Tell us the gap",
    body: "The discipline, the dates and what needs to ship. A short paragraph or a 15-minute call is plenty.",
  },
  {
    n: "02",
    title: "Matched by someone who knows them",
    body: "No algorithm and no CV dump. We introduce the one or two people we trust for that exact piece of work.",
  },
  {
    n: "03",
    title: "Meet before you commit",
    body: "Speak directly with the partner first. If the fit isn't right, you owe nothing and we look again.",
  },
  {
    n: "04",
    title: "Backed by the studio",
    body: "Work one-to-one with a specialist, or pair them with a bmkrs owner for full Sprint, Build or Crew delivery.",
  },
];

export default function BenchHubPage() {
  const [group, setGroup] = useState("all");
  const groupOptions = useMemo(
    () => filterOptions(benchPreviewRoster, (m) => m.group, "All disciplines"),
    [],
  );

  const visibleRoster = useMemo(
    () => (group === "all" ? benchPreviewRoster : benchPreviewRoster.filter((m) => m.group === group)),
    [group],
  );

  const availableCount = benchPreviewRoster.filter((m) => m.availability !== "booked").length;

  return (
    <PageShell className="bg-[#F6F4EE]">
      {/* Hero */}
      <section className="bg-[#0D122B] text-[#F6F4EE]">
        <Container className="pb-16 pt-14 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F6F4EE]/14 bg-[#131A3D] px-3.5 py-1.5 font-mono text-xs text-[#F6F4EE]/80">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                <span>The Bench · {availableCount} specialists open for briefs</span>
              </div>
              <h1 className="font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] [font-stretch:106%]">
                The people we build with.
                <span className="mt-1.5 block text-[#F85C70]">Vetted by us, matched by a human.</span>
              </h1>
              <p className="mt-6 max-w-[58ch] text-base leading-[1.68] text-[#F6F4EE]/80 sm:text-lg">
                Behind the five bmkrs owners sits The Bench: our trusted partner portal of senior
                designers, engineers, AI builders and growth leads. Names stay private until an
                introduction; every reference and shipped project is verified by us.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <AmpButton asChild size="lg" variant="coral">
                  <a href={benchUrls.hire}>
                    Hire from the Bench <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </AmpButton>
                <AmpButton asChild size="lg" variant="outlineLight">
                  <a href={benchUrls.apply}>
                    Apply to join <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </AmpButton>
              </div>
            </div>

            {/* Two-door summary card */}
            <div className="lg:col-span-5">
              <div className="space-y-3 rounded-2xl border border-[#F6F4EE]/14 bg-[#131A3D] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#F6F4EE]/10 pb-4">
                  <span className="font-display text-lg font-bold text-[#F6F4EE]">Portal access</span>
                  <span className="font-mono text-xs text-[#F85C70]">app.bmkrs.com</span>
                </div>

                <a
                  href={benchUrls.hire}
                  className="bmk-press group flex items-start justify-between gap-4 rounded-xl border border-[#F6F4EE]/12 bg-[#0D122B]/70 p-4 hover:border-[#F85C70]"
                >
                  <div>
                    <p className="font-semibold text-[#F6F4EE] group-hover:text-[#F85C70]">
                      Need a specialist?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F6F4EE]/68">
                      Send a short brief. We match you personally within 48 hours.
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#F85C70]" aria-hidden />
                </a>

                <a
                  href={benchUrls.apply}
                  className="bmk-press group flex items-start justify-between gap-4 rounded-xl border border-[#F6F4EE]/12 bg-[#0D122B]/70 p-4 hover:border-[#F85C70]"
                >
                  <div>
                    <p className="font-semibold text-[#F6F4EE] group-hover:text-[#F85C70]">
                      Independent senior maker?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F6F4EE]/68">
                      Ten-minute application. Real day rates, paid trials, zero bidding.
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#F85C70]" aria-hidden />
                </a>

                <div className="flex items-center justify-between pt-2 text-xs text-[#F6F4EE]/68">
                  <span>Already a Bench partner or client?</span>
                  <a
                    href={benchUrls.login}
                    className="inline-flex items-center gap-1 font-semibold text-[#F85C70] hover:underline"
                  >
                    Sign in to portal <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <SectionNav />

      {/* Live Roster */}
      <section className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead
            title="Live Bench snapshot."
            lead="Real seats on our partner bench. Individual names stay private until we match you on a brief."
          />

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <FilterChips
              label="Filter bench disciplines"
              options={groupOptions}
              value={group}
              onChange={setGroup}
            />
            <p className="font-mono text-xs tabular-nums text-[#5A607A]">
              Showing {visibleRoster.length} of {benchPreviewRoster.length} seats
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8]">
            <div className="hidden grid-cols-12 border-b border-[#DCD7CA] bg-[#ECE8DD]/70 px-6 py-3 font-mono text-[11px] font-medium text-[#5A607A] md:grid">
              <span className="col-span-4">Discipline</span>
              <span className="col-span-4">Specialism</span>
              <span className="col-span-2">Track record</span>
              <span className="col-span-2 text-right">Availability</span>
            </div>
            <ul className="divide-y divide-[#E7E3D7]">
              {visibleRoster.map((member) => (
                <li
                  key={member.id}
                  className="grid grid-cols-1 gap-2 px-6 py-4 md:grid-cols-12 md:items-center md:gap-4"
                >
                  <div className="md:col-span-4">
                    <p className="font-display text-base font-bold text-[#0D122B]">
                      {member.discipline}
                    </p>
                    <p className="font-mono text-[11px] text-[#5A607A] md:hidden">{member.group}</p>
                  </div>
                  <p className="text-sm text-[#464C68] md:col-span-4">{member.specialism}</p>
                  <p className="font-mono text-xs tabular-nums text-[#5A607A] md:col-span-2">
                    {member.projectsShipped} studio builds
                  </p>
                  <div className="md:col-span-2 md:text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                        member.availability === "available"
                          ? "bg-emerald-500/12 text-emerald-800"
                          : member.availability === "limited"
                            ? "bg-amber-500/15 text-amber-900"
                            : "bg-[#ECE8DD] text-[#5A607A]"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`h-1.5 w-1.5 rounded-full ${
                          member.availability === "available"
                            ? "bg-emerald-600"
                            : member.availability === "limited"
                              ? "bg-amber-600"
                              : "bg-[#8E8879]"
                        }`}
                      />
                      {member.note}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Two journeys */}
      <section className="border-b border-[#DCD7CA] bg-[#FCFBF8] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead
            title="Two journeys, one standard."
            lead="Whether you are hiring a specialist or applying to join, there is no marketplace noise."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <BmkCard className="flex flex-col justify-between bg-[#F6F4EE] p-8 lg:p-10">
              <div>
                <div className="mb-6 flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#C2354B]" aria-hidden />
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
                    If you&apos;re hiring
                  </h3>
                </div>
                <ol className="space-y-6 border-t border-[#DCD7CA] pt-6">
                  {hirerSteps.map((s) => (
                    <li key={s.n} className="grid grid-cols-[2.25rem_1fr] gap-3">
                      <span className="font-mono text-xs font-medium text-[#C2354B] pt-1">{s.n}</span>
                      <div>
                        <p className="font-display text-lg font-bold text-[#0D122B]">{s.title}</p>
                        <p className="mt-1 text-sm leading-[1.65] text-[#464C68]">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-8 border-t border-[#DCD7CA] pt-6">
                <AmpButton asChild size="md" variant="navy">
                  <a href={benchUrls.hire}>
                    Send a hiring brief <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </AmpButton>
              </div>
            </BmkCard>

            <BmkCard className="flex flex-col justify-between bg-[#F6F4EE] p-8 lg:p-10">
              <div>
                <div className="mb-6 flex items-center gap-2.5">
                  <Users className="h-5 w-5 text-[#C2354B]" aria-hidden />
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
                    If you&apos;re joining
                  </h3>
                </div>
                <ol className="space-y-6 border-t border-[#DCD7CA] pt-6">
                  {partnerSteps.map((s) => (
                    <li key={s.n} className="grid grid-cols-[2.25rem_1fr] gap-3">
                      <span className="font-mono text-xs font-medium text-[#C2354B] pt-1">{s.n}</span>
                      <div>
                        <p className="font-display text-lg font-bold text-[#0D122B]">{s.title}</p>
                        <p className="mt-1 text-sm leading-[1.65] text-[#464C68]">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-8 border-t border-[#DCD7CA] pt-6">
                <AmpButton asChild size="md" variant="coral">
                  <a href={benchUrls.apply}>
                    Apply to the Bench <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </AmpButton>
              </div>
            </BmkCard>
          </div>
        </Container>
      </section>

      {/* Shipped alongside the studio */}
      <section className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead
            title="Shipped alongside the studio."
            lead="Bench specialists embed directly with bmkrs owners on live client platforms and our own software products."
          />

          <WorkCarousel dark={false} />
        </Container>
      </section>

      {/* Why not a public marketplace */}
      <section className="bg-[#0D122B] py-20 text-[#F6F4EE] lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.025em]">
                Need the whole studio around them?
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-[1.68] text-[#F6F4EE]/76 sm:text-lg">
                When a job needs product strategy, brand, engineering and AI governance joined up,
                pair our core team with Bench specialists on a fixed-price Sprint, a 6 to 12 week
                Build, or a monthly Crew.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#F6F4EE]/80">
                {[
                  "Reference-checked by bmkrs",
                  "Paid trials, never spec work",
                  "One accountable lead",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#F85C70]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <AmpButton asChild size="lg" variant="coral">
                  <Link href="/services">
                    See studio ways to start <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </AmpButton>
                <AmpButton asChild size="lg" variant="outlineLight">
                  <a href={benchUrls.home}>
                    Open app.bmkrs.com <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </AmpButton>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#F6F4EE]/14 bg-[#131A3D]">
                <Image
                  src={imgWorkshop}
                  alt="bmkrs studio owners and Bench partners mapping a build together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
