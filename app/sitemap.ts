import type { MetadataRoute } from "next";

const base = "https://morepriyam.com";
const updated = new Date("2026-12-08");

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work/pulse-editor", "/writing/uploads", "/work/pulse"].map((path) => ({
    url: `${base}${path}`,
    lastModified: updated,
  }));
}
