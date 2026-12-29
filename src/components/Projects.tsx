"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { projectItems } from "@/data";
import { fadeUp, staggerItem } from "@/lib/animation";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 sm:gap-6">
            <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white">
              Projects
            </h2>
            <div className="h-px bg-white flex-1" />
          </div>

          <p className="font-nunito text-sm sm:text-base text-[#9a9a9a] mt-4 max-w-2xl leading-relaxed">
            Selected personal builds from my GitHub spanning fintech billing
            ledgers, GraphQL tooling, real-time multiplayer systems, workflow
            automation, and AI data pipelines.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectItems.map((project, index) => (
            <motion.article
              key={project.slug}
              variants={staggerItem}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: (index % 2) * 0.08 }}
              className="group bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-[#9DFFB8]/40"
            >
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#222] bg-[#131313]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex gap-1.5 shrink-0">
                    {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
                      <span
                        key={color}
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#666] truncate">
                    ~/{project.slug}
                  </span>
                </div>

                {project.liveUrl && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9DFFB8] bg-[#9DFFB8]/10 border border-[#9DFFB8]/25 px-2 py-0.5 rounded-full shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                    Live
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9DFFB8]/80 mb-2">
                  {project.category}
                </p>

                <h3 className="font-mono text-xl sm:text-2xl font-medium text-white group-hover:text-[#9DFFB8] transition-colors">
                  {project.title}
                </h3>

                <p className="font-nunito text-sm text-[#b5b5b5] leading-relaxed mt-3">
                  {project.description}
                </p>

                {/* Engineering Highlights */}
                <ul className="mt-4 space-y-2.5">
                  {project.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9a9a9a] leading-relaxed"
                    >
                      <span className="text-green-400 mt-[2px] shrink-0">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-auto pt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-[#d4d4d4] bg-[#0f0f0f] border border-[#262626] px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 py-4 border-t border-[#222] bg-[#131313]/60 flex items-center justify-between gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono inline-flex items-center gap-2 text-sm text-[#e0e0e0] hover:text-[#9DFFB8] transition-colors"
                >
                  <FiGithub size={16} />
                  Source Code
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono inline-flex items-center gap-1 text-sm text-[#9DFFB8] hover:opacity-80 transition-opacity"
                  >
                    Live Demo
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-10 flex justify-center sm:justify-start"
        >
          <a
            href="https://github.com/Ruthiejayjay?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono inline-flex items-center gap-2 px-5 py-2.5 text-sm text-white border border-[#2a2a2a] rounded-xl hover:border-[#9DFFB8] hover:text-[#9DFFB8] transition-colors"
          >
            <FiGithub size={16} />
            View more on GitHub
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
