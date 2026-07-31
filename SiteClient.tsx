import type { MetadataRoute } from "next";
import { absoluteUrl } from "./config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), priority: 1, changeFrequency: "monthly" },
    { url: absoluteUrl("/privacidad/"), priority: 0.4, changeFrequency: "yearly" },
    { url: absoluteUrl("/terminos/"), priority: 0.4, changeFrequency: "yearly" },
  ];
}
