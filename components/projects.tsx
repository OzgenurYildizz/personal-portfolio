"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.3);

  return (
    <section
      id="projects"
      ref={ref}
      className="mb-28 max-w-[53rem] scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>My projects</SectionHeading>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project, index) => (
          <motion.article
            key={project.title}
            className="flex flex-col rounded-xl borderBlack bg-white p-6 text-left dark:bg-white/10"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * index }}
          >
            <h3 className="text-xl font-semibold text-indigo-700 dark:text-indigo-200">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 text-gray-700 leading-relaxed dark:text-white/75">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-violet-100 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-indigo-700 dark:bg-white/10 dark:text-slate-100"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-4 text-sm font-medium">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-indigo-600 transition"
                >
                  <FaGithub /> Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-indigo-600 transition"
                >
                  <FiExternalLink /> Visit site
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
