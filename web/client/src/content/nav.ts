import { benchUrls } from "@/lib/bench";

/**
 * The one source of truth for site navigation. The desktop menu, mobile menu and
 * footer are all built from this list, so they always match.
 */

export type NavItem = { tag?: string; name: string; desc: string; href: string; external?: boolean };
export type NavSection = { title: string; items: NavItem[] };
export type NavMenu = {
  id: string;
  label: string;
  /** A plain link in the bar, with no dropdown. */
  href?: string;
  /** Paths that light this tab up, including every page beneath them. */
  activePrefix?: string | string[];
  width?: string;
  align?: "center" | "right";
  items?: NavItem[];
  /** Columns in a wider dropdown. Stacked on mobile. */
  sections?: NavSection[];
};

export const serviceItems: NavItem[] = [
  { tag: "BMK 01", name: "Brand and identity", desc: "Names, logos, voice and visual systems", href: "/services/brand" },
  { tag: "BMK 02", name: "Websites and platforms", desc: "Fast sites your team can run themselves", href: "/services/websites" },
  { tag: "BMK 03", name: "Digital products", desc: "Apps, portals and marketplaces", href: "/services/products" },
  { tag: "BMK 06", name: "Growth and content", desc: "Campaigns, content and tracking", href: "/services/growth" },
  { tag: "BMK 07", name: "Delivery leadership", desc: "Programmes across teams and suppliers", href: "/services/delivery" },
];

export const engagementItems: NavItem[] = [
  { tag: "MK 01", name: "Sprint · 2 weeks", desc: "2 weeks: idea to a working prototype", href: "/services/sprint" },
  { tag: "MK 02", name: "Build · 6 to 12 weeks", desc: "6 to 12 weeks: the first real version, live", href: "/services/build" },
  { tag: "MK 03", name: "Crew · monthly", desc: "Monthly: a senior team that keeps shipping", href: "/services/crew" },
];

export const audienceItems: NavItem[] = [
  { name: "Founders and start-ups", desc: "Idea to launch without the bloat", href: "/for/founders" },
  { name: "Growing businesses", desc: "Rebuild what's holding you back", href: "/for/scale-ups" },
  { name: "Marketing teams", desc: "More good work, not more headcount", href: "/for/marketing-teams" },
  { name: "CTOs and digital leads", desc: "Ship faster with AI, keep control", href: "/for/ctos" },
];

export const aiItems: NavItem[] = [
  { tag: "BMK 04", name: "AI and automation", desc: "Assistants, agents and AI in your product", href: "/ai" },
  { tag: "BMK 05", name: "AI tokenomics", desc: "Know what your AI costs, and make each token count", href: "/ai/tokenomics" },
  { tag: "EN", name: "EmberNest", desc: "Governed AI-assisted software delivery", href: "/ai/embernest" },
];

export const benchItems: NavItem[] = [
  { name: "Explore the Bench", desc: "How our vetted partner network works", href: "/bench" },
  { name: "Hire from the Bench", desc: "Matched by a human to a vetted specialist", href: benchUrls.hire, external: true },
  { name: "Apply as a partner", desc: "One proper application, zero bidding", href: benchUrls.apply, external: true },
  { name: "Partner sign in", desc: "Open the Bench workspace", href: benchUrls.login, external: true },
];

export const aboutItems: NavItem[] = [
  { name: "Who we are", desc: "", href: "/about" },
  { name: "How we work", desc: "", href: "/how-we-work" },
  { name: "The Bench", desc: "", href: "/bench" },
  { name: "Join us", desc: "", href: "/careers" },
  { name: "Press kit", desc: "", href: "/press" },
];

/** The footer's What we do column: the overview page, then each service. */
export const servicesFooterItems: NavItem[] = [
  { name: "Overview", desc: "", href: "/services" },
  ...serviceItems,
];

/** The footer's Studio column: work, company and contact pages, in one list. */
export const studioFooterItems: NavItem[] = [
  { name: "What we've made", desc: "", href: "/our-work" },
  { name: "Insights", desc: "", href: "/insights" },
  { name: "About bmkrs", desc: "", href: "/about" },
  { name: "How we work", desc: "", href: "/how-we-work" },
  { name: "Careers", desc: "", href: "/careers" },
  { name: "Press and brand kit", desc: "", href: "/press" },
  { name: "Contact", desc: "", href: "/contact" },
];

