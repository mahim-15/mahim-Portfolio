import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";

const focusPillars = [
  "Full-Stack & Mobile Engineering",
  "Algorithmic Problem Solving",
  "Machine Learning & Computer Vision",
  "IEEE Undergraduate Researcher",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1220]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About"
            title="Engineering software systems with a research mindset."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="card-premium relative mt-10 overflow-hidden rounded-2xl p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent"
            />
            <p className="max-w-4xl text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed dark:text-[#E2E8F0]">
              I am a 4th-year Computer Science and Engineering undergraduate at Pabna University of
              Science and Technology (PUST), focused on building practical software systems and
              conducting computer vision research. Through projects like PUST Bus Tracker and
              Kichukini, I enjoy designing full-stack web and mobile architectures grounded in
              clean data modeling and real-time workflows. Alongside software engineering, I
              regularly practice algorithmic problem solving on Codeforces and LeetCode and explore
              deep learning for privacy-preserving aerial gait analysis.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 border-t border-slate-200/80 pt-6 dark:border-slate-800">
              {focusPillars.map((item) => (
                <TechBadge key={item} label={item} variant="accent" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
