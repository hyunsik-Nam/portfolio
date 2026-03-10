import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "3D Portfolio | Interactive Developer Portfolio",
    template: "%s | 3D Portfolio",
  },
  description: "Three.js와 React Three Fiber로 구현한 인터랙티브 3D 포트폴리오. 아이소메트릭 방에서 프로젝트를 탐색하세요.",
  keywords: ["portfolio", "3D", "three.js", "react", "developer", "interactive", "webgl"],
  authors: [{ name: "Developer" }],
  creator: "Developer",
  openGraph: {
    title: "3D Portfolio",
    description: "인터랙티브 3D 포트폴리오 — Three.js + React Three Fiber",
    type: "website",
    locale: "ko_KR",
    siteName: "3D Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "3D Portfolio",
    description: "인터랙티브 3D 포트폴리오 — Three.js + React Three Fiber",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

/** 루트 레이아웃 -- 폰트 CSS 변수를 html 태그에 바인딩한다 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
