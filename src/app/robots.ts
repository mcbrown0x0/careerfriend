import type { MetadataRoute } from "next";

// The mockup contains only fictional data, so crawlers are asked to stay away.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
