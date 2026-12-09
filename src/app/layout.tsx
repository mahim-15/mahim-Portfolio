import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://mahim-portfolio.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Abdullah Al Mahim — Software Engineer & AI/ML Researcher",
    template: "%s | Md. Abdullah Al Mahim",
  },
  description:
    "Portfolio of Md. Abdullah Al Mahim, 4th-year CSE undergraduate at Pabna University of Science and Technology (PUST), software engineer, competitive programmer, and IEEE PECCII 2026 computer vision researcher.",
  keywords: [
    "Md. Abdullah Al Mahim",
    "Software Engineer",
    "AI/ML Researcher",
    "Pabna University of Science and Technology",
    "PUST CSE",
    "PUST Bus Tracker",
    "Gait Recognition",
    "Computer Vision",
    "IEEE PECCII 2026",
    "Competitive Programming",
  ],
  authors: [{ name: "Md. Abdullah Al Mahim" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Md. Abdullah Al Mahim — Software Engineer & AI/ML Researcher",
    description:
      "4th-year CSE undergraduate at PUST building full-stack software systems and researching computer vision & privacy-preserving gait analysis.",
    siteName: "Md. Abdullah Al Mahim",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Abdullah Al Mahim — Software Engineer & AI/ML Researcher",
    description:
      "Software engineering projects, IEEE PECCII 2026 publications, and competitive programming achievements.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#2563EB]/30 selection:text-white">
        <ThemeProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
