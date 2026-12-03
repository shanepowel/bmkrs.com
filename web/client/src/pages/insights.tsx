'use client';

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { StructuredData } from "@/components/structured-data";
import { insightsHubSchema } from "@/lib/schemas";
import { InsightCover } from "@/components/bmk/insight-cover";
import { FilterChips, filterOptions } from "@/components/bmk/ui";
import { cn } from "@/lib/utils";
import type { InsightItem } from "@/lib/content/types";
import { AmpButton, Eyebrow, Grid, PageShell, Section, Stack, Text } from "@/components/system";

const NewsletterModal = dynamic(() => import("@/components/newsletter-modal"), { ssr: false });

interface InsightsProps {
  onOpenConsultation: (serviceType?: string) => void;
  /** Articles fetched on the server, so the list is in the first HTML. */
  initialArticles?: InsightItem[];
}

interface ArticleContent {
  type?: string;
  description?: string;
  image?: string;
  date?: string;
  readTime?: string;
  author?: string;
}

type Sort = "newest" | "oldest" | "title";
const sorts: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "title", label: "A to Z" },
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const meta = (a: InsightItem) => (a.content || {}) as ArticleContent;
const time = (a: InsightItem) => new Date(meta(a).date || 0).getTime();
const formatDate = (d?: string, long = false) =>
  d
    ? new Date(d).toLocaleDateString("en-GB", long ? { day: "numeric", month: "long", year: "numeric" } : { month: "short", year: "numeric" })
    : "Recent";

/** Cover image, or the generated cover when an article has none. */
function Cover({ article, sizes, priority }: { article: InsightItem; sizes: string; priority?: boolean }) {
  const content = meta(article);
  return content.image ? (
    <Image
      src={content.image}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
    />
  ) : (
    <InsightCover
      slug={article.slug}
      category={content.type}
      className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
    />
  );
}

function TopicTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute left-4 top-4 bg-[#181F4F]/90 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
      {children}
    </span>
  );
}

/** Title with an underline that draws in on hover. */
function HoverTitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-[linear-gradient(#F85C70,#F85C70)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
      {children}
    </span>
  );
}

function ArticleCard({ article }: { article: InsightItem }) {
  const content = meta(article);
  return (
    <li>
      <Link href={`/insights/${article.slug}`} className="amp-focus-ring-on-light group flex h-full flex-col" data-testid={`link-insight-${article.slug}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-[#E9E5DC]">
          <Cover article={article} sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px" />
          {content.type && <TopicTag>{content.type}</TopicTag>}
        </div>
        <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-[-0.01em] text-[#181F4F] [font-stretch:108%]" data-testid={`text-insight-title-${article.slug}`}>
          <HoverTitle>{article.title}</HoverTitle>
        </h3>
        {content.description && (
          <Text variant="small" tone="muted" clamp={2} className="mt-2.5">
            {content.description}
          </Text>
        )}
        <p className="mt-auto flex items-center gap-3 pt-4 font-mono text-xs uppercase tracking-[0.1em] text-[#5B5E72]">
          <span>{formatDate(content.date)}</span>
          {content.readTime && (
            <>
              <span aria-hidden className="h-1 w-1 rounded-full bg-[#C8C4D8]" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-3 w-3" aria-hidden /> {content.readTime}
              </span>
            </>
          )}
        </p>
      </Link>
    </li>
  );
}

function LeadStory({ article }: { article: InsightItem }) {
  const content = meta(article);
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="amp-focus-ring-on-light group grid grid-cols-1 overflow-hidden border border-[#E5E3EE] bg-white lg:grid-cols-12"
      data-testid={`card-featured-${article.slug}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E9E5DC] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
        <Cover article={article} sizes="(max-width: 1024px) 100vw, 60vw" priority />
        {content.type && <TopicTag>{content.type}</TopicTag>}
      </div>
      <div className="flex flex-col justify-between gap-8 p-8 lg:col-span-5 lg:p-12">
        <div>
          <Eyebrow tone="subtle" className="mb-5">Latest note</Eyebrow>
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#181F4F] [font-stretch:112%]" data-testid="text-featured-insights">
            <HoverTitle>{article.title}</HoverTitle>
          </h2>
          {content.description && (
            <Text variant="body" tone="muted" className="mt-5">
              {content.description}
            </Text>
          )}
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#5B5E72]">
            {formatDate(content.date, true)}
            {content.readTime ? ` · ${content.readTime}` : ""}
          </p>
          <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#181F4F]/20 text-[#181F4F] transition-all duration-300 group-hover:border-[#F85C70] group-hover:bg-[#F85C70] group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function NewsletterCard({ onSubscribe }: { onSubscribe: () => void }) {
  return (
    <li className="relative flex min-h-[20rem] flex-col justify-between overflow-hidden bg-[#181F4F] p-8 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 100% 0%, rgba(248, 92, 112, 0.28) 0%, transparent 55%)" }}
      />
      <div className="relative">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F85C70]">The newsletter</p>
        <p className="mt-5 font-display text-2xl font-extrabold leading-[1.1] tracking-[-0.02em] [font-stretch:112%]">
          New notes, when we have something worth saying.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/70">No schedule to fill, no padding. Unsubscribe in one click.</p>
      </div>
      <div className="relative mt-8">
        <AmpButton size="md" onClick={onSubscribe} data-testid="button-subscribe-insights">
          Subscribe <ArrowRight className="h-4 w-4" />
        </AmpButton>
      </div>
    </li>
  );
}

