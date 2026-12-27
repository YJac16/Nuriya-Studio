import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { services } from "@/lib/content/services";
import { upcomingProducts } from "@/lib/content/products";
import { solutions } from "@/lib/content/solutions";
import { getCaseStudySlugs } from "@/lib/content/case-studies";
import { getProjectSlugs, getResourceSlugs } from "@/lib/content/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/services",
    "/solutions",
    "/products",
    "/portfolio",
    "/pricing",
    "/about",
    "/resources",
    "/contact",
    "/brands",
    "/privacy",
    "/terms",
  ];

  const [projectSlugs, resourceSlugs, caseStudySlugs] = await Promise.all([
    getProjectSlugs(),
    getResourceSlugs(),
    Promise.resolve(getCaseStudySlugs()),
  ]);

  const portfolioSlugs = [...new Set([...projectSlugs, ...caseStudySlugs])];

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route || "/"),
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...solutions.map((solution) => ({
      url: absoluteUrl(`/solutions/${solution.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...upcomingProducts.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...portfolioSlugs.map((slug) => ({
      url: absoluteUrl(`/portfolio/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...resourceSlugs.map((slug) => ({
      url: absoluteUrl(`/resources/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
