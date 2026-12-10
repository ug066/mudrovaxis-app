import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // TODO: Website is in noindex mode. When you are ready to go live,
  // change "disallow" to "allow" and set index: true in layout.tsx.
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
