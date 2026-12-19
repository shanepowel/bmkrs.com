/**
 * Shared URLs and live summary slice for The Bench (app.bmkrs.com),
 * bridging the marketing site (www.bmkrs.com) with the partner & client portal.
 */

const defaultBenchUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3001"
    : "https://app.bmkrs.com";
const rawBenchUrl = process.env.NEXT_PUBLIC_BENCH_URL?.trim() || defaultBenchUrl;
const benchBase = rawBenchUrl.replace(/\/+$/, "");

export const benchUrls = {
  home: benchBase,
  hire: `${benchBase}/hire`,
  apply: `${benchBase}/apply`,
  login: `${benchBase}/login`,
} as const;

export interface BenchPreviewMember {
  id: string;
  discipline: string;
  specialism: string;
  group: "Brand & Creative" | "Product & Design" | "Engineering & AI" | "Growth & Delivery";
  availability: "available" | "limited" | "booked";
  note: string;
  projectsShipped: number;
}

export const benchPreviewRoster: BenchPreviewMember[] = [
  {
    id: "bp-01",
    discipline: "Product design",
    specialism: "Complex SaaS, AI workflows and design systems",
    group: "Product & Design",
    availability: "available",
    note: "Open for Sprint or Build",
    projectsShipped: 6,
  },
  {
    id: "bp-02",
    discipline: "AI & full-stack engineering",
    specialism: "TypeScript, Next.js, RAG pipelines and evals",
    group: "Engineering & AI",
    availability: "available",
    note: "2 days/week or dedicated Sprint",
    projectsShipped: 8,
  },
  {
    id: "bp-03",
    discipline: "Brand & verbal identity",
    specialism: "Naming, positioning and tone of voice",
    group: "Brand & Creative",
    availability: "limited",
    note: "Next slot in 2 weeks",
    projectsShipped: 5,
  },
  {
    id: "bp-04",
    discipline: "Platform & cloud engineering",
    specialism: "Postgres, distributed systems and FinOps",
    group: "Engineering & AI",
    availability: "available",
    note: "Available now",
    projectsShipped: 4,
  },
  {
    id: "bp-05",
    discipline: "Growth & performance",
    specialism: "Paid social, creative testing and attribution",
    group: "Growth & Delivery",
    availability: "available",
    note: "Monthly Crew slots open",
    projectsShipped: 7,
  },
  {
    id: "bp-06",
    discipline: "Motion & 3D systems",
    specialism: "Product film, launch reels and interactive motion",
    group: "Brand & Creative",
    availability: "limited",
    note: "Booking next month",
    projectsShipped: 5,
  },
  {
    id: "bp-07",
    discipline: "UX research & testing",
    specialism: "Rapid customer discovery and prototype validation",
    group: "Product & Design",
    availability: "available",
    note: "Sprint-ready",
    projectsShipped: 3,
  },
  {
    id: "bp-08",
    discipline: "Programme & delivery lead",
    specialism: "Multi-supplier recovery and regulated delivery",
    group: "Growth & Delivery",
    availability: "booked",
    note: "On active client programme",
    projectsShipped: 6,
  },
];
