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
import { FilterChips, SpecTag, filterOptions } from "@/components/bmk/ui";
import { cn } from "@/lib/utils";
import type { InsightItem } from "@/lib/content/types";
import { AmpButton, Container, PageShell } from "@/components/system";

const NewsletterModal = dynamic(() => import("@/components/newsletter-modal"), { ssr: false });

interface InsightsProps {
  onOpenConsultation: (serviceType?: string) => void;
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
    ? new Date(d).toLocaleDateString(
        "en-GB",
        long ? { day: "numeric", month: "long", year: "numeric" } : { month: "short", year: "numeric" },
      )
    : "Recent";

function Cover({ article, sizes, priority }: { article: InsightItem; sizes: string; priority?: boolean }) {
  const content = meta(article);
  return content.image ? (
    <Image
      src={content.image}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  ) : (
    <InsightCover
      slug={article.slug}
      category={content.type}
      className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

function ArticleCard({ article }: { article: InsightItem }) {
  const content = meta(article);
  return (
    <li>
      <Link
        href={`/insights/${article.slug}`}
        className="bmk-card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#FCFBF8]"
        data-testid={`link-insight-${article.slug}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DCD7CA] bg-[#0D122B]">
          <Cover article={article} sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          {content.type && (
            <div className="mb-3">
              <SpecTag>{content.type}</SpecTag>
            </div>
          )}
          <h3
            className="font-display text-xl font-bold leading-snug tracking-[-0.015em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]"
            data-testid={`text-insight-title-${article.slug}`}
          >
            {article.title}
          </h3>
          {content.description && (
            <p className="mt-2.5 line-clamp-2 text-sm leading-[1.62] text-[#464C68]">
              {content.description}
            </p>
          )}
          <p className="mt-auto flex items-center gap-2.5 pt-5 font-mono text-xs tabular-nums text-[#5A607A]">
            <span>{formatDate(content.date)}</span>
            {content.readTime && (
              <>
                <span aria-hidden className="h-1 w-1 rounded-full bg-[#C4BEB0]" />
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden /> {content.readTime}
                </span>
              </>
            )}
          </p>
        </div>
      </Link>
    </li>
  );
}

function LeadStory({ article }: { article: InsightItem }) {
  const content = meta(article);
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="bmk-card-interactive group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8] lg:grid-cols-12"
      data-testid={`card-featured-${article.slug}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DCD7CA] bg-[#0D122B] lg:col-span-7 lg:aspect-auto lg:min-h-[400px] lg:border-b-0 lg:border-r">
        <Cover article={article} sizes="(max-width: 1024px) 100vw, 60vw" priority />
      </div>
      <div className="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:col-span-5 lg:p-11">
        <div>
          {content.type && <SpecTag className="mb-4">{content.type}</SpecTag>}
          <h2
            className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]"
            data-testid="text-featured-insights"
          >
            {article.title}
          </h2>
          {content.description && (
            <p className="mt-4 text-base leading-[1.65] text-[#464C68]">
              {content.description}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-[#E7E3D7] pt-5">
          <p className="font-mono text-xs tabular-nums text-[#5A607A]">
            {formatDate(content.date, true)}
            {content.readTime ? ` · ${content.readTime}` : ""}
          </p>
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCD7CA] bg-[#F6F4EE] text-[#0D122B] transition-colors group-hover:border-[#0D122B] group-hover:bg-[#0D122B] group-hover:text-[#F6F4EE]"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function NewsletterCard({ onSubscribe }: { onSubscribe: () => void }) {
  return (
    <li className="flex min-h-[20rem] flex-col justify-between rounded-xl border border-[#F6F4EE]/12 bg-[#0D122B] p-7 text-[#F6F4EE]">
      <div>
        <span className="inline-block rounded-full border border-[#F6F4EE]/16 bg-[#131A3D] px-3 py-1 font-mono text-[11px] text-[#F85C70]">
          Studio notes
        </span>
        <p className="mt-5 font-display text-2xl font-bold leading-[1.12] tracking-[-0.02em]">
          New notes, only when we have something worth saying.
        </p>
        <p className="mt-3 text-sm leading-[1.65] text-[#F6F4EE]/72">
          No content quota, no filler. Unsubscribe in one click.
        </p>
      </div>
      <div className="mt-8">
        <AmpButton size="md" variant="coral" onClick={onSubscribe} data-testid="button-subscribe-insights">
          Subscribe <ArrowRight className="h-4 w-4" aria-hidden />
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

  const topics = useMemo(() => {
    const [all, ...rest] = filterOptions(articles, (a) => meta(a).type, "All topics");
    return [all, ...rest.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))];
  }, [articles]);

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
      <PageShell className="bg-[#F6F4EE]">
        <section className="bg-[#0D122B] py-16 text-[#F6F4EE] lg:py-22">
          <Container>
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1
                  className="font-display text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.03em] [font-stretch:106%]"
                  data-testid="text-insights-page-title"
                >
                  Notes from the studio.
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-[1.68] text-[#F6F4EE]/78">
                  What we&apos;re learning while building brands, products and practical AI, for our
                  own ventures and for clients. Plain English, backed by real numbers.
                </p>
                <p className="mt-4 font-mono text-xs tabular-nums text-[#F85C70]">
                  {articles.length} notes across {Math.max(1, topics.length - 1)} topics
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 lg:py-20">
          <Container>
            <div className="mb-12 space-y-5 border-b border-[#DCD7CA] pb-8">
              <FilterChips label="Filter notes by topic" options={topics} value={topic} onChange={setTopic} />
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="relative w-full md:max-w-sm">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A607A]" aria-hidden />
                  <Input
                    type="search"
                    aria-label="Search notes"
                    placeholder="Search notes..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="h-11 rounded-full border-[#DCD7CA] bg-[#FCFBF8] pl-11 pr-10 font-sans text-sm text-[#0D122B] shadow-none"
                    data-testid="input-search-insights"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#5A607A] hover:bg-[#ECE8DD]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Sort notes"
                  className="inline-flex w-fit items-center gap-1 rounded-full border border-[#DCD7CA] bg-[#FCFBF8] p-1"
                  data-testid="select-sort-by"
                >
                  {sorts.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      aria-pressed={sort === s.value}
                      onClick={() => setSort(s.value)}
                      className={cn(
                        "bmk-press h-9 rounded-full px-4 font-sans text-sm font-semibold",
                        sort === s.value ? "bg-[#0D122B] text-[#F6F4EE]" : "text-[#464C68] hover:text-[#0D122B]",
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <p aria-live="polite" className="font-mono text-xs tabular-nums text-[#5A607A] md:ml-auto">
                  {filtered.length} {filtered.length === 1 ? "note" : "notes"}
                </p>
              </div>
            </div>

            {lead && (
              <div className="mb-14">
                <LeadStory article={lead} />
              </div>
            )}

            {filtered.length > 0 ? (
              <ul key={`${topic}-${sort}`} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.flatMap((article, i) => [
                  ...(browsing && i === newsletterAt ? [<NewsletterCard key="newsletter" onSubscribe={openNewsletter} />] : []),
                  <ArticleCard key={article.id} article={article} />,
                ])}
                {browsing && newsletterAt === rest.length && <NewsletterCard onSubscribe={openNewsletter} />}
              </ul>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#C4BEB0] bg-[#FCFBF8] py-20 text-center">
                <h2 className="font-display text-2xl font-bold text-[#0D122B]">No notes match that search</h2>
                <p className="mt-2 text-sm text-[#464C68]">
                  Try another keyword, or browse across all topics.
                </p>
                <AmpButton variant="outlineDark" size="md" onClick={clear} className="mt-6">
                  Clear filters
                </AmpButton>
              </div>
            )}

            <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#DCD7CA] bg-[#FCFBF8] p-8 lg:flex-row lg:items-center lg:p-11">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B] sm:text-3xl">
                  Need a straight answer on your own setup?
                </h2>
                <p className="mt-2.5 text-base leading-[1.65] text-[#464C68]">
                  Whether it&apos;s a new product, an AI workflow or an LLM bill that needs taming,
                  we&apos;ll give you an honest view of where to start.
                </p>
              </div>
              <AmpButton variant="navy" size="lg" onClick={() => onOpenConsultation()} data-testid="button-expert-consultation">
                Ask for a call <ArrowRight className="h-4 w-4" aria-hidden />
              </AmpButton>
            </div>
          </Container>
        </section>

        {newsletterMounted && <NewsletterModal isOpen={isNewsletterOpen} onClose={() => setIsNewsletterOpen(false)} />}
      </PageShell>
    </>
  );
}
