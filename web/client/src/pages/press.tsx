'use client';

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Copy, Download } from "lucide-react";
import { AmpButton, Container, PageShell } from "@/components/system";
import { BmkCard, SpecTag } from "@/components/bmk/ui";
import { BrandLogo } from "@/components/bmk/logo";
import { SectionHead } from "@/components/bmk/primitives";
import { brand } from "@/lib/brand";

const KIT = "/brand/bmkrs-brand-kit.zip";

const facts = [
  { label: "Name", value: "bmkrs (always lowercase)" },
  { label: "Company", value: `${brand.legalName}, trading as bmkrs` },
  { label: "What we do", value: "Digital products, with AI implemented and governed properly" },
  { label: "Part of", value: "LRC Labs, a UK company that builds and runs software products" },
  { label: "Based", value: "UK, working wherever the work is" },
  { label: "Press contact", value: "hello@bmkrs.com" },
];

const boilerplates = [
  {
    label: "One line",
    text: "bmkrs is a small, senior studio that designs and builds digital products, with AI implemented and governed properly.",
  },
  {
    label: "Short",
    text: "bmkrs is a small, senior studio that designs and builds digital products, with AI implemented and governed properly. It works in short, visible cycles, helps organisations control what their AI costs, and runs its own products, including EmberNest, Viralyz, FreelanceNearMe and OneScope. bmkrs is part of LRC Labs, a UK company that builds and runs software products.",
  },
];

type LogoTile = {
  name: string;
  use: string;
  svg: string;
  png?: string;
  bg: string;
  preview: string;
};

const logos: LogoTile[] = [
  { name: "Primary, dark", use: "Default. For dark backgrounds.", svg: "bmkrs-primary-dark.svg", png: "bmkrs-primary-dark.png", bg: "#0D122B", preview: "bmkrs-primary-dark.svg" },
  { name: "Primary, light", use: "Documents, print, light backgrounds.", svg: "bmkrs-primary-light.svg", png: "bmkrs-primary-light.png", bg: "#FCFBF8", preview: "bmkrs-primary-light.svg" },
  { name: "Mono white", use: "Over photography or single-colour dark.", svg: "bmkrs-mono-white.svg", bg: "#2B3252", preview: "bmkrs-mono-white.svg" },
  { name: "Mono black", use: "Single-colour print and embossing.", svg: "bmkrs-mono-black.svg", bg: "#FCFBF8", preview: "bmkrs-mono-black.svg" },
  { name: "Inverse coral", use: "Campaign moments only. Never the default.", svg: "bmkrs-inverse-coral.svg", bg: "#0D122B", preview: "bmkrs-inverse-coral.svg" },
  { name: "Icon, 'b.'", use: "Favicon, app icon, small avatars.", svg: "bmkrs-icon-dark.svg", png: "bmkrs-icon-512.png", bg: "#0D122B", preview: "bmkrs-icon-dark.svg" },
  { name: "Icon, light", use: "The 'b.' mark for light contexts.", svg: "bmkrs-icon-light.svg", bg: "#FCFBF8", preview: "bmkrs-icon-light.svg" },
  { name: "Social avatar", use: "Profile images. PNG at 512 and 1024.", svg: "bmkrs-avatar-512.svg", png: "bmkrs-avatar-1024.png", bg: "#0D122B", preview: "bmkrs-avatar-512.svg" },
];

const colours = [
  { group: "Core", name: "Midnight", hex: "#0D122B", note: "Primary dark canvas and header." },
  { group: "Core", name: "Paper", hex: "#F6F4EE", note: "Warm studio reading and workspace ground." },
  { group: "Core", name: "Coral", hex: "#F85C70", note: "The wordmark dot, primary actions and focus." },
  { group: "Support", name: "Navy", hex: "#181F4F", note: "Logo mark on light backgrounds." },
  { group: "Support", name: "Elevated sheet", hex: "#FCFBF8", note: "Cards, dialogs and form inputs." },
];

