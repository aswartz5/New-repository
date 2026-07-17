import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import ArticleCard from "@/components/sections/article-card";
import FeaturedArticleCard from "@/components/sections/featured-article-card";
import CTASection from "@/components/sections/cta-section";
import Reveal from "@/components/ui/reveal";
import { ARTICLES } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides on managed IT, cybersecurity, and compliance for small and mid-sized businesses — from the team at Crossguard Cyber.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const [latest, ...rest] = ARTICLES;

  return (
    <>
      <BreadcrumbJsonLd items={[{ label: "Resources", href: "/resources" }]} />
      <section className="bg-grid bg-glow border-b border-border py-20 sm:py-24">
        <Container>
          <Breadcrumb items={[{ label: "Resources" }]} className="mb-8" />
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Resources
            </span>
            <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              IT and security guidance, in plain English
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Practical guides on managed IT, cybersecurity, and compliance — written for
              business owners and operators, not engineers.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          {latest && (
            <Reveal className="mb-10">
              <FeaturedArticleCard article={latest} />
            </Reveal>
          )}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, index) => (
              <Reveal key={article.slug} delay={Math.min(index * 70, 350)}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="pb-20 sm:pb-28">
        <CTASection
          title="Want a tailored breakdown for your business?"
          description="Skip the research and get a free IT risk assessment specific to your environment."
        />
      </div>
    </>
  );
}
