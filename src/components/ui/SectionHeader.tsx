import React from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
        <span className="rounded border border-[#2563EB]/40 bg-[#2563EB]/15 px-2 py-0.5 text-xs text-[#93C5FD]">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC] sm:text-4xl lg:text-[2.45rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
