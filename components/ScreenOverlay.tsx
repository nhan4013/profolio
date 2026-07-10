"use client";

import { motion } from "framer-motion";
import CrtOverlay from "@/components/CrtOverlay";
import BootGate from "@/components/BootGate";
import ScreenContent from "@/components/ScreenContent";

/**
 * Fullscreen, natively-scrollable CRT "screen" shown after booting into the
 * monitor. This is the real, interactive portfolio — reliable scrolling and
 * crisp text, unlike DOM mapped onto a 3D plane.
 */
export default function ScreenOverlay() {
  return (
    <motion.div
      className="fixed inset-0 z-30 bg-term-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: 0.4 }}
    >
      <div className="screen-scroll relative h-full w-full overflow-y-auto overflow-x-hidden">
        <CrtOverlay />
        <BootGate storageKey="booted-3d">
          <ScreenContent />
        </BootGate>
      </div>
    </motion.div>
  );
}
