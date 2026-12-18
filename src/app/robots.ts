import type { MetadataRoute } from "next";
import { getProfile } from "@/lib/content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${getProfile().url}/sitemap.xml`,
  };
}
