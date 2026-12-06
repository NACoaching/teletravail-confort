import { MetadataRoute } from "next";
import { products, guides, categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

function latestDate(dates: (string | undefined)[], fallback: string): Date {
  const valid = dates
    .filter((d): d is string => Boolean(d))
    .map((d) => new Date(d).getTime())
    .filter((t) => !Number.isNaN(t));
  if (valid.length === 0) return new Date(fallback);
  return new Date(Math.max(...valid));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;
  const fallbackDate = "2026-11-24";

  const globalLatest = latestDate(
    [
      ...guides.map((g) => g.updatedAt || g.publishedAt),
      ...products.map((p) => p.updatedAt),
    ],
    fallbackDate
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: globalLatest,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: latestDate(
        guides.map((g) => g.updatedAt || g.publishedAt),
        fallbackDate
      ),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/trouver-mon-setup`,
      lastModified: globalLatest,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified: new Date("2026-12-06"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt || g.publishedAt || fallbackDate),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => {
    const catDates = [
      ...products.filter((p) => p.categorySlug === c.slug).map((p) => p.updatedAt),
      ...guides.filter((g) => g.categorySlug === c.slug).map((g) => g.updatedAt || g.publishedAt),
    ];
    return {
      url: `${baseUrl}/categorie/${c.slug}`,
      lastModified: latestDate(catDates, fallbackDate),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${baseUrl}/${p.slug}`,
    lastModified: new Date(p.updatedAt || fallbackDate),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...guidePages, ...categoryPages, ...productPages];
}
