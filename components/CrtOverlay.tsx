"use client";

import { motion } from "framer-motion";

/**
 * Fixed, pointer-events-none overlay that gives the whole page its CRT look:
 * static scanlines, a slow sweeping beam, and a vignette.
 */
export default function CrtOverlay() {
  return (
    <>
      <div className="crt-scanlines" aria-hidden />
      <motion.div
        className="crt-beam"
        aria-hidden
        initial={{ top: "-15%" }}
        animate={{ top: "115%" }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />
      <div className="crt-vignette" aria-hidden />
    </>
  );
}
