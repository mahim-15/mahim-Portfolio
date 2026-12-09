import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-slate-200/80 bg-slate-50 py-10 dark:border-slate-800/80 dark:bg-[#0B1220]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3B82F6]">
              Md. Abdullah Al Mahim
            </p>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
              Software Engineer | AI/ML Researcher · 4th-Year CSE Undergraduate, PUST
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-[#94A3B8]">
            <Link href="/projects" className="hover:text-[#3B82F6]">
              Archive
            </Link>
            <Link href="/research" className="hover:text-[#3B82F6]">
              Publications
            </Link>
            <a href={`mailto:${profile.email}`} className="hover:text-[#3B82F6]">
              {profile.email}
            </a>
            <a
              href={profile.links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#3B82F6]"
            >
              GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#3B82F6]"
            >
              LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-5 font-mono text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-[#94A3B8]/80">
          <p>© {year} Md. Abdullah Al Mahim</p>
          <p>Pabna University of Science and Technology, Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
