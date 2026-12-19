'use client';

/**
 * Unified bmkrs wrappers on top of shadcn/ui primitives.
 * Works cleanly on both Warm Paper (#F6F4EE) and Midnight (#0D122B) surfaces.
 */
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function SpecTag({
  children,
  dark = false,
  className,
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Badge variant={dark ? "specDark" : "spec"} className={className}>
      {children}
    </Badge>
  );
}

export function SpecTags({
  tags,
  dark = false,
  className,
}: {
  tags?: string[];
  dark?: boolean;
  className?: string;
}) {
  if (!tags?.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {tags.map((t) => (
        <SpecTag key={t} dark={dark}>
          {t}
        </SpecTag>
      ))}
    </div>
  );
}

export interface BmkCardProps extends React.HTMLAttributes<HTMLDivElement> {
  dark?: boolean;
  interactive?: boolean;
}

export const BmkCard = React.forwardRef<HTMLDivElement, BmkCardProps>(
  ({ className, dark = false, interactive = false, children, ...props }, ref) => (
    <Card
      ref={ref}
      className={cn(
        "group relative rounded-xl border shadow-none",
        dark
          ? "border-[#F6F4EE]/12 bg-[#131A3D] text-[#F6F4EE]"
          : "border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B]",
        interactive &&
          (dark
            ? "bmk-card-interactive hover:border-[#F85C70]/60"
            : "bmk-card-interactive hover:border-[#0D122B]/40 hover:shadow-[0_14px_34px_-18px_rgba(13,18,43,0.16)]"),
        className,
      )}
      {...props}
    >
      {children}
    </Card>
  ),
);
BmkCard.displayName = "BmkCard";

export function BmkFaq({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="q0"
      className={cn("max-w-3xl border-t", dark ? "border-[#F6F4EE]/12" : "border-[#DCD7CA]")}
    >
      {items.map((f, i) => (
        <AccordionItem
          key={f.q}
          value={`q${i}`}
          className={dark ? "border-[#F6F4EE]/12" : "border-[#DCD7CA]"}
        >
          <AccordionTrigger
            className={cn(
              "py-6 text-left text-lg font-semibold hover:no-underline [&>svg]:h-5 [&>svg]:w-5",
              dark
                ? "text-[#F6F4EE] hover:text-[#F85C70] [&>svg]:text-[#F85C70]"
                : "text-[#0D122B] hover:text-[#C2354B] [&>svg]:text-[#C2354B]",
            )}
          >
            {f.q}
          </AccordionTrigger>
          <AccordionContent
            className={cn(
              "pb-7 pr-8 text-base leading-[1.68]",
              dark ? "text-[#F6F4EE]/76" : "text-[#464C68]",
            )}
          >
            {f.a}
          </AccordionContent>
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
              "bmk-press inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border px-4 font-sans text-sm font-semibold",
              active
                ? "border-[#0D122B] bg-[#0D122B] text-[#F6F4EE]"
                : "border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] hover:border-[#0D122B]",
            )}
          >
            <span>{o.label}</span>
            <span className={cn("font-mono text-xs tabular-nums", active ? "text-[#F85C70]" : "text-[#5A607A]")}>
              {o.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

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
