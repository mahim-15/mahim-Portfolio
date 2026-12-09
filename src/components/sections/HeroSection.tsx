"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, CodeforcesIcon } from "@/components/ui/BrandIcons";
import { TechLogoStrip } from "@/components/ui/TechLogoStrip";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const shapeY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden border-b border-slate-800/80 bg-[#050B18] text-[#F8FAFC]"
    >
      {/* Architectural grid + dark navy ambient radial lighting */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_85%_80%_at_55%_45%,black_35%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(13, 23, 41, 0.92) 0%, #050B18 68%)",
        }}
      />

      {/* Subtle blue geometric shapes with gentle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: shapeY }}
        className="pointer-events-none absolute -right-12 top-8 hidden h-[580px] w-56 -skew-x-12 bg-gradient-to-b from-[#2563EB]/20 via-[#3B82F6]/8 to-transparent lg:block"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: shapeY }}
        className="pointer-events-none absolute right-40 top-24 hidden h-80 w-10 -skew-x-12 bg-gradient-to-b from-[#3B82F6]/15 to-transparent lg:block"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-4 pt-12 sm:px-6 sm:pt-16 lg:min-h-[calc(100vh-4rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-8 lg:pt-10">
        {/* Left Content (~52% width on desktop) */}
        <motion.div
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full pb-8 lg:w-[52%] lg:self-center lg:pb-14"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2563EB]/35 bg-[#0D1729]/90 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#93C5FD]">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            <span>4th-Year CSE · Pabna University of Science and Technology</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[4rem] lg:leading-[1.06] xl:text-[4.35rem]">
            Md. Abdullah{" "}
            <span className="text-[#3B82F6]">Al Mahim</span>
          </h1>

          <p className="mt-4 font-mono text-sm uppercase tracking-[0.22em] text-[#CBD5E1] sm:text-base">
            Software Engineer &nbsp;|&nbsp; AI/ML Researcher
          </p>

          <div className="mt-5 h-[2px] w-16 rounded-full bg-[#2563EB]" />

          <p className="mt-6 max-w-xl text-xl font-medium leading-relaxed text-[#F8FAFC] sm:text-2xl">
            &ldquo;Building practical software and exploring intelligent systems.&rdquo;
          </p>

          <div className="mt-6">
            <TechLogoStrip />
          </div>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#projects"
              className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:-translate-y-0.5 hover:bg-[#3B82F6] sm:text-[15px]"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#research"
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-700/90 bg-[#0D1729] px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6] sm:text-[15px]"
            >
              <BookOpen className="h-4 w-4 text-[#3B82F6]" />
              Explore Research
            </Link>

            <Link
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1220] px-6 py-3 text-sm font-medium text-[#94A3B8] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6] hover:text-[#F8FAFC] sm:text-[15px]"
            >
              Contact Me
            </Link>
          </div>

          {/* Minimal Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-800/90 pt-5">
            <a
              href={profile.links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#3B82F6] sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={profile.links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#3B82F6] sm:text-sm"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={profile.links.codeforces.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#3B82F6] sm:text-sm"
            >
              <CodeforcesIcon className="h-4 w-4" />
              Codeforces
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="focus-ring inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#3B82F6] sm:text-sm"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
          </div>
        </motion.div>

        {/* Right Side: Larger, Closer Frameless Floating Portrait with gentle floating motion */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex w-full justify-center lg:w-[46%] lg:justify-end"
        >
          {/* Subtle blue ambient glow behind the portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full opacity-80 blur-3xl lg:h-[520px] lg:w-[520px]"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.36) 0%, rgba(59,130,246,0.14) 50%, transparent 74%)",
            }}
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-[450px] w-full max-w-[420px] items-end justify-center sm:h-[540px] sm:max-w-[480px] lg:h-[86vh] lg:min-h-[600px] lg:max-h-[820px] lg:max-w-none"
          >
            <Image
              src="/images/mahim-cutout.png"
              alt="Md. Abdullah Al Mahim"
              fill
              priority
              unoptimized
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 480px, 46vw"
              className="select-none object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.72)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050B18] via-[#050B18]/45 to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
