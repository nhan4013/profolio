"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" command="cat ~/experience/*.log">
      <ol className="relative space-y-6 border-l-2 border-term-green/30 pl-5 sm:pl-6">
        {experience.map((job, i) => (
          <motion.li
            key={job.role + job.period}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="term-border relative rounded-md bg-term-panel/40 p-5 sm:p-6"
          >
            {/* Timeline node */}
            <span
              aria-hidden
              className="absolute -left-[calc(1.25rem+7px)] top-7 h-3 w-3 rounded-full bg-term-green shadow-glow sm:-left-[calc(1.5rem+7px)]"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-2xl text-term-green text-glow">{job.role}</h3>
              <span className="text-lg text-term-amber">{job.period}</span>
            </div>
            <p className="mt-1 text-lg text-term-muted">
              <span className="text-term-greenDim">@ </span>
              {job.company}
            </p>
            <ul className="mt-3 space-y-1.5 text-lg text-term-text/85 sm:text-xl">
              {job.points.map((p, idx) => (
                <li key={idx}>
                  <span className="text-term-greenDim">▹ </span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
