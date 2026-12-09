"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
} from "lucide-react";
import { publications, researchInterests, type Publication } from "@/data/research";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";

function PublicationCard({ pub }: { pub: Publication }) {
  const [copiedBibtex, setCopiedBibtex] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedBibtex(true);
      setTimeout(() => setCopiedBibtex(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <article className="card-premium relative overflow-hidden rounded-2xl p-6 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[#2563EB]/40 bg-[#2563EB]/15 px-3 py-0.5 font-mono text-xs font-medium text-[#2563EB] dark:text-[#93C5FD]">
            {pub.status}
          </span>
          <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
            {pub.shortVenue} · {pub.date} · {pub.role}
          </span>
        </div>

        <span className="font-mono text-xs font-semibold text-[#3B82F6]">
          {pub.metricBadge}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-950 sm:text-[1.35rem] dark:text-[#F8FAFC]">
        {pub.title}
      </h3>

      <p className="mt-2 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
        DOI: {pub.doi}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
        <a
          href={pub.ieeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#3B82F6]"
        >
          <FileText className="h-3.5 w-3.5" />
          IEEE Xplore
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <a
          href={pub.doiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-800 dark:text-[#94A3B8]"
        >
          DOI Link <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={handleCopyBibtex}
          className="focus-ring ml-auto inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-800 dark:text-[#94A3B8]"
        >
          {copiedBibtex ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#3B82F6]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              BibTeX
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function ResearchSection() {
  return (
    <section
      id="research"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#050B18]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              index="04"
              eyebrow="Research & Publications"
              title="Peer-reviewed IEEE conference publications."
            />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.links.researchgate.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-800 dark:bg-[#0D1729] dark:text-[#94A3B8]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                ResearchGate
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <Link
                href="/research"
                className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-[#3B82F6] hover:underline"
              >
                Full details
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-6 flex flex-wrap gap-2">
            {researchInterests.map((interest) => (
              <TechBadge key={interest} label={interest} variant="accent" />
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {publications.map((pub, idx) => (
            <Reveal key={pub.id} delay={0.06 + idx * 0.04}>
              <PublicationCard pub={pub} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
