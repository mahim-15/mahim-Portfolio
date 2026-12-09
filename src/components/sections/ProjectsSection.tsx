"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  MapPin,
  Radio,
  Smartphone,
} from "lucide-react";
import { softwareProjects } from "@/data/projects";
import { publications } from "@/data/research";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";

function ProjectPreviewVisual({ type }: { type: "pust-bus" | "kichukini" }) {
  if (type === "pust-bus") {
    return (
      <div className="surface-secondary flex h-full flex-col justify-between rounded-xl p-5">
        <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#3B82F6]">
            <Radio className="h-3.5 w-3.5" /> Socket.IO Live Route
          </span>
          <span>Leaflet + OSM</span>
        </div>

        <svg
          viewBox="0 0 320 118"
          className="my-4 h-32 w-full"
          role="img"
          aria-label="PUST Bus Tracker route node schematic"
        >
          <path
            d="M 24 88 C 88 88, 96 30, 160 46 C 218 60, 240 26, 296 34"
            fill="none"
            stroke="#2563EB"
            strokeOpacity="0.5"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <circle cx="24" cy="88" r="5" fill="#64748B" />
          <circle cx="160" cy="46" r="6" fill="#3B82F6" />
          <circle cx="160" cy="46" r="15" fill="#2563EB" fillOpacity="0.22" />
          <circle cx="296" cy="34" r="5" fill="#3B82F6" />
          <text x="14" y="108" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
            Campus Stop
          </text>
          <text x="128" y="23" fill="#93C5FD" fontSize="9.5" fontFamily="monospace">
            Active Bus GPS
          </text>
          <text x="254" y="18" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
            PUST Gate
          </text>
        </svg>

        <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
            @pust.ac.bd OTP · Admin /routes
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="surface-secondary flex h-full flex-col justify-between rounded-xl p-5">
      <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
        <span className="inline-flex items-center gap-1.5 text-[#3B82F6]">
          <Smartphone className="h-3.5 w-3.5" /> Flutter Mobile Flow
        </span>
        <span>Firebase + Maps</span>
      </div>

      <div className="my-5 grid grid-cols-4 gap-2.5">
        {["Auth", "Catalog", "Cart", "Orders"].map((screen, idx) => (
          <div
            key={screen}
            className="flex flex-col items-center rounded-lg border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-[#050B18]"
          >
            <div className="h-1 w-6 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div
              className={`mt-2.5 h-11 w-full rounded ${
                idx === 1 ? "bg-[#2563EB]/25" : "bg-[#3B82F6]/15"
              }`}
            />
            <span className="mt-2 font-mono text-[10px] text-slate-600 dark:text-[#94A3B8]">
              {screen}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200/70 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-[#94A3B8]">
        Firebase Auth · Firestore · Geolocator
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const featuredApps = softwareProjects.slice(0, 2);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1220]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              index="03"
              eyebrow="Projects"
              title="Selected software systems & AI/ML engineering."
            />
            <Link
              href="/projects"
              className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-[#3B82F6] hover:underline sm:text-sm"
            >
              View full archive
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 space-y-6">
          {featuredApps.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article className="card-premium relative overflow-hidden rounded-2xl p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
                />
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <span className="inline-flex rounded-md border border-[#2563EB]/35 bg-[#2563EB]/15 px-3 py-1 font-mono text-xs text-[#2563EB] dark:text-[#93C5FD]">
                        {project.badge}
                      </span>

                      <h3 className="mt-3.5 text-2xl font-semibold text-slate-950 sm:text-[1.7rem] dark:text-[#F8FAFC]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#94A3B8]">
                        {project.description}
                      </p>

                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {project.features.slice(0, 4).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-[#CBD5E1]"
                          >
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 7).map((tech) => (
                          <TechBadge key={tech} label={tech} />
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#3B82F6] sm:text-sm"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          GitHub Repo
                          <ArrowUpRight className="h-4 w-4" />
                        </a>

                        {project.secondaryRepoUrl ? (
                          <a
                            href={project.secondaryRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 font-mono text-xs text-slate-600 transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] sm:text-sm dark:border-slate-800 dark:text-[#94A3B8]"
                          >
                            {project.secondaryRepoLabel}
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <ProjectPreviewVisual
                      type={project.previewType === "pust-bus" ? "pust-bus" : "kichukini"}
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Verified AI/ML & Computer Vision Research Engineering Highlight */}
          <Reveal delay={0.1}>
            <article className="card-premium relative overflow-hidden rounded-2xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
              />
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#2563EB]/35 bg-[#2563EB]/15 px-3 py-1 font-mono text-xs text-[#2563EB] dark:text-[#93C5FD]">
                    <Cpu className="h-3.5 w-3.5" />
                    AI/ML & Computer Vision Projects
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-[#F8FAFC]">
                    Aerial & Drone Gait Recognition Frameworks
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#94A3B8]">
                    End-to-end EfficientNet-B0 silhouette classification (97.14% accuracy) and
                    MediaPipe Pose skeleton recognition (92% accuracy across 4,680 drone frames).
                  </p>
                </div>

                <Link
                  href="#research"
                  className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#2563EB]/40 bg-[#2563EB]/15 px-4 py-2.5 font-mono text-xs font-medium text-[#2563EB] transition-colors hover:bg-[#2563EB]/25 sm:text-sm dark:text-[#93C5FD]"
                >
                  Inspect {publications.length} IEEE Papers
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
