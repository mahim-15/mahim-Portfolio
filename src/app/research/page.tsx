import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ResearchSection } from "@/components/sections/ResearchSection";

export const metadata: Metadata = {
  title: "Research & Publications",
  description:
    "IEEE PECCII 2026 conference publications and ongoing computer vision & gait analysis research by Md. Abdullah Al Mahim.",
};

export default function ResearchPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 transition-colors hover:text-[#3B82F6] dark:text-[#94A3B8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
      </div>

      <ResearchSection />
    </div>
  );
}
