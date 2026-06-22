"use client";

import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Briefcase, FolderKanban, Wrench, Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks, personalInfo } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { GitHubIcon, LinkedInIcon } from "./icons";
import ProfileImage from "./ProfileImage";

const iconMap: Record<string, ReactNode> = {
  home: <Home size={18} />,
  about: <User size={18} />,
  experience: <Briefcase size={18} />,
  projects: <FolderKanban size={18} />,
  skills: <Wrench size={18} />,
  contact: <Mail size={18} />,
};

const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const active = useActiveSection(sectionIds);

  return (
    <>
      <div className="flex flex-col items-center text-center">
        <div className="profile-ring p-1">
          <ProfileImage
            size={120}
            priority
            variant="avatar"
            className="h-[120px] w-[120px] rounded-full"
          />
        </div>
        <h2 className="mt-5 font-display text-lg font-bold text-white">{personalInfo.name}</h2>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500">{personalInfo.title}</p>
      </div>

      <nav className="mt-8 flex flex-col gap-1">
        {navLinks.map((link) => {
          const id = link.href.replace("#", "");
          const isActive = active === id;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-[#14b8a6]/10 text-[#14b8a6] font-medium"
                  : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
              }`}
            >
              <span className={isActive ? "text-[#14b8a6]" : "text-zinc-600"}>
                {iconMap[id]}
              </span>
              {link.label}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto flex justify-center gap-3 pt-8">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
          aria-label="GitHub"
        >
          <GitHubIcon size={18} />
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
          aria-label="LinkedIn"
        >
          <LinkedInIcon size={18} />
        </a>
        <a href={`mailto:${personalInfo.email}`} className="social-btn" aria-label="Email">
          <Mail size={18} />
        </a>
      </div>
    </>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[260px] flex-col border-r border-white/[0.06] bg-[#0d1117] p-6 lg:flex">
        <SidebarContent />
      </aside>

      {/* Mobile header */}
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-[#0d1117]/95 px-5 py-3 backdrop-blur-lg lg:hidden">
        <div className="flex items-center gap-3">
          <ProfileImage size={40} variant="avatar" className="h-10 w-10 rounded-full" />
          <span className="font-display text-sm font-bold text-white">{personalInfo.name}</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="text-zinc-400"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed left-0 top-0 z-50 flex h-full w-[280px] flex-col bg-[#0d1117] p-6 lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mb-6 self-end text-zinc-400"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
