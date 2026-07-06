import { ARTICLES, type Article } from "@/lib/resources";
import ArticleCard from "@/components/sections/article-card";
import Reveal from "@/components/ui/reveal";

export default function RelatedArticles({ current }: { current: Article }) {
  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== current.slug && a.category === current.category
  );
  const others = ARTICLES.filter(
    (a) => a.slug !== current.slug && a.category !== current.category
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  if (related.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {related.map((article, index) => (
        <Reveal key={article.slug} delay={index * 70}>
          <ArticleCard article={article} />
        </Reveal>
      ))}
    </div>
  );
}
