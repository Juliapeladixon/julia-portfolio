"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { SectionLabel } from "./About";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="mx-auto max-w-6xl">
        <SectionLabel number="02" label="Experience" />

        <div className="relative mt-12">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-[#14b8a6]/50 via-[#14b8a6]/20 to-transparent md:block" />

          {experience.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative mb-12 md:pl-16"
            >
              <div className="absolute left-2.5 top-2 hidden h-3 w-3 rounded-full border-2 border-[#14b8a6] bg-[#0d1117] md:block" />

              <div className="glass-card">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{job.role}</h3>
                    <p className="mt-1 text-[#14b8a6]">{job.company}</p>
                    <p className="text-sm text-zinc-500">{job.division}</p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-400">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.highlights.map((point) => (
                    <li key={point.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#14b8a6]" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
