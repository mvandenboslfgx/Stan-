import type { MetadataRoute } from "next";

const paths = [
  "",
  "/diensten",
  "/projecten",
  "/contact",
  "/legal/terms",
  "/legal/privacy",
  "/legal/disclaimer",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => ({
    url: "https://vermeulenbouwservice.nl" + path,
    lastModified,
    changeFrequency: path === "" || path === "/projecten" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/diensten" || path === "/projecten" ? 0.8 : 0.5,
  }));
}
