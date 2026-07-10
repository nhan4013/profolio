"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  id: string;
  command: string; // e.g. "cat about.txt"
  children: ReactNode;
};

export default function Section({ id, command, children }: Props) {
  return (
    <section
      id={id}
      className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mb-6 flex flex-wrap items-center gap-x-2 text-lg text-term-muted sm:mb-8 sm:text-xl">
          <span className="text-term-greenDim">nhan@dev</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-cyan">~/portfolio</span>
          <span className="text-term-muted">$</span>
          <span className="text-term-green text-glow">{command}</span>
        </div>
        {children}
      </motion.div>
    </section>
  );
}
