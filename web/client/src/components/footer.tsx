'use client';

import Link from "next/link";
import { memo } from "react";
import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { SiFacebook, SiInstagram, SiThreads } from "react-icons/si";
import { Container, Stack, Text } from "@/components/system";
import { brand } from "@/lib/brand";
import { BrandLogo } from "@/components/bmk/logo";
import {
  servicesFooterItems,
  aiItems,
  benchItems,
  audienceItems,
  studioFooterItems,
  legalLinks,
} from "@/content/nav";
import { openCookieSettings } from "@/lib/consent";

const footerColumns = [
  { label: "Services", items: servicesFooterItems },
  { label: "AI", items: aiItems },
  { label: "The Bench", items: benchItems },
  { label: "Studio", items: studioFooterItems },
  { label: "For teams", items: audienceItems },
];

const trustPoints = [
  `Part of ${brand.legalName}`,
  "Remote-first, UK based",
  "You own the code and accounts",
  "WCAG 2.2 AA as standard",
  "Client work anonymised unless agreed",
];

const Footer = memo(function Footer() {
  return (
    <footer className="border-t border-[#F6F4EE]/12 bg-[#0D122B] text-[#F6F4EE]">
      <Container className="py-16 lg:py-20">
        <div className="mb-14 grid grid-cols-1 gap-12 border-b border-[#F6F4EE]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${brand.name}, return to homepage`}
              className="inline-block text-[#F6F4EE] transition-opacity hover:opacity-85"
              data-testid="footer-logo"
            >
              <BrandLogo className="h-7 w-auto" title={brand.name} />
            </Link>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-[#F6F4EE]/78">
              {brand.tagline}
            </p>
            <p className="mt-3 text-sm text-[#F6F4EE]/60">
              {brand.location}
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-[#F85C70] transition-colors hover:text-[#F6F4EE]"
            >
              {brand.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {footerColumns.map((col) => (
              <div key={col.label}>
                <p className="mb-4 font-sans text-xs font-semibold tracking-[0.02em] text-[#F6F4EE]">
                  {col.label}
                </p>
                <ul className="space-y-2">
                  {col.items.map((link) => (
                    <li key={link.href + link.name}>
                      {link.external ? (
                        <a
                          href={link.href}
                          className="inline-flex items-center gap-1 py-0.5 text-sm text-[#F6F4EE]/68 transition-colors hover:text-[#F6F4EE]"
                        >
                          <span>{link.name}</span>
                          <ArrowUpRight className="h-3 w-3 text-[#F85C70]" aria-hidden />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-block py-0.5 text-sm text-[#F6F4EE]/68 transition-colors hover:text-[#F6F4EE]"
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Studio commitments row */}
        <div className="mb-10 flex flex-col gap-4 border-b border-[#F6F4EE]/12 pb-10 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
            {trustPoints.map((t) => (
              <li key={t} className="flex items-center gap-2 text-xs text-[#F6F4EE]/68">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F85C70]" />
                {t}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="inline-block shrink-0 py-1 text-sm font-medium text-[#F6F4EE]/78 underline decoration-[#F6F4EE]/30 underline-offset-4 transition-colors hover:text-[#F6F4EE]"
          >
            How we work responsibly
          </Link>
        </div>

        <Stack direction="row-responsive" gap="md" justify="between" align="center" className="flex-wrap">
          <Text variant="caption" className="text-[#F6F4EE]/55">
            © {new Date().getFullYear()} bmkrs is a trading name of {brand.legalName}, registered in England and Wales, company no. {brand.companyNumber}. Registered office: {brand.registeredOffice}.
          </Text>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-block py-1 text-xs text-[#F6F4EE]/60 transition-colors hover:text-[#F6F4EE]"
                data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openCookieSettings}
              className="rounded py-1 text-xs text-[#F6F4EE]/60 transition-colors hover:text-[#F6F4EE]"
              data-testid="footer-cookie-settings"
            >
              Cookie settings
            </button>

            <div className="ml-2 flex items-center gap-2">
              {[
                { href: brand.social.linkedin, label: "LinkedIn", icon: <Linkedin className="h-4 w-4" /> },
                { href: brand.social.instagram, label: "Instagram", icon: <SiInstagram className="h-4 w-4" /> },
                { href: brand.social.threads, label: "Threads", icon: <SiThreads className="h-4 w-4" /> },
                { href: brand.social.facebook, label: "Facebook", icon: <SiFacebook className="h-4 w-4" /> },
                { href: `mailto:${brand.email}`, label: "Email", icon: <Mail className="h-4 w-4" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#F6F4EE]/65 transition-colors hover:bg-[#F6F4EE]/10 hover:text-[#F85C70]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </Stack>
      </Container>
    </footer>
  );
});

export default Footer;
