import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/download", "/blog", "/contact", "/legal/terms", "/legal/privacy"];
  return routes.map((route) => ({
    url: `${SITE_META.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/download" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/download" ? 0.9 : 0.7,
  }));
}
