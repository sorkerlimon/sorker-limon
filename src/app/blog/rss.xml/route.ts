import { getPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site-url";
import { site } from "@/data/site";

export function GET() {
  const items = getPosts()
    .map(
      (post) => `<item>
        <title><![CDATA[${post.seoTitle}]]></title>
        <link>${siteUrl}/blog/${post.slug}</link>
        <guid>${siteUrl}/blog/${post.slug}</guid>
        <pubDate>${new Date(post.date).toUTCString()}</pubDate>
        <description><![CDATA[${post.excerpt}]]></description>
      </item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${site.name} — Blog</title>
    <link>${siteUrl}/blog</link>
    <description>${site.description}</description>
    ${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
