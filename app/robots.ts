import type { MetadataRoute } from "next";

// A private love letter: ask every search engine to stay away.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
