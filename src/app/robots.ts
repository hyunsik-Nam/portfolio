import type { MetadataRoute } from "next";

/** robots.txt 생성 — 크롤러 허용/차단 규칙 정의 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
  };
}
