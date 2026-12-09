"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, CodeforcesIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 dark:bg-[#050B18]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="card-premium relative overflow-hidden rounded-2xl p-8 sm:p-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
            />
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
                  08 · Contact
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]">
                  Let&apos;s Connect.
                </h2>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  Open to software engineering roles, full-stack projects, and AI/ML research
                  collaborations.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3B82F6]"
                  >
                    <Mail className="h-4 w-4" />
                    {profile.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700/80 dark:bg-[#0B1220] dark:text-[#F8FAFC]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3B82F6]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Email
                      </>
                    )}
                  </button>

                  <a
                    href={profile.phoneHref}
                    className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 font-mono text-xs text-slate-700 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700/80 dark:bg-[#0B1220] dark:text-[#94A3B8]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#3B82F6]" />
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                <a
                  href={profile.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring surface-secondary group flex items-center justify-between rounded-xl p-3.5 transition-colors hover:border-[#3B82F6]/60"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-[#3B82F6]" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                        GitHub
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                        {profile.links.github.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#3B82F6]" />
                </a>

                <a
                  href={profile.links.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring surface-secondary group flex items-center justify-between rounded-xl p-3.5 transition-colors hover:border-[#3B82F6]/60"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[#3B82F6]" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                        LinkedIn
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                        Abdullah Al Mahim
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#3B82F6]" />
                </a>

                <a
                  href={profile.links.codeforces.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring surface-secondary group flex items-center justify-between rounded-xl p-3.5 transition-colors hover:border-[#3B82F6]/60"
                >
                  <div className="flex items-center gap-3">
                    <CodeforcesIcon className="h-4 w-4 text-[#3B82F6]" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                        Codeforces
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                        {profile.links.codeforces.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#3B82F6]" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
