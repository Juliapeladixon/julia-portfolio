"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { about, education, leadership } from "@/data/portfolio";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="mx-auto max-w-6xl">
        <SectionLabel number="01" label="About" />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-zinc-300 md:text-xl">{about.summary}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card lg:col-span-2"
          >
            <h3 className="font-display text-lg font-semibold text-white">Education</h3>
            <p className="mt-2 font-medium text-[#14b8a6]">{education.institution}</p>
            <p className="text-sm text-zinc-500">{education.period}</p>
            <p className="mt-3 text-sm text-zinc-300">{education.degree}</p>
            <p className="mt-1 text-sm text-zinc-500">Academic Standing: {education.standing}</p>
          </motion.div>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-xl font-semibold text-white">Leadership</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {leadership.map((item, i) => (
              <motion.div
                key={item.org}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group transition-transform hover:-translate-y-1"
              >
                <p className="text-xs uppercase tracking-wider text-[#14b8a6]">{item.period}</p>
                <h4 className="mt-2 font-display font-semibold text-white">{item.role}</h4>
                <p className="text-sm text-zinc-400">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-sm text-[#14b8a6]">{number}</span>
      <h2 className="font-display text-3xl font-bold text-white md:text-4xl">{label}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-[#14b8a6]/40 to-transparent" />
    </div>
  );
}
