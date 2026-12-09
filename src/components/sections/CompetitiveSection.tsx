"use client";

import React from "react";
import { ArrowUpRight, Award, Code2, Trophy } from "lucide-react";
import { CodeforcesIcon } from "@/components/ui/BrandIcons";
import {
  achievementTimeline,
  codeforcesStats,
  leetcodeStats,
} from "@/data/achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CompetitiveSection() {
  return (
    <section
      id="programming"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1220]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Programming & Achievements"
            title="Competitive programming & contest records."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Codeforces */}
          <Reveal delay={0.04}>
            <div className="card-premium relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#3B82F6]">
                    <CodeforcesIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                      Codeforces
                    </p>
                    <h3 className="text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                      {codeforcesStats.handle}
                    </h3>
                  </div>
                </div>
                <span className="rounded-md border border-[#2563EB]/40 bg-[#2563EB]/15 px-3 py-1 font-mono text-xs font-medium text-[#2563EB] dark:text-[#93C5FD]">
                  {codeforcesStats.rank} · {codeforcesStats.rating}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="surface-secondary rounded-xl p-3.5">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">Max Rating</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-[#3B82F6] sm:text-2xl">
                    {codeforcesStats.maxRating}
                  </p>
                </div>
                <div className="surface-secondary rounded-xl p-3.5">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">Contests</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 sm:text-2xl dark:text-[#F8FAFC]">
                    {codeforcesStats.ratedContests}
                  </p>
                </div>
                <div className="surface-secondary rounded-xl p-3.5">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">Solved</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 sm:text-2xl dark:text-[#F8FAFC]">
                    {codeforcesStats.problemsSolved}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                  {codeforcesStats.organization}
                </span>
                <a
                  href={codeforcesStats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 font-mono text-xs font-medium text-[#3B82F6] hover:underline sm:text-sm"
                >
                  Profile <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* LeetCode */}
          <Reveal delay={0.08}>
            <div className="card-premium relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#3B82F6]">
                    <Code2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                      LeetCode
                    </p>
                    <h3 className="text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                      {leetcodeStats.handle}
                    </h3>
                  </div>
                </div>
                <span className="rounded-md border border-[#2563EB]/40 bg-[#2563EB]/15 px-3 py-1 font-mono text-xs font-medium text-[#2563EB] dark:text-[#93C5FD]">
                  Rating {leetcodeStats.contestRating}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="surface-secondary rounded-xl p-3.5">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">Solved</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-[#3B82F6] sm:text-2xl">
                    {leetcodeStats.totalSolved}
                  </p>
                </div>
                <div className="surface-secondary rounded-xl p-3.5">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">Easy / Med</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 sm:text-2xl dark:text-[#F8FAFC]">
                    {leetcodeStats.easySolved}/{leetcodeStats.mediumSolved}
                  </p>
                </div>
                <div className="surface-secondary rounded-xl p-3.5">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">Hard</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 sm:text-2xl dark:text-[#F8FAFC]">
                    {leetcodeStats.hardSolved}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                  {leetcodeStats.badgeHighlight} · Top {leetcodeStats.topPercentage}
                </span>
                <a
                  href={leetcodeStats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 font-mono text-xs font-medium text-[#3B82F6] hover:underline sm:text-sm"
                >
                  Profile <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Contest Participation & Rankings */}
        <div className="mt-10">
          <Reveal>
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
              <Trophy className="h-4 w-4 text-[#3B82F6]" />
              <span>Contests & Achievements</span>
            </div>
          </Reveal>

          <div className="grid gap-3">
            {achievementTimeline.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.03}>
                <div className="card-premium flex flex-col justify-between gap-2 rounded-xl p-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                      <span className="text-[#3B82F6]">{item.date}</span>
                      <span>·</span>
                      <span>{item.organization}</span>
                    </div>
                    <h4 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg dark:text-[#F8FAFC]">
                      {item.title}
                    </h4>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[#2563EB]/35 bg-[#2563EB]/10 px-3 py-1 font-mono text-xs font-medium text-[#2563EB] sm:self-center dark:text-[#93C5FD]">
                    <Award className="h-3.5 w-3.5" />
                    {item.outcome}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
