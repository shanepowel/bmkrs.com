'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Printer,
  Share2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { InsightCover } from "@/components/bmk/insight-cover";
import { SpecTag } from "@/components/bmk/ui";
import { StructuredData } from "@/components/structured-data";
import { createArticleSchema, createBreadcrumbSchema, createFAQSchema } from "@/lib/schemas";
import DOMPurify from "isomorphic-dompurify";
import { AmpButton, BreadcrumbBar, Container, PageShell } from "@/components/system";

interface FAQItem {
  question: string;
  answer: string;
}

interface RelatedService {
  label: string;
  href: string;
}

interface ArticleContent {
  id: string;
  type: string;
  title: string;
  slug: string;
  content: {
    type?: string;
    description?: string;
    body?: string;
    image?: string;
    date?: string;
    readTime?: string;
    author?: string;
    keyTakeaways?: string[];
    sources?: string;
    faq?: FAQItem[];
    tags?: string[];
    relatedServices?: RelatedService[];
  };
  status: string;
  lastModified: string;
  modifiedBy: string;
  version: number;
}

interface ArticleDetailProps {
  onOpenConsultation: (serviceType?: string) => void;
  initialArticle?: ArticleContent | null;
  related?: RelatedRead[];
}

export interface RelatedRead {
  slug: string;
  title: string;
  type?: string;
  date?: string;
  readTime?: string;
}

