'use client';

import { Home, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { AmpButton, Container, PageShell } from "@/components/system";
import { BmkCard } from "@/components/bmk/ui";

export default function NotFound() {
  return (
    <PageShell className="bg-[#F6F4EE]">
      <section className="py-20 lg:py-28">
        <Container size="narrow" className="text-center">
          <p className="font-mono text-sm font-semibold text-[#C2354B]">Error 404</p>
          <h1
            className="mt-3 font-display text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold tracking-[-0.03em] text-[#0D122B]"
            data-testid="text-404-title"
          >
            Page not found.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-[1.65] text-[#464C68]">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Here are the main routes back into the studio.
          </p>

          <BmkCard className="mt-10 p-7 text-left sm:p-9">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AmpButton asChild fullWidth size="lg" variant="navy" data-testid="button-home">
                <Link href="/">
                  <Home className="h-4 w-4" aria-hidden />
                  Go to homepage
                </Link>
              </AmpButton>
              <AmpButton
                fullWidth
                size="lg"
                variant="outlineDark"
                onClick={() => window.history.back()}
                data-testid="button-back"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Go back
              </AmpButton>
            </div>

            <div className="mt-7 border-t border-[#DCD7CA] pt-6">
              <p className="mb-3 font-mono text-xs text-[#5A607A]">Popular destinations</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Services", href: "/services" },
                  { label: "Practical AI", href: "/ai" },
                  { label: "Our work", href: "/our-work" },
                  { label: "The Bench", href: "/bench" },
                  { label: "Insights", href: "/insights" },
                  { label: "Contact", href: "/contact" },
                ].map((l) => (
                  <AmpButton key={l.href} asChild variant="outlineDark" size="sm">
                    <Link href={l.href}>{l.label}</Link>
                  </AmpButton>
                ))}
              </div>
            </div>
          </BmkCard>
        </Container>
      </section>
    </PageShell>
  );
}
