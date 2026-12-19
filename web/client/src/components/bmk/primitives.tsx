'use client';

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Architectural registration line with coral origin dot. */
export function SnapLine({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-2", className)}>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F85C70]" />
      <span className={cn("h-px flex-1", dark ? "bg-[#F6F4EE]/14" : "bg-[#DCD7CA]")} />
    </div>
  );
}

/** Subtle corner registration ticks kept for legacy compatibility. */
export function Corners() {
  return null;
}

export function FigLabel({ children }: { children: ReactNode }) {
  return (
    <span className="absolute left-3 top-3 z-10 rounded-md bg-[#0D122B]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F6F4EE] backdrop-blur-sm">
      {children}
    </span>
  );
}

export function revealStyle(visible: boolean, delay = 0) {
  return {
    opacity: 1,
    transform: visible ? "translateY(0)" : "translateY(4px)",
    transition: `transform 320ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}s`,
  };
}

/**
 * Browser window frame for product and client website screenshots so shipped digital
 * work reads as authentic live software rather than cropped stock rectangles.
 */
export function BrowserFrame({
  label,
  children,
  dark = false,
  className,
}: {
  label?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border",
        dark
          ? "border-[#F6F4EE]/14 bg-[#131A3D] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.45)]"
          : "border-[#DCD7CA] bg-[#FCFBF8] shadow-[0_18px_40px_-20px_rgba(13,18,43,0.14)]",
        className,
      )}
    >
      <div
        aria-hidden
        className={cn(
          "flex h-8 items-center justify-between border-b px-3.5",
          dark ? "border-[#F6F4EE]/10 bg-[#0D122B]/80" : "border-[#E7E3D7] bg-[#F6F4EE]",
        )}
      >
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#F85C70]" />
          <span className={cn("h-2 w-2 rounded-full", dark ? "bg-[#F6F4EE]/20" : "bg-[#0D122B]/15")} />
          <span className={cn("h-2 w-2 rounded-full", dark ? "bg-[#F6F4EE]/20" : "bg-[#0D122B]/15")} />
        </span>
        {label && (
          <span
            className={cn(
              "truncate font-mono text-[11px]",
              dark ? "text-[#F6F4EE]/55" : "text-[#5A607A]",
            )}
          >
            {label}
          </span>
        )}
        <span className="w-8" />
      </div>
      {children}
    </div>
  );
}

/**
 * Editorial split section header: architectural rule on top, strong sentence-case h2
 * on the left, and concise lead/action on the right. No redundant eyebrows or section numbers.
 */
export function SectionHead({
  title,
  lead,
  action,
  dark = false,
}: {
  code?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 lg:mb-16">
      <SnapLine dark={dark} className="mb-8" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className={lead || action ? "lg:col-span-7" : "lg:col-span-9"}>
          <h2
            className={cn(
              "font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.025em] [font-stretch:104%]",
              dark ? "text-[#F6F4EE]" : "text-[#0D122B]",
            )}
          >
            {title}
          </h2>
        </div>
        {(lead || action) && (
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:justify-between">
            {lead && (
              <p
                className={cn(
                  "max-w-[44ch] text-base leading-[1.65] lg:text-right",
                  dark ? "text-[#F6F4EE]/75" : "text-[#464C68]",
                )}
              >
                {lead}
              </p>
            )}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}
