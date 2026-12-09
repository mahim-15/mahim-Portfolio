"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { courseworkRepos, ongoingResearch, softwareProjects } from "@/data/projects";
import { publications } from "@/data/research";
import { profile } from "@/data/profile";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { TechBadge } from "@/components/ui/TechBadge";

type FilterTab = "all" | "software" | "research" | "coursework";

export default function ProjectsArchivePage() {
  const [filter, setFilter] = useState<FilterTab>("all");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/"
        className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 transition-colors hover:text-[#3B82F6] dark:text-[#94A3B8]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Portfolio
      </Link>

      <div className="mt-6 flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 md:flex-row md:items-end dark:border-slate-800">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3B82F6]">
            Repository & Project Index
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]">
            Software Engineering & Research Archive
          </h1>
        </div>

        <a
          href={profile.links.github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 font-mono text-xs text-slate-700 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-800 dark:bg-[#0D1729] dark:text-[#F8FAFC]"
        >
          <GitHubIcon className="h-4 w-4" />
          GitHub (23 repos)
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: "All Categories" },
            { id: "software", label: "Software Engineering" },
            { id: "research", label: "Research & Papers" },
            { id: "coursework", label: "Coursework & DSA" },
          ] as { id: FilterTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`focus-ring rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors ${
              filter === tab.id
                ? "border border-[#2563EB]/40 bg-[#2563EB]/15 text-[#2563EB] dark:text-[#93C5FD]"
                : "border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0D1729] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {(filter === "all" || filter === "software") && (
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
            Software Systems
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {softwareProjects.map((project) => (
              <article
                key={project.id}
                className="surface-card flex flex-col justify-between rounded-xl p-6 transition-colors hover:border-[#3B82F6]/50"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#3B82F6]">
                    {project.badge}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <TechBadge key={tech} label={tech} variant="subtle" />
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#3B82F6] hover:underline"
                    >
                      Source <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.secondaryRepoUrl ? (
                      <a
                        href={project.secondaryRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-[#3B82F6]"
                      >
                        {project.secondaryRepoLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {(filter === "all" || filter === "research") && (
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
            Research Studies & IEEE Papers
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {publications.map((pub) => (
              <article
                key={pub.id}
                className="surface-card flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">{pub.shortVenue}</span>
                    <span className="font-mono text-[11px] text-[#3B82F6]">
                      {pub.metricBadge}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {pub.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">DOI: {pub.doi}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                    {pub.role}
                  </span>
                  <a
                    href={pub.ieeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#3B82F6] hover:underline"
                  >
                    IEEE Xplore <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}

            {ongoingResearch.map((rp) => (
              <article
                key={rp.id}
                className="surface-card flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">{rp.domain}</span>
                    <span className="font-mono text-[11px] text-[#3B82F6]">
                      {rp.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {rp.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {rp.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {rp.technologies.map((t) => (
                      <TechBadge key={t} label={t} variant="subtle" />
                    ))}
                  </div>
                  <a
                    href={rp.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#3B82F6] hover:underline"
                  >
                    Profile <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {(filter === "all" || filter === "coursework") && (
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
            Academic & Systems Repositories
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courseworkRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring surface-card group flex flex-col justify-between rounded-xl p-5 transition-colors hover:border-[#3B82F6]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-900 dark:text-[#F8FAFC]">
                      <FolderGit2 className="h-4 w-4 text-[#3B82F6]" />
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3B82F6]" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {repo.focus}
                  </p>
                </div>
                <span className="mt-4 font-mono text-[11px] text-[#3B82F6]">
                  {repo.language}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
