/**
 * Set NEXT_PUBLIC_SITE_URL to the real domain before you deploy
 * (for example https://mdlimon.com).
 * Open Graph images, the sitemap, and robots.txt use this value.
 * When it is unset, previews use http://localhost:3000.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
