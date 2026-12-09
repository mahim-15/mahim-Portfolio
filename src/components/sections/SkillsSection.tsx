import React from "react";
import { Cpu, Database, Globe, Server, Terminal, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Terminal,
  frontend: Globe,
  backend: Server,
  database: Database,
  "ai-ml": Cpu,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#050B18]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Verified technologies & tools."
          />
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Terminal;
            return (
              <StaggerItem key={category.id}>
                <div className="card-premium flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#3B82F6]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-[#F8FAFC]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <TechBadge key={skill.name} label={skill.name} variant="accent" />
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
