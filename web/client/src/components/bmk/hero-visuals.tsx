'use client';
import { PersonMark } from "./person-mark";

import Image from "next/image";
import type { BmkHeroVisual, BmkPerson } from "@/content/bmk-types";
import { marketStats } from "@/content/market-stats";
import { revealStyle } from "./primitives";

import shotPsl from "@assets/work/psl-desktop.webp";
import shotKaizened from "@assets/work/kaizened-desktop.webp";
import shotEmbernest from "@assets/work/embernest-desktop.webp";

/**
 * Drawn hero visuals. Each page style gets its own so pages stop sharing one
 * stock-photo template: figures for AI, a cost chart for tokenomics, the delivery
 * pipeline for EmberNest, the team for About and real work for services.
 */
export function HeroVisual({
  visual,
  visible,
  people,
}: {
  visual: BmkHeroVisual;
  visible: boolean;
  people?: BmkPerson[];
}) {
  switch (visual) {
    case "readout":
      return <Readout visible={visible} />;
    case "costBars":
      return <CostBars visible={visible} />;
    case "pipeline":
      return <Pipeline visible={visible} />;
    case "team":
      return <TeamIndex visible={visible} people={people ?? []} />;
    case "mosaic":
      return <Mosaic visible={visible} />;
    default:
      return null;
  }
}

/** A spec-sheet panel: mono rules, a header line and rows of figures. */
function Panel({ label, children, footnote }: { label: string; children: React.ReactNode; footnote?: string }) {
  return (
    <div className="bmk-cut bmk-cut-lg relative border border-white/15 bg-[#10153a]/80 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white/60">
        <span>{label}</span>
        <span aria-hidden className="flex gap-1.5">
          <span className="h-1.5 w-1.5 bg-[#F85C70]" />
          <span className="h-1.5 w-1.5 bg-white/30" />
          <span className="h-1.5 w-1.5 bg-white/30" />
        </span>
      </div>
      <div className="p-5 lg:p-7">{children}</div>
      {footnote && (
        <p className="border-t border-white/10 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-white/50">{footnote}</p>
      )}
    </div>
  );
}

/* AI: the three figures that frame the whole AI offer. */
const readoutRows = [
  { stat: marketStats.valueGap, short: "can point to any profit impact from AI" },
  { stat: marketStats.pilotToProduction, short: "of custom enterprise AI tools reach production" },
  { stat: marketStats.agentsCancelled, short: "of agentic AI projects expected to be cancelled by 2027" },
];

