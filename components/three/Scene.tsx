"use client";

import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useExperience } from "@/lib/store";
import CrtMonitor from "./CrtMonitor";
import CameraRig from "./CameraRig";
import Effects from "./Effects";

function MarkLoaded() {
  const setLoaded = useExperience((s) => s.setLoaded);
  useEffect(() => {
    setLoaded(true);
    return () => setLoaded(false);
  }, [setLoaded]);
  return null;
}

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 42, position: [1.6, 0.7, 5.3], near: 0.1, far: 100 }}
    >
      <color attach="background" args={["#04060a"]} />
      <fog attach="fog" args={["#04060a", 16, 40]} />

      {/* Lighting — bright enough that the CRT chassis reads as a real object */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 6]} intensity={2.4} />
      <directionalLight position={[-5, 2, 4]} intensity={0.8} color="#8fb7ff" />
      {/* Rim light behind the monitor to outline its edges */}
      <pointLight position={[0, 2.5, -3]} intensity={2.5} color="#bfe9d2" />
      {/* Green spill from the screen */}
      <pointLight
        position={[0, 0, 1.8]}
        intensity={2.2}
        distance={10}
        color="#00ff9c"
      />

      <Suspense fallback={null}>
        <CrtMonitor />
        {/* Desk / floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.38, 0]}>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#070b09" roughness={0.9} metalness={0} />
        </mesh>
        <MarkLoaded />
      </Suspense>

      <CameraRig />
      <Effects />
    </Canvas>
  );
}
