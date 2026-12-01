'use client';

import { memo } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/use-intersection-observer";
import { AmpButton, Container, Eyebrow, PageShell, Text } from "@/components/system";
import { BmkCard } from "@/components/bmk/ui";
import { Corners, SectionHead, revealStyle } from "@/components/bmk/primitives";
import { StatGrid } from "@/components/bmk/stat-grid";
import { marketStats, statsFootnote } from "@/content/market-stats";

import shotEmbernestMobile from "@assets/work/embernest-mobile.webp";
import shotKaizenedMobile from "@assets/work/kaizened-mobile.webp";
import shotPslMobile from "@assets/work/psl-mobile.webp";
import imgWorkshop from "@assets/68_1760470836673.webp";
import shotPslDesktop from "@assets/work/psl-desktop.webp";
import shotKaizenedDesktop from "@assets/work/kaizened-desktop.webp";

interface HomeProps {
  onOpenConsultation: (serviceType?: string) => void;
  /** "short" is the trimmed version on /home-short, kept for testing against the full page. */
  variant?: "full" | "short";
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

/** Real work, not stock: our own AI product and two client builds, as they look on a phone. */
const heroFigures: { img: StaticImageData; label: string; alt: string; href: string }[] = [
  { img: shotEmbernestMobile, label: "AI / EmberNest", alt: "EmberNest website on a phone", href: "/ai/embernest" },
  { img: shotKaizenedMobile, label: "Brand / Kaizen Ed", alt: "Kaizen Ed website on a phone", href: "/our-work/kaizened" },
  { img: shotPslMobile, label: "Web / Podcast Studio London", alt: "Podcast Studio London website on a phone", href: "/our-work/podcast-studio-london" },
];

/** Proof without names: the sectors we've delivered in, plus the two clients who've agreed to be named. */
const proofSectors = ["Online retail", "Energy", "Housebuilding", "Media and advertising", "Broadband", "Higher education"];
const proofNamed = ["Podcast Studio London", "Kaizen Ed"];
const proofPromises = ["WCAG 2.2 AA as standard", "You own the code and accounts", "UK based, remote-first"];


const landscape = [
  marketStats.valueGap,
  marketStats.pilotToProduction,
  marketStats.agentsCancelled,
  marketStats.devTrust,
  marketStats.searchClicks,
  marketStats.ukAdoption,
];

const gaps = [
  {
    code: "GAP 01",
    title: "From pilot to production",
    body: "Most AI never leaves the demo. We pick the use case most likely to pay, prove it on your real data in two weeks, then ship it with the guardrails a live service needs.",
    href: "/ai",
    link: "Practical AI",
  },
  {
    code: "GAP 02",
    title: "Software that stays solid",
    body: "AI writes code faster than teams can review it. We keep AI-assisted work scoped, approved and evidenced with EmberNest, so speed doesn't turn into mess.",
    href: "/ai/embernest",
    link: "Governed delivery",
  },
  {
    code: "GAP 03",
    title: "AI costs you can defend",
    body: "Token prices keep falling and bills keep rising. We measure the cost per outcome, cut the spend that buys nothing and set budgets that hold as usage grows.",
    href: "/ai/tokenomics",
    link: "AI tokenomics",
  },
  {
    code: "GAP 04",
    title: "Found when AI answers first",
    body: "Fewer people click through from search now. We make brands, sites and content that people remember and AI tools can understand, cite and point to.",
    href: "/services/websites",
    link: "Brand and web",
  },
];



/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const Home = memo(function Home({ variant = "full" }: HomeProps) {
  /** The full and /home-short versions are now the same lean page; variant is kept so the test route still builds. */
  void variant;
  const codes = { picture: "§ 01", gaps: "§ 02" };
  const [heroRef, heroVisible] = useReveal(0.05);
  const [statsRef, statsVisible] = useReveal();
  const [gapsRef, gapsVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  return (
    <PageShell>
      <div className="bg-[#181F4F] text-white">
        {/* ============================ HERO ============================ */}
        <section ref={heroRef} className="bmk-chalk-grid relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 85% 15%, rgba(96, 38, 106, 0.35) 0%, transparent 55%), radial-gradient(circle at 10% 90%, rgba(248, 92, 112, 0.10) 0%, transparent 50%)",
            }}
          />
          <Container className="relative z-10 pb-14 pt-12 lg:pb-20 lg:pt-16">
            <div className="min-w-0" style={revealStyle(heroVisible)}>
              <div className="mb-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-white/55">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#F85C70]" />
                Studio open · taking on new work
              </div>
              <h1 className="font-display text-[clamp(2rem,4.9vw,4.4rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] [font-stretch:118%]">
                <span className="block">AI is everywhere.</span>{" "}
                <span className="block">Results aren&apos;t.</span>{" "}
                <span className="mt-2 block text-[#F85C70]">We make them real.</span>
              </h1>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-5" style={revealStyle(heroVisible, 0.1)}>
                <Text variant="lead" tone="white-80" className="max-w-[34rem]">
                  bmkrs is a small team of senior makers. We design, build and run practical AI,
                  digital products and brands, and we make sure each one earns its keep: in what it
                  costs, how well it works and what it changes for your business. In short cycles
                  you can see from week one.
                </Text>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
                  <AmpButton asChild size="md" data-testid="button-hero-build">
                    <Link href="/contact">
                      Let&apos;s build something <ArrowRight className="h-4 w-4" />
                    </Link>
                  </AmpButton>
                  <AmpButton asChild size="md" variant="outlineLight" data-testid="button-hero-made">
                    <a href="#picture">See the picture right now</a>
                  </AmpButton>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7" style={revealStyle(heroVisible, 0.2)}>
                <div className="grid h-[240px] grid-cols-3 gap-3 sm:h-[300px] lg:h-[340px]">
                  {heroFigures.map((f, i) => (
                    <Link
                      key={f.label}
                      href={f.href}
                      className={`bmk-tile bmk-cut bmk-cut-sm group relative block overflow-hidden ${i === 0 ? "col-span-3 sm:col-span-1 sm:row-span-1" : "hidden sm:block"}`}
                    >
                      <figure className="absolute inset-0 m-0">
                        <Image
                          src={f.img}
                          alt={f.alt}
                          fill
                          priority={i === 0}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <figcaption className="absolute bottom-0 left-0 right-0 bg-[#181F4F]/90 px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/85 group-hover:text-white">
                          {f.label}
                        </figcaption>
                      </figure>
                      <Corners />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Container>
          <Container className="relative z-10">
            <div className="bmk-ruler" aria-hidden />
          </Container>
        </section>

        {/* ========================= PROOF STRIP ========================= */}
        <section aria-label="Where we've delivered" className="border-b border-white/10 bg-[#141a44]">
          <Container className="py-7 lg:py-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/60 lg:col-span-2">Delivered for</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:col-span-7">
                {proofSectors.map((s) => (
                  <li key={s} className="font-display text-base font-bold tracking-[-0.01em] text-white/85 [font-stretch:110%]">
                    {s}
                  </li>
                ))}
                {proofNamed.map((s) => (
                  <li key={s} className="font-display text-base font-bold tracking-[-0.01em] text-[#F85C70] [font-stretch:110%]">
                    {s}
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-2 border-t border-white/10 pt-5 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {proofPromises.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.1em] text-white/70">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[#F85C70]" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* ===================== THE PICTURE RIGHT NOW ===================== */}
        <section id="picture" ref={statsRef} className="bmk-paper py-20 lg:py-28">
          <Container>
            <SectionHead
              code={codes.picture}
              eyebrow="The picture right now"
              title={<>Adoption is racing ahead. <span className="text-[#F85C70]">Results are not.</span></>}
              lead="We keep a close eye on the research, because it shapes what's worth building. The pattern is clear: almost everyone is trying AI, far fewer are getting value, trust or control from it. That gap is where most of our work sits."
            />
            <StatGrid items={landscape.slice(0, 3)} visible={statsVisible} />
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-white/60">{statsFootnote}</p>
          </Container>
        </section>

        {/* ========================= WHERE WE HELP ========================= */}
        <section ref={gapsRef} className="py-20 lg:py-28">
          <Container>
            <SectionHead
              code={codes.gaps}
              eyebrow="Where we come in"
              title={<>Four gaps we close.</>}
              lead="Each one shows up in the numbers above, and each one has a fix that's practical, measurable and quicker than most people expect."
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {gaps.map((g, i) => (
                <Link key={g.code} href={g.href} className="group block">
                  <BmkCard className="flex h-full flex-col p-7 lg:p-9" style={revealStyle(gapsVisible, i * 0.08)}>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F85C70]">{g.code}</span>
                    <h3 className="mt-6 font-display text-2xl font-extrabold tracking-[-0.02em] [font-stretch:115%] lg:text-3xl">
                      {g.title}
                    </h3>
                    <Text variant="body" tone="white-75" className="mt-4 flex-1">
                      {g.body}
                    </Text>
                    <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-all group-hover:gap-3 group-hover:text-[#F85C70]">
                      {g.link} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </BmkCard>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* ======================== SEE THE WORK ======================== */}
        <section className="bmk-paper py-16 lg:py-24">
          <Container>
            <Link
              href="/our-work"
              className="bmk-dark bmk-cut bmk-cut-lg group relative block h-[320px] overflow-hidden sm:h-[380px] lg:h-[440px]"
              data-testid="link-see-the-work"
            >
              <div className="absolute inset-0 grid grid-cols-1 sm:grid-cols-2">
                <div className="relative">
                  <Image src={shotPslDesktop} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="relative hidden sm:block">
                  <Image src={shotKaizenedDesktop} alt="" fill sizes="50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#181F4F] via-[#181F4F]/70 to-[#181F4F]/10" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-7 sm:flex-row sm:items-end sm:justify-between lg:p-12">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F85C70]">Our work</p>
                  <p className="mt-3 font-display text-3xl font-extrabold leading-[1] tracking-[-0.02em] text-white [font-stretch:115%] lg:text-5xl">
                    See what we&apos;ve made
                  </p>
                  <p className="mt-3 max-w-md text-base text-white/80">
                    Live sites, platforms and our own products, from Podcast Studio London to EmberNest.
                  </p>
                </div>
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center border border-white/40 transition-all group-hover:border-[#F85C70] group-hover:bg-[#F85C70]">
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </div>
            </Link>
          </Container>
        </section>

        {/* =========================== WHY ============================= */}
        <section className="border-t border-white/10 bg-[#141a44] py-20 lg:py-24">
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="bmk-cut relative aspect-[16/9] max-h-[360px] w-full overflow-hidden lg:aspect-square lg:max-h-none">
                  <Image src={imgWorkshop} alt="A small team working through ideas on sticky notes on a glass wall" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                </div>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <Eyebrow className="mb-4">Why bmkrs</Eyebrow>
                <Text variant="h2" tone="white" className="text-3xl md:text-4xl lg:text-5xl">
                  Five people. All senior. All hands-on.
                </Text>
                <Text variant="lead" tone="white-75" className="mt-6">
                  Design, engineering, AI-assisted delivery, delivery leadership and commercial
                  each have a senior owner, and every one of us does the work. No account
                  managers in between, no bench of juniors learning on your budget.
                </Text>
                <Text variant="lead" tone="white-75" className="mt-4">
                  We&apos;re more hands-on than a consultancy and more joined-up than a build
                  shop. And because we run our own products, we know what it costs when something
                  doesn&apos;t work. We spend your money like it&apos;s ours.
                </Text>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F85C70] transition-all hover:gap-3"
                >
                  Meet the team <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================ CTA ============================ */}
        <section ref={ctaRef} className="bmk-chalk-grid relative overflow-hidden border-t border-white/10 py-24 lg:py-36">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at 50% 120%, rgba(248, 92, 112, 0.25) 0%, transparent 60%)" }}
          />
          <Container className="relative z-10 text-center" >
            <div style={revealStyle(ctaVisible)}>
              <Eyebrow className="mb-8">Got an idea, or an AI pilot that&apos;s stuck?</Eyebrow>
              {/* Sized below the home h1, and never broken mid-word on a phone */}
              <h2 className="font-display text-[clamp(1.6rem,7.6vw,4rem)] font-black leading-[0.9] tracking-[-0.03em] [font-stretch:122%] [overflow-wrap:normal]">
                <span className="bmk-outline-text block">Let&apos;s build</span>
                <span className="block text-[#F85C70]">something.</span>
              </h2>
              <Text variant="lead" tone="white-75" className="mx-auto mt-10 max-w-xl">
                No pitch deck. A 30-minute call, an honest view of where to start, and a rough
                price before you hang up.
              </Text>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <AmpButton asChild size="md" data-testid="button-final-cta">
                  <Link href="/contact">
                    Ask for a call <ArrowRight className="h-4 w-4" />
                  </Link>
                </AmpButton>
                <a
                  href="mailto:hello@bmkrs.com"
                  className="font-mono text-sm uppercase tracking-[0.12em] text-white/70 underline-offset-4 hover:text-white hover:underline"
                >
                  hello@bmkrs.com
                </a>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </PageShell>
  );
});

export default Home;
