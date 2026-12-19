'use client';

import { memo, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight, ArrowUpRight, Users } from "lucide-react";
import { useReveal } from "@/hooks/use-intersection-observer";
import { AmpButton, Container, PageShell } from "@/components/system";
import { BrowserFrame, SectionHead, revealStyle } from "@/components/bmk/primitives";
import { SpecTags } from "@/components/bmk/ui";
import { StatGrid } from "@/components/bmk/stat-grid";
import { WorkCarousel } from "@/components/bmk/work-carousel";
import { marketStats, statsFootnote } from "@/content/market-stats";
import { benchPreviewRoster, benchUrls } from "@/lib/bench";

import imgWorkshop from "@assets/68_1760470836673.webp";
import shotEmbernestDesktop from "@assets/work/embernest-desktop.webp";
import shotLandbankDesktop from "@assets/work/landbank-desktop.webp";
import shotLazeloDesktop from "@assets/work/lazelo-desktop.webp";
import shotViralyzDesktop from "@assets/work/viralyz-desktop.webp";
import shotPslDesktop from "@assets/work/psl-desktop.webp";
import shotKaizenedDesktop from "@assets/work/kaizened-desktop.webp";

interface HomeProps {
  onOpenConsultation: (serviceType?: string) => void;
  variant?: "full" | "short";
}

type StageSlide = {
  id: string;
  tab: string;
  domain: string;
  tag: string;
  title: string;
  summary: string;
  href: string;
  external?: boolean;
  ctaLabel: string;
  img?: StaticImageData;
  alt?: string;
};

const stageSlides: StageSlide[] = [
  {
    id: "landbank",
    tab: "Landbank",
    domain: "landbankfinance.com",
    tag: "Platform build · Property finance",
    title: "Before you bid, know your margin",
    summary: "UK property development appraisal, layout constraint screening and evidence-led funding packs built on public datasets.",
    href: "/our-work/landbank-finance",
    ctaLabel: "Read case study",
    img: shotLandbankDesktop,
    alt: "Landbank Finance UK property development appraisal platform",
  },
  {
    id: "embernest",
    tab: "EmberNest",
    domain: "embernest.ai",
    tag: "Our product · AI governance",
    title: "Governed AI-assisted software delivery",
    summary: "Scopes, approves and evidences every AI-written code change so engineering speed never turns into debt.",
    href: "/ai/embernest",
    ctaLabel: "Explore EmberNest",
    img: shotEmbernestDesktop,
    alt: "EmberNest governed AI software delivery platform",
  },
  {
    id: "lazelo",
    tab: "Lazelo",
    domain: "lazelo.com",
    tag: "Platform build · Cybersecurity",
    title: "Lookalike domain alerts for UK organisations",
    summary: "Daily DNS monitoring across 400 lookalike domains, email spoofing checks and Cyber Essentials posture in one workspace.",
    href: "/our-work/lazelo",
    ctaLabel: "Read case study",
    img: shotLazeloDesktop,
    alt: "Lazelo lookalike domain monitoring platform",
  },
  {
    id: "viralyz",
    tab: "Viralyz",
    domain: "viralyz.com",
    tag: "Our product · Ad creative & QA",
    title: "Make the ad. Mark it up. Then spend on it.",
    summary: "Generates on-brand ads for Meta and TikTok and checks safe zones, contrast, copy length and policy claims before spend.",
    href: "/our-work/viralyz",
    ctaLabel: "Read case study",
    img: shotViralyzDesktop,
    alt: "Viralyz ad creative and placement QA platform",
  },
  {
    id: "psl",
    tab: "Podcast Studio",
    domain: "podcaststudiolondon.com",
    tag: "Client build · Web platform",
    title: "From WordPress template to direct booking engine",
    summary: "Rebuilt around studio room bookings and brand production without losing existing search rankings.",
    href: "/our-work/podcast-studio-london",
    ctaLabel: "Read case study",
    img: shotPslDesktop,
    alt: "Podcast Studio London website",
  },
  {
    id: "kaizened",
    tab: "Kaizen Ed",
    domain: "kaizened.co.uk",
    tag: "Client build · Brand & web",
    title: "Identity, voice and platform from day one",
    summary: "Complete brand system, plain-English copy and self-managed site for a Post-16 education consultancy.",
    href: "/our-work/kaizened",
    ctaLabel: "Read case study",
    img: shotKaizenedDesktop,
    alt: "Kaizen Ed website",
  },
  {
    id: "bench",
    tab: "The Bench",
    domain: "app.bmkrs.com",
    tag: "Studio network · Live roster",
    title: "Our vetted partner network, matched by a human",
    summary: "Senior specialists across design, engineering, AI and growth who ship alongside our five core owners.",
    href: "/bench",
    ctaLabel: "Explore the Bench",
  },
];

