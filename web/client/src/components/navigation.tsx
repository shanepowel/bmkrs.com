'use client';

import { useState, memo, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { AmpButton, Container } from "@/components/system";
import { brand } from "@/lib/brand";
import { benchUrls } from "@/lib/bench";
import { BrandLogo } from "@/components/bmk/logo";
import { navMenus, benchItems, isMenuActive } from "@/content/nav";

interface NavigationProps {
  onOpenConsultation: () => void;
}

const Navigation = memo(function Navigation(_props: NavigationProps) {
  const pathname = usePathname() ?? "";
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F6F4EE]/12 bg-[#0D122B]/95 backdrop-blur-md">
      <Container>
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${brand.name}, return to homepage`}
            className="group relative flex shrink-0 items-center rounded py-1 text-[#F6F4EE] transition-opacity duration-150 hover:opacity-85"
          >
            <span className="block" data-testid="logo">
              <BrandLogo className="h-6 w-auto sm:h-[1.65rem]" title={brand.name} />
            </span>
          </Link>

          {/* Primary desktop navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">
            {navMenus.map((menu) => {
              const active = isMenuActive(menu, pathname);
              const isBench = menu.id === "bench";
              return (
                <Link
                  key={menu.id}
                  href={menu.href ?? "/"}
                  data-testid={`nav-${menu.id}`}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "text-[#F6F4EE]"
                      : "text-[#F6F4EE]/72 hover:bg-[#F6F4EE]/[0.06] hover:text-[#F6F4EE]"
                  }`}
                >
                  {isBench && (
                    <span
                      aria-hidden
                      className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[#F85C70]" : "bg-[#F85C70]/80"}`}
                    />
                  )}
                  <span>{menu.label}</span>
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-[#F85C70]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop utility & primary CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={benchUrls.login}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[#F6F4EE]/72 transition-colors duration-150 hover:bg-[#F6F4EE]/[0.06] hover:text-[#F6F4EE]"
              data-testid="nav-bench-portal"
            >
              Partner portal <ArrowUpRight className="h-3.5 w-3.5 text-[#F85C70]" aria-hidden />
            </a>
            <AmpButton asChild size="sm" variant="coral" data-testid="button-get-in-touch">
              <Link href="/contact">
                {brand.ctaPrimary} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </AmpButton>
          </div>

          {/* Mobile menu trigger & sheet */}
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 rounded-lg text-[#F6F4EE] hover:bg-[#F6F4EE]/10 hover:text-[#F6F4EE]"
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isOpen}
                  data-testid="button-mobile-menu"
                >
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full max-w-sm border-l border-[#F6F4EE]/12 bg-[#0D122B] p-0 text-[#F6F4EE]"
                aria-describedby="mobile-nav-desc"
              >
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <SheetDescription id="mobile-nav-desc" className="sr-only">
                  Main navigation for {brand.name}
                </SheetDescription>
                <div className="flex h-full flex-col">
                  <div className="flex h-[4.5rem] items-center justify-between border-b border-[#F6F4EE]/12 px-6">
                    <span className="block text-[#F6F4EE]">
                      <BrandLogo className="h-6 w-auto" title={brand.name} />
                    </span>
                  </div>

                  <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-6 py-6">
                    <ul className="divide-y divide-[#F6F4EE]/10">
                      {navMenus.map((menu) => {
                        const active = isMenuActive(menu, pathname);
                        return (
                          <li key={menu.id}>
                            <Link
                              href={menu.href ?? "/"}
                              onClick={() => setIsOpen(false)}
                              aria-current={active ? "page" : undefined}
                              className={`flex min-h-[3.25rem] items-center justify-between py-3 font-display text-xl font-bold tracking-[-0.015em] transition-colors ${
                                active ? "text-[#F85C70]" : "text-[#F6F4EE] hover:text-[#F85C70]"
                              }`}
                            >
                              <span>{menu.label}</span>
                              <ArrowRight className="h-4 w-4 opacity-60" aria-hidden />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Direct Bench Portal links on mobile */}
                    <div className="mt-8 rounded-xl border border-[#F6F4EE]/12 bg-[#131A3D] p-5">
                      <p className="font-mono text-xs font-medium text-[#F85C70]">
                        The Bench · app.bmkrs.com
                      </p>
                      <p className="mt-1.5 text-sm text-[#F6F4EE]/72">
                        Our vetted partner network for specialist briefs and client teams.
                      </p>
                      <div className="mt-4 grid grid-cols-1 gap-2">
                        {benchItems.slice(1).map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className="flex min-h-[2.75rem] items-center justify-between rounded-lg border border-[#F6F4EE]/12 bg-[#0D122B]/60 px-3.5 py-2.5 text-sm font-medium text-[#F6F4EE] transition-colors hover:border-[#F85C70]"
                          >
                            <span>{item.name}</span>
                            <ArrowUpRight className="h-4 w-4 text-[#F85C70]" aria-hidden />
                          </a>
                        ))}
                      </div>
                    </div>
                  </nav>

                  <div className="border-t border-[#F6F4EE]/12 p-6">
                    <AmpButton asChild fullWidth size="lg" variant="coral" data-testid="button-mobile-get-in-touch">
                      <Link href="/contact" onClick={() => setIsOpen(false)}>
                        {brand.ctaPrimary} <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </AmpButton>
                    <p className="mt-3 text-center text-xs text-[#F6F4EE]/60">
                      30-minute call, straight answers, zero slide decks.
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
});

export default Navigation;
