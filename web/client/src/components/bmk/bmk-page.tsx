'use client';

import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useReveal } from "@/hooks/use-intersection-observer";
import { useConsultation } from "@/lib/consultation-context";
import { AmpButton, Container, Eyebrow, PageShell, Text } from "@/components/system";
import type { BmkBlock, BmkImageKey, BmkPageContent } from "@/content/bmk-types";
import { Corners, SectionHead, SnapLine, revealStyle } from "./primitives";
import { BmkCard, BmkFaq, FilterChips, SpecTags, filterOptions } from "./ui";
import { StatGrid } from "./stat-grid";
import { HeroVisual } from "./hero-visuals";
import { PersonMark } from "./person-mark";
import { SectionNav } from "./section-nav";
import type { BmkPerson } from "@/content/bmk-types";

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
import imgWorkViralyz from "@assets/work/viralyz-desktop.webp";
import imgWorkViralyzMobile from "@assets/work/viralyz-mobile.webp";
import imgWorkFnm from "@assets/work/fnm-desktop.webp";
import imgWorkFnmMobile from "@assets/work/fnm-mobile.webp";
import imgWorkOnescope from "@assets/work/onescope-desktop.webp";

/** `top`: a screenshot, so crop from the top of the page rather than the centre. */
const images: Record<BmkImageKey, { src: StaticImageData; alt: string; top?: boolean }> = {
  vr: { src: imgVr, alt: "Person exploring a virtual reality interface" },
  megaphone: { src: imgMegaphone, alt: "Person shouting through a megaphone against a yellow wall" },
  speakers: { src: imgSpeakers, alt: "Loudspeakers on a pole against a violet sky" },
  headphones: { src: imgHeadphones, alt: "Person in a red jumper wearing headphones" },
  whatNow: { src: imgWhatNow, alt: "Road sign reading What Now against a blue sky" },
  mesh: { src: imgMesh, alt: "Abstract violet data mesh" },
  portrait: { src: imgPortrait, alt: "Smiling person in an orange jumper against a purple wall" },
  laptop: { src: imgLaptop, alt: "Hands holding an open laptop" },
  workshop: { src: imgWorkshop, alt: "A team mapping ideas on sticky notes on a glass wall", top: true },
  workPsl: { src: imgWorkPsl, alt: "Podcast Studio London website, home page", top: true },
  workPslMobile: { src: imgWorkPslMobile, alt: "Podcast Studio London website on a phone", top: true },
  workKaizened: { src: imgWorkKaizened, alt: "Kaizen Ed website, home page", top: true },
  workKaizenedMobile: { src: imgWorkKaizenedMobile, alt: "Kaizen Ed website on a phone", top: true },
  workEmbernest: { src: imgWorkEmbernest, alt: "EmberNest website, home page", top: true },
  workEmbernestMobile: { src: imgWorkEmbernestMobile, alt: "EmberNest website on a phone", top: true },
  workViralyz: { src: imgWorkViralyz, alt: "Viralyz website, home page", top: true },
  workViralyzMobile: { src: imgWorkViralyzMobile, alt: "Viralyz website on a phone", top: true },
  workFnm: { src: imgWorkFnm, alt: "FreelanceNearMe website, home page", top: true },
  workFnmMobile: { src: imgWorkFnmMobile, alt: "FreelanceNearMe website on a phone", top: true },
  workOnescope: { src: imgWorkOnescope, alt: "OneScope website, home page", top: true },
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
    return (
      <a href={href} className={className} style={style} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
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
    <section ref={ref} className="bmk-chalk-grid relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 15%, rgba(96, 38, 106, 0.35) 0%, transparent 55%), radial-gradient(circle at 10% 90%, rgba(248, 92, 112, 0.10) 0%, transparent 50%)",
        }}
      />
      <Container className="relative z-10 pb-14 pt-12 lg:pb-20 lg:pt-16">
        <div className={`grid grid-cols-1 gap-12 ${side ? "lg:grid-cols-12" : ""} ${visual ? "items-center" : "items-end"}`}>
          <div className={`min-w-0 ${side ? "lg:col-span-7" : "max-w-4xl"}`} style={revealStyle(visible)}>
            <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="text-white/60">{hero.code}</span>
              <span className="h-px w-8 bg-[#F85C70]" aria-hidden />
              <span className="text-[#F85C70]">{hero.eyebrow}</span>
            </div>
            <h1 className="font-display text-[clamp(1.85rem,6.4vw,3.25rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] [font-stretch:115%] lg:text-[clamp(2.5rem,3.6vw,3.5rem)]">
              {hero.title}
              {hero.accent && <>{" "}<span className="mt-2 block text-[#F85C70]">{hero.accent}</span></>}
            </h1>
            <Text variant="lead" tone="white-80" className="mt-7 max-w-[38rem]">
              {hero.lead}
            </Text>
            {(hero.primaryCta || hero.secondaryCta) && (
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                {hero.primaryCta && (
                  <AmpButton asChild size="md">
                    <Link href={hero.primaryCta.href}>
                      {hero.primaryCta.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </AmpButton>
                )}
                {hero.secondaryCta && (
                  <AmpButton asChild size="md" variant="outlineLight">
                    <SmartLink href={hero.secondaryCta.href} external={hero.secondaryCta.external}>
                      {hero.secondaryCta.label}
                    </SmartLink>
                  </AmpButton>
                )}
              </div>
            )}
            {hero.facts && (
              <dl className="mt-12 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
                {hero.facts.map((f) => (
                  <div key={f.label} className="bg-[#181F4F] p-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-white/60">{f.label}</dt>
                    <dd className="mt-1.5 text-sm font-semibold text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {visual && (
            <div className="min-w-0 lg:col-span-5" style={revealStyle(visible, 0.1)}>
              <HeroVisual visual={visual} visible={visible} people={people} />
            </div>
          )}
          {img && (
            <div className="min-w-0 lg:col-span-5" style={revealStyle(visible, 0.15)}>
              <figure className="bmk-tile bmk-cut bmk-cut-lg group relative aspect-[16/9] max-h-[380px] w-full overflow-hidden lg:aspect-auto lg:h-[460px] lg:max-h-none">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${img.top ? "object-top" : ""}`}
                />
                <Corners />
              </figure>
            </div>
          )}
        </div>
      </Container>
      <Container className="relative z-10">
        <div className="bmk-ruler" aria-hidden />
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** Full-width rows: number, title and one line, then the link. Reads like a contents page. */
function ListGridBlock({ block, alt }: { block: Extract<BmkBlock, { type: "grid" }>; alt: boolean }) {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        <ul className="border-t border-white/10">
          {block.items.map((item, i) => {
            const row = (
              <>
                <span className="font-mono text-xs tracking-[0.14em] text-white/50 sm:pt-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block font-display text-2xl font-extrabold tracking-[-0.015em] [font-stretch:112%] transition-colors group-hover:text-[#F85C70] lg:text-3xl">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-base leading-relaxed text-white/75">{item.body}</span>
                  {item.tags?.length ? <SpecTags tags={item.tags} className="mt-4" /> : null}
                </span>
                {item.href && (
                  <span aria-hidden className="hidden h-11 w-11 shrink-0 items-center justify-center border border-white/20 transition-all group-hover:border-[#F85C70] group-hover:bg-[#F85C70] sm:flex">
                    {item.external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </span>
                )}
              </>
            );
            const cls = "group grid grid-cols-1 gap-3 py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-start sm:gap-6 lg:py-8";
            return (
              <li key={item.title} className="border-b border-white/10" style={revealStyle(visible, i * 0.04)}>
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

/**
 * Portfolio index: big cover cards, filter chips built from each card's group, a live
 * count, and a promo card inside the grid. The filter is kept in the address (?show=),
 * so a filtered view can be shared and survives the back button.
 */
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
  // The promo is a full-width band, so card rows always pair up: after the fourth card
  // when more follow, otherwise at the end.
  const promoAt = block.promo ? (shown.length > 4 ? 4 : shown.length) : -1;
  const noun = shown.length === 1 ? "project" : "projects";

  return (
    <section ref={ref} className="border-t border-white/10 py-20 lg:py-24">
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        {options.length > 2 && (
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <FilterChips label="Filter the work" options={options} value={filter} onChange={choose} />
            <p aria-live="polite" className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-white/60">
              {shown.length} {noun}
            </p>
          </div>
        )}
        <ul key={filter} className="grid grid-cols-1 gap-x-8 gap-y-14 animate-in fade-in duration-500 md:grid-cols-2">
          {shown.map((item, i) => {
            const thumb = item.image ? images[item.image] : undefined;
            const tag = item.tags?.[0];
            const card = (
              <li key={item.title} style={revealStyle(visible, Math.min(i, 4) * 0.06)}>
                <SmartLink href={item.href ?? "#"} external={item.external} className="group block">
                  <figure className="bmk-cut bmk-cut-sm relative aspect-[16/10] overflow-hidden bg-[#E9E5DC]">
                    {thumb ? (
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${thumb.top ? "object-top" : ""}`}
                      />
                    ) : (
                      <span aria-hidden className="absolute inset-0 flex items-center justify-center font-display text-4xl font-black uppercase text-[#181F4F]/15 [font-stretch:120%]">
                        {item.title}
                      </span>
                    )}
                    {tag && (
                      <span className="bmk-dark absolute left-4 top-4 bg-[#181F4F]/90 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                        {tag}
                      </span>
                    )}
                  </figure>
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-extrabold tracking-[-0.015em] [font-stretch:112%] lg:text-[1.75rem]">
                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                          {item.title}
                        </span>
                      </h3>
                      <p className="mt-2.5 max-w-[34rem] text-base leading-relaxed text-white/75">{item.body}</p>
                      {item.group && (
                        <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-white/55">{item.group}</p>
                      )}
                    </div>
                    {item.href && (
                      <span aria-hidden className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 transition-all duration-300 group-hover:border-[#F85C70] group-hover:bg-[#F85C70] group-hover:text-white">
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

function PromoCard({ promo, onOpen }: { promo: NonNullable<Extract<BmkBlock, { type: "grid" }>["promo"]>; onOpen: (s?: string) => void }) {
  return (
    <li className="bmk-dark bmk-cut bmk-cut-sm relative overflow-hidden bg-[#181F4F] p-8 text-white md:col-span-2 lg:px-12 lg:py-11">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 100% 0%, rgba(248, 92, 112, 0.3) 0%, transparent 50%)" }}
      />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          {promo.eyebrow && <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F85C70]">{promo.eyebrow}</p>}
          <p className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] [font-stretch:115%] lg:text-4xl">
            {promo.title}
          </p>
          <p className="mt-3 text-base leading-relaxed text-white/75">{promo.body}</p>
        </div>
        <AmpButton size="md" onClick={() => onOpen()} className="shrink-0 self-start lg:self-auto">
          {promo.label} <ArrowRight className="h-4 w-4" />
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
  // When any card has a thumbnail, every card gets the same image area so the row stays even.
  const withThumbs = block.items.some((item) => item.image);
  return (
    <section ref={ref} className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        <div className={`grid grid-cols-1 border-l border-t border-white/10 ${cols}`}>
          {block.items.map((item, i) => {
            const thumb = item.image ? images[item.image] : undefined;
            const inner = (
              <>
                <span
                  aria-hidden
                  className="absolute left-0 top-0 z-10 h-[2px] w-0 bg-[#F85C70] transition-all duration-500 group-hover:w-full"
                />
                {withThumbs && (
                  <div className="relative -mx-8 -mt-8 mb-8 aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#10153a] lg:-mx-10 lg:-mt-10">
                    {thumb ? (
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-black uppercase tracking-[-0.02em] text-white/15 [font-stretch:120%]" aria-hidden>
                        {item.title}
                      </span>
                    )}
                  </div>
                )}
                {item.code && <span className="font-mono text-xs tracking-[0.14em] text-[#F85C70]">{item.code}</span>}
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.01em] [font-stretch:110%]">{item.title}</h3>
                <Text variant="small" tone="white-70" className="mt-3 flex-1">
                  {item.body}
                </Text>
                <SpecTags tags={item.tags} className="mt-6" />
                {item.href && (
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F85C70] transition-all group-hover:gap-3">
                    Find out more {item.external ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowRight className="h-3 w-3" />}
                  </span>
                )}
              </>
            );
            const cls =
              "group relative flex flex-col border-b border-r border-white/10 p-8 transition-colors duration-300 hover:bg-white/[0.03] lg:p-10";
            return item.href ? (
              <SmartLink key={item.title} href={item.href} external={item.external} className={cls} style={revealStyle(visible, i * 0.05)}>
                {inner}
              </SmartLink>
            ) : (
              <div key={item.title} className={cls} style={revealStyle(visible, i * 0.05)}>
                {inner}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function StepsBlock({ block, alt }: { block: Extract<BmkBlock, { type: "steps" }>; alt: boolean }) {
  return (
    <section className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        <ol className={`grid grid-cols-1 gap-10 sm:grid-cols-2 ${block.items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:gap-0`}>
          {block.items.map((m, i) => (
            <li key={m.title} className="relative lg:pr-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F85C70] font-mono text-xs text-[#F85C70]">
                  {i + 1}
                </span>
                {i < block.items.length - 1 && <SnapLine className="hidden flex-1 lg:block" />}
              </div>
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] [font-stretch:115%] lg:text-[1.7rem]">
                {m.title}
              </h3>
              <Text variant="small" tone="white-70" className="mt-2 max-w-[18rem]">
                {m.body}
              </Text>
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
    <section className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <div className="mb-8 flex items-center gap-4">
          <span className="font-mono text-xs tracking-[0.12em] text-white/60">{block.code}</span>
          <SnapLine className="flex-1" />
        </div>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className={`${img ? "lg:col-span-6" : "lg:col-span-9"} ${block.reverse && img ? "lg:order-2 lg:col-start-7" : ""}`}>
            <Eyebrow className="mb-4">{block.eyebrow}</Eyebrow>
            <Text variant="h2" tone="white" className="text-3xl md:text-4xl lg:text-[2.6rem]">
              {block.title}
            </Text>
            {block.paragraphs.map((p) => (
              <Text key={p.slice(0, 24)} variant="lead" tone="white-75" className="mt-5">
                {p}
              </Text>
            ))}
            {block.list && (
              <div className="mt-9 border-t border-white/10 pt-7">
                {block.listTitle && (
                  <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-white/60">{block.listTitle}</p>
                )}
                <ul className={`grid grid-cols-1 gap-x-8 gap-y-3 ${img ? "" : "sm:grid-cols-2"}`}>
                  {block.list.map((l) => (
                    <li key={l} className="flex items-start gap-3 text-base text-white/85">
                      <span className="mt-[0.6rem] h-px w-4 shrink-0 bg-[#F85C70]" aria-hidden />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {img && (
            <div className={`lg:col-span-5 ${block.reverse ? "lg:order-1" : "lg:col-start-8"}`}>
              <figure className="bmk-cut relative aspect-[16/9] max-h-[360px] w-full overflow-hidden lg:aspect-[4/3] lg:max-h-none">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className={`object-cover ${img.top ? "object-top" : ""}`} />
              </figure>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function LedgerBlock({ block, alt }: { block: Extract<BmkBlock, { type: "ledger" }>; alt: boolean }) {
  return (
    <section className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        <ul className="border-t border-white/10">
          {block.items.map((r, i) => (
            <li key={r.title} className="group grid grid-cols-1 gap-3 border-b border-white/10 py-7 sm:grid-cols-12 sm:gap-6">
              <span className="font-mono text-xs tracking-[0.14em] text-white/60 sm:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="sm:col-span-11">
                <h3 className="font-display text-xl font-extrabold tracking-[-0.01em] [font-stretch:112%] transition-colors group-hover:text-[#F85C70] lg:text-2xl">
                  {r.title}
                </h3>
                <Text variant="body" tone="white-75" className="mt-2 max-w-2xl">
                  {r.body}
                </Text>
                {r.meta && (
                  <p className="mt-4 inline-flex items-center gap-2 border-l-2 border-[#F85C70] pl-3 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-[#F85C70]">
                    {r.meta}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        {block.footnote && (
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-white/60">{block.footnote}</p>
        )}
      </Container>
    </section>
  );
}

function StatsBlock({ block, alt }: { block: Extract<BmkBlock, { type: "stats" }>; alt: boolean }) {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        <StatGrid items={block.items} visible={visible} />
        {block.footnote && (
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-white/60">{block.footnote}</p>
        )}
      </Container>
    </section>
  );
}

function CalloutBlock({ block }: { block: Extract<BmkBlock, { type: "callout" }> }) {
  return (
    <section className="border-t border-white/10 py-14 lg:py-16">
      <Container>
        <SmartLink href={block.href} external={block.external} className="group block">
          <BmkCard className="flex flex-col gap-6 overflow-hidden border-[#F85C70]/40 p-8 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{ background: "radial-gradient(circle at 0% 0%, rgba(248, 92, 112, 0.14) 0%, transparent 55%)" }}
          />
          <div className="relative max-w-2xl">
            <Eyebrow className="mb-3">{block.eyebrow}</Eyebrow>
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.015em] [font-stretch:112%] lg:text-4xl">
              {block.title}
            </h2>
            <Text variant="body" tone="white-75" className="mt-4">
              {block.body}
            </Text>
          </div>
          <span className="relative inline-flex w-fit shrink-0 items-center gap-2 border border-[#F85C70]/60 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#F85C70] transition-all group-hover:gap-3 group-hover:bg-[#F85C70] group-hover:text-[#181F4F]">
            {block.linkLabel} {block.external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </span>
          </BmkCard>
        </SmartLink>
      </Container>
    </section>
  );
}

function StatementBlock({ block }: { block: Extract<BmkBlock, { type: "statement" }> }) {
  return (
    <section className="bmk-chalk-grid border-t border-white/10 py-20 lg:py-28">
      <Container>
        <p className="max-w-5xl font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.02em] [font-stretch:116%] sm:text-4xl lg:text-6xl">
          {block.text} {block.accent && <span className="text-[#F85C70]">{block.accent}</span>}
        </p>
      </Container>
    </section>
  );
}

/** A client's own words: big, on light paper, with a coral rule and their name. */
function QuoteBlock({ block }: { block: Extract<BmkBlock, { type: "quote" }> }) {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className="bmk-paper border-t border-white/10 py-20 lg:py-28">
      <Container>
        <figure className="max-w-4xl" style={revealStyle(visible)}>
          <span aria-hidden className="block font-display text-7xl font-black leading-none text-[#F85C70]">&ldquo;</span>
          <blockquote className="mt-2 font-display text-2xl font-bold leading-[1.25] tracking-[-0.01em] [font-stretch:108%] sm:text-3xl lg:text-4xl">
            {block.text}
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span aria-hidden className="h-px w-10 bg-[#F85C70]" />
            <span>
              <span className="block font-semibold">{block.name}</span>
              {block.role && <span className="block font-mono text-xs uppercase tracking-[0.12em] text-white/60">{block.role}</span>}
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function FaqBlock({ block, alt }: { block: Extract<BmkBlock, { type: "faq" }>; alt: boolean }) {
  return (
    <section className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow="Questions" title={block.title} />
        <BmkFaq items={block.items} />
      </Container>
    </section>
  );
}

function LinksBlock({ block, alt }: { block: Extract<BmkBlock, { type: "links" }>; alt: boolean }) {
  return (
    <section className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((l) => (
            <SmartLink key={l.href + l.label} href={l.href} external={l.external} className="group block">
              <BmkCard className="h-full p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold [font-stretch:108%]">{l.label}</h3>
                {l.external ? (
                  <ArrowUpRight className="h-4 w-4 text-[#F85C70]" />
                ) : (
                  <ArrowRight className="h-4 w-4 text-[#F85C70] transition-transform group-hover:translate-x-1" />
                )}
              </div>
              <Text variant="small" tone="white-70" className="mt-2">
                {l.desc}
              </Text>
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
    <section className={`border-t border-white/10 py-20 lg:py-24 ${alt ? "bg-[#10153a]" : ""}`}>
      <Container>
        <SectionHead code={block.code} eyebrow={block.eyebrow} title={block.title} lead={block.lead} />
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((p, i) => (
            <li key={p.name}>
              <BmkCard className="flex h-full flex-col p-7">
                <div className="flex items-center gap-5">
                  <PersonMark name={p.name} hair={p.portrait} index={i} size={76} />
                  <div>
                    <h3 className="font-display text-xl font-bold [font-stretch:108%]">{p.name}</h3>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F85C70]">{p.role}</p>
                  </div>
                </div>
                <Text variant="small" tone="white-70" className="mt-5 flex-1">
                  {p.bio}
                </Text>
                {p.focus && p.focus.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} focuses on`}>
                    {p.focus.map((f) => (
                      <li key={f} className="border border-white/15 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.1em] text-white/70">
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                {p.linkedin && (
                  <a
                    href={p.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-[#F85C70]"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </BmkCard>
            </li>
          ))}
        </ul>
        {block.note && (
          <Text variant="small" tone="white-70" className="mt-8 max-w-3xl">
            {block.note}
          </Text>
        )}
      </Container>
    </section>
  );
}

type ClosingAction = { href: string; label: string };

function CtaSection({ cta, onOpen, action }: { cta: NonNullable<BmkPageContent["cta"]>; onOpen: (s?: string) => void; action?: ClosingAction }) {
  return (
    <section className="bmk-chalk-grid relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 120%, rgba(248, 92, 112, 0.25) 0%, transparent 60%)" }}
      />
      <Container className="relative z-10 text-center">
        {/* A closing h2, sized below the page's h1, and never broken mid-word on a phone */}
        <h2 className="font-display text-[clamp(1.6rem,7.6vw,3.25rem)] font-black leading-[0.92] tracking-[-0.03em] [font-stretch:122%] [overflow-wrap:normal]">
          <span className="bmk-outline-text block">{cta.title}</span>
          {cta.accent && <span className="block text-[#F85C70]">{cta.accent}</span>}
        </h2>
        <Text variant="lead" tone="white-75" className="mx-auto mt-8 max-w-xl">
          {cta.lead}
        </Text>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {action ? (
            <AmpButton asChild size="md">
              <Link href={action.href}>{action.label} <ArrowRight className="h-4 w-4" /></Link>
            </AmpButton>
          ) : (
            <AmpButton size="md" onClick={() => onOpen(cta.serviceType)}>
              {cta.label ?? "Ask for a call"} <ArrowRight className="h-4 w-4" />
            </AmpButton>
          )}
          <a
            href="mailto:hello@bmkrs.com"
            className="font-mono text-sm uppercase tracking-[0.12em] text-white/70 underline-offset-4 hover:text-white hover:underline"
          >
            hello@bmkrs.com
          </a>
        </div>
      </Container>
    </section>
  );
}

/**
 * Section numbers ("§ 01") follow the sections actually shown, so a page never jumps from
 * § 01 to § 03 when a block without a number (a statement or callout) sits between them.
 */
function numberSections(blocks: BmkBlock[]): BmkBlock[] {
  let n = 0;
  return blocks.map((b) =>
    "code" in b && typeof b.code === "string" && b.code.trim().startsWith("§")
      ? ({ ...b, code: `§ ${String(++n).padStart(2, "0")}` } as BmkBlock)
      : b,
  );
}

const defaultCta: NonNullable<BmkPageContent["cta"]> = {
  title: "Let's build",
  accent: "something.",
  lead: "No pitch deck. A 30-minute call, an honest view of where to start, and a rough price before you hang up.",
};

/* ------------------------------------------------------------------ */

/** Structured data for an inner page, rendered into the server HTML: breadcrumbs, the service it describes, and its FAQs. */
const crumbLabels: Record<string, string> = { "/ai": "AI and automation", "/services": "What we do" };

function pageJsonLd(page: BmkPageContent) {
  const site = "https://www.bmkrs.com";
  const url = `${site}${page.path}`;
  const segments = page.path.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", item: `${site}/` }];
  segments.forEach((_, i) => {
    const path = `/${segments.slice(0, i + 1).join("/")}`;
    const isLast = i === segments.length - 1;
    if (!isLast && !crumbLabels[path]) return; // skip levels with no page of their own, such as /for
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
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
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
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function BmkPage({ page, closingAction }: { page: BmkPageContent; closingAction?: ClosingAction }) {
  const { openConsultation } = useConsultation();
  let alt = false;
  return (
    <PageShell className="bg-[#181F4F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(page)) }}
      />
      <div className="bg-[#181F4F] text-white">
        <Hero hero={page.hero} people={page.blocks.flatMap((b) => (b.type === "people" ? b.items : []))} />
        <SectionNav />
        {numberSections(page.blocks).map((block, i) => {
          if (block.type !== "callout" && block.type !== "statement" && block.type !== "quote") alt = !alt;
          const key = `${block.type}-${i}`;
          const rendered = renderBlock(block, key, alt);
          return isPaper(block, page.style) ? (
            <div key={key} className="bmk-paper">
              {rendered}
            </div>
          ) : (
            rendered
          );
        })}
        <CtaSection cta={page.cta ?? defaultCta} onOpen={openConsultation} action={closingAction} />
      </div>
    </PageShell>
  );
}

/**
 * Which sections sit on light paper, by page style, so each kind of page has its
 * own rhythm: figures on AI pages, the team and story on About, the work itself on
 * portfolio pages. Stats are always light, so the sourced figures stand out.
 */
function isPaper(block: BmkBlock, style: BmkPageContent["style"]): boolean {
  if (block.type === "stats") return true;
  if (style === "data") return block.type === "ledger";
  if (style === "people") return block.type === "people" || block.type === "split";
  if (style === "portfolio") return block.type === "grid" && block.items.some((it) => it.image);
  return false;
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
              return <StatsBlock key={key} block={block} alt={!alt} />;
            default:
              return null;
          }
}