/**
 * Six clear top-level destinations. Each section's sub-pages live in the contextual
 * section bar beneath the hero so visitors never hunt inside nested hover menus.
 */
export const navMenus: NavMenu[] = [
  { id: "services", label: "Services", href: "/services", activePrefix: ["/services", "/for"] },
  { id: "ai", label: "AI", href: "/ai", activePrefix: "/ai" },
  { id: "work", label: "Work", href: "/our-work", activePrefix: ["/our-work"] },
  { id: "bench", label: "The Bench", href: "/bench", activePrefix: "/bench" },
  { id: "insights", label: "Insights", href: "/insights", activePrefix: "/insights" },
  { id: "about", label: "About", href: "/about", activePrefix: ["/about", "/how-we-work", "/careers", "/press"] },
];

/** The section bar shown under the hero on every page in a section. */
export type SectionNav = {
  id: string;
  label: string;
  groups: { title?: string; items: { name: string; href: string; external?: boolean }[] }[];
};

export const sectionNavs: SectionNav[] = [
  {
    id: "services",
    label: "Services",
    groups: [
      { items: [{ name: "Overview", href: "/services" }, ...serviceItems.map(({ name, href }) => ({ name, href }))] },
      { title: "Ways to start", items: engagementItems.map(({ name, href }) => ({ name: name.split(" · ")[0], href })) },
    ],
  },
  {
    id: "audiences",
    label: "Who we work with",
    groups: [{ title: "Who we work with", items: audienceItems.map(({ name, href }) => ({ name, href })) }],
  },
  {
    id: "ai",
    label: "AI",
    groups: [
      {
        items: [
          { name: "Overview", href: "/ai" },
          { name: "AI tokenomics", href: "/ai/tokenomics" },
          { name: "EmberNest", href: "/ai/embernest" },
        ],
      },
    ],
  },
  {
    id: "work",
    label: "Our work",
    groups: [
      {
        items: [
          { name: "All work", href: "/our-work" },
          { name: "EmberNest", href: "/ai/embernest" },
          { name: "Landbank Finance", href: "/our-work/landbank-finance" },
          { name: "Lazelo", href: "/our-work/lazelo" },
          { name: "Viralyz", href: "/our-work/viralyz" },
          { name: "Podcast Studio London", href: "/our-work/podcast-studio-london" },
          { name: "Kaizen Ed", href: "/our-work/kaizened" },
        ],
      },
    ],
  },
  {
    id: "bench",
    label: "The Bench",
    groups: [
      {
        items: [
          { name: "Overview", href: "/bench" },
          { name: "Hire a specialist", href: benchUrls.hire, external: true },
          { name: "Apply to join", href: benchUrls.apply, external: true },
          { name: "Partner portal", href: benchUrls.login, external: true },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    groups: [{ items: aboutItems.filter((i) => i.href !== "/bench").map(({ name, href }) => ({ name, href })) }],
  },
];

/** The section bar for a path, if the path sits in a section. */
export function sectionNavFor(pathname: string): SectionNav | undefined {
  return sectionNavs.find((s) =>
    s.groups.some((g) =>
      g.items.some((i) => !i.external && (i.href === pathname || (i.href !== "/" && pathname.startsWith(`${i.href}/`)))),
    ),
  );
}

/** Every path a menu links to, so a tab lights up on any page inside it. */
export function menuPaths(menu: NavMenu): string[] {
  return [
    ...(menu.href ? [menu.href] : []),
    ...(menu.items ?? []).map((i) => i.href),
    ...(menu.sections ?? []).flatMap((s) => s.items.map((i) => i.href)),
  ];
}

export function isMenuActive(menu: NavMenu, pathname: string): boolean {
  const prefixes = menu.activePrefix ? ([] as string[]).concat(menu.activePrefix) : [];
  if (prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return true;
  return menuPaths(menu).includes(pathname);
}

/** Legal links shown in the footer bar. */
export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Modern slavery", href: "/modern-slavery" },
];
