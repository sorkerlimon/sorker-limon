import { postOgCard } from "@/components/og/post-card";
import { formatPostDate } from "@/lib/format-date";
import { getPost } from "@/lib/posts";
import { loadOgPhoto, ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "MD Limon — blog";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg(
    postOgCard({
      title: post?.title ?? "Notes from the work",
      category: post?.category ?? "Blog",
      date: post ? formatPostDate(post.date) : "MD Limon",
      photo: await loadOgPhoto(),
    }),
  );
}
