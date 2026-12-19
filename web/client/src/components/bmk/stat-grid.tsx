'use client';

import { ArrowUpRight } from "lucide-react";
import type { BmkStat } from "@/content/bmk-types";
import { revealStyle } from "./primitives";
import { cn } from "@/lib/utils";

/** Published figures with their sources, rendered as an architectural ledger. */
export function StatGrid({
  items,
  visible = true,
  dark = false,
}: {
  items: BmkStat[];
  visible?: boolean;
  dark?: boolean;
}) {
  const cols = items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ul
      className={cn(
        "grid grid-cols-1 overflow-hidden rounded-xl border sm:grid-cols-2",
        cols,
        dark
          ? "divide-y divide-[#F6F4EE]/12 border-[#F6F4EE]/12 bg-[#131A3D] sm:divide-x sm:divide-y-0"
          : "divide-y divide-[#DCD7CA] border-[#DCD7CA] bg-[#FCFBF8] sm:divide-x sm:divide-y-0",
      )}
    >
      {items.map((s, i) => (
        <li
          key={`${s.value}-${s.source}`}
          className="group relative flex flex-col justify-between p-7 lg:p-9"
          style={revealStyle(visible, i * 0.05)}
        >
          <div>
            <p
              className={cn(
                "font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-extrabold leading-none tracking-[-0.035em] tabular-nums [font-stretch:108%]",
                dark ? "text-[#F85C70]" : "text-[#0D122B]",
              )}
            >
              {s.value}
            </p>
            <p
              className={cn(
                "mt-4 text-base leading-[1.6]",
                dark ? "text-[#F6F4EE]/80" : "text-[#3E4460]",
              )}
            >
              {s.label}
            </p>
          </div>
          {s.href ? (
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "mt-7 inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-colors",
                dark
                  ? "text-[#F6F4EE]/60 hover:text-[#F85C70]"
                  : "text-[#C2354B] hover:text-[#0D122B]",
              )}
            >
              <span>{s.source}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <p
              className={cn(
                "mt-7 font-mono text-xs",
                dark ? "text-[#F6F4EE]/55" : "text-[#5A607A]",
              )}
            >
              {s.source}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
