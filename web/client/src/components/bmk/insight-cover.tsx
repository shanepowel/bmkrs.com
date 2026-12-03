/**
 * A designed cover for an insight article, drawn in SVG from the article's slug and category.
 * Used when the article has no cover image of its own in Sanity. The same slug always draws the
 * same cover, and each category has its own motif, so neighbouring cards never look alike.
 */
import { memo } from "react";

const NAVY = "#181F4F";
const NAVY_DEEP = "#12183d";
const CORAL = "#F85C70";
const PURPLE = "#8A4BC4";

const W = 800;
const H = 500;

type Motif = "tokens" | "code" | "rings" | "wave" | "growth" | "broadcast" | "blocks";

const motifByCategory: Record<string, Motif> = {
  "ai tokenomics": "tokens",
  "ai delivery": "code",
  "brand and identity": "rings",
  "voice and messaging": "wave",
  growth: "growth",
  "pr and comms": "broadcast",
  studio: "blocks",
};

/** Small, fast, seeded random numbers (mulberry32), so a slug always draws the same cover. */
function seeded(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Tokens({ seed }: { seed: string }) {
  const r = seeded(seed);
  const cols = 16;
  const rows = 9;
  const size = 30;
  const gap = 14;
  const x0 = (W - (cols * size + (cols - 1) * gap)) / 2;
  const y0 = (H - (rows * size + (rows - 1) * gap)) / 2;
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = r();
      const fill = v > 0.9 ? CORAL : v > 0.72 ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.06)";
      cells.push(<rect key={`${x}-${y}`} x={x0 + x * (size + gap)} y={y0 + y * (size + gap)} width={size} height={size} rx={4} fill={fill} />);
    }
  }
  return <g>{cells}</g>;
}

function Code({ seed }: { seed: string }) {
  const r = seeded(seed);
  const lines = [];
  for (let i = 0; i < 12; i++) {
    const indent = Math.floor(r() * 4) * 36;
    const len = 120 + r() * 380;
    const v = r();
    const fill = v > 0.82 ? CORAL : v > 0.65 ? PURPLE : "rgba(255,255,255,0.16)";
    lines.push(<rect key={i} x={110 + indent} y={62 + i * 32} width={len} height={14} rx={7} fill={fill} />);
    lines.push(
      <text key={`n${i}`} x={64} y={74 + i * 32} fill="rgba(255,255,255,0.28)" fontFamily="monospace" fontSize={14}>
        {String(i + 1).padStart(2, "0")}
      </text>,
    );
  }
  return <g>{lines}</g>;
}

function Rings({ seed }: { seed: string }) {
  const r = seeded(seed);
  const cx = 260 + r() * 280;
  const cy = 170 + r() * 160;
  const rings = [];
  const spacing = 30 + r() * 30;
  const count = Math.ceil(420 / spacing);
  for (let i = 1; i <= count; i++) {
    rings.push(<circle key={i} cx={cx} cy={cy} r={i * spacing} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={2} />);
  }
  const mark = 36 + r() * 26;
  return (
    <g>
      {rings}
      <circle cx={cx} cy={cy} r={mark} fill={CORAL} />
      <circle cx={cx + mark * 2.1} cy={cy - mark * 0.9} r={mark * 0.42} fill={PURPLE} />
    </g>
  );
}

function Wave({ seed }: { seed: string }) {
  const r = seeded(seed);
  const bars = [];
  const n = 34 + Math.floor(r() * 24);
  const centre = n * (0.3 + r() * 0.4);
  const step = W / n;
  const phase = r() * Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const env = Math.sin((i / (n - 1)) * Math.PI);
    // Rounded so the server and the browser agree: Math.sin can differ in the last digits between engines.
    const h = Math.round((18 + env * (90 + 160 * Math.abs(Math.sin(i * 0.55 + phase))) * (0.6 + r() * 0.4)) * 100) / 100;
    const mid = Math.abs(i - centre) < 3.5;
    bars.push(
      <rect key={i} x={i * step + step * 0.25} y={H / 2 - h / 2} width={step * 0.5} height={h} rx={step * 0.25} fill={mid ? CORAL : "rgba(255,255,255,0.22)"} />,
    );
  }
  return <g>{bars}</g>;
}