export default function Insights({ onOpenConsultation, initialArticles }: InsightsProps) {
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [newsletterMounted, setNewsletterMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [sort, setSort] = useState<Sort>("newest");

  const { data: response } = useQuery<{ success: boolean; data: InsightItem[] }>({
    queryKey: ["/api/cms/content", "insight"],
    initialData: initialArticles ? { success: true, data: initialArticles } : undefined,
  });
  const articles = useMemo(() => response?.data ?? [], [response]);

  // Topics with counts, largest first, so the busiest topics sit nearest the start.
  const topics = useMemo(() => {
    const [all, ...rest] = filterOptions(articles, (a) => meta(a).type, "All topics");
    return [all, ...rest.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))];
  }, [articles]);

  // Read the filter from the address on arrival, so a filtered view can be shared.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("topic");
    const match = topics.find((t) => t.value !== "all" && slugify(t.value) === wanted);
    if (match) setTopic(match.value);
    const q = params.get("q");
    if (q) setQuery(q);
    const s = params.get("sort") as Sort | null;
    if (s && sorts.some((o) => o.value === s)) setSort(s);
  }, [topics]);

  // Keep the address in step with the filters, without adding history entries.
  useEffect(() => {
    const url = new URL(window.location.href);
    const set = (k: string, v: string | null) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k));
    set("topic", topic === "all" ? null : slugify(topic));
    set("q", query.trim() || null);
    set("sort", sort === "newest" ? null : sort);
    window.history.replaceState(null, "", url);
  }, [topic, query, sort]);

  useEffect(() => {
    const win = window as Window & { _hsq?: Array<[string, string?]> };
    if (win._hsq) {
      win._hsq.push(["setPath", "/insights"]);
      win._hsq.push(["trackPageView"]);
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = articles.filter((a) => {
      const c = meta(a);
      if (topic !== "all" && c.type !== topic) return false;
      if (!q) return true;
      return [a.title, c.description, c.author, c.type].some((f) => f?.toLowerCase().includes(q));
    });
    return list.sort((a, b) =>
      sort === "title" ? a.title.localeCompare(b.title) : sort === "oldest" ? time(a) - time(b) : time(b) - time(a),
    );
  }, [articles, topic, query, sort]);

  const browsing = topic === "all" && !query.trim() && sort === "newest";
  const lead = browsing ? filtered[0] : undefined;
  const rest = lead ? filtered.slice(1) : filtered;
  const newsletterAt = Math.min(4, rest.length);
  const clear = () => {
    setTopic("all");
    setQuery("");
    setSort("newest");
  };
  const openNewsletter = () => {
    setNewsletterMounted(true);
    setIsNewsletterOpen(true);
  };

  return (
    <>
      <StructuredData data={insightsHubSchema as Record<string, unknown>} id="insights-hub-schema" />
      <PageShell className="bg-[#FAFAF9]">
        <Section tone="navy" padding="hero">
          <Grid cols="2-lg" gap="xl" className="items-end">
            <div>
              <Eyebrow className="mb-3">Insights</Eyebrow>
              <Text variant="h1" tone="white" data-testid="text-insights-page-title">
                Notes from the studio
              </Text>
            </div>
            <Stack gap="md">
              <Text variant="body" tone="white-70">
                What we&apos;re learning while we make brands, products and AI, for us and for clients.
                Practical, short where it can be, and written in plain English.
              </Text>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
                {articles.length} notes · {topics.length - 1} topics
              </p>
            </Stack>
          </Grid>
        </Section>

        <Section tone="transparent" padding="md" className="pb-24 pt-12 lg:pb-32 lg:pt-14">
          <div className="mb-12 space-y-5 border-b border-[#E5E3EE] pb-8">
            <FilterChips label="Filter notes by topic" options={topics} value={topic} onChange={setTopic} />
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative w-full md:max-w-sm">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5E72]" aria-hidden />
                <Input
                  type="search"
                  aria-label="Search notes"
                  placeholder="Search notes"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-11 rounded-full border-[#DDD9EA] bg-white pl-11 pr-10 font-sans text-sm text-[#181F4F] shadow-none"
                  data-testid="input-search-insights"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#5B5E72] hover:bg-[#F2F0F7]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div role="group" aria-label="Sort notes" className="flex items-center gap-1 rounded-full border border-[#DDD9EA] bg-white p-1" data-testid="select-sort-by">
                {sorts.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    aria-pressed={sort === s.value}
                    onClick={() => setSort(s.value)}
                    className={cn(
                      "amp-focus-ring-on-light h-9 rounded-full px-4 font-sans text-sm font-semibold transition-colors",
                      sort === s.value ? "bg-[#181F4F] text-white" : "text-[#5B5E72] hover:text-[#181F4F]",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p aria-live="polite" className="font-mono text-xs uppercase tracking-[0.14em] text-[#5B5E72] md:ml-auto">
                {filtered.length} {filtered.length === 1 ? "note" : "notes"}
              </p>
            </div>
          </div>

          {lead && (
            <div className="mb-16">
              <LeadStory article={lead} />
            </div>
          )}

          {filtered.length > 0 ? (
            <ul key={`${topic}-${sort}`} className="grid grid-cols-1 gap-x-8 gap-y-14 animate-in fade-in duration-500 sm:grid-cols-2 lg:grid-cols-3">
              {rest.flatMap((article, i) => [
                ...(browsing && i === newsletterAt ? [<NewsletterCard key="newsletter" onSubscribe={openNewsletter} />] : []),
                <ArticleCard key={article.id} article={article} />,
              ])}
              {browsing && newsletterAt === rest.length && <NewsletterCard onSubscribe={openNewsletter} />}
            </ul>
          ) : (
            <div className="border border-dashed border-[#DDD9EA] py-24 text-center">
              <Text variant="h3" className="mb-3">No notes match that</Text>
              <Text variant="small" tone="muted" className="mb-8">
                Try a different word, or look across every topic.
              </Text>
              <AmpButton variant="outlineDark" size="md" onClick={clear}>
                Clear filters
              </AmpButton>
            </div>
          )}

          <div className="mt-24 flex flex-col items-start justify-between gap-8 border-t border-[#E5E3EE] pt-12 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow tone="subtle" className="mb-4">Work with us</Eyebrow>
              <Text variant="h2" className="mb-4">Need a straight answer?</Text>
              <Text variant="body" tone="muted">
                Whether it&apos;s a new product, an AI build or an AI bill that needs taming, we&apos;ll give you an
                honest view of where to start. No slide decks in the first meeting.
              </Text>
            </div>
            <AmpButton variant="navy" size="md" onClick={() => onOpenConsultation()} data-testid="button-expert-consultation">
              Start a conversation <ArrowRight className="h-4 w-4" />
            </AmpButton>
          </div>
        </Section>

        {newsletterMounted && <NewsletterModal isOpen={isNewsletterOpen} onClose={() => setIsNewsletterOpen(false)} />}
      </PageShell>
    </>
  );
}
