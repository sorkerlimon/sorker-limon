import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: site.name,
        url: siteUrl,
        email: site.email,
        description: site.description,
        jobTitle: site.role,
        address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
        knowsAbout: [
          "DevSecOps",
          "Cloud infrastructure",
          "AI engineering",
          "Security automation",
          "CI/CD",
        ],
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: siteUrl,
        description: site.description,
        author: { "@type": "Person", name: site.name },
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
