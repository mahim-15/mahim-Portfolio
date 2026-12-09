"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";

const sectionNav = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "research", label: "Research", href: "/#research" },
  { id: "programming", label: "Programming", href: "/#programming" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const routeNav = [
  { label: "Archive", href: "/projects" },
  { label: "Papers", href: "/research" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (pathname !== "/") return;

      const scrollPos = window.scrollY + 150;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      let current = "";
      for (const item of sectionNav) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(window.scrollY < 160 ? "" : current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#050B18]/90"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-ring group flex items-center gap-2.5 rounded-md py-1"
          aria-label="Md. Abdullah Al Mahim Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2563EB]/40 bg-[#2563EB]/15 text-[#3B82F6] transition-colors group-hover:border-[#3B82F6]">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              Md. Abdullah Al Mahim
            </span>
            <span className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-[#94A3B8]">
              CSE · PUST
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {sectionNav.map((item) => {
            const isActive = pathname === "/" && activeSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`focus-ring relative rounded-md px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[#2563EB] dark:text-[#93C5FD]"
                    : "text-slate-600 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-md border border-[#2563EB]/35 bg-[#2563EB]/15"
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}

          <span className="mx-1.5 h-4 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

          {routeNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border border-[#2563EB]/40 bg-[#2563EB]/15 text-[#2563EB] dark:text-[#93C5FD]"
                    : "text-slate-600 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                }`}
              >
                /{item.label.toLowerCase()}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#3B82F6]/50 dark:border-slate-800 dark:bg-[#0D1729] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/#contact"
            className="focus-ring hidden rounded-lg bg-[#2563EB] px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#3B82F6] sm:inline-flex"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-[#0D1729] dark:text-[#94A3B8]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-slate-200 bg-white lg:hidden dark:border-slate-800 dark:bg-[#0B1220]"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile Navigation">
              {sectionNav.map((item) => {
                const isActive = pathname === "/" && activeSection === item.id;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                    className={`focus-ring rounded-md px-3 py-2 text-sm ${
                      isActive
                        ? "border border-[#2563EB]/35 bg-[#2563EB]/15 font-medium text-[#2563EB] dark:text-[#93C5FD]"
                        : "text-slate-700 hover:bg-slate-100 dark:text-[#94A3B8] dark:hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="my-2 h-px bg-slate-200 dark:bg-slate-800" />
              <div className="flex items-center gap-2 px-3">
                {routeNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="focus-ring rounded-md border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:text-[#94A3B8]"
                  >
                    /{item.label.toLowerCase()}
                  </Link>
                ))}
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
