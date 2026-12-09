import React from "react";

interface TechBadgeProps {
  label: string;
  variant?: "default" | "accent" | "subtle";
}

export function TechBadge({ label, variant = "default" }: TechBadgeProps) {
  const styles =
    variant === "accent"
      ? "border-[#2563EB]/40 bg-[#2563EB]/15 text-[#2563EB] dark:text-[#93C5FD]"
      : variant === "subtle"
      ? "border-slate-200 bg-slate-100/80 text-slate-600 dark:border-slate-800 dark:bg-[#0B1220] dark:text-[#94A3B8]"
      : "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700/80 dark:bg-[#0B1220] dark:text-[#E2E8F0]";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${styles}`}
    >
      {label}
    </span>
  );
}
