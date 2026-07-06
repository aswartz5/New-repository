import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { Article } from "@/lib/resources";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/resources/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-strong bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]"
    >
      <div className="relative aspect-[1200/630] w-full overflow-hidden bg-background-alt">
        <Image
          src={`/resources/${article.slug}/opengraph-image`}
          alt=""
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <span className="inline-flex w-fit items-center rounded-full border border-border-strong px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          {article.category}
        </span>
        <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="mt-6 flex items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {new Date(article.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Read article
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
