'use client';

import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useReveal } from "@/hooks/use-intersection-observer";
import { useConsultation } from "@/lib/consultation-context";
import { AmpButton, Container, PageShell } from "@/components/system";
import type { BmkBlock, BmkImageKey, BmkPageContent, BmkPerson } from "@/content/bmk-types";
import { BrowserFrame, SectionHead, revealStyle } from "./primitives";
import { BmkCard, BmkFaq, FilterChips, SpecTags, filterOptions } from "./ui";
import { StatGrid } from "./stat-grid";
import { HeroVisual } from "./hero-visuals";
import { PersonMark } from "./person-mark";
import { SectionNav } from "./section-nav";

import imgVr from "@assets/56_1760470571209.webp";
import imgMegaphone from "@assets/36_1760470798015.webp";
import imgSpeakers from "@assets/46_1760470581285.webp";
import imgHeadphones from "@assets/35_1760470608291.webp";
import imgWhatNow from "@assets/50_1760470599806.webp";
import imgMesh from "@assets/52_1760470651176.webp";
import imgPortrait from "@assets/59_1760471391711.webp";
import imgLaptop from "@assets/66_1760470632126.webp";
import imgWorkshop from "@assets/68_1760470836673.webp";
import imgWorkPsl from "@assets/work/psl-desktop.webp";
import imgWorkPslMobile from "@assets/work/psl-mobile.webp";
import imgWorkKaizened from "@assets/work/kaizened-desktop.webp";
import imgWorkKaizenedMobile from "@assets/work/kaizened-mobile.webp";
import imgWorkEmbernest from "@assets/work/embernest-desktop.webp";
import imgWorkEmbernestMobile from "@assets/work/embernest-mobile.webp";
import imgWorkLandbank from "@assets/work/landbank-desktop.webp";
import imgWorkLandbankMobile from "@assets/work/landbank-mobile.webp";
import imgWorkLazelo from "@assets/work/lazelo-desktop.webp";
import imgWorkLazeloMobile from "@assets/work/lazelo-mobile.webp";
import imgWorkViralyz from "@assets/work/viralyz-desktop.webp";
import imgWorkViralyzMobile from "@assets/work/viralyz-mobile.webp";
import imgWorkFnm from "@assets/work/fnm-desktop.webp";
import imgWorkFnmMobile from "@assets/work/fnm-mobile.webp";
import imgWorkOnescope from "@assets/work/onescope-desktop.webp";

const images: Record<BmkImageKey, { src: StaticImageData; alt: string; top?: boolean; browserLabel?: string }> = {
  vr: { src: imgVr, alt: "Person exploring a virtual reality interface" },
  megaphone: { src: imgMegaphone, alt: "Person speaking through a megaphone" },
  speakers: { src: imgSpeakers, alt: "Broadcast speakers against the sky" },
  headphones: { src: imgHeadphones, alt: "Studio listener wearing headphones" },
  whatNow: { src: imgWhatNow, alt: "Road sign reading What Now" },
  mesh: { src: imgMesh, alt: "Structured network topology" },
  portrait: { src: imgPortrait, alt: "Studio collaborator portrait" },
  laptop: { src: imgLaptop, alt: "Working product session on a laptop" },
  workshop: { src: imgWorkshop, alt: "Team mapping ideas on sticky notes on a glass wall", top: true },
  workPsl: { src: imgWorkPsl, alt: "Podcast Studio London website, home page", top: true, browserLabel: "podcaststudiolondon.com" },
  workPslMobile: { src: imgWorkPslMobile, alt: "Podcast Studio London website on mobile", top: true, browserLabel: "podcaststudiolondon.com" },
  workKaizened: { src: imgWorkKaizened, alt: "Kaizen Ed website, home page", top: true, browserLabel: "kaizened.co.uk" },
  workKaizenedMobile: { src: imgWorkKaizenedMobile, alt: "Kaizen Ed website on mobile", top: true, browserLabel: "kaizened.co.uk" },
  workEmbernest: { src: imgWorkEmbernest, alt: "EmberNest website, home page", top: true, browserLabel: "embernest.ai" },
  workEmbernestMobile: { src: imgWorkEmbernestMobile, alt: "EmberNest website on mobile", top: true, browserLabel: "embernest.ai" },
  workLandbank: { src: imgWorkLandbank, alt: "Landbank Finance property development appraisal platform", top: true, browserLabel: "landbankfinance.com" },
  workLandbankMobile: { src: imgWorkLandbankMobile, alt: "Landbank Finance on mobile", top: true, browserLabel: "landbankfinance.com" },
  workLazelo: { src: imgWorkLazelo, alt: "Lazelo lookalike domain alerts platform", top: true, browserLabel: "lazelo.com" },
  workLazeloMobile: { src: imgWorkLazeloMobile, alt: "Lazelo on mobile", top: true, browserLabel: "lazelo.com" },
  workViralyz: { src: imgWorkViralyz, alt: "Viralyz website, home page", top: true, browserLabel: "viralyz.com" },
  workViralyzMobile: { src: imgWorkViralyzMobile, alt: "Viralyz website on mobile", top: true, browserLabel: "viralyz.com" },
  workFnm: { src: imgWorkFnm, alt: "FreelanceNearMe website, home page", top: true, browserLabel: "freelancenearme.com" },
  workFnmMobile: { src: imgWorkFnmMobile, alt: "FreelanceNearMe website on mobile", top: true, browserLabel: "freelancenearme.com" },
  workOnescope: { src: imgWorkOnescope, alt: "OneScope trading desk interface", top: true, browserLabel: "onescope.io" },
};

