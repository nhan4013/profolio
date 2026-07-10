"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

const LINES = [
  "PHOSPHOR BIOS v3.14 — (c) 1986 NHAN SYSTEMS",
  "",
  "Detecting hardware ......................... OK",
  "Memory test 65536K ......................... OK",
  "Initializing display adapter [CRT-9000] .... OK",
  "Mounting /dev/portfolio .................... OK",
  "Loading kernel modules:",
  "  > react.ko ............................... OK",
  "  > nextjs.ko .............................. OK",
  "  > coffee.ko .............................. OK",
  "",
  `Booting profile: ${profile.handle}@dev`,
  "Establishing secure uplink ................. OK",
  "",
  "> RUN portfolio.exe",
];

type Props = { onComplete: () => void };

export default function BootSequence({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const done_ref = useRef(false);

  const finish = () => {
    if (done_ref.current) return;
    done_ref.current = true;
    setDone(true);
    setTimeout(onComplete, 550);
  };

  useEffect(() => {
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const pushNext = () => {
      if (i >= LINES.length) {
        timers.push(setTimeout(finish, 500));
        return;
      }
      const line = LINES[i];
      i += 1;
      setVisibleLines((prev) => [...prev, line]);
      // Vary the cadence so it feels like a real boot log.
      const delay = line === "" ? 90 : line.startsWith("  >") ? 140 : 210;
      timers.push(setTimeout(pushNext, delay));
    };

    timers.push(setTimeout(pushNext, 250));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      type="button"
      onClick={finish}
      aria-label="Skip intro"
      className={`fixed inset-0 z-[100] flex items-start justify-start bg-term-bg p-5 text-left font-mono text-lg leading-relaxed text-term-green transition-opacity duration-500 sm:p-10 sm:text-2xl ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="crt-flicker w-full max-w-3xl">
        {visibleLines.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap text-glow">
            {line || "\u00A0"}
          </div>
        ))}
        <span className="cursor-block" aria-hidden />
        <div className="mt-8 text-sm text-term-muted sm:text-lg">
          [ press any key / tap to skip ]
        </div>
      </div>
    </button>
  );
}