const rules = [
  "The full stop is always there, always last, always coral in colour versions.",
  "Keep clear space the height of the lowercase b on every side.",
  "Below 96px wide on screen (24mm in print), use the 'b.' icon instead.",
  "Don't recolour the dot, add effects, stretch the wordmark or retype it in another font.",
  "Write the name in lowercase in running text: bmkrs.",
];

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C2354B] hover:text-[#0D122B]"
    >
      {done ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export default function Press() {
  return (
    <PageShell className="bg-[#F6F4EE]">
      {/* Hero */}
      <section className="bg-[#0D122B] text-[#F6F4EE]">
        <Container className="pb-16 pt-14 lg:pb-22 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] [font-stretch:106%]">
                Writing about us?
                <span className="mt-1.5 block text-[#F85C70]">Here&apos;s everything.</span>
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-[1.68] text-[#F6F4EE]/80 sm:text-lg">
                Logos, colours, a ready-to-use description and the key facts. Download the whole
                kit, or take just what you need.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <AmpButton asChild size="lg" variant="coral">
                  <a href={KIT} download>
                    <Download className="h-4 w-4" /> Download brand kit (.zip)
                  </a>
                </AmpButton>
                <AmpButton asChild size="lg" variant="outlineLight">
                  <a href="mailto:hello@bmkrs.com?subject=Press%20enquiry">Press enquiries</a>
                </AmpButton>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-[#F6F4EE]/14 bg-[#131A3D] p-10">
                <span className="text-[#F6F4EE]">
                  <BrandLogo className="h-14 w-auto sm:h-16" title="bmkrs" />
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Facts and boilerplate */}
      <section className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead title="Studio facts and descriptions." />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <dl className="grid grid-cols-1 divide-y divide-[#DCD7CA] self-start overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#FCFBF8] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-6">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-[#DCD7CA] p-5">
                  <dt className="font-mono text-xs text-[#5A607A]">{f.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0D122B]">
                    {f.value.includes("@") ? (
                      <a href={`mailto:${f.value}`} className="text-[#C2354B] hover:underline">
                        {f.value}
                      </a>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="space-y-4 lg:col-span-6">
              {boilerplates.map((b) => (
                <BmkCard key={b.label} className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#5A607A]">{b.label}</span>
                    <CopyButton text={b.text} />
                  </div>
                  <p className="text-base leading-[1.68] text-[#2A3050]">{b.text}</p>
                </BmkCard>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Logos */}
      <section className="border-b border-[#DCD7CA] bg-[#FCFBF8] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead
            title="Eight logo files, one idea."
            lead="The full stop is the accent. Every file is outlined, so it renders identically everywhere."
            action={
              <a
                href={KIT}
                download
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2354B] hover:text-[#0D122B]"
              >
                All files (.zip) <ArrowRight className="h-4 w-4" />
              </a>
            }
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {logos.map((l) => (
              <BmkCard key={l.svg} className="flex flex-col overflow-hidden bg-[#F6F4EE]">
                <div
                  className="relative flex aspect-[4/3] items-center justify-center border-b border-[#DCD7CA] p-6"
                  style={{ backgroundColor: l.bg }}
                >
                  <Image
                    src={`/brand/${l.preview}`}
                    alt={`bmkrs ${l.name} logo`}
                    width={320}
                    height={160}
                    unoptimized
                    className="h-auto max-h-full w-auto max-w-[82%] object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-[#0D122B]">{l.name}</h3>
                  <p className="mt-1 flex-1 text-sm text-[#464C68]">{l.use}</p>
                  <div className="mt-4 flex gap-4">
                    <a
                      href={`/brand/${l.svg}`}
                      download
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#C2354B] hover:text-[#0D122B]"
                    >
                      <Download className="h-3.5 w-3.5" /> SVG
                    </a>
                    {l.png && (
                      <a
                        href={`/brand/${l.png}`}
                        download
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#C2354B] hover:text-[#0D122B]"
                      >
                        <Download className="h-3.5 w-3.5" /> PNG
                      </a>
                    )}
                  </div>
                </div>
              </BmkCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Colours and type */}
      <section className="border-b border-[#DCD7CA] bg-[#F6F4EE] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead title="Palette and typefaces." />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {colours.map((c) => (
              <div key={c.hex} className="overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#FCFBF8]">
                <div className="aspect-[4/3] border-b border-[#DCD7CA]" style={{ backgroundColor: c.hex }} />
                <div className="p-4">
                  <SpecTag className="mb-2">{c.group}</SpecTag>
                  <p className="text-sm font-bold text-[#0D122B]">{c.name}</p>
                  <p className="font-mono text-xs text-[#5A607A]">{c.hex}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#464C68]">{c.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <BmkCard className="p-7">
              <SpecTag className="mb-4">Display and UI</SpecTag>
              <p className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#0D122B] [font-stretch:106%]">
                Archivo
              </p>
              <p className="mt-3 text-sm leading-[1.65] text-[#464C68]">
                The logo is outlined from Archivo Medium (500). Display headings use Archivo Bold and
                ExtraBold in sentence case; body copy uses Archivo Regular and Medium.
              </p>
            </BmkCard>
            <BmkCard className="p-7">
              <SpecTag className="mb-4">Figures and specification</SpecTag>
              <p className="font-mono text-3xl font-medium tracking-[-0.01em] text-[#0D122B]">
                IBM Plex Mono
              </p>
              <p className="mt-3 text-sm leading-[1.65] text-[#464C68]">
                Reserved for tabular figures, dates, rate bands, token metrics and code blocks.
              </p>
            </BmkCard>
          </div>
        </Container>
      </section>

      {/* Rules */}
      <section className="bg-[#FCFBF8] py-20 text-[#0D122B] lg:py-24">
        <Container>
          <SectionHead title="Five rules for using the mark." />
          <ol className="max-w-3xl divide-y divide-[#DCD7CA] border-y border-[#DCD7CA]">
            {rules.map((r, i) => (
              <li key={r} className="flex gap-6 py-5">
                <span className="font-mono text-xs font-medium tabular-nums text-[#C2354B]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base text-[#2A3050]">{r}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </PageShell>
  );
}
