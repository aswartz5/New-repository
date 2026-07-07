import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";
import { DEFAULT_AUTHOR } from "@/lib/site";

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
  author: string;
  tags: string[];
  keyTakeaways: string[];
  /** Optional path under /public to a real cover photo, e.g. "/images/resources/my-post/cover.jpg".
   * When omitted, a branded cover image is generated automatically. */
  coverImage?: string;
};

export type Heading = {
  id: string;
  text: string;
};

export function getHeadings(content: string): Heading[] {
  const slugger = new GithubSlugger();
  const matches = [...content.matchAll(/^##\s+(.+)$/gm)];
  return matches.map((match) => {
    const text = match[1].trim();
    return { id: slugger.slug(text), text };
  });
}

const CONTENT_DIR = path.join(process.cwd(), "content", "resources");

function readArticleFile(filename: string): Article {
  const slug = filename.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title,
    category: data.category,
    excerpt: data.excerpt,
    date: data.date,
    readTime: `${Math.max(1, Math.round(readingTime(content).minutes))} min read`,
    content,
    author: data.author || DEFAULT_AUTHOR,
    tags: Array.isArray(data.tags) ? data.tags : [],
    keyTakeaways: Array.isArray(data.keyTakeaways) ? data.keyTakeaways : [],
    coverImage: data.coverImage,
  };
}

export function getAllArticles(): Article[] {
  const filenames = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  return filenames
    .map(readArticleFile)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticle(slug: string): Article | undefined {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return undefined;
  return readArticleFile(`${slug}.md`);
}

export const ARTICLES = getAllArticles();
