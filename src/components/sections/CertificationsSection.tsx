import React from "react";
import { ArrowUpRight, BadgeCheck, Calendar } from "lucide-react";
import { certifications } from "@/data/achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1220]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Certifications"
            title="Verified credentials."
          />
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3">
          {certifications.map((cert) => (
            <StaggerItem key={cert.id}>
              <article className="card-premium flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#3B82F6]">
                      <BadgeCheck className="h-4 w-4" />
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                      <Calendar className="h-3.5 w-3.5" />
                      {cert.issuedDate}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold leading-snug text-slate-950 sm:text-lg dark:text-[#F8FAFC]">
                    {cert.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-[#3B82F6]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                  {cert.credentialId ? (
                    <p className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                      ID: {cert.credentialId}
                    </p>
                  ) : null}

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring mt-2 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#3B82F6] hover:underline"
                    >
                      Verify Credential <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
