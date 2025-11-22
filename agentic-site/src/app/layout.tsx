import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TikTok Profile Monetization Playbook",
  description:
    "Actionable roadmap for turning a TikTok profile that relies on a single photo into a revenue-generating brand.",
  openGraph: {
    title: "TikTok Profile Monetization Playbook",
    description:
      "Actionable roadmap for turning a TikTok profile that relies on a single photo into a revenue-generating brand.",
    url: "https://agentic-e2163f07.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TikTok Profile Monetization Playbook",
    description:
      "Actionable roadmap for turning a TikTok profile that relies on a single photo into a revenue-generating brand.",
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
      >
        {children}
      </body>
    </html>
  );
}
