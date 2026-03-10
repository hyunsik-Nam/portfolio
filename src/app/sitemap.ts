import type { MetadataRoute } from "next";

/** sitemap.xml 생성 — 검색엔진에 페이지 목록 제공 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://portfolio.example.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
