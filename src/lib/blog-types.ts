export const blogCategories = ["Agentic AI", "Security", "DevSecOps", "Infrastructure"] as const;
export type BlogCategory = (typeof blogCategories)[number];

export type PostSource = { label: string; href: string };
export type PostFaq = { question: string; answer: string };

export type PostMeta = {
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  date: string;
  updated: string;
  category: BlogCategory;
  readingTime: string;
  sources: PostSource[];
  takeaways: string[];
  keywords: string[];
  primaryKeyword: string;
  faq: PostFaq[];
};
