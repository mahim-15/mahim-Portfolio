import React from "react";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { educationList } from "@/data/achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#050B18]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Education"
            title="Academic background."
          />
        </Reveal>

        <div className="mt-10 space-y-4">
          {educationList.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.04}>
              <article
                className={`card-premium relative overflow-hidden rounded-2xl p-6 sm:p-7 ${
                  edu.isCurrent ? "border-[#2563EB]/45" : ""
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#3B82F6]">
                      <GraduationCap className="h-5 w-5" />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                          {edu.institution}
                        </h3>
                        {edu.isCurrent ? (
                          <span className="rounded-md border border-[#2563EB]/35 bg-[#2563EB]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#93C5FD]">
                            4th-Year Undergraduate
                          </span>
                        ) : null}
                        {edu.grade ? (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#3B82F6]/35 bg-[#2563EB]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:text-[#93C5FD]">
                            <Award className="h-3 w-3" />
                            {edu.grade}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-base font-medium text-slate-700 dark:text-[#CBD5E1]">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 font-mono text-xs text-slate-500 sm:items-end dark:text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
