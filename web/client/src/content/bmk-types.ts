/** Content model for bmkrs inner pages. Plain data so server routes can read it for metadata. */

export type BmkImageKey =
  | "vr"
  | "megaphone"
  | "speakers"
  | "headphones"
  | "whatNow"
  | "mesh"
  | "portrait"
  | "laptop"
  | "workshop"
  /* Screenshots of real work: client sites and our own products. */
  | "workPsl"
  | "workPslMobile"
  | "workKaizened"
  | "workKaizenedMobile"
  | "workEmbernest"
  | "workEmbernestMobile"
  | "workLandbank"
  | "workLandbankMobile"
  | "workLazelo"
  | "workLazeloMobile"
  | "workViralyz"
  | "workViralyzMobile"
  | "workFnm"
  | "workFnmMobile"
  | "workOnescope";

export interface BmkGridItem {
  code?: string;
  /** Optional thumbnail shown at the top of the card. */
  image?: BmkImageKey;
  title: string;
  body: string;
  tags?: string[];
  href?: string;
  external?: boolean;
  /** Showcase layout only: the filter this card sits under, e.g. "Our products". */
  group?: string;
}

/** A card that sits inside a showcase grid and asks for a conversation. */
export interface BmkPromo {
  eyebrow?: string;
  title: string;
  body: string;
  label: string;
}

export interface BmkPerson {
  name: string;
  role: string;
  /** Hair shape for the illustrated portrait. */
  portrait?: "crop" | "side" | "long" | "bun" | "wave";
  bio: string;
  focus?: string[];
  linkedin?: string;
}

/** A published figure with its source, shown in a stats block. */
export interface BmkStat {
  value: string;
  label: string;
  source: string;
  href?: string;
}

export type BmkBlock =
  | {
      type: "stats";
      code: string;
      eyebrow: string;
      title: string;
      lead?: string;
      footnote?: string;
      items: BmkStat[];
    }
  | {
      type: "grid";
      code: string;
      eyebrow: string;
      title: string;
      lead?: string;
      cols?: 2 | 3;
      /**
       * "list" shows full-width rows that read top to bottom, for menus of pages and longer lists.
       * "showcase" shows big cover cards with filters built from each card's group, for portfolios.
       */
      layout?: "cards" | "list" | "showcase";
      /** Showcase layout only: a card placed inside the grid that opens the call form. */
      promo?: BmkPromo;
      items: BmkGridItem[];
    }
  | {
      type: "steps";
      code: string;
      eyebrow: string;
      title: string;
      lead?: string;
      items: { title: string; body: string }[];
    }
  | {
      type: "split";
      code: string;
      eyebrow: string;
      title: string;
      paragraphs: string[];
      image?: BmkImageKey;
      figLabel?: string;
      listTitle?: string;
      list?: string[];
      reverse?: boolean;
    }
  | {
      type: "ledger";
      code: string;
      eyebrow: string;
      title: string;
      lead?: string;
      footnote?: string;
      items: { title: string; body: string; meta?: string }[];
    }
  | {
      type: "callout";
      eyebrow: string;
      title: string;
      body: string;
      href: string;
      linkLabel: string;
      external?: boolean;
    }
  | {
      type: "statement";
      text: string;
      accent?: string;
    }
  | {
      /** A client's own words, with their permission. */
      type: "quote";
      text: string;
      name: string;
      role?: string;
    }
  | {
      type: "faq";
      code: string;
      title: string;
      items: { q: string; a: string }[];
    }
  | {
      type: "links";
      code: string;
      eyebrow: string;
      title: string;
      items: { label: string; href: string; desc: string; external?: boolean }[];
    }
  | {
      type: "people";
      code: string;
      eyebrow: string;
      title: string;
      lead?: string;
      items: BmkPerson[];
      note?: string;
    };

/**
 * How a page looks, so pages are not all the same template.
 * data: AI pages, led by figures and charts. people: About, led by the team.
 * portfolio: services and work, led by screenshots of real work.
 */
export type BmkPageStyle = "data" | "people" | "portfolio";

/** A drawn hero visual that replaces the photo. */
export type BmkHeroVisual = "readout" | "costBars" | "pipeline" | "team" | "mosaic";

export interface BmkPageContent {
  id: string;
  style?: BmkPageStyle;
  path: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    code: string;
    eyebrow: string;
    title: string;
    accent?: string;
    lead: string;
    image?: BmkImageKey;
    /** Shown instead of the image when set. */
    visual?: BmkHeroVisual;
    figLabel?: string;
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string; external?: boolean };
    facts?: { label: string; value: string }[];
  };
  blocks: BmkBlock[];
  cta?: { title: string; accent?: string; lead: string; label?: string; serviceType?: string };
}
