import { site } from "@/config/site";

export default function robots() {
  const rules = [
    {
      userAgent: "*",
      // Keep all paths crawlable; API responses carry noindex headers so
      // crawlers can discover those directives without blocking useful pages.
      allow: ["/"],
    },
  ];

  // Only advertise a sitemap once a client domain is configured.
  if (site.url) {
    return {
      rules,
      sitemap: `${site.url.replace(/\/$/, "")}/sitemap.xml`,
    };
  }

  return { rules };
}
