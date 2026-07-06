import { ImageResponse } from "next/og";
import { getArticle } from "@/lib/resources";
import { buildArticleCoverContent, ARTICLE_COVER_SIZE } from "@/lib/article-cover";

export const alt = "Article cover image";
export const size = ARTICLE_COVER_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);

  return new ImageResponse(
    await buildArticleCoverContent({
      title: article?.title ?? "Crossguard Cyber",
      category: article?.category ?? "Resources",
      coverImage: article?.coverImage,
    }),
    { ...size }
  );
}