function Readout({ visible }: { visible: boolean }) {
  return (
    <Panel label="AI, 2026 · the gap" footnote="Sources: McKinsey 2026, MIT NANDA 2025, Gartner 2025">
      <ul className="divide-y divide-white/10">
        {readoutRows.map((r, i) => (
          <li key={r.stat.value} className="grid grid-cols-[auto_1fr] items-baseline gap-5 py-4 first:pt-0 last:pb-0" style={revealStyle(visible, 0.15 + i * 0.1)}>
            <span className="min-w-[5.5ch] whitespace-nowrap font-display text-4xl font-black tracking-[-0.03em] text-[#F85C70] [font-stretch:115%]">{r.stat.value}</span>
            <span className="text-sm leading-snug text-white/80">{r.short}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/* Tokenomics: one support assistant, three ways to run it (illustrative, as on the page). */
const costRows = [
  { label: "As launched", value: 0.4 },
  { label: "Routed and trimmed", value: 0.12 },
  { label: "Cached and capped", value: 0.07 },
];

function CostBars({ visible }: { visible: boolean }) {
  const max = Math.max(...costRows.map((r) => r.value));
  return (
    <Panel label="Cost per resolved ticket" footnote="Illustrative: same answers, different route">
      <ul className="space-y-6">
        {costRows.map((r, i) => (
          <li key={r.label}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">{r.label}</span>
              <span className="font-display text-2xl font-black tracking-[-0.02em] text-white [font-stretch:115%]">£{r.value.toFixed(2)}</span>
            </div>
            <div className="h-3 w-full bg-white/10" aria-hidden>
              <div
                className={`h-full transition-[width] duration-1000 ease-out ${i === 0 ? "bg-white/40" : "bg-[#F85C70]"}`}
                style={{ width: visible ? `${(r.value / max) * 100}%` : "0%", transitionDelay: `${0.2 + i * 0.15}s` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 font-display text-lg font-bold text-white">
        <span className="text-[#F85C70]">82% less</span> per ticket, no drop in quality.
      </p>
    </Panel>
  );
}

/* EmberNest: the governed delivery pipeline. */
const pipelineSteps = [
  { title: "Assess", body: "What the codebase needs" },
  { title: "Scope", body: "Turned into defined work" },
  { title: "Approve", body: "Signed off before it changes" },
  { title: "Evidence", body: "Every change traceable" },
];

function Pipeline({ visible }: { visible: boolean }) {
  return (
    <Panel label="EmberNest · governed delivery">
      <ol className="relative">
        <span aria-hidden className="absolute bottom-6 left-[1.05rem] top-6 w-px bg-gradient-to-b from-[#F85C70] to-[#F85C70]/20" />
        {pipelineSteps.map((s, i) => (
          <li key={s.title} className="relative flex items-center gap-5 py-3" style={revealStyle(visible, 0.15 + i * 0.12)}>
            <span className="relative z-10 flex h-[2.1rem] w-[2.1rem] shrink-0 items-center justify-center border border-[#F85C70] bg-[#181F4F] font-mono text-xs text-[#F85C70]">
              0{i + 1}
            </span>
            <span>
              <span className="block font-display text-xl font-extrabold tracking-[-0.01em] text-white [font-stretch:112%]">{s.title}</span>
              <span className="block text-sm text-white/70">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

/* About: the team as an index, names first, no one billed above anyone else. */
function TeamIndex({ visible, people }: { visible: boolean; people: BmkPerson[] }) {
  return (
    <div className="border-t border-white/15">
      {people.map((p, i) => (
        <div
          key={p.name}
          className="group flex items-center justify-between gap-4 border-b border-white/15 py-4 lg:py-5"
          style={revealStyle(visible, 0.1 + i * 0.08)}
        >
          <span className="flex items-center gap-4">
            <span className="font-mono text-xs text-white/50">0{i + 1}</span>
            <PersonMark name={p.name} hair={p.portrait} index={i} size={40} className="hidden sm:block" />
            <span className="font-display text-3xl font-black tracking-[-0.03em] text-white transition-colors [font-stretch:118%] group-hover:text-[#F85C70] lg:text-4xl">
              {p.name}
            </span>
          </span>
          <span className="text-right font-mono text-xs uppercase tracking-[0.12em] text-white/60">{p.role.split(" · ")[0]}</span>
        </div>
      ))}
    </div>
  );
}

/* Services and work: three real builds, overlapping. */
function Mosaic({ visible }: { visible: boolean }) {
  const shots = [
    { src: shotPsl, alt: "Podcast Studio London website", cls: "left-0 top-0 w-[72%] z-10" },
    { src: shotKaizened, alt: "Kaizen Ed website", cls: "right-0 top-[20%] w-[62%] z-20" },
    { src: shotEmbernest, alt: "EmberNest website", cls: "top-[46%] left-[10%] w-[58%] z-30" },
  ];
  return (
    <div className="relative h-[250px] sm:h-[380px] lg:h-[460px]">
      {shots.map((s, i) => (
        <figure
          key={s.alt}
          className={`bmk-cut bmk-cut-sm absolute m-0 aspect-[16/10] overflow-hidden border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] ${s.cls}`}
          style={revealStyle(visible, 0.15 + i * 0.12)}
        >
          <Image src={s.src} alt={s.alt} fill sizes="(max-width: 1024px) 70vw, 30vw" className="object-cover object-top" priority={i === 0} />
        </figure>
      ))}
    </div>
  );
}
