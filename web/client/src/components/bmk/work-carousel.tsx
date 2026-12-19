'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BrowserFrame } from "./primitives";

import shotEmbernest from "@assets/work/embernest-desktop.webp";
import shotLandbank from "@assets/work/landbank-desktop.webp";
import shotLazelo from "@assets/work/lazelo-desktop.webp";
import shotViralyz from "@assets/work/viralyz-desktop.webp";
import shotPsl from "@assets/work/psl-desktop.webp";
import shotKaizened from "@assets/work/kaizened-desktop.webp";

export interface WorkCarouselItem {
  id: string;
  title: string;
  category: string;
  domain: string;
  summary: string;
  img: StaticImageData;
  alt: string;
  href: string;
  external?: boolean;
}

export const studioWorkItems: WorkCarouselItem[] = [
  {
    id: "embernest",
    title: "EmberNest",
    category: "Our product · AI governance",
    domain: "embernest.ai",
    summary:
      "Independent governance for AI-assisted software delivery, tying every change to scope, two-step approval, verified proof and recorded cost.",
    img: shotEmbernest,
    alt: "EmberNest governed AI software delivery platform",
    href: "/ai/embernest",
  },
  {
    id: "landbank",
    title: "Landbank Finance",
    category: "Platform build · Property finance",
    domain: "landbankfinance.com",
    summary:
      "UK property development appraisal and site screening built on Land Registry, Ordnance Survey and Environment Agency data, with evidence-led funding packs.",
    img: shotLandbank,
    alt: "Landbank Finance UK property development appraisal platform",
    href: "/our-work/landbank-finance",
  },
  {
    id: "lazelo",
    title: "Lazelo",
    category: "Platform build · Cybersecurity",
    domain: "lazelo.com",
    summary:
      "Daily lookalike domain alerts, email spoofing checks and Cyber Essentials posture monitoring built for UK organisations.",
    img: shotLazelo,
    alt: "Lazelo lookalike domain alerts platform",
    href: "/our-work/lazelo",
  },
  {
    id: "viralyz",
    title: "Viralyz",
    category: "Our product · Ad creative & QA",
    domain: "viralyz.com",
    summary:
      "Generates on-brand ads for Meta and TikTok and marks up safe zones, contrast, copy length and policy rules before any budget is spent.",
    img: shotViralyz,
    alt: "Viralyz on-brand ad creative and pre-flight QA platform",
    href: "/our-work/viralyz",
  },
  {
    id: "psl",
    title: "Podcast Studio London",
    category: "Client work · Platform & booking",
    domain: "podcaststudiolondon.com",
    summary:
      "Turned an ageing WordPress template into a direct studio booking journey and production showcase while protecting search performance.",
    img: shotPsl,
    alt: "Podcast Studio London website",
    href: "/our-work/podcast-studio-london",
  },
  {
    id: "kaizened",
    title: "Kaizen Ed",
    category: "Client work · Brand, copy & web",
    domain: "kaizened.co.uk",
    summary:
      "Named, designed, wrote and launched a Post-16 education consultancy built for school leaders, governors and parents.",
    img: shotKaizened,
    alt: "Kaizen Ed website",
    href: "/our-work/kaizened",
  },
];

export function WorkCarousel({
  items = studioWorkItems,
  dark = true,
}: {
  items?: WorkCarouselItem[];
  dark?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 12);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 12);

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const gap = 24;
      const step = firstCard.offsetWidth + gap;
      const idx = Math.min(items.length - 1, Math.max(0, Math.round(scrollLeft / step)));
      setActiveIndex(idx);
    }
  }, [items.length]);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const targetCard = el.children[clamped] as HTMLElement | undefined;
    if (targetCard) {
      el.scrollTo({ left: targetCard.offsetLeft, behavior: "smooth" });
    }
  };

  const stepBy = (delta: number) => {
    scrollToIndex(activeIndex + delta);
  };

  return (
    <div aria-roledescription="carousel" aria-label="Shipped studio and client work">
      {/* Controls bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select project">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => scrollToIndex(idx)}
                className={`bmk-press rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  dark
                    ? active
                      ? "bg-[#F85C70] text-[#0D122B]"
                      : "border border-[#F6F4EE]/14 bg-[#131A3D] text-[#F6F4EE]/72 hover:border-[#F6F4EE]/40 hover:text-[#F6F4EE]"
                    : active
                      ? "bg-[#0D122B] text-[#F6F4EE]"
                      : "border border-[#DCD7CA] bg-[#FCFBF8] text-[#464C68] hover:border-[#0D122B] hover:text-[#0D122B]"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`font-mono text-xs tabular-nums ${
              dark ? "text-[#F6F4EE]/65" : "text-[#5A607A]"
            }`}
          >
            {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              disabled={!canPrev}
              aria-label="Previous project"
              className={`bmk-press flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:pointer-events-none disabled:opacity-35 ${
                dark
                  ? "border-[#F6F4EE]/18 bg-[#131A3D] text-[#F6F4EE] hover:border-[#F85C70] hover:text-[#F85C70]"
                  : "border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] hover:border-[#0D122B]"
              }`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              disabled={!canNext}
              aria-label="Next project"
              className={`bmk-press flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:pointer-events-none disabled:opacity-35 ${
                dark
                  ? "border-[#F6F4EE]/18 bg-[#131A3D] text-[#F6F4EE] hover:border-[#F85C70] hover:text-[#F85C70]"
                  : "border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] hover:border-[#0D122B]"
              }`}
            >
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll-snap track */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, idx) => {
          const cardInner = (
            <>
              <BrowserFrame label={item.domain} dark={dark}>
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${
                    dark ? "bg-[#131A3D]" : "bg-[#ECE8DD]"
                  }`}
                >
                  <Image
                    src={item.img}
                    alt={item.alt}
                    fill
                    priority={idx < 2}
                    sizes="(max-width: 768px) 88vw, 48vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </BrowserFrame>
              <div className="mt-5 flex items-start justify-between gap-4 px-0.5">
                <div>
                  <p
                    className={`font-mono text-xs ${
                      dark ? "text-[#F85C70]" : "text-[#C2354B]"
                    }`}
                  >
                    {item.category}
                  </p>
                  <h3
                    className={`mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] transition-colors ${
                      dark
                        ? "text-[#F6F4EE] group-hover:text-[#F85C70]"
                        : "text-[#0D122B] group-hover:text-[#C2354B]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-[50ch] text-sm leading-[1.65] sm:text-base ${
                      dark ? "text-[#F6F4EE]/75" : "text-[#464C68]"
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>
                <span
                  aria-hidden
                  className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    dark
                      ? "border-[#F6F4EE]/18 text-[#F6F4EE] group-hover:border-[#F85C70] group-hover:bg-[#F85C70] group-hover:text-[#0D122B]"
                      : "border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] group-hover:border-[#0D122B] group-hover:bg-[#0D122B] group-hover:text-[#F6F4EE]"
                  }`}
                >
                  {item.external ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </span>
              </div>
            </>
          );

          const cardCls =
            "group flex w-[86vw] shrink-0 snap-start flex-col sm:w-[70vw] md:w-[calc(50%-12px)]";

          return item.external ? (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cardCls}
              data-testid={`carousel-work-${item.id}`}
            >
              {cardInner}
            </a>
          ) : (
            <Link
              key={item.id}
              href={item.href}
              className={cardCls}
              data-testid={`carousel-work-${item.id}`}
            >
              {cardInner}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