const proofSectors = [
  "Online retail",
  "Energy",
  "Housebuilding",
  "Media and advertising",
  "Broadband",
  "Higher education",
];
const proofNamed = [
  "Landbank Finance",
  "Lazelo",
  "Viralyz",
  "Podcast Studio London",
  "Kaizen Ed",
];
const proofPromises = [
  "WCAG 2.2 AA as standard",
  "You own the code and accounts",
  "UK based, remote-first",
];

const landscape = [
  marketStats.valueGap,
  marketStats.pilotToProduction,
  marketStats.agentsCancelled,
];

const gaps = [
  {
    num: "01",
    title: "Products people choose",
    body: "We design and build apps, portals and platforms on a modern stack, with the brand, content and accessibility done properly. People pick them, use them and find them, including when AI answers first.",
    tags: ["Product design and build", "Next.js and Sanity"],
    href: "/services/products",
    link: "Digital products",
  },
  {
    num: "02",
    title: "AI implemented, not just piloted",
    body: "Most AI never leaves the demo. We check readiness first, prove the use case on your real data in two weeks, then build it into the product with the monitoring and guardrails a live service needs.",
    tags: ["AI readiness", "2-week AI Sprint"],
    href: "/ai",
    link: "AI implementation",
  },
  {
    num: "03",
    title: "Governance that keeps you moving",
    body: "Explainability, audit trails and approval gates are built in from day one, and fit your existing assurance and stage gates rather than bypassing them. EmberNest keeps every AI-written code change scoped, approved and evidenced.",
    tags: ["AI governance", "EmberNest"],
    href: "/ai/embernest",
    link: "Governed delivery",
  },
  {
    num: "04",
    title: "AI costs you can defend",
    body: "Token prices keep falling while bills keep rising. We measure the cost per outcome, route work to the right models and set spend caps that hold at scale.",
    tags: ["Cost per outcome", "Model routing"],
    href: "/ai/tokenomics",
    link: "AI tokenomics",
  },
];

