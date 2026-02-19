import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindShift Academy — Master AI in 90 Days",
  description:
    "Transform your career with AI. Join 12,000+ professionals who've mastered AI skills and landed $50K+ salary increases. Learn from industry experts at Google, Meta, and Amazon.",
  keywords: "AI course, machine learning, career transformation, online learning, AI skills",
  openGraph: {
    title: "MindShift Academy — Master AI in 90 Days",
    description: "Transform your career with AI. Join 12,000+ professionals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
