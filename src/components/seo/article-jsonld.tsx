import { SITE_NAME, SITE_URL, AUTHORS } from "@/lib/site";
import type { Article } from "@/lib/resources";

export default function ArticleJsonLd({ article }: { article: Article }) {
  const url = `${SITE_URL}/resources/${article.slug}`;
  const authorInfo = AUTHORS[article.author];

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
    ...(article.tags.length > 0 && { keywords: article.tags.join(", ") }),
    author: {
      "@type": "Person",
      name: article.author,
      ...(authorInfo && {
        jobTitle: authorInfo.role,
        url: `${SITE_URL}${authorInfo.profileHref}`,
      }),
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
