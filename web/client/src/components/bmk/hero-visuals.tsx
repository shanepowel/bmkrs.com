'use client';

import Image from "next/image";
import { PersonMark } from "./person-mark";
import type { BmkHeroVisual, BmkPerson } from "@/content/bmk-types";
import { marketStats } from "@/content/market-stats";
import { BrowserFrame, revealStyle } from "./primitives";

import shotPsl from "@assets/work/psl-desktop.webp";
import shotLandbank from "@assets/work/landbank-desktop.webp";
import shotEmbernest from "@assets/work/embernest-desktop.webp";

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

function Panel({ label, children, footnote }: { label: string; children: React.ReactNode; footnote?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#F6F4EE]/14 bg-[#131A3D] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-[#F6F4EE]/10 bg-[#0D122B]/60 px-5 py-3 font-mono text-xs text-[#F6F4EE]/65">
        <span>{label}</span>
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#F85C70]" />
          <span className="h-2 w-2 rounded-full bg-[#F6F4EE]/20" />
          <span className="h-2 w-2 rounded-full bg-[#F6F4EE]/20" />
        </span>
      </div>
      <div className="p-6 lg:p-7">{children}</div>
      {footnote && (
        <p className="border-t border-[#F6F4EE]/10 bg-[#0D122B]/40 px-5 py-3 font-mono text-[11px] text-[#F6F4EE]/55">
          {footnote}
        </p>
      )}
    </div>
  );
}

const readoutRows = [
  { stat: marketStats.valueGap, short: "can point to any profit impact from AI" },
  { stat: marketStats.pilotToProduction, short: "of custom enterprise AI tools reach production" },
  { stat: marketStats.agentsCancelled, short: "of agentic AI projects expected to be cancelled by 2027" },
];

function Readout({ visible }: { visible: boolean }) {
  return (
    <Panel label="AI reality check · 2026" footnote="Sources: McKinsey 2026, MIT NANDA 2025, Gartner 2025">
      <ul className="divide-y divide-[#F6F4EE]/10">
        {readoutRows.map((r, i) => (
          <li
            key={r.stat.value}
            className="grid grid-cols-[auto_1fr] items-baseline gap-5 py-4 first:pt-0 last:pb-0"
            style={revealStyle(visible, 0.1 + i * 0.07)}
          >
            <span className="min-w-[5ch] whitespace-nowrap font-display text-4xl font-extrabold tracking-[-0.03em] tabular-nums text-[#F85C70] [font-stretch:108%]">
              {r.stat.value}
            </span>
            <span className="text-sm leading-snug text-[#F6F4EE]/82">{r.short}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

const costRows = [
  { label: "As launched (single frontier model)", value: 0.4 },
  { label: "Routed and context-trimmed", value: 0.12 },
  { label: "Cached and spend-capped", value: 0.07 },
];

function CostBars({ visible }: { visible: boolean }) {
  const max = Math.max(...costRows.map((r) => r.value));
  return (
    <Panel label="Cost per resolved ticket" footnote="Illustrative benchmark: identical answer quality, governed routing">
      <ul className="space-y-5">
        {costRows.map((r, i) => (
          <li key={r.label}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium text-[#F6F4EE]/78">{r.label}</span>
              <span className="font-mono text-base font-semibold tabular-nums text-[#F6F4EE]">
                £{r.value.toFixed(2)}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F6F4EE]/10" aria-hidden>
              <div
                className={`h-full rounded-full transition-[width] duration-700 ease-out ${
                  i === 0 ? "bg-[#F6F4EE]/35" : "bg-[#F85C70]"
                }`}
                style={{
                  width: visible ? `${(r.value / max) * 100}%` : "0%",
                  transitionDelay: `${0.15 + i * 0.1}s`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-[#F6F4EE]/10 pt-4 text-sm font-medium text-[#F6F4EE]">
        <span className="font-mono font-semibold text-[#F85C70]">82% lower cost</span> per outcome with zero drop in accuracy.
      </p>
    </Panel>
  );
}

const pipelineSteps = [
  { title: "Assess", body: "Audit architecture, test debt and risk hotspots" },
  { title: "Scope", body: "Break improvements into bounded, priced units" },
  { title: "Approve", body: "Human sign-off before AI writes production changes" },
  { title: "Evidence", body: "Traceable diffs, tests and spend attached to each PR" },
];

function Pipeline({ visible }: { visible: boolean }) {
  return (
    <Panel label="EmberNest · governed delivery loop">
      <ol className="relative space-y-1">
        <span
          aria-hidden
          className="absolute bottom-5 left-[1.05rem] top-5 w-px bg-gradient-to-b from-[#F85C70] to-[#F85C70]/15"
        />
        {pipelineSteps.map((s, i) => (
          <li key={s.title} className="relative flex items-start gap-4 py-2.5" style={revealStyle(visible, 0.1 + i * 0.08)}>
            <span className="relative z-10 mt-0.5 flex h-[2.1rem] w-[2.1rem] shrink-0 items-center justify-center rounded-full border border-[#F85C70] bg-[#0D122B] font-mono text-xs font-medium text-[#F85C70]">
              0{i + 1}
            </span>
            <span>
              <span className="block font-display text-lg font-bold tracking-[-0.015em] text-[#F6F4EE]">
                {s.title}
              </span>
              <span className="block text-sm text-[#F6F4EE]/70">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function TeamIndex({ visible, people }: { visible: boolean; people: BmkPerson[] }) {
  return (
    <Panel label="Five senior owners · hands-on">
      <div className="divide-y divide-[#F6F4EE]/10">
        {people.map((p, i) => (
          <div
            key={p.name}
            className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
            style={revealStyle(visible, 0.08 + i * 0.06)}
          >
            <span className="flex items-center gap-3.5">
              <PersonMark name={p.name} hair={p.portrait} index={i} size={38} />
              <span className="font-display text-xl font-bold tracking-[-0.02em] text-[#F6F4EE]">
                {p.name}
              </span>
            </span>
            <span className="text-right font-mono text-xs text-[#F6F4EE]/65">
              {p.role.split(" · ")[0]}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Mosaic({ visible }: { visible: boolean }) {
  const shots = [
    { src: shotEmbernest, label: "embernest.ai", alt: "EmberNest website", cls: "left-0 top-0 w-[76%] z-10" },
    { src: shotLandbank, label: "landbankfinance.com", alt: "Landbank Finance website", cls: "right-0 top-[24%] w-[68%] z-20" },
    { src: shotPsl, label: "podcaststudiolondon.com", alt: "Podcast Studio London website", cls: "bottom-0 left-[8%] w-[64%] z-30" },
  ];
  return (
    <div className="relative h-[280px] sm:h-[380px] lg:h-[440px]">
      {shots.map((s, i) => (
        <div
          key={s.alt}
          className={`absolute ${s.cls}`}
          style={revealStyle(visible, 0.1 + i * 0.08)}
        >
          <BrowserFrame label={s.label} dark>
            <div className="relative aspect-[16/10]">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 1024px) 70vw, 30vw"
                className="object-cover object-top"
                priority={i === 0}
              />
            </div>
          </BrowserFrame>
        </div>
      ))}
    </div>
  );
}
