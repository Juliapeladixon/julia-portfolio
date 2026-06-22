"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import ProfileImage from "./ProfileImage";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3+", label: "Projects Built" },
  { value: "10+", label: "Certifications" },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center px-6 py-28 lg:px-12 lg:py-20">
      <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 font-mono text-sm text-[#14b8a6]">Hello, my name is</p>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {personalInfo.name.split(" ")[0]}{" "}
            <span className="text-[#14b8a6]">{personalInfo.name.split(" ")[1]}</span>
          </h1>

          <h2 className="mt-3 font-display text-xl font-semibold text-zinc-400 sm:text-2xl">
            {personalInfo.title}
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-500">
            {personalInfo.tagline}. Based in {personalInfo.location}, passionate about AI, data
            engineering, and building production-ready systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary group">
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-secondary">
              Hire Me
            </a>
            {personalInfo.resumeUrl && (
              <a href={personalInfo.resumeUrl} className="btn-secondary" download>
                <Download size={16} />
                Resume
              </a>
            )}
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/[0.06] pt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <p className="font-display text-2xl font-bold text-[#14b8a6]">{stat.value}</p>
                <p className="mt-1 text-xs text-zinc-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-[#14b8a6]/10 blur-3xl" />
            <div className="profile-hero relative flex items-end justify-center">
              <ProfileImage
                size={420}
                priority
                variant="hero"
                className="h-[360px] w-[300px] sm:h-[460px] sm:w-[380px] lg:h-[540px] lg:w-[440px]"
              />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 shadow-xl"
            >
              <p className="text-xs text-zinc-500">Currently</p>
              <p className="text-sm font-medium text-white">AI/Data Eng Intern</p>
              <p className="text-xs text-[#14b8a6]">@ Econet Wireless</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
