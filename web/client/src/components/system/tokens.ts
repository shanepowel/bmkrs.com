import { cva, type VariantProps } from "class-variance-authority";

/** Shared brand tokens used by layout and surface components. */
export const ampTokens = {
  midnight: "#0D122B",
  navy: "#131A3D",
  purple: "#131A3D",
  coral: "#F85C70",
  coralHover: "#E2495D",
  coralOnLight: "#C2354B",
  paper: "#F6F4EE",
  sheet: "#FCFBF8",
  stone: "#ECE8DD",
  mist: "#F6F4EE",
  mistSoft: "#FCFBF8",
  border: "#DCD7CA",
  borderStrong: "#C4BEB0",
  ink: "#0D122B",
  inkMuted: "#464C68",
  inkSubtle: "#5A607A",
  white: "#FCFBF8",
  white80: "rgba(246,244,238,0.84)",
  white75: "rgba(246,244,238,0.78)",
  white70: "rgba(246,244,238,0.72)",
  white45: "rgba(246,244,238,0.58)",
  white15: "rgba(246,244,238,0.16)",
  white10: "rgba(246,244,238,0.11)",
  white04: "rgba(246,244,238,0.04)",
} as const;

export const containerVariants = cva("mx-auto w-full min-w-0 px-5 sm:px-8 lg:px-10", {
  variants: {
    size: {
      default: "max-w-[1240px]",
      narrow: "max-w-[740px]",
      wide: "max-w-[1400px]",
      full: "max-w-none",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const sectionVariants = cva("w-full min-w-0 overflow-x-clip", {
  variants: {
    tone: {
      white: "bg-[#FCFBF8] text-[#0D122B] [--coral-text:#C2354B]",
      mist: "bg-[#F6F4EE] text-[#0D122B] [--coral-text:#C2354B]",
      navy: "bg-[#0D122B] text-[#F6F4EE] [--coral-text:#F85C70]",
      purple: "bg-[#131A3D] text-[#F6F4EE] [--coral-text:#F85C70]",
      transparent: "bg-transparent",
    },
    padding: {
      none: "py-0",
      sm: "py-10 lg:py-14",
      md: "py-14 lg:py-20",
      lg: "py-16 lg:py-24",
      xl: "py-20 lg:py-28",
      hero: "py-14 lg:py-20",
    },
  },
  defaultVariants: {
    tone: "mist",
    padding: "lg",
  },
});

export const stackVariants = cva("flex min-w-0", {
  variants: {
    direction: {
      column: "flex-col",
      row: "flex-row",
      "row-responsive": "flex-col sm:flex-row",
    },
    gap: {
      none: "gap-0",
      xs: "gap-2",
      sm: "gap-3",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
      "2xl": "gap-10",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
      baseline: "items-baseline",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    },
  },
  defaultVariants: {
    direction: "column",
    gap: "md",
    align: "stretch",
    justify: "start",
  },
});

export const gridVariants = cva("grid min-w-0 w-full", {
  variants: {
    cols: {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-3",
      4: "grid-cols-2 lg:grid-cols-4",
      "2-lg": "grid-cols-1 lg:grid-cols-2",
      "3-lg": "grid-cols-1 lg:grid-cols-3",
      "5-hero": "grid-cols-1 lg:grid-cols-5",
      "12": "grid-cols-1 lg:grid-cols-12",
    },
    gap: {
      none: "gap-0",
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-10 lg:gap-16",
    },
    equal: {
      true: "auto-rows-[minmax(0,1fr)] [&>*]:h-full [&>*]:min-h-0",
      false: "",
    },
  },
  defaultVariants: {
    cols: 3,
    gap: "none",
    equal: true,
  },
});

export const textVariants = cva("min-w-0 max-w-full break-words", {
  variants: {
    variant: {
      display:
        "font-display font-extrabold [font-stretch:106%] leading-[1.02] tracking-[-0.03em] text-4xl sm:text-5xl lg:text-[4rem]",
      h1: "font-display font-extrabold [font-stretch:105%] leading-[1.04] tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[3.25rem]",
      h2: "font-display font-bold [font-stretch:104%] leading-[1.08] tracking-[-0.02em] text-2xl sm:text-3xl lg:text-[2.4rem]",
      h3: "font-display font-bold [font-stretch:102%] leading-[1.18] tracking-[-0.015em] text-xl sm:text-2xl",
      h4: "font-display font-semibold leading-snug tracking-[-0.01em] text-lg sm:text-xl",
      lead: "font-sans text-base sm:text-lg leading-[1.65]",
      body: "font-sans text-base leading-[1.68]",
      small: "font-sans text-sm leading-[1.6]",
      caption: "font-sans text-xs leading-[1.5]",
      eyebrow: "font-mono text-xs font-medium tracking-[0.06em]",
      mono: "font-mono text-xs tabular-nums tracking-[0.04em]",
    },
    tone: {
      ink: "text-[#0D122B]",
      muted: "text-[#464C68]",
      subtle: "text-[#5A607A]",
      coral: "text-[color:var(--coral-text,#F85C70)]",
      coralOnLight: "text-[#C2354B]",
      white: "text-[#F6F4EE]",
      "white-80": "text-[#F6F4EE]/85",
      "white-75": "text-[#F6F4EE]/78",
      "white-70": "text-[#F6F4EE]/72",
      "white-45": "text-[#F6F4EE]/58",
    },
    clamp: {
      none: "",
      1: "line-clamp-1",
      2: "line-clamp-2",
      3: "line-clamp-3",
      4: "line-clamp-4",
      5: "line-clamp-5",
      6: "line-clamp-6",
    },
  },
  defaultVariants: {
    variant: "body",
    tone: "ink",
    clamp: "none",
  },
});

export const surfaceVariants = cva(
  "min-w-0 max-w-full overflow-x-clip break-words",
  {
    variants: {
      variant: {
        plain: "bg-transparent",
        panel: "bg-[#FCFBF8]",
        mist: "bg-[#ECE8DD]",
        navy: "bg-[#0D122B] text-[#F6F4EE]",
        purple: "bg-[#131A3D] text-[#F6F4EE]",
        bordered: "bg-[#FCFBF8] border border-[#DCD7CA]",
        inset: "bg-[#F6F4EE]/[0.04] border border-[#F6F4EE]/12",
      },
      padding: {
        none: "p-0",
        sm: "p-4 sm:p-5",
        md: "p-6 lg:p-7",
        lg: "p-7 lg:p-9",
        xl: "p-9 lg:p-12",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-lg",
        md: "rounded-xl",
        lg: "rounded-2xl",
      },
      border: {
        none: "",
        hairline: "border border-[#DCD7CA]",
        strong: "border border-[#C4BEB0]",
        white10: "border border-[#F6F4EE]/12",
        white15: "border border-[#F6F4EE]/18",
      },
    },
    defaultVariants: {
      variant: "panel",
      padding: "lg",
      radius: "md",
      border: "none",
    },
  },
);

export const ampButtonVariants = cva(
  "bmk-press amp-focus-ring inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-lg font-sans font-semibold disabled:pointer-events-none disabled:opacity-50 shrink-0 min-w-0 max-w-full",
  {
    variants: {
      variant: {
        coral:
          "bg-[#F85C70] text-[#0D122B] hover:bg-[#E2495D]",
        navy:
          "bg-[#0D122B] text-[#F6F4EE] hover:bg-[#161F4A]",
        outlineLight:
          "border border-[#F6F4EE]/28 bg-transparent text-[#F6F4EE] hover:border-[#F6F4EE]/60 hover:bg-[#F6F4EE]/[0.06]",
        outlineDark:
          "border border-[#0D122B]/25 bg-transparent text-[#0D122B] hover:border-[#0D122B] hover:bg-[#0D122B]/[0.04]",
        ghostLight:
          "bg-transparent text-[#F6F4EE] underline-offset-4 hover:underline",
        ghostDark:
          "bg-transparent text-[#0D122B] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-13 px-9 text-base",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant: "coral",
      size: "lg",
      fullWidth: false,
    },
  },
);

export type ContainerVariantProps = VariantProps<typeof containerVariants>;
export type SectionVariantProps = VariantProps<typeof sectionVariants>;
export type StackVariantProps = VariantProps<typeof stackVariants>;
export type GridVariantProps = VariantProps<typeof gridVariants>;
export type TextVariantProps = VariantProps<typeof textVariants>;
export type SurfaceVariantProps = VariantProps<typeof surfaceVariants>;
export type AmpButtonVariantProps = VariantProps<typeof ampButtonVariants>;
