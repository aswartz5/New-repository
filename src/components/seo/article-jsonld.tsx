import { SITE_NAME, SITE_URL, ARTICLE_AUTHOR } from "@/lib/site";
import type { Article } from "@/lib/resources";

export default function ArticleJsonLd({ article }: { article: Article }) {
  const url = `${SITE_URL}/resources/${article.slug}`;

  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: article.category,
    author: {
      "@type": "Person",
      name: ARTICLE_AUTHOR.name,
      jobTitle: ARTICLE_AUTHOR.role,
      url: `${SITE_URL}${ARTICLE_AUTHOR.profileHref}`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo/Crossguard_Logo.svg`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
