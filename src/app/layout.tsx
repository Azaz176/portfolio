import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const title = `${profile.name} · ${profile.role}`;

export const viewport: Viewport = {
  themeColor: "#07080c",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.niche,
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description: profile.niche,
    type: "website",
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title, description: profile.niche },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
