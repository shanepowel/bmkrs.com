'use client';

import Link from "next/link";
import { memo } from "react";
import { Linkedin, Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Container, Eyebrow, Grid, Stack, Text } from "@/components/system";
import { brand } from "@/lib/brand";
import { BrandLogo } from "@/components/bmk/logo";
import { serviceItems, aiItems, audienceItems, legalLinks } from "@/content/nav";
import { openCookieSettings } from "@/lib/consent";

/** Footer columns use the same link lists as the header menu, so they always match. */
const footerColumns = [
  { label: "What we do", items: [{ name: "Overview", href: "/services", desc: "" }, ...serviceItems] },
  { label: "AI", items: aiItems },
  {
    label: "Studio",
    items: [
      { name: "What we've made", href: "/our-work", desc: "" },
      { name: "Track record", href: "/case-studies", desc: "" },
      { name: "Insights", href: "/insights", desc: "" },
      { name: `About ${brand.name}`, href: "/about", desc: "" },
      { name: "How we work", href: "/how-we-work", desc: "" },
      { name: "Careers", href: "/careers", desc: "" },
      { name: "Press and brand kit", href: "/press", desc: "" },
      { name: "Contact", href: "/contact", desc: "" },
    ],
  },
  { label: "Who we work with", items: audienceItems },
];

const Footer = memo(function Footer() {
  return (
    <footer className="border-t border-[#60266A]/40 bg-[#181F4F] font-sans">
      <Container className="py-12">
        <Grid
          cols="12"
          gap="lg"
          equal={false}
          className="mb-10 grid-cols-2 gap-x-6 border-b border-[#60266A]/30 pb-10 lg:grid-cols-6"
        >
          <div className="col-span-2">
            <Link
              href="/"
              aria-label={`${brand.name}, return to homepage`}
              className="mb-5 inline-block text-white transition-opacity hover:opacity-80"
              data-testid="footer-logo"
            >
              <BrandLogo className="h-8 w-auto" title={brand.name} />
            </Link>
            <Text variant="small" className="mb-2 text-white/60">
              {brand.tagline}
            </Text>
            <Text variant="small" className="mb-1 text-white/70">
              {brand.location}
            </Text>
            <a
              href={`mailto:${brand.email}`}
              className="inline-block py-1 text-sm text-white/70 transition-colors hover:text-[#F85C70]"
            >
              {brand.email}
            </a>
          </div>

          {footerColumns.map((col) => (
            <div key={col.label}>
              <Eyebrow className="mb-4">{col.label}</Eyebrow>
              <ul className="space-y-1">
                {col.items.map((link) => (
                  <li key={link.href + link.name}>
                    <Link href={link.href} className="inline-block py-1 text-sm text-white/70 transition-colors hover:text-white/90">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Grid>

        <Stack direction="row-responsive" gap="md" justify="between" align="center" className="flex-wrap">
          <Text variant="caption" className="text-white/60">
            © {new Date().getFullYear()} bmkrs is a trading name of {brand.legalName}, registered in England and Wales, company no. {brand.companyNumber}. Registered office: {brand.registeredOffice}.
          </Text>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-block py-1 text-xs text-white/60 transition-colors hover:text-white"
                data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openCookieSettings}
              className="rounded py-1 text-xs text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85C70]"
              data-testid="footer-cookie-settings"
            >
              Cookie settings
            </button>

            <div className="ml-2 flex items-center gap-3">
              {[
                { href: brand.social.linkedin, label: "LinkedIn", icon: <Linkedin className="h-4 w-4" /> },
                { href: brand.social.instagram, label: "Instagram", icon: <SiInstagram className="h-4 w-4" /> },
                { href: `mailto:${brand.email}`, label: "Email", icon: <Mail className="h-4 w-4" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={s.label}
                  className="inline-flex h-6 w-6 items-center justify-center text-white/60 transition-colors hover:text-[#F85C70]"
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