function SmartLink({
  href,
  external,
  className,
  style,
  children,
}: {
  href: string;
  external?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    const isSameEcosystem =
      href.includes("app.bmkrs.com") || href.startsWith("http://localhost:3001");
    return (
      <a
        href={href}
        className={className}
        style={style}
        target={href.startsWith("http") && !isSameEcosystem ? "_blank" : undefined}
        rel={href.startsWith("http") && !isSameEcosystem ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

/* ------------------------------------------------------------------ */

function Hero({ hero, people }: { hero: BmkPageContent["hero"]; people?: BmkPerson[] }) {
  const [ref, visible] = useReveal(0.05);
  const visual = hero.visual;
  const img = !visual && hero.image ? images[hero.image] : null;
  const side = Boolean(visual || img);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0D122B] text-[#F6F4EE]">
      <Container className="relative z-10 pb-16 pt-14 lg:pb-24 lg:pt-20">
        <div className={`grid grid-cols-1 gap-12 ${side ? "lg:grid-cols-12" : ""} items-center`}>
          <div className={`min-w-0 ${side ? "lg:col-span-7" : "max-w-4xl"}`} style={revealStyle(visible)}>
            <h1 className="font-display text-[clamp(2.25rem,5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F6F4EE] [font-stretch:106%]">
              {hero.title}
              {hero.accent && (
                <>
                  {" "}
                  <span className="mt-1.5 block text-[#F85C70]">{hero.accent}</span>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-[58ch] text-base leading-[1.68] text-[#F6F4EE]/80 sm:text-lg">
              {hero.lead}
            </p>
            {(hero.primaryCta || hero.secondaryCta) && (
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
                {hero.primaryCta && (
                  <AmpButton asChild size="md" variant="coral">
                    <SmartLink href={hero.primaryCta.href}>
                      {hero.primaryCta.label} <ArrowRight className="h-4 w-4" aria-hidden />
                    </SmartLink>
                  </AmpButton>
                )}
                {hero.secondaryCta && (
                  <AmpButton asChild size="md" variant="outlineLight">
                    <SmartLink href={hero.secondaryCta.href} external={hero.secondaryCta.external}>
                      {hero.secondaryCta.label}
                      {hero.secondaryCta.external && <ArrowUpRight className="h-4 w-4" aria-hidden />}
                    </SmartLink>
                  </AmpButton>
                )}
              </div>
            )}
            {hero.facts && (
              <dl className="mt-12 grid grid-cols-1 divide-y divide-[#F6F4EE]/12 overflow-hidden rounded-xl border border-[#F6F4EE]/12 bg-[#131A3D] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {hero.facts.map((f) => (
                  <div key={f.label} className="px-5 py-4">
                    <dt className="font-mono text-[11px] font-medium text-[#F6F4EE]/60">{f.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#F6F4EE]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {visual && (
            <div className="min-w-0 lg:col-span-5" style={revealStyle(visible, 0.08)}>
              <HeroVisual visual={visual} visible={visible} people={people} />
            </div>
          )}

          {img && (
            <div className="min-w-0 lg:col-span-5" style={revealStyle(visible, 0.1)}>
              {img.browserLabel ? (
                <BrowserFrame label={img.browserLabel} dark>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={`object-cover ${img.top ? "object-top" : ""}`}
                    />
                  </div>
                </BrowserFrame>
              ) : (
                <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#F6F4EE]/14 bg-[#131A3D]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={`object-cover ${img.top ? "object-top" : ""}`}
                  />
                </figure>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ListGridBlock({ block, alt }: { block: Extract<BmkBlock, { type: "grid" }>; alt: boolean }) {
  const [ref, visible] = useReveal();
  return (
    <section
      ref={ref}
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        <ul className="divide-y divide-[#DCD7CA] border-y border-[#DCD7CA]">
          {block.items.map((item, i) => {
            const row = (
              <>
                <span className="font-mono text-xs font-medium tabular-nums text-[#5A607A] sm:pt-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B] transition-colors group-hover:text-[#C2354B] lg:text-[1.75rem]">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-[64ch] text-base leading-[1.65] text-[#464C68]">
                    {item.body}
                  </span>
                  {item.tags?.length ? <SpecTags tags={item.tags} className="mt-4" /> : null}
                </span>
                {item.href && (
                  <span
                    aria-hidden
                    className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] transition-colors group-hover:border-[#0D122B] group-hover:bg-[#0D122B] group-hover:text-[#F6F4EE] sm:flex"
                  >
                    {item.external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </span>
                )}
              </>
            );
            const cls =
              "group grid grid-cols-1 gap-3 py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-start sm:gap-6 lg:py-8";
            return (
              <li key={item.title} style={revealStyle(visible, i * 0.03)}>
                {item.href ? (
                  <SmartLink href={item.href} external={item.external} className={cls}>
                    {row}
                  </SmartLink>
                ) : (
                  <div className={cls}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function ShowcaseBlock({ block }: { block: Extract<BmkBlock, { type: "grid" }> }) {
  const [ref, visible] = useReveal(0.05);
  const { openConsultation } = useConsultation();
  const options = useMemo(() => filterOptions(block.items, (it) => it.group, "All work"), [block.items]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("show");
    const match = options.find((o) => o.value !== "all" && slugify(o.value) === wanted);
    if (match) setFilter(match.value);
  }, [options]);

  const choose = (value: string) => {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("show");
    else url.searchParams.set("show", slugify(value));
    window.history.replaceState(null, "", url);
  };

  const shown = filter === "all" ? block.items : block.items.filter((it) => it.group === filter);
  const promoAt = block.promo ? (shown.length > 4 ? 4 : shown.length) : -1;
  const noun = shown.length === 1 ? "project" : "projects";

  return (
    <section ref={ref} className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-24">
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        {options.length > 2 && (
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <FilterChips label="Filter the work" options={options} value={filter} onChange={choose} />
            <p aria-live="polite" className="shrink-0 font-mono text-xs tabular-nums text-[#5A607A]">
              {shown.length} {noun}
            </p>
          </div>
        )}
        <ul key={filter} className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {shown.map((item, i) => {
            const thumb = item.image ? images[item.image] : undefined;
            const tag = item.tags?.[0];
            const card = (
              <li key={item.title} style={revealStyle(visible, Math.min(i, 4) * 0.05)}>
                <SmartLink href={item.href ?? "#"} external={item.external} className="group flex h-full flex-col">
                  <BrowserFrame label={thumb?.browserLabel ?? item.title}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE8DD]">
                      {thumb ? (
                        <Image
                          src={thumb.src}
                          alt={thumb.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] ${thumb.top ? "object-top" : ""}`}
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="absolute inset-0 flex items-center justify-center font-display text-3xl font-extrabold text-[#0D122B]/15"
                        >
                          {item.title}
                        </span>
                      )}
                    </div>
                  </BrowserFrame>
                  <div className="mt-5 flex items-start justify-between gap-5">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]">
                          {item.title}
                        </h3>
                        {tag && <SpecTags tags={[tag]} />}
                      </div>
                      <p className="mt-2 max-w-[56ch] text-base leading-[1.65] text-[#464C68]">{item.body}</p>
                    </div>
                    {item.href && (
                      <span
                        aria-hidden
                        className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] transition-colors group-hover:border-[#0D122B] group-hover:bg-[#0D122B] group-hover:text-[#F6F4EE]"
                      >
                        {item.external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                      </span>
                    )}
                  </div>
                  {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                </SmartLink>
              </li>
            );
            if (i !== promoAt - 1 || !block.promo) return card;
            return [card, <PromoCard key="promo" promo={block.promo} onOpen={openConsultation} />];
          })}
          {block.promo && promoAt === 0 && <PromoCard promo={block.promo} onOpen={openConsultation} />}
        </ul>
      </Container>
    </section>
  );
}

function PromoCard({
  promo,
  onOpen,
}: {
  promo: NonNullable<Extract<BmkBlock, { type: "grid" }>["promo"]>;
  onOpen: (s?: string) => void;
}) {
  return (
    <li className="overflow-hidden rounded-2xl border border-[#F6F4EE]/12 bg-[#0D122B] p-8 text-[#F6F4EE] md:col-span-2 lg:px-12 lg:py-11">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-3xl">
            {promo.title}
          </p>
          <p className="mt-2.5 text-base leading-[1.65] text-[#F6F4EE]/76">{promo.body}</p>
        </div>
        <AmpButton size="md" variant="coral" onClick={() => onOpen()} className="shrink-0 self-start lg:self-auto">
          {promo.label} <ArrowRight className="h-4 w-4" aria-hidden />
        </AmpButton>
      </div>
    </li>
  );
}

function GridBlock({ block, alt }: { block: Extract<BmkBlock, { type: "grid" }>; alt: boolean }) {
  const [ref, visible] = useReveal();
  if (block.layout === "list") return <ListGridBlock block={block} alt={alt} />;
  if (block.layout === "showcase") return <ShowcaseBlock block={block} />;

  const cols = block.cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  const withThumbs = block.items.some((item) => item.image);

  return (
    <section
      ref={ref}
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        <div className={`grid grid-cols-1 gap-5 ${cols}`}>
          {block.items.map((item, i) => {
            const thumb = item.image ? images[item.image] : undefined;
            const inner = (
              <>
                {withThumbs && (
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden border-b border-[#DCD7CA] bg-[#ECE8DD] lg:-mx-8 lg:-mt-8">
                    {thumb ? (
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    ) : (
                      <span
                        className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-[#0D122B]/15"
                        aria-hidden
                      >
                        {item.title}
                      </span>
                    )}
                  </div>
                )}
                <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-[#464C68] sm:text-base">
                  {item.body}
                </p>
                <SpecTags tags={item.tags} className="mt-5" />
                {item.href && (
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2354B] transition-transform group-hover:translate-x-0.5">
                    Explore {item.external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </span>
                )}
              </>
            );
            return item.href ? (
              <SmartLink
                key={item.title}
                href={item.href}
                external={item.external}
                style={revealStyle(visible, i * 0.04)}
                className="block h-full"
              >
                <BmkCard interactive className="flex h-full flex-col overflow-hidden p-7 lg:p-8">
                  {inner}
                </BmkCard>
              </SmartLink>
            ) : (
              <BmkCard
                key={item.title}
                style={revealStyle(visible, i * 0.04)}
                className="flex h-full flex-col overflow-hidden p-7 lg:p-8"
              >
                {inner}
              </BmkCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function StepsBlock({ block, alt }: { block: Extract<BmkBlock, { type: "steps" }>; alt: boolean }) {
  return (
    <section
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        <ol
          className={`grid grid-cols-1 divide-y divide-[#DCD7CA] overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#FCFBF8] sm:grid-cols-2 sm:divide-x sm:divide-y-0 ${
            block.items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {block.items.map((m, i) => (
            <li key={m.title} className="flex flex-col p-7 lg:p-8">
              <span className="mb-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D122B] font-mono text-xs font-medium tabular-nums text-[#F85C70]">
                0{i + 1}
              </span>
              <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B]">
                {m.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#464C68] sm:text-base">{m.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function SplitBlock({ block, alt }: { block: Extract<BmkBlock, { type: "split" }>; alt: boolean }) {
  const img = block.image ? images[block.image] : null;
  return (
    <section
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className={`${img ? "lg:col-span-6" : "lg:col-span-8"} ${block.reverse && img ? "lg:order-2 lg:col-start-7" : ""}`}>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0D122B] [font-stretch:104%]">
              {block.title}
            </h2>
            {block.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 max-w-[64ch] text-base leading-[1.7] text-[#3E4460] sm:text-lg">
                {p}
              </p>
            ))}
            {block.list && (
              <div className="mt-8 rounded-xl border border-[#DCD7CA] bg-[#F6F4EE] p-6">
                {block.listTitle && (
                  <p className="mb-4 font-sans text-xs font-semibold text-[#0D122B]">{block.listTitle}</p>
                )}
                <ul className={`grid grid-cols-1 gap-x-6 gap-y-2.5 ${img ? "" : "sm:grid-cols-2"}`}>
                  {block.list.map((l) => (
                    <li key={l} className="flex items-start gap-2.5 text-sm leading-[1.55] text-[#2A3050] sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2354B]" aria-hidden />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {img && (
            <div className={`lg:col-span-5 ${block.reverse ? "lg:order-1" : "lg:col-start-8"}`}>
              {img.browserLabel ? (
                <BrowserFrame label={img.browserLabel}>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className={`object-cover ${img.top ? "object-top" : ""}`}
                    />
                  </div>
                </BrowserFrame>
              ) : (
                <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#ECE8DD]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`object-cover ${img.top ? "object-top" : ""}`}
                  />
                </figure>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function LedgerBlock({ block, alt }: { block: Extract<BmkBlock, { type: "ledger" }>; alt: boolean }) {
  return (
    <section
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        <ul className="divide-y divide-[#DCD7CA] border-y border-[#DCD7CA]">
          {block.items.map((r, i) => (
            <li
              key={r.title}
              className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs tabular-nums text-[#5A607A] sm:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="sm:col-span-7">
                <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B]">
                  {r.title}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-base leading-[1.65] text-[#464C68]">{r.body}</p>
              </div>
              <div className="sm:col-span-4 sm:text-right">
                {r.meta && (
                  <span className="inline-flex items-center rounded-full border border-[#DCD7CA] bg-[#ECE8DD]/80 px-3 py-1 font-mono text-xs font-medium text-[#0D122B]">
                    {r.meta}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
        {block.footnote && (
          <p className="mt-5 font-mono text-xs text-[#5A607A]">{block.footnote}</p>
        )}
      </Container>
    </section>
  );
}

function StatsBlock({ block }: { block: Extract<BmkBlock, { type: "stats" }> }) {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-24">
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        <StatGrid items={block.items} visible={visible} />
        {block.footnote && (
          <p className="mt-5 font-mono text-xs text-[#5A607A]">{block.footnote}</p>
        )}
      </Container>
    </section>
  );
}

function CalloutBlock({ block }: { block: Extract<BmkBlock, { type: "callout" }> }) {
  return (
    <section className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-14 lg:py-18">
      <Container>
        <SmartLink href={block.href} external={block.external} className="group block">
          <div className="bmk-card-interactive flex flex-col justify-between gap-8 rounded-2xl border border-[#F6F4EE]/12 bg-[#0D122B] p-8 text-[#F6F4EE] lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.02em] lg:text-3xl">
                {block.title}
              </h2>
              <p className="mt-3 text-base leading-[1.65] text-[#F6F4EE]/76">{block.body}</p>
            </div>
            <span className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-lg bg-[#F85C70] px-5 text-sm font-semibold text-[#0D122B] transition-colors group-hover:bg-[#E2495D]">
              {block.linkLabel} {block.external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </span>
          </div>
        </SmartLink>
      </Container>
    </section>
  );
}

function StatementBlock({ block }: { block: Extract<BmkBlock, { type: "statement" }> }) {
  return (
    <section className="border-y border-[#F6F4EE]/10 bg-[#0D122B] py-20 text-[#F6F4EE] lg:py-28">
      <Container>
        <p className="max-w-4xl font-display text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] [font-stretch:106%]">
          {block.text} {block.accent && <span className="text-[#F85C70]">{block.accent}</span>}
        </p>
      </Container>
    </section>
  );
}

function QuoteBlock({ block }: { block: Extract<BmkBlock, { type: "quote" }> }) {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className="border-b border-[#DCD7CA] bg-[#ECE8DD] py-20 text-[#0D122B] lg:py-28">
      <Container>
        <figure className="max-w-4xl" style={revealStyle(visible)}>
          <blockquote className="font-display text-2xl font-bold leading-[1.25] tracking-[-0.02em] text-[#0D122B] sm:text-3xl lg:text-4xl">
            &ldquo;{block.text}&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#F85C70]" />
            <span>
              <span className="block font-semibold text-[#0D122B]">{block.name}</span>
              {block.role && <span className="block font-mono text-xs text-[#5A607A]">{block.role}</span>}
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function FaqBlock({ block, alt }: { block: Extract<BmkBlock, { type: "faq" }>; alt: boolean }) {
  return (
    <section
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} />
        <BmkFaq items={block.items} />
      </Container>
    </section>
  );
}

function LinksBlock({ block, alt }: { block: Extract<BmkBlock, { type: "links" }>; alt: boolean }) {
  return (
    <section
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((l) => (
            <SmartLink key={l.href + l.label} href={l.href} external={l.external} className="group block h-full">
              <BmkCard interactive className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]">
                      {l.label}
                    </h3>
                    {l.external ? (
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#C2354B]" />
                    ) : (
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#C2354B] transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#464C68]">{l.desc}</p>
                </div>
              </BmkCard>
            </SmartLink>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PeopleBlock({ block, alt }: { block: Extract<BmkBlock, { type: "people" }>; alt: boolean }) {
  return (
    <section
      className={`border-b border-[#DCD7CA] py-20 lg:py-24 ${alt ? "bg-[#FCFBF8]" : "bg-[#F6F4EE]"} text-[#0D122B]`}
    >
      <Container>
        <SectionHead title={block.title} lead={block.lead} />
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((p, i) => (
            <li key={p.name}>
              <BmkCard className="flex h-full flex-col p-7">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-[#0D122B] p-1">
                    <PersonMark name={p.name} hair={p.portrait} index={i} size={64} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B]">
                      {p.name}
                    </h3>
                    <p className="font-mono text-xs text-[#C2354B]">{p.role}</p>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-sm leading-[1.68] text-[#464C68]">{p.bio}</p>
                {p.focus && p.focus.length > 0 && (
                  <SpecTags tags={p.focus} className="mt-5" />
                )}
                {p.linkedin && (
                  <a
                    href={p.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D122B] hover:text-[#C2354B]"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </BmkCard>
            </li>
          ))}
        </ul>
        {block.note && (
          <p className="mt-8 max-w-3xl text-sm leading-[1.65] text-[#464C68]">{block.note}</p>
        )}
      </Container>
    </section>
  );
}

function CtaSection({
  cta,
  onOpen,
}: {
  cta: NonNullable<BmkPageContent["cta"]>;
  onOpen: (s?: string) => void;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0D122B] py-20 text-[#F6F4EE] lg:py-28">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#F6F4EE]/12 bg-[#131A3D] p-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.35rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F6F4EE] [font-stretch:106%]">
              {cta.title}{" "}
              {cta.accent && <span className="text-[#F85C70]">{cta.accent}</span>}
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.68] text-[#F6F4EE]/78 sm:text-lg">
              {cta.lead}
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <AmpButton size="lg" variant="coral" onClick={() => onOpen(cta.serviceType)}>
              {cta.label ?? "Ask for a call"} <ArrowRight className="h-4 w-4" aria-hidden />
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
  );
}

const defaultCta: NonNullable<BmkPageContent["cta"]> = {
  title: "Let's build",
  accent: "something.",
  lead: "No pitch deck. A 30-minute call, an honest view of where to start, and a rough price before you hang up.",
};

/* ------------------------------------------------------------------ */

const crumbLabels: Record<string, string> = { "/ai": "AI and automation", "/services": "What we do" };

function pageJsonLd(page: BmkPageContent) {
  const site = "https://www.bmkrs.com";
  const url = `${site}${page.path}`;
  const segments = page.path.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", item: `${site}/` }];
  segments.forEach((_, i) => {
    const path = `/${segments.slice(0, i + 1).join("/")}`;
    const isLast = i === segments.length - 1;
    if (!isLast && !crumbLabels[path]) return;
    crumbs.push({
      name: isLast ? page.hero.eyebrow : (crumbLabels[path] ?? path.slice(1)),
      item: `${site}${path}`,
    });
  });
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      isPartOf: { "@id": `${site}/#website` },
      inLanguage: "en-GB",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.item,
      })),
    },
  ];
  if (page.path.startsWith("/services") || page.path.startsWith("/ai")) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.hero.eyebrow,
      serviceType: page.cta?.serviceType ?? page.hero.eyebrow,
      description: page.metaDescription,
      url,
      provider: { "@id": `${site}/#organisation` },
      areaServed: [{ "@type": "Country", name: "United Kingdom" }, { "@type": "Place", name: "Europe" }],
    });
  }
  const people = page.blocks.flatMap((b) => (b.type === "people" ? b.items : []));
  for (const p of people) {
    graph.push({
      "@type": "Person",
      name: p.name,
      jobTitle: p.role,
      description: p.bio,
      worksFor: { "@id": `${site}/#organisation` },
      ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
      ...(p.focus?.length ? { knowsAbout: p.focus } : {}),
    });
  }
  const faqs = page.blocks.flatMap((b) => (b.type === "faq" ? b.items : []));
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function BmkPage({ page }: { page: BmkPageContent }) {
  const { openConsultation } = useConsultation();
  let alt = false;
  return (
    <PageShell className="bg-[#F6F4EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(page)) }}
      />
      <Hero hero={page.hero} people={page.blocks.flatMap((b) => (b.type === "people" ? b.items : []))} />
      <SectionNav />
      {page.blocks.map((block, i) => {
        if (block.type !== "callout" && block.type !== "statement" && block.type !== "quote") alt = !alt;
        const key = `${block.type}-${i}`;
        return renderBlock(block, key, alt);
      })}
      <CtaSection cta={page.cta ?? defaultCta} onOpen={openConsultation} />
    </PageShell>
  );
}

function renderBlock(block: BmkBlock, key: string, alt: boolean) {
  switch (block.type) {
    case "grid":
      return <GridBlock key={key} block={block} alt={!alt} />;
    case "steps":
      return <StepsBlock key={key} block={block} alt={!alt} />;
    case "split":
      return <SplitBlock key={key} block={block} alt={!alt} />;
    case "ledger":
      return <LedgerBlock key={key} block={block} alt={!alt} />;
    case "callout":
      return <CalloutBlock key={key} block={block} />;
    case "statement":
      return <StatementBlock key={key} block={block} />;
    case "quote":
      return <QuoteBlock key={key} block={block} />;
    case "faq":
      return <FaqBlock key={key} block={block} alt={!alt} />;
    case "links":
      return <LinksBlock key={key} block={block} alt={!alt} />;
    case "people":
      return <PeopleBlock key={key} block={block} alt={!alt} />;
    case "stats":
      return <StatsBlock key={key} block={block} />;
    default:
      return null;
  }
}
