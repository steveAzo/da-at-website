import type { MetadataRoute } from "next";
import { flags } from "@/lib/flags";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: flags.indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
  };
}