function MoreReads({ reads, topic }: { reads: RelatedRead[]; topic?: string }) {
  if (!reads.length) return null;
  const sameTopic = topic && reads.every((r) => r.type === topic);
  const inline = (t: string) => (/^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  return (
    <section className="border-t border-[#DCD7CA] bg-[#ECE8DD]/60 py-16 lg:py-20" data-no-print="true">
      <Container>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B] sm:text-3xl">
            {sameTopic ? `More on ${inline(topic!)}` : "More from the studio"}
          </h2>
          <Link
            href={topic ? `/insights?topic=${topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : "/insights"}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2354B] hover:text-[#0D122B]"
          >
            {topic ? `All ${inline(topic)} notes` : "All notes"} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reads.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/insights/${r.slug}`}
                className="bmk-card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#FCFBF8]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DCD7CA] bg-[#0D122B]">
                  <InsightCover
                    slug={r.slug}
                    category={r.type}
                    className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {r.type && <SpecTag className="mb-3 w-fit">{r.type}</SpecTag>}
                  <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-[#0D122B] transition-colors group-hover:text-[#C2354B]">
                    {r.title}
                  </h3>
                  <p className="mt-auto pt-4 font-mono text-xs tabular-nums text-[#5A607A]">
                    {r.date ? new Date(r.date).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "Recent"}
                    {r.readTime ? ` · ${r.readTime}` : ""}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/**
 * Safe lightweight Markdown-to-HTML formatter.
 * Fixes previous regex bug where `/^. (.+)$/` turned any line beginning with "A " or "I " into a list bullet.
 */
function formatArticleContent(content: string): string {
  let html = content;

  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/```([\s\S]+?)```/g, "<pre><code>$1</code></pre>");
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  const lines = html.split("\n");
  const processedLines: string[] = [];
  let inUnorderedList = false;
  let inOrderedList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isUnorderedItem = /^[-*•] (.+)$/.test(line);
    const isOrderedItem = /^\d+\. (.+)$/.test(line);

    if (isUnorderedItem) {
      if (inOrderedList) {
        processedLines.push("</ol>");
        inOrderedList = false;
      }
      if (!inUnorderedList) {
        processedLines.push("<ul>");
        inUnorderedList = true;
      }
      processedLines.push(line.replace(/^[-*•] (.+)$/, "<li>$1</li>"));
    } else if (isOrderedItem) {
      if (inUnorderedList) {
        processedLines.push("</ul>");
        inUnorderedList = false;
      }
      if (!inOrderedList) {
        processedLines.push("<ol>");
        inOrderedList = true;
      }
      processedLines.push(line.replace(/^\d+\. (.+)$/, "<li>$1</li>"));
    } else {
      if (inUnorderedList) {
        processedLines.push("</ul>");
        inUnorderedList = false;
      }
      if (inOrderedList) {
        processedLines.push("</ol>");
        inOrderedList = false;
      }
      processedLines.push(line);
    }
  }

  if (inUnorderedList) processedLines.push("</ul>");
  if (inOrderedList) processedLines.push("</ol>");

  html = processedLines.join("\n");
  html = html.replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html
    .split("\n\n")
    .map((para) => {
      if (para.startsWith("<") || para.trim() === "") return para;
      return `<p>${para.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n");

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "h1",
      "h2",
      "h3",
      "h4",
      "p",
      "strong",
      "em",
      "ul",
      "ol",
      "li",
      "blockquote",
      "code",
      "pre",
      "br",
      "a",
    ],
    ALLOWED_ATTR: ["href", "target", "rel"],
  });
}

const defaultRelatedServices: RelatedService[] = [
  { label: "AI and automation", href: "/ai" },
  { label: "AI tokenomics", href: "/ai/tokenomics" },
  { label: "EmberNest", href: "/ai/embernest" },
  { label: "Digital products", href: "/services/products" },
];

function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DCD7CA] overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#FCFBF8]">
      {faqs.map((faq, index) => (
        <div key={index}>
          <button
            type="button"
            className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#ECE8DD]/40"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            aria-expanded={openIndex === index}
          >
            <span className="font-display text-base font-bold leading-snug text-[#0D122B] sm:text-lg">
              {faq.question}
            </span>
            <span className="mt-0.5 shrink-0 text-[#C2354B]">
              {openIndex === index ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </span>
          </button>
          {openIndex === index && (
            <div className="border-t border-[#E7E3D7] px-6 pb-5 pt-4 text-sm leading-[1.68] text-[#464C68] sm:text-base">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ArticleDetail({
  onOpenConsultation,
  initialArticle,
  related = [],
}: ArticleDetailProps) {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const [article, setArticle] = useState<ArticleContent | null>(initialArticle ?? null);
  const [isLoading, setIsLoading] = useState(!initialArticle);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchArticle = async () => {
      if (!slug || initialArticle) return;
      try {
        setIsLoading(true);
        const response = await fetch(`/api/cms/content/slug/${slug}`);
        const data = await response.json();
        if (!data.success) {
          setError("Article not found");
          return;
        }
        setArticle(data.data);
      } catch (err) {
        console.error("Error fetching article:", err);
        setError("Failed to load article");
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticle();
  }, [slug, initialArticle]);

  const articleTags = article?.content?.tags || [];
  const articleFaqs = article?.content?.faq || [];
  const articleRelatedServices = article?.content?.relatedServices || defaultRelatedServices;

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: article?.title,
          text: article?.content?.description,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied", description: "Article link copied to your clipboard." });
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <PageShell className="bg-[#F6F4EE]">
        <Container size="narrow" className="py-20">
          <div className="animate-pulse space-y-6">
            <div className="h-6 w-28 rounded bg-[#DCD7CA]" />
            <div className="h-12 w-3/4 rounded bg-[#DCD7CA]" />
            <div className="h-64 rounded-xl bg-[#DCD7CA]" />
          </div>
        </Container>
      </PageShell>
    );
  }

  if (error || !article) {
    return (
      <PageShell className="bg-[#F6F4EE]">
        <Container size="narrow" className="py-24 text-center">
          <h1 className="font-display text-3xl font-bold text-[#0D122B]">Note not found</h1>
          <p className="mt-3 text-base text-[#464C68]">
            The article you are looking for does not exist or has moved.
          </p>
          <AmpButton asChild variant="navy" size="md" className="mt-8" data-testid="button-back-to-insights">
            <Link href="/insights">
              <ArrowLeft className="h-4 w-4" />
              Back to Insights
            </Link>
          </AmpButton>
        </Container>
      </PageShell>
    );
  }

  const dateIso = article.content?.date ? new Date(article.content.date).toISOString() : new Date().toISOString();
  const dateDisplay = article.content?.date
    ? new Date(article.content.date).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const articleSchema = createArticleSchema({
    headline: article.title,
    description: article.content?.description || "",
    url: `https://www.bmkrs.com/insights/${article.slug}`,
    datePublished: dateIso,
    dateModified: article.lastModified ? new Date(article.lastModified).toISOString() : dateIso,
    authorName: article.content?.author || "bmkrs",
    image: article.content?.image || undefined,
    keywords: articleTags.length > 0 ? articleTags : ["AI", "AI tokenomics", "digital products", "brand"],
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.bmkrs.com/" },
    { name: "Insights", url: "https://www.bmkrs.com/insights" },
    { name: article.title, url: `https://www.bmkrs.com/insights/${article.slug}` },
  ]);

  const faqSchema = articleFaqs.length > 0 ? createFAQSchema(articleFaqs) : null;

  return (
    <PageShell className="bg-[#F6F4EE]">
      <StructuredData data={articleSchema} id="article-schema" />
      <StructuredData data={breadcrumbSchema} id="article-breadcrumb-schema" />
      {faqSchema && <StructuredData data={faqSchema} id="article-faq-schema" />}

      {/* Editorial Midnight Header */}
      <header className="bg-[#0D122B] pb-14 pt-10 text-[#F6F4EE] lg:pb-18 lg:pt-14">
        <Container size="narrow">
          <Link
            href="/insights"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#F6F4EE]/70 transition-colors hover:text-[#F85C70]"
            data-testid="button-back"
            data-no-print="true"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            <span>All studio notes</span>
          </Link>

          <div className="mb-5 flex flex-wrap gap-2">
            <SpecTag dark>{article.content?.type ?? "Studio note"}</SpecTag>
            {articleTags.map((tag) => (
              <SpecTag key={tag} dark>
                {tag}
              </SpecTag>
            ))}
          </div>

          <h1
            className="font-display text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#F6F4EE] [font-stretch:105%]"
            data-testid="text-article-title"
          >
            {article.title}
          </h1>

          {article.content?.description && (
            <p className="mt-5 text-base leading-[1.68] text-[#F6F4EE]/80 sm:text-lg">
              {article.content.description}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F4EE]/12 pt-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#F6F4EE]/68">
              {dateDisplay && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#F85C70]" aria-hidden />
                  <time dateTime={dateIso}>{dateDisplay}</time>
                </span>
              )}
              {article.content?.readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#F85C70]" aria-hidden />
                  <span>{article.content.readTime}</span>
                </span>
              )}
              {article.content?.author && (
                <span>
                  By{" "}
                  <Link href="/about" className="font-semibold text-[#F6F4EE] hover:text-[#F85C70]">
                    {article.content.author}
                  </Link>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2" data-no-print="true">
              <AmpButton size="sm" variant="outlineLight" onClick={handleShare} data-testid="button-share-article">
                <Share2 className="h-3.5 w-3.5" aria-hidden />
                Share
              </AmpButton>
              <AmpButton size="sm" variant="outlineLight" onClick={handlePrintPdf} data-testid="button-download-article">
                <Printer className="h-3.5 w-3.5" aria-hidden />
                Print / PDF
              </AmpButton>
            </div>
          </div>
        </Container>
      </header>

      <BreadcrumbBar
        items={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />

      <article className="py-12 lg:py-16">
        <Container size="narrow">
          {!article.content?.image ? (
            <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#0D122B]">
              <InsightCover
                slug={article.slug}
                category={article.content?.type}
                className="absolute inset-0 h-full w-full"
              />
            </div>
          ) : (
            <div className="mb-12 overflow-hidden rounded-xl border border-[#DCD7CA] bg-[#ECE8DD]">
              <Image
                src={article.content.image}
                alt={article.title}
                className="h-auto w-full object-cover"
                data-testid="img-article-featured"
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 740px"
                width={800}
                height={500}
              />
            </div>
          )}

          {article.content?.keyTakeaways && article.content.keyTakeaways.length > 0 && (
            <div className="mb-12 rounded-xl border border-[#DCD7CA] bg-[#FCFBF8] p-7">
              <h2 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0D122B]">
                Key takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {article.content.keyTakeaways.map((takeaway, index) => (
                  <li key={index} className="flex items-start gap-3 text-base leading-[1.65] text-[#2A3050]">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2354B]" aria-hidden />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {article.content?.body && (
            <div className="mb-14 max-w-[68ch]" data-testid="text-article-body">
              <div
                className="article-content [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24"
                dangerouslySetInnerHTML={{ __html: formatArticleContent(article.content.body) }}
              />
            </div>
          )}

          {articleFaqs.length > 0 && (
            <div className="mb-14">
              <h2 className="mb-5 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D122B]">
                Common questions
              </h2>
              <FAQAccordion faqs={articleFaqs} />
            </div>
          )}

          <div className="mb-10 rounded-xl border border-[#DCD7CA] bg-[#FCFBF8] p-6" data-no-print="true">
            <p className="mb-4 font-sans text-xs font-semibold text-[#5A607A]">Related capabilities</p>
            <div className="flex flex-wrap gap-2.5">
              {articleRelatedServices.map((s) => (
                <AmpButton key={s.href} asChild size="sm" variant="outlineDark">
                  <Link href={s.href}>
                    {s.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </AmpButton>
              ))}
            </div>
          </div>

          {article.content?.sources && (
            <div className="rounded-xl border border-[#DCD7CA] bg-[#ECE8DD]/60 p-6">
              <h3 className="font-mono text-xs font-semibold text-[#0D122B]">Research sources</h3>
              <p className="mt-2 text-sm leading-[1.6] text-[#464C68]">
                {article.content.sources}
              </p>
            </div>
          )}
        </Container>
      </article>

      <MoreReads reads={related} topic={article.content?.type} />

      <section className="bg-[#0D122B] py-20 text-[#F6F4EE]" data-no-print="true">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#F6F4EE]/12 bg-[#131A3D] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                Want to put this to work?
              </h2>
              <p className="mt-2.5 text-base leading-[1.65] text-[#F6F4EE]/76">
                A 30-minute call, an honest view of where to start, and a rough price before you hang up.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <AmpButton size="lg" variant="coral" onClick={() => onOpenConsultation()} data-testid="button-book-consultation">
                Ask for a call
              </AmpButton>
              <AmpButton asChild size="lg" variant="outlineLight" data-testid="button-more-insights">
                <Link href="/insights">More notes</Link>
              </AmpButton>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
