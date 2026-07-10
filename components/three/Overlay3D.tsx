"use client";

import { useEffect } from "react";
import { useExperience } from "@/lib/store";

export default function Overlay3D() {
  const { entered, enter, exit, muted, toggleMuted } = useExperience();

  // Escape zooms back out; Enter/Space boot in from the idle screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && entered) {
        exit();
        return;
      }
      if (!entered && (e.key === "Enter" || e.key === " ")) {
        const target = e.target as HTMLElement | null;
        if (target?.closest("button, a, input, textarea, select")) return;
        e.preventDefault();
        enter();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered, enter, exit]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 select-none">
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 sm:p-6">
        <div className="pointer-events-auto">
          {entered && (
            <button
              type="button"
              onClick={exit}
              className="term-border cursor-[var(--classic-hand-cursor)] rounded bg-term-bg/70 px-3 py-1.5 text-lg text-term-green backdrop-blur transition-all hover:bg-term-green/15"
            >
              [ esc ] step back
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex gap-2">
          <button
            type="button"
            onClick={toggleMuted}
            aria-pressed={!muted}
            className="term-border cursor-[var(--classic-hand-cursor)] rounded bg-term-bg/70 px-3 py-1.5 text-lg text-term-green backdrop-blur transition-all hover:bg-term-green/15"
          >
            {muted ? "♪ sound: off" : "♫ sound: on"}
          </button>
        </div>
      </div>

      {/* Enter hint — also a real button so booting in never depends on a 3D raycast hit */}
      {!entered && (
        <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={enter}
            className="pointer-events-auto term-border cursor-[var(--classic-hand-cursor)] animate-pulseGlow rounded bg-term-bg/70 px-5 py-2 font-pixel text-xs text-term-green text-glow backdrop-blur transition-all hover:bg-term-green/15 sm:text-sm"
          >
            ▶ click to boot in
          </button>
          <p className="text-lg text-term-muted">
            or click the monitor · move your mouse to look around
          </p>
        </div>
      )}
    </div>
  );
}
