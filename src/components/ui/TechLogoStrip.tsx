import React from "react";

const primaryStack = ["C", "C++", "Python", "Java", "Dart", "React", "Node.js", "PyTorch"];

export function TechLogoStrip() {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Core technologies">
      {primaryStack.map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center rounded-md border border-[#2563EB]/30 bg-[#0D1729] px-2.5 py-1 font-mono text-xs font-medium text-[#93C5FD] transition-colors hover:border-[#3B82F6]/60 hover:text-[#F8FAFC]"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
