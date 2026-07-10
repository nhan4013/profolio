"use client";

import { motion } from "framer-motion";
import { profile, socials } from "@/data/portfolio";
import TypeWriter from "./TypeWriter";

const ROLES = [
  "Full-Stack Engineer",
  "API & Microservice Builder",
  "AWS Solutions Architect",
  "Python · Java · React dev",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 mx-auto flex min-h-[92vh] max-w-5xl flex-col justify-center px-5 py-16 sm:px-8 [.screen-scroll_&]:min-h-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="term-border crt-flicker rounded-md bg-term-panel/60 p-5 sm:p-8"
      >
        {/* Fake window title bar */}
        <div className="mb-5 flex items-center gap-2 border-b border-term-green/20 pb-3">
          <span className="h-3 w-3 rounded-full bg-term-red/80" />
          <span className="h-3 w-3 rounded-full bg-term-amber/80" />
          <span className="h-3 w-3 rounded-full bg-term-green/80" />
          <span className="ml-3 text-lg text-term-muted">
            {profile.handle}@dev: ~/portfolio — bash — 80x24
          </span>
        </div>

        <p className="text-lg text-term-muted sm:text-xl">
          <span className="text-term-greenDim">$</span> whoami
        </p>

        <h1 className="mt-2 font-pixel text-xl leading-relaxed text-term-green text-glow-strong sm:text-3xl md:text-4xl">
          {profile.name}
        </h1>

        <p className="mt-4 text-2xl text-term-text sm:text-3xl">
          <span className="text-term-greenDim">&gt;</span>{" "}
          <TypeWriter words={ROLES} className="text-term-greenBright text-glow" />
        </p>

        <p className="mt-5 max-w-2xl text-xl text-term-text/90 sm:text-2xl">
          {profile.tagline}
        </p>

        <p className="mt-2 text-lg text-term-amber">
          <span className="text-term-muted">status:</span> {profile.status}
        </p>

        <div className="mt-4 text-lg text-term-muted">
          <span className="text-term-greenDim">location:</span>{" "}
          {profile.location}
        </div>

        {/* CTAs */}
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="term-border rounded bg-term-green/10 px-4 py-2 text-xl text-term-green transition-all hover:bg-term-green/20 hover:text-glow"
          >
            [ view projects ]
          </a>
          <a
            href="#contact"
            className="term-border rounded px-4 py-2 text-xl text-term-text transition-all hover:bg-term-green/10 hover:text-term-green"
          >
            [ contact me ]
          </a>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="term-border rounded px-4 py-2 text-xl text-term-text transition-all hover:bg-term-green/10 hover:text-term-green"
            >
              {s.label.toLowerCase()}
            </a>
          ))}
        </div>
      </motion.div>

      <div className="mt-10 animate-pulseGlow text-center text-lg text-term-muted">
        scroll down <span className="animate-blink">▼</span>
      </div>
    </section>
  );
}
