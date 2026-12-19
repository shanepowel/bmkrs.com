'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/system";
import { sectionNavFor } from "@/content/nav";

/**
 * Contextual section bar beneath the hero: keeps every sibling page in the current
 * section one click away without dropdown menus.
 */
export function SectionNav() {
  const pathname = usePathname() ?? "";
  const section = sectionNavFor(pathname);
  if (!section) return null;

  return (
    <nav aria-label={`${section.label} pages`} className="border-b border-[#DCD7CA] bg-[#ECE8DD]/80">
      <Container>
        <div className="-mx-2 flex items-center gap-1 overflow-x-auto py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {section.groups.map((group, gi) => (
            <div key={gi} className="flex shrink-0 items-center gap-1">
              {gi > 0 && <span aria-hidden className="mx-2 h-4 w-px bg-[#0D122B]/15" />}
              {group.title && (
                <span className="mr-1.5 hidden font-mono text-[11px] font-medium text-[#5A607A] xl:inline">
                  {group.title}:
                </span>
              )}
              {group.items.map((item) => {
                const active = !item.external && item.href === pathname;
                if (item.external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="inline-flex min-h-[2.5rem] items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#464C68] transition-colors hover:bg-[#0D122B]/[0.05] hover:text-[#0D122B]"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C2354B]" aria-hidden />
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-[2.5rem] items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors ${
                      active
                        ? "bg-[#0D122B] font-semibold text-[#F6F4EE]"
                        : "font-medium text-[#464C68] hover:bg-[#0D122B]/[0.05] hover:text-[#0D122B]"
                    }`}
                  >
                    {item.name}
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
