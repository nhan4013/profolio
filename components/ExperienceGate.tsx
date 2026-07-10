"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Site2D from "@/components/Site2D";
import AudioManager from "@/components/AudioManager";
import Overlay3D from "@/components/three/Overlay3D";
import ErrorBoundary from "@/components/ErrorBoundary";

// The 3D scene is heavy + browser-only, so load it lazily with no SSR.
const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

type Mode = "2d" | "3d";

export default function ExperienceGate() {
  // 3D is the primary experience. The 2D site is only a lite fallback.
  const [mode, setMode] = useState<Mode>("3d");
  const [forced, setForced] = useState<Mode | null>(null);

  useEffect(() => {
    if (forced) {
      setMode(forced);
      return;
    }

    const wantsLiteMode = new URLSearchParams(window.location.search).has(
      "lite"
    );
    const webgl = supportsWebGL();
    setMode(wantsLiteMode || !webgl ? "2d" : "3d");
  }, [forced]);

  if (mode === "3d") {
    return (
      <div className="fixed inset-0 h-[100dvh] w-screen">
        <ErrorBoundary fallback={<Site2D />} onError={() => setForced("2d")}>
          <Scene />
          <Overlay3D />
          <AudioManager />
        </ErrorBoundary>
      </div>
    );
  }

  return <Site2D />;
}