function Growth({ seed }: { seed: string }) {
  const r = seeded(seed);
  const n = 6 + Math.floor(r() * 5);
  const gap = 22 + r() * 10;
  const bw = Math.min(70, (W - 160 - (n - 1) * gap) / n);
  const x0 = (W - (n * bw + (n - 1) * gap)) / 2;
  const base = 430;
  const bars = [];
  const pts: string[] = [];
  let h = 50 + r() * 30;
  const hi = Math.floor(r() * (n - 2));
  for (let i = 0; i < n; i++) {
    h = Math.min(330, h + 10 + r() * 38);
    const x = x0 + i * (bw + gap);
    bars.push(<rect key={i} x={x} y={base - h} width={bw} height={h} rx={4} fill={i === n - 1 ? CORAL : i === hi ? PURPLE : "rgba(255,255,255,0.14)"} />);
    pts.push(`${x + bw / 2},${base - h - 24}`);
  }
  return (
    <g>
      {bars}
      <polyline points={pts.join(" ")} fill="none" stroke={CORAL} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
}

function Broadcast({ seed }: { seed: string }) {
  const r = seeded(seed);
  const left = r() > 0.5;
  const cx = left ? 90 : W - 90;
  const cy = H - 70;
  const arcs = [];
  const spacing = 48 + r() * 30;
  const hot = 2 + Math.floor(r() * 4);
  for (let i = 1; i <= 9; i++) {
    const rad = i * spacing;
    const sweep = left ? `M ${cx} ${cy - rad} A ${rad} ${rad} 0 0 1 ${cx + rad} ${cy}` : `M ${cx} ${cy - rad} A ${rad} ${rad} 0 0 0 ${cx - rad} ${cy}`;
    arcs.push(<path key={i} d={sweep} fill="none" stroke={i === hot ? CORAL : "rgba(255,255,255,0.18)"} strokeWidth={i === hot ? 6 : 3} strokeLinecap="round" />);
  }
  return (
    <g>
      {arcs}
      <circle cx={cx} cy={cy} r={18} fill={CORAL} />
    </g>
  );
}

function Blocks({ seed }: { seed: string }) {
  const r = seeded(seed);
  const blocks = [];
  for (let i = 0; i < 7; i++) {
    const s = 90 + r() * 110;
    const x = 80 + r() * (W - 160 - s);
    const y = 50 + r() * (H - 100 - s);
    const fill = i === 0 ? CORAL : i % 3 === 0 ? PURPLE : "rgba(255,255,255,0.1)";
    blocks.push(<rect key={i} x={x} y={y} width={s} height={s} rx={6} fill={fill} opacity={i === 0 ? 1 : 0.85} />);
  }
  return <g>{blocks}</g>;
}

const motifs: Record<Motif, (p: { seed: string }) => JSX.Element> = {
  tokens: Tokens,
  code: Code,
  rings: Rings,
  wave: Wave,
  growth: Growth,
  broadcast: Broadcast,
  blocks: Blocks,
};

export const InsightCover = memo(function InsightCover({
  slug,
  category,
  className,
}: {
  slug: string;
  category?: string;
  className?: string;
}) {
  const r = seeded(`${slug}:glow`);
  const motif = motifByCategory[(category ?? "").toLowerCase()] ?? "blocks";
  const Motif = motifs[motif];
  const glowX = 15 + r() * 70;
  const glowY = 10 + r() * 50;
  // Mirror some covers for variety, but never a chart that would then read as falling.
  const flip = motif !== "growth" && motif !== "code" && r() > 0.5;
  const id = `ic-${slug.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
      data-cover={motif}
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx={`${glowX}%`} cy={`${glowY}%`} r="75%">
          <stop offset="0%" stopColor="rgba(138,75,196,0.55)" />
          <stop offset="100%" stopColor="rgba(138,75,196,0)" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={NAVY} />
      <rect width={W} height={H} fill={`url(#${id}-glow)`} />
      <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
        <Motif seed={`${slug}:${motif}`} />
      </g>
      <rect y={H - 6} width={W} height={6} fill={NAVY_DEEP} />
    </svg>
  );
});
