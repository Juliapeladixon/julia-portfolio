"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { SectionLabel } from "./About";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <SectionWrapper id="projects">
      <div className="mx-auto max-w-6xl">
        <SectionLabel number="03" label="Projects" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className={`glass-card group relative overflow-hidden md:col-span-1 ${
                i === 0 ? "md:row-span-1" : ""
              }`}
            >
              <div
                className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${project.gradient} blur-3xl transition-opacity group-hover:opacity-100 opacity-60`}
              />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
                  <ExternalLink
                    size={18}
                    className="text-zinc-600 transition-colors group-hover:text-[#14b8a6]"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}

          {other.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (featured.length + i) * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card group"
            >
              <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm text-zinc-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
