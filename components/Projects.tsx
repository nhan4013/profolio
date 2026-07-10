"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" command="git log --oneline ~/projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group term-border relative flex flex-col rounded-md bg-term-panel/40 p-5 transition-all hover:bg-term-green/5 sm:p-6"
          >
            {p.highlight && (
              <span className="absolute right-4 top-4 text-sm text-term-amber">
                ★ featured
              </span>
            )}
            <h3 className="pr-16 text-2xl text-term-green text-glow">
              <span className="text-term-greenFaint">$ </span>
              {p.name}
            </h3>
            <p className="mt-3 flex-1 text-lg text-term-text/85 sm:text-xl">
              {p.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-term-green/30 bg-term-green/5 px-2 py-0.5 text-base text-term-greenBright"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-4 text-lg">
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link"
                >
                  [ source ]
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link"
                >
                  [ live demo ]
                </a>
              )}
              {!p.repo && !p.demo && (
                <span className="text-term-muted">[ private / NDA ]</span>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <p className="mt-6 text-lg text-term-muted">
        <span className="text-term-greenDim">$</span> see more at{" "}
        <a
          href="https://github.com/nhan4013"
          target="_blank"
          rel="noopener noreferrer"
          className="term-link"
        >
          github.com/nhan4013
        </a>
      </p>
    </Section>
  );
}
