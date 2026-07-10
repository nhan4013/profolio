"use client";

import { useEffect, useRef } from "react";
import { useExperience } from "@/lib/store";

/**
 * Lightweight audio:
 *  - a soft "power-on" blip when entering the screen
 *  - the provided MP3 click for buttons, links, and desktop shortcuts
 * The AudioContext is only created after a user gesture (toggling sound
 * or entering), so browsers never block it.
 */
export default function AudioManager() {
  const muted = useExperience((s) => s.muted);
  const entered = useExperience((s) => s.entered);

  const ctxRef = useRef<AudioContext | null>(null);
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);
  const prevEntered = useRef(entered);

  const ensureCtx = () => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      ctxRef.current = new Ctx();
    }
    return ctxRef.current;
  };

  const blip = () => {
    const ctx = ensureCtx();
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  };

  const click = () => {
    if (muted || !clickAudioRef.current) return;

    const audio = clickAudioRef.current.cloneNode(true) as HTMLAudioElement;
    audio.volume = 0.9;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  // Keep the AudioContext warm after the user enables sound; no ambient hum.
  useEffect(() => {
    if (!clickAudioRef.current) {
      clickAudioRef.current = new Audio(
        "/audio/dragon-studio-mouse-click-405462.mp3"
      );
      clickAudioRef.current.preload = "auto";
      clickAudioRef.current.volume = 0.9;
    }

    if (!muted) {
      const c = ensureCtx();
      c?.resume();
      clickAudioRef.current.load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  // Blip on entering.
  useEffect(() => {
    if (entered && !prevEntered.current) blip();
    prevEntered.current = entered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entered]);

  // Click sound for real interactive UI only.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], summary, select, input[type="button"], input[type="submit"], input[type="reset"]'
      );

      if (!interactive) return;
      click();
    };

    window.addEventListener("pointerdown", onPointerDown, { capture: true });
    return () =>
      window.removeEventListener("pointerdown", onPointerDown, {
        capture: true,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  useEffect(() => {
    return () => {
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  return null;
}
