import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { PostMeta } from "@/lib/blog-types";

export type { BlogCategory, PostFaq, PostMeta, PostSource } from "@/lib/blog-types";
export { blogCategories } from "@/lib/blog-types";

export type Post = PostMeta & { content: string };

const dir = path.join(process.cwd(), "content/blog");

function asList<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const parsed = matter(raw);
  const data = parsed.data;
  const content = parsed.content.trim();
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? ""),
    seoTitle: String(data.seoTitle ?? data.title ?? ""),
    excerpt: String(data.excerpt ?? ""),
    date: String(data.date).slice(0, 10),
    updated: String(data.updated ?? data.date).slice(0, 10),
    category: data.category,
    readingTime: `${Math.max(1, Math.round(words / 220))} min`,
    sources: asList(data.sources),
    takeaways: asList<string>(data.takeaways),
    keywords: asList<string>(data.keywords),
    primaryKeyword: String(data.primaryKeyword ?? ""),
    faq: asList(data.faq),
    content,
  };
}

export function getPosts(): PostMeta[] {
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const post = readPost(file);
      const meta: PostMeta = { ...post };
      delete (meta as { content?: string }).content;
      return meta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPost(slug: string) {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(dir, file))) return undefined;
  return readPost(file);
}

export function relatedPosts(slug: string, category: PostMeta["category"]) {
  const posts = getPosts().filter((post) => post.slug !== slug);
  const same = posts.filter((post) => post.category === category);
  return [...same, ...posts.filter((post) => post.category !== category)].slice(0, 2);
}

export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function headingsFromMarkdown(markdown: string) {
  return markdown.split("\n").flatMap((line) => {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) return [];
    const text = match[2].replace(/[*_`]/g, "");
    return [{ level: match[1].length, text, id: headingId(text) }];
  });
}
