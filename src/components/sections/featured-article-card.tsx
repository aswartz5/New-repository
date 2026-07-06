import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { Article } from "@/lib/resources";
import { ARTICLE_AUTHOR } from "@/lib/site";

export default function FeaturedArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/resources/${article.slug}`}
      className="group grid grid-cols-1 gap-8 rounded-2xl border border-border-strong bg-card p-8 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)] md:grid-cols-[1fr_auto] md:items-center md:p-10"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="inline-flex w-fit items-center rounded-full border border-border-strong px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {article.category}
          </span>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Latest
          </span>
        </div>
        <h2 className="text-balance mt-4 text-2xl font-bold leading-snug text-foreground sm:text-3xl">
          {article.title}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo/shield-icon-square.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-full border border-border-strong bg-background object-contain p-1"
            />
            <span className="text-sm font-medium text-foreground">{ARTICLE_AUTHOR.name}</span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {new Date(article.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
      </div>

      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary md:text-base">
        Read article
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
