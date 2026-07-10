"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import Section from "./Section";

// Segmented "LED block" texture so the solid fill still reads as a retro meter.
const BLOCK_TEXTURE =
  "repeating-linear-gradient(90deg, currentColor 0 10px, rgba(0,0,0,0.55) 10px 12px)";

export default function Skills() {
  return (
    <Section id="skills" command="ls -la ~/skills">
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.category}
            className="term-border rounded-md bg-term-panel/40 p-5 sm:p-6"
          >
            <h3 className="mb-4 text-xl text-term-green text-glow">
              <span className="text-term-greenFaint">drwxr-xr-x </span>
              {group.category}/
            </h3>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-term-text">{item.name}</span>
                    <span className="text-term-muted">{item.level}%</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 font-mono text-lg">
                    <span className="text-term-greenFaint">[</span>
                    {/* Track fills the available width; fill width == level% */}
                    <span
                      role="progressbar"
                      aria-label={`${item.name} proficiency`}
                      aria-valuenow={item.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="relative h-3.5 flex-1 overflow-hidden rounded-[1px] bg-term-greenFaint/20"
                    >
                      <motion.span
                        className="absolute inset-y-0 left-0 block rounded-[1px] text-term-green shadow-glow"
                        style={{ backgroundImage: BLOCK_TEXTURE }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </span>
                    <span className="text-term-greenFaint">]</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
