"use client";

import { useEffect, useRef, type WheelEvent as ReactWheelEvent } from "react";
import { Html, RoundedBox } from "@react-three/drei";
import { useExperience } from "@/lib/store";
import ClassicDesktopContent from "@/components/ClassicDesktopContent";
import IdleScreen from "@/components/IdleScreen";

// Screen size in world units (4:3). DOM is authored at SCREEN_PX.
// drei's <Html transform> maps DOM px -> world units with a fixed /40 factor
// (see getObjectCSSMatrix in drei), so: worldSize = (px / 40) * scale.
// Therefore scale = 40 * worldSize / px to make the DOM exactly fill the screen.
const SCREEN_W = 3.62;
const SCREEN_H = 2.72;
const SCREEN_PX_W = 960;
const SCREEN_PX_H = 720;
const DOM_SCALE = (40 * SCREEN_W) / SCREEN_PX_W;
const SCREEN_Y = 0.12;

const plastic = { color: "#c8c7bc", roughness: 0.68, metalness: 0.04 };

export default function CrtMonitor() {
  const { entered, enter } = useExperience();
  const screenRef = useRef<HTMLDivElement>(null);

  const scrollFromWheel = (event: WheelEvent | ReactWheelEvent) => {
    const screen = screenRef.current;
    if (!screen) return;

    const target = event.target as HTMLElement | null;
    if (target?.closest("textarea, select, input")) return;

    event.preventDefault();
    event.stopPropagation();

    const multiplier = "deltaMode" in event && event.deltaMode === 1 ? 40 : 1;
    const scrollTarget =
      target?.closest<HTMLElement>(".classic-main") ??
      target?.closest<HTMLElement>(".screen-scroll") ??
      screen;
    scrollTarget.scrollTop += event.deltaY * multiplier;
  };

  useEffect(() => {
    if (!entered) return;

    const screen = screenRef.current;
    if (!screen) return;

    const scrollHashIntoView = () => {
      const id = window.location.hash.slice(1);
      const target = id ? screen.querySelector<HTMLElement>(`#${id}`) : null;
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("textarea, select, input")) return;

      const page = screen.clientHeight * 0.85;
      const keyScroll: Record<string, number> = {
        ArrowDown: 80,
        ArrowUp: -80,
        PageDown: page,
        PageUp: -page,
        " ": event.shiftKey ? -page : page,
      };

      if (event.key === "Home") {
        event.preventDefault();
        screen.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (event.key === "End") {
        event.preventDefault();
        screen.scrollTo({ top: screen.scrollHeight, behavior: "smooth" });
        return;
      }

      const amount = keyScroll[event.key];
      if (amount !== undefined) {
        event.preventDefault();
        screen.scrollBy({ top: amount, behavior: "smooth" });
      }
    };

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      );
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const id = anchor.hash.slice(1);
      const target = id ? screen.querySelector<HTMLElement>(`#${id}`) : null;
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", anchor.hash);
    };

    const hashTimer = window.setTimeout(scrollHashIntoView, 700);

    // Capture wheel at the window level because CSS3D-transformed Html over a
    // canvas does not consistently receive native wheel events in every browser.
    screen.focus({ preventScroll: true });

    window.addEventListener("wheel", scrollFromWheel, {
      passive: false,
      capture: true,
    });
    document.addEventListener("wheel", scrollFromWheel, {
      passive: false,
      capture: true,
    });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", scrollHashIntoView);
    screen.addEventListener("click", onClick);

    return () => {
      window.clearTimeout(hashTimer);
      window.removeEventListener("wheel", scrollFromWheel, { capture: true });
      document.removeEventListener("wheel", scrollFromWheel, { capture: true });
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", scrollHashIntoView);
      screen.removeEventListener("click", onClick);
    };
  }, [entered]);

  return (
    <group>
      {/* Rear hump / off-white CRT chassis */}
      <RoundedBox
        args={[4.55, 3.48, 1.65]}
        radius={0.2}
        smoothness={4}
        position={[0, -0.06, -0.98]}
      >
        <meshStandardMaterial {...plastic} />
      </RoundedBox>

      {/* Thick front CRT bezel */}
      <RoundedBox
        args={[4.82, 3.72, 0.55]}
        radius={0.16}
        smoothness={4}
        position={[0, -0.05, 0]}
      >
        <meshStandardMaterial color="#d2d0c6" roughness={0.62} metalness={0.05} />
      </RoundedBox>

      {/* Dark recessed glass well inside the white bezel */}
      <mesh position={[0, SCREEN_Y, 0.286]}>
        <planeGeometry args={[SCREEN_W + 0.16, SCREEN_H + 0.14]} />
        <meshStandardMaterial
          color="#26322f"
          roughness={0.82}
          metalness={0.08}
        />
      </mesh>

      {/* Emissive screen backing (gives bloom a green halo around the DOM) */}
      <mesh position={[0, SCREEN_Y, 0.305]}>
        <planeGeometry args={[SCREEN_W + 0.06, SCREEN_H + 0.06]} />
        <meshStandardMaterial
          color="#101715"
          emissive="#6f9488"
          emissiveIntensity={entered ? 0.08 : 0.05}
          toneMapped={false}
        />
      </mesh>

      {/* Portfolio OS mapped onto the glass, like Henry Heffernan's monitor UI. */}
      <Html
        transform
        position={[0, SCREEN_Y, 0.322]}
        scale={DOM_SCALE}
        zIndexRange={[10, 0]}
        style={{
          width: `${SCREEN_PX_W}px`,
          height: `${SCREEN_PX_H}px`,
          overflow: "hidden",
          background: "#0a0e0a",
          borderRadius: "2px",
          boxShadow: "inset 0 0 70px rgba(0,0,0,0.82)",
          pointerEvents: "auto",
        }}
      >
        {entered ? (
          <div
            ref={screenRef}
            tabIndex={0}
            onWheelCapture={scrollFromWheel}
            className="screen-scroll relative h-full w-full overflow-y-auto overflow-x-hidden"
            style={{
              overscrollBehavior: "contain",
              pointerEvents: "auto",
              touchAction: "pan-y",
            }}
          >
            <ClassicDesktopContent />
            <div className="screen-fx" aria-hidden />
          </div>
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              document.body.style.cursor = "default";
              enter();
            }}
            className="h-full w-full"
            style={{ cursor: "var(--classic-hand-cursor)" }}
          >
            <IdleScreen />
          </div>
        )}
      </Html>

      {/* Power LED */}
      <mesh position={[-0.45, -1.55, 0.315]}>
        <circleGeometry args={[0.035, 18]} />
        <meshStandardMaterial
          color="#72b9d6"
          emissive="#72b9d6"
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>

      {/* Classic CRT control buttons across the thick lower bezel */}
      {[-0.25, -0.08, 0.09, 0.26, 0.43].map((x) => (
        <mesh key={x} position={[x, -1.55, 0.318]}>
          <circleGeometry args={[0.032, 18]} />
          <meshStandardMaterial color="#bbbcb5" roughness={0.55} metalness={0.08} />
        </mesh>
      ))}

      {/* Round power button on the right lower bezel */}
      <mesh position={[1.68, -1.55, 0.32]}>
        <circleGeometry args={[0.07, 24]} />
        <meshStandardMaterial color="#c9c8bf" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Stand neck */}
      <mesh position={[0, -2.0, -0.55]}>
        <boxGeometry args={[0.8, 0.42, 0.62]} />
        <meshStandardMaterial {...plastic} />
      </mesh>

      {/* Base */}
      <RoundedBox
        args={[2.0, 0.16, 1.25]}
        radius={0.06}
        smoothness={3}
        position={[0, -2.28, -0.45]}
      >
        <meshStandardMaterial {...plastic} />
      </RoundedBox>

      {/* Invisible click target over the whole monitor front to "enter".
          Covers bezel + screen so clicking anywhere on the monitor boots in. */}
      {!entered && (
        <mesh
          position={[0, -0.05, 0.45]}
          onClick={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "default";
            enter();
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "default";
            enter();
          }}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "default")}
        >
          <planeGeometry args={[4.9, 3.8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}