const Home = memo(function Home({ onOpenConsultation, variant = "full" }: HomeProps) {
  void variant;
  const [activeSlideId, setActiveSlideId] = useState<string>(stageSlides[0].id);
  const activeSlide = stageSlides.find((s) => s.id === activeSlideId) ?? stageSlides[0];

  const [heroRef, heroVisible] = useReveal(0.05);
  const [statsRef, statsVisible] = useReveal();
  const [gapsRef, gapsVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  return (
    <PageShell className="bg-[#F6F4EE]">
      {/* ============================ HERO ============================ */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#0D122B] text-[#F6F4EE]">
        <Container className="relative z-10 pb-16 pt-12 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left column: thesis & action */}
            <div className="min-w-0 lg:col-span-6" style={revealStyle(heroVisible)}>
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#F6F4EE]/14 bg-[#131A3D] px-3.5 py-1.5 font-mono text-xs text-[#F6F4EE]/80">
                <span className="h-2 w-2 rounded-full bg-[#F85C70]" aria-hidden />
                <span>Studio open · UK &amp; remote</span>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,5vw,4.15rem)] font-extrabold leading-[1.01] tracking-[-0.03em] text-[#F6F4EE] [font-stretch:106%]">
                <span className="block">Digital products,</span>
                <span className="block">built to last.</span>
                <span className="mt-1.5 block text-[#F85C70]">AI, done properly.</span>
              </h1>

              <p className="mt-6 max-w-[52ch] text-base leading-[1.68] text-[#F6F4EE]/80 sm:text-lg">
                bmkrs is a small team of senior makers. We design and build digital products,
                then implement AI in them the way a live service needs: governed from day one,
                measured against real outcomes and costed to pay its way. You see working
                software from week one.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
                <AmpButton asChild size="lg" variant="coral" data-testid="button-hero-build">
                  <Link href="/contact">
                    Let&apos;s build something <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </AmpButton>
                <AmpButton asChild size="lg" variant="outlineLight" data-testid="button-hero-made">
                  <Link href="/our-work">See what we&apos;ve made</Link>
                </AmpButton>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#F6F4EE]/12 pt-6">
                {proofPromises.map((promise) => (
                  <li key={promise} className="flex items-center gap-2 text-xs text-[#F6F4EE]/68">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F85C70]" />
                    <span>{promise}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Interactive Studio Proof Stage */}
            <div className="min-w-0 lg:col-span-6" style={revealStyle(heroVisible, 0.08)}>
              <div className="rounded-2xl border border-[#F6F4EE]/14 bg-[#131A3D] p-3 sm:p-4">
                {/* Switcher tabs */}
                <div
                  role="tablist"
                  aria-label="Shipped work and partner bench"
                  className="mb-3 flex flex-wrap gap-1.5"
                >
                  {stageSlides.map((slide) => {
                    const selected = slide.id === activeSlide.id;
                    return (
                      <button
                        key={slide.id}
                        id={`proof-tab-${slide.id}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls="studio-proof-panel"
                        onClick={() => setActiveSlideId(slide.id)}
                        className={`bmk-press rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? "bg-[#F85C70] text-[#0D122B]"
                            : "bg-[#0D122B]/55 text-[#F6F4EE]/72 hover:bg-[#0D122B] hover:text-[#F6F4EE]"
                        }`}
                      >
                        {slide.tab}
                      </button>
                    );
                  })}
                </div>

                {/* Stage viewport */}
                <div
                  id="studio-proof-panel"
                  role="tabpanel"
                  aria-labelledby={`proof-tab-${activeSlide.id}`}
                >
                <BrowserFrame label={activeSlide.domain} dark>
                  {activeSlide.img ? (
                    <div className="relative aspect-[16/10] w-full bg-[#0D122B]">
                      <Image
                        src={activeSlide.img}
                        alt={activeSlide.alt ?? activeSlide.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[#0D122B] p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-4 border-b border-[#F6F4EE]/10 pb-3">
                        <span className="flex items-center gap-2 font-mono text-xs text-[#F6F4EE]">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                          Live partner availability
                        </span>
                        <span className="font-mono text-xs text-[#F6F4EE]/55">
                          {benchPreviewRoster.length} vetted roles
                        </span>
                      </div>
                      <ul className="my-auto divide-y divide-[#F6F4EE]/10">
                        {benchPreviewRoster.slice(0, 4).map((member) => (
                          <li key={member.id} className="flex items-center justify-between gap-3 py-2.5 text-xs sm:text-sm">
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-[#F6F4EE]">{member.discipline}</p>
                              <p className="truncate text-xs text-[#F6F4EE]/60">{member.specialism}</p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                                member.availability === "available"
                                  ? "bg-emerald-500/15 text-emerald-300"
                                  : "bg-amber-500/15 text-amber-300"
                              }`}
                            >
                              {member.availability}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </BrowserFrame>

                {/* Active slide caption & deep-link */}
                <div className="mt-4 flex flex-col justify-between gap-4 px-1 pt-1 sm:flex-row sm:items-end">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#F85C70]">{activeSlide.tag}</p>
                    <p className="mt-1 font-display text-lg font-bold tracking-[-0.015em] text-[#F6F4EE]">
                      {activeSlide.title}
                    </p>
                    <p className="mt-1 max-w-[48ch] text-sm leading-relaxed text-[#F6F4EE]/72">
                      {activeSlide.summary}
                    </p>
                  </div>
                  {activeSlide.external ? (
                    <a
                      href={activeSlide.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#F85C70] transition-colors hover:text-[#F6F4EE]"
                    >
                      <span>{activeSlide.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  ) : (
                    <Link
                      href={activeSlide.href}
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#F85C70] transition-colors hover:text-[#F6F4EE]"
                    >
                      <span>{activeSlide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  )}
                </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========================= PROOF STRIP ========================= */}
      <section aria-label="Where we've delivered" className="border-b border-[#DCD7CA] bg-[#ECE8DD] text-[#0D122B]">
        <Container className="py-6 lg:py-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 font-mono text-xs font-medium text-[#5A607A]">
              Delivered across
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {proofSectors.map((s) => (
                <li key={s} className="text-sm font-semibold text-[#2A3050]">
                  {s}
                </li>
              ))}
              {proofNamed.map((s) => (
                <li key={s} className="text-sm font-bold text-[#C2354B]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ===================== THE PICTURE RIGHT NOW ===================== */}
      <section id="picture" ref={statsRef} className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-28">
        <Container>
          <SectionHead
            title={
              <>
                AI is going into every product.{" "}
                <span className="text-[#C2354B]">Few get it into production.</span>
              </>
            }
            lead="Almost every organisation is adding AI to its products and services, yet far fewer get it live, keep it governed or control what it costs. That gap is where our work sits."
          />
          <StatGrid items={landscape} visible={statsVisible} />
          <p className="mt-5 font-mono text-xs text-[#5A607A]">{statsFootnote}</p>
        </Container>
      </section>

      {/* ========================= WHERE WE HELP ========================= */}
      <section ref={gapsRef} className="border-b border-[#DCD7CA] bg-[#FCFBF8] py-20 text-[#0D122B] lg:py-28">
        <Container>
          <SectionHead
            title="Four things we get right."
            lead="A product people choose, with AI that is implemented, governed and costed properly. Each one has a practical, measurable fix."
          />
          <ul className="divide-y divide-[#DCD7CA] border-y border-[#DCD7CA]">
            {gaps.map((g, i) => (
              <li key={g.num} style={revealStyle(gapsVisible, i * 0.05)}>
                <Link
                  href={g.href}
                  className="group grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-6 lg:py-10"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-[#5A607A] sm:col-span-1 sm:pt-1.5">
                    {g.num}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]">
                      {g.title}
                    </h3>
                    <SpecTags tags={g.tags} className="mt-3" />
                  </div>
                  <p className="max-w-[54ch] text-base leading-[1.68] text-[#464C68] sm:col-span-5">
                    {g.body}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2354B] sm:col-span-2 sm:justify-end sm:pt-1">
                    <span>{g.link}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ======================== SEE THE WORK ======================== */}
      <section className="bg-[#0D122B] py-20 text-[#F6F4EE] lg:py-28">
        <Container>
          <SectionHead
            dark
            title="Products we run, and client builds we've shipped."
            lead="Built and run by the same senior makers who work on yours."
            action={
              <AmpButton asChild size="sm" variant="outlineLight" data-testid="link-see-the-work">
                <Link href="/our-work">
                  View all work <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </AmpButton>
            }
          />

          <WorkCarousel dark />
        </Container>
      </section>

      {/* =================== FIVE OWNERS + THE BENCH =================== */}
      <section className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#0D122B] [font-stretch:104%]">
                Five senior owners.{" "}
                <span className="text-[#C2354B]">Backed by a vetted Bench.</span>
              </h2>
              <p className="mt-5 max-w-[56ch] text-base leading-[1.7] text-[#3E4460] sm:text-lg">
                Design, engineering, AI-assisted delivery, programme leadership and commercial each
                have a senior owner, and every one of us does the work. No account managers in
                between, and no juniors learning on your budget.
              </p>
              <p className="mt-4 max-w-[56ch] text-base leading-[1.7] text-[#3E4460]">
                When a programme calls for extra hands or a specialist skill, we bring in partners
                from <strong>The Bench</strong>: a small network of senior practitioners we have
                vetted, reference-checked and worked alongside.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <AmpButton asChild size="md" variant="navy">
                  <Link href="/about">
                    Meet the core team <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </AmpButton>
                <AmpButton asChild size="md" variant="outlineDark">
                  <Link href="/bench">Explore the Bench</Link>
                </AmpButton>
              </div>

              <figure className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#ECE8DD]">
                <Image
                  src={imgWorkshop}
                  alt="A small team working through ideas on sticky notes on a glass wall"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </figure>
            </div>

            {/* Live Bench Portal Bridge Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8] shadow-[0_20px_48px_-24px_rgba(13,18,43,0.14)]">
                <div className="flex items-center justify-between border-b border-[#DCD7CA] bg-[#0D122B] px-6 py-4 text-[#F6F4EE]">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-[#F85C70]" aria-hidden />
                    <span className="font-display text-base font-bold">The Bench · app.bmkrs.com</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                    Live network
                  </span>
                </div>

                <div className="divide-y divide-[#E7E3D7] px-6 py-2">
                  {benchPreviewRoster.slice(0, 5).map((m) => (
                    <div key={m.id} className="flex items-center justify-between gap-4 py-3.5">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0D122B]">{m.discipline}</p>
                        <p className="truncate text-xs text-[#5A607A]">{m.specialism}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            m.availability === "available"
                              ? "bg-emerald-500/12 text-emerald-800"
                              : m.availability === "limited"
                                ? "bg-amber-500/15 text-amber-900"
                                : "bg-[#ECE8DD] text-[#5A607A]"
                          }`}
                        >
                          {m.note}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-[#DCD7CA] bg-[#F6F4EE] p-6 sm:grid-cols-2">
                  <a
                    href={benchUrls.hire}
                    className="bmk-press flex items-center justify-between rounded-xl border border-[#0D122B] bg-[#0D122B] px-4 py-3.5 text-sm font-semibold text-[#F6F4EE] hover:bg-[#161F4A]"
                  >
                    <span>Hire from the Bench</span>
                    <ArrowUpRight className="h-4 w-4 text-[#F85C70]" aria-hidden />
                  </a>
                  <a
                    href={benchUrls.apply}
                    className="bmk-press flex items-center justify-between rounded-xl border border-[#DCD7CA] bg-[#FCFBF8] px-4 py-3.5 text-sm font-semibold text-[#0D122B] hover:border-[#0D122B]"
                  >
                    <span>Apply as a partner</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C2354B]" aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================ CTA ============================ */}
      <section ref={ctaRef} className="bg-[#0D122B] py-20 text-[#F6F4EE] lg:py-28">
        <Container>
          <div
            style={revealStyle(ctaVisible)}
            className="grid grid-cols-1 gap-8 rounded-2xl border border-[#F6F4EE]/12 bg-[#131A3D] p-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14"
          >
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F6F4EE] [font-stretch:106%]">
                Got a product to build, or AI to get right?{" "}
                <span className="text-[#F85C70]">Let&apos;s make it real.</span>
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-[1.68] text-[#F6F4EE]/78 sm:text-lg">
                No pitch deck. A 30-minute call, an honest view of where to start, and a rough
                price before you hang up.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <AmpButton size="lg" variant="coral" onClick={() => onOpenConsultation()} data-testid="button-final-cta">
                Ask for a call <ArrowRight className="h-4 w-4" aria-hidden />
              </AmpButton>
              <a
                href="mailto:hello@bmkrs.com"
                className="font-mono text-sm text-[#F6F4EE]/72 underline decoration-[#F6F4EE]/30 underline-offset-4 transition-colors hover:text-[#F6F4EE]"
              >
                hello@bmkrs.com
              </a>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
});

export default Home;
