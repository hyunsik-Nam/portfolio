import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Portfolio",
  description: "3D Portfolio with Three.js and Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
