import type { MetadataRoute } from "next";
import { absoluteUrl, allowIndexing, publicSiteUrl } from "./config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowIndexing
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: publicSiteUrl,
  };
}
