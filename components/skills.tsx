"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { skillsData } from "@/lib/data";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index, /*böylece her element ardı ardına gelir*/
    },
  }),
};

const hoverStyles = {
  scale: 1.1,
  
};

export default function Skills() {
  const {ref} = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[53rem] scroll-mt-28 text-center sm:mb-40"
    >
      <SectionHeading>My skills</SectionHeading>
      <div className="flex flex-wrap justify-center gap-4 text-lg text-gray-800 ">
        {skillsData.map((skill, index) => (
          <React.Fragment key={skill.id}>
          <div className="group relative flex cursor-pointer">
          <motion.div
            className="group bg-white borderBlack flex flex-col items-center justify-center rounded-xl w-[7rem] h-[7rem] dark:bg-slate-600 transition duration-300 ease-in-out transform hover:grayscale"
            key={skill.id}
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate" /*view olduğunda*/
            viewport={{ /*sadece bir kere */
              once: true,
            }}
            custom={index}
            whileHover={hoverStyles}
          >
              {React.cloneElement(skill.icon, {
               style: { fontSize: '3rem' },})}
              <span className="text-sm mt-1 text-gray-500 dark:text-slate-100">{skill.title}</span>
          </motion.div>

          </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}