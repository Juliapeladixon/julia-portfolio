"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { SectionLabel } from "./About";
import { certifications, skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="mx-auto max-w-6xl">
        <SectionLabel number="04" label="Skills & Certifications" />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="glass-card"
            >
              <h3 className="font-display text-lg font-semibold text-white">{category.name}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.05 + si * 0.03 }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(139,92,246,0.5)" }}
                    className="tag cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-display text-xl font-semibold text-white">Certifications</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:border-[#14b8a6]/20 hover:bg-[#14b8a6]/5"
              >
                <div className="h-2 w-2 shrink-0 rounded-full bg-[#14b8a6]" />
                <div>
                  <p className="text-sm text-zinc-300">{cert.name}</p>
                  <p className="text-xs text-zinc-600">
                    {cert.issuer}
                    {cert.year && ` · ${cert.year}`}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 glass-card"
        >
          <h3 className="font-display text-lg font-semibold text-white">Languages</h3>
          <p className="mt-3 text-sm text-zinc-400">
            English · Shona · Ndebele · Portuguese (Beginner)
          </p>
          <p className="mt-4 text-xs text-zinc-600">
            Currently pursuing: Docker, Project Management, CCNA
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
