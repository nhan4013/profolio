"use client";

import { useEffect, useState, type ReactNode } from "react";
import BootSequence from "@/components/BootSequence";

type Props = {
  children: ReactNode;
  /** Unique key so the 3D screen and 2D fallback don't share boot state. */
  storageKey?: string;
  /** When true, run the boot animation even if seen this session. */
  force?: boolean;
};

/** Shows the boot sequence once, then reveals children with a fade. */
export default function BootGate({
  children,
  storageKey = "booted",
  force = false,
}: Props) {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!force && sessionStorage.getItem(storageKey) === "1") {
      setBooted(true);
    }
  }, [force, storageKey]);

  const handleComplete = () => {
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      /* ignore storage errors */
    }
    setBooted(true);
  };

  return (
    <>
      {!booted && <BootSequence onComplete={handleComplete} />}
      <div
        className={`transition-opacity duration-700 ${
          booted ? "opacity-100" : "opacity-0"
        }`}
      >
        {children}
      </div>
    </>
  );
}
