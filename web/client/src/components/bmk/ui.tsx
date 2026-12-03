'use client';

/**
 * bmkrs flavours of the shadcn/ui primitives. Every bmkrs page builds its
 * tags, cards, questions and buttons from these so the UX stays consistent.
 */
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { Corners } from "./primitives";

/** Mono spec tag, e.g. NEXT.JS · HEADLESS CMS. */
export function SpecTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Badge variant="spec" className={className}>
      {children}
    </Badge>
  );
}

export function SpecTags({ tags, className }: { tags?: string[]; className?: string }) {
  if (!tags?.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((t) => (
        <SpecTag key={t}>{t}</SpecTag>
      ))}
    </div>
  );
}

/** Dark bordered tile with coral corner marks on hover. */
export const BmkCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <Card
      ref={ref}
      className={cn("bmk-tile group relative rounded-none bg-transparent text-white shadow-none", className)}
      {...props}
    >
      <Corners />
      {children}
    </Card>
  ),
);
BmkCard.displayName = "BmkCard";

/** Question list built on the shadcn Accordion (keyboard and screen-reader friendly). */
export function BmkFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible defaultValue="q0" className="max-w-4xl border-t border-white/10">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`q${i}`} className="border-white/10">
          <AccordionTrigger className="py-6 text-left text-lg font-semibold text-white hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#F85C70]">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="pb-7 pr-10 text-base leading-relaxed text-white/75">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

/**
 * A row of filter chips with counts, for portfolio and article indexes on light paper.
 * Buttons with aria-pressed, so it works with a keyboard and a screen reader. On a phone
 * the row scrolls sideways instead of wrapping into a wall of chips.
 */
export function FilterChips({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "amp-focus-ring-on-light inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border px-4 font-sans text-sm font-semibold transition-colors duration-200",
              // bmk-dark keeps the selected chip navy when it sits on light paper
              active
                ? "bmk-dark border-[#181F4F] bg-[#181F4F] text-white"
                : "border-[#DDD9EA] bg-white text-[#181F4F] hover:border-[#181F4F]",
            )}
          >
            {o.label}
            <span className={cn("font-mono text-xs tabular-nums", active ? "text-white/60" : "text-[#5B5E72]")}>
              {o.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Build chip options from a list, with "All" first and the rest in first-seen order. */
export function filterOptions<T>(items: T[], groupOf: (item: T) => string | undefined, allLabel = "All"): FilterOption[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const g = groupOf(item);
    if (g) counts.set(g, (counts.get(g) ?? 0) + 1);
  }
  return [
    { value: "all", label: allLabel, count: items.length },
    ...Array.from(counts, ([g, count]) => ({ value: g, label: g, count })),
  ];
}
