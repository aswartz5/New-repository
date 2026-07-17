import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ClipboardCheck } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import CTASection from "@/components/sections/cta-section";
import ArticleContent from "@/components/sections/article-content";
import KeyTakeaways from "@/components/sections/key-takeaways";
import ReadingProgress from "@/components/sections/reading-progress";
import TableOfContents from "@/components/sections/table-of-contents";
import SummarizeWithAI from "@/components/sections/summarize-with-ai";
import ShareButtons from "@/components/sections/share-buttons";
import RelatedArticles from "@/components/sections/related-articles";
import SectionHeading from "@/components/ui/section-heading";
import ArticleJsonLd from "@/components/seo/article-jsonld";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import { ARTICLES, getArticle, getHeadings } from "@/lib/resources";
import { SITE_URL, AUTHORS } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/resources/${article.slug}` },
    keywords: article.tags.length > 0 ? article.tags : undefined,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const headings = getHeadings(article.content);
  const articleUrl = `${SITE_URL}/resources/${article.slug}`;
  const authorInfo = AUTHORS[article.author];

  return (
    <>
      <ArticleJsonLd article={article} />
      <BreadcrumbJsonLd
        items={[
          { label: "Resources", href: "/resources" },
          { label: article.title, href: `/resources/${article.slug}` },
        ]}
      />

      <section className="bg-grid bg-glow border-b border-border">
        <Container className="max-w-3xl py-14 sm:py-16">
          <Breadcrumb
            items={[
              { label: "Resources", href: "/resources" },
              { label: article.title },
            ]}
            className="mb-6"
          />

          <span className="mt-2 inline-flex w-fit items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {article.category}
          </span>
          <h1 className="text-balance mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          {article.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border-strong bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo/shield-icon-square.png"
                alt="Crossguard Cyber"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full border border-border-strong bg-card object-contain p-1.5"
              />
              <div>
                {authorInfo ? (
                  <Link
                    href={authorInfo.profileHref}
                    className="text-sm font-semibold text-foreground hover:text-primary"
                  >
                    {article.author}
                  </Link>
                ) : (
                  <p className="text-sm font-semibold text-foreground">{article.author}</p>
                )}
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {new Date(article.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
              </div>
            </div>

            <ShareButtons url={articleUrl} title={article.title} />
          </div>

          <div className="relative mt-10 aspect-[1200/630] w-full overflow-hidden rounded-2xl border border-border-strong bg-background-alt">
            <Image
              src={`/resources/${article.slug}/opengraph-image`}
              alt=""
              fill
              className="object-cover"
              unoptimized
              priority
            />
          </div>
        </Container>
      </section>

      <ReadingProgress targetId="article-body" />

      <article className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
            <div id="article-body" className="max-w-3xl">
              <KeyTakeaways points={article.keyTakeaways} />
              <ArticleContent content={article.content} />
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <SummarizeWithAI url={articleUrl} />
                <TableOfContents headings={headings} />
                <div className="rounded-2xl border border-border-strong bg-card p-5">
                  <p className="text-sm font-semibold text-foreground">
                    Not sure where you stand?
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Get a free, no-obligation IT risk assessment.
                  </p>
                  <Button
                    href="/assessment"
                    variant="primary"
                    size="md"
                    className="mt-4 w-full"
                    icon={<ClipboardCheck className="h-4 w-4" aria-hidden="true" />}
                  >
                    Start Assessment
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Keep reading" title="More from the Resources hub" />
          <div className="mt-12">
            <RelatedArticles current={article} />
          </div>
        </Container>
      </section>

      <div className="pb-20 sm:pb-28">
        <CTASection
          title="Ready to put this into practice?"
          description="Get a free IT risk assessment and see exactly where your business stands today."
        />
      </div>
    </>
  );
}
