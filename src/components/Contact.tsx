"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./icons";
import SectionWrapper from "./SectionWrapper";
import { SectionLabel } from "./About";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="pb-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel number="05" label="Contact" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card text-center"
        >
          <h3 className="font-display text-3xl font-bold text-white md:text-4xl">
            Let&apos;s build something{" "}
            <span className="gradient-text">intelligent</span> together.
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-zinc-400">
            Open to internships, collaborations, and interesting projects in AI, data engineering,
            and full-stack development.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${personalInfo.email}`} className="btn-primary">
              <Mail size={18} />
              {personalInfo.email}
            </a>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`} className="btn-secondary">
              <Phone size={18} />
              {personalInfo.phone}
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/10 p-3 text-zinc-400 transition-all hover:border-[#14b8a6]/40 hover:text-white"
              aria-label="GitHub"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/10 p-3 text-zinc-400 transition-all hover:border-[#14b8a6]/40 hover:text-white"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-zinc-600">
      <p>
        © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js, Tailwind & Framer Motion.
      </p>
    </footer>
  );
}
