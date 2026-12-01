'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/system";
import { sectionNavFor } from "@/content/nav";

/**
 * The section bar: every page in a section, in one row under the hero. It replaces
 * the header dropdowns, so moving between related pages is one click and visible
 * on the page rather than hidden in a menu. Scrolls sideways on small screens.
 */
export function SectionNav() {
  const pathname = usePathname() ?? "";
  const section = sectionNavFor(pathname);
  if (!section) return null;
  return (
    <nav aria-label={`${section.label} pages`} className="border-b border-white/10 bg-[#141a44]">
      <Container>
        <div className="-mx-1 flex items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {section.groups.map((group, gi) => (
            <div key={gi} className="flex shrink-0 items-center gap-1">
              {gi > 0 && <span aria-hidden className="mx-2 h-5 w-px bg-white/15" />}
              {group.title && (
                <span className="mr-1 hidden font-mono text-[11px] uppercase tracking-[0.12em] text-white/45 xl:inline">{group.title}</span>
              )}
              {group.items.map((item) => {
                const active = item.href === pathname;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap px-3 py-3 text-sm transition-colors ${
                      active ? "font-semibold text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.name}
                    {active && <span aria-hidden className="absolute inset-x-3 bottom-0 h-[2px] bg-[#F85C70]" />}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </Container>
    </nav>
  );
}
