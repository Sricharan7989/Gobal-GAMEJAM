import type { MetadataRoute } from "next";
import { SITE_IS_PUBLIC } from "@/lib/world-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(SITE_IS_PUBLIC ? { allow: "/" } : { disallow: "/" }),
    },
  };
}
