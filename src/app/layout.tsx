import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrlValue =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://owolabi-emmanuel.vercel.app";
const siteUrl = siteUrlValue ? new URL(siteUrlValue) : undefined;
const title = "Owolabi Emmanuel — Software Engineer";
const description =
  "Owolabi Emmanuel is a software engineer building scalable, accessible web and mobile applications with React, Next.js, React Native, and TypeScript.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: "%s | Owolabi Emmanuel",
  },
  description,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Owolabi Emmanuel",
    title,
    description,
    url: siteUrl?.toString(),
    images: siteUrl
      ? [
          {
            url: new URL("/og", siteUrl),
            width: 1200,
            height: 630,
            alt: "Owolabi Emmanuel — Software Engineer",
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@Aynuel99",
    images: siteUrl ? [new URL("/og", siteUrl)] : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Owolabi Emmanuel",
              jobTitle: "Software Engineer",
              description,
              ...(siteUrl ? { url: siteUrl.toString() } : {}),
              sameAs: [
                "https://github.com/P-Moriarty",
                "https://www.linkedin.com/in/emmanuel-owolabi-870b28175",
                "https://x.com/Aynuel99",
                "https://www.instagram.com/i_amnuel",
              ],
              knowsAbout: [
                "Frontend engineering",
                "Web application development",
                "Mobile application development",
                "React",
                "Next.js",
                "React Native",
                "TypeScript",
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
