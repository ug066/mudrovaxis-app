import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = [
    "",
    "/ai-trading-chart-analysis/",
    "/ai-trading-platform/",
    "/automated-trading-system/",
    "/automated-trading-software/",
    "/ai-trading-assistant/",
  ];

  const legal = ["/privacy-policy/", "/risk-disclaimer/", "/terms-and-conditions/"];

  return [
    ...main.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...legal.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
