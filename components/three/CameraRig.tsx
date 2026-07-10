"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/lib/store";

// Camera keyframes (position + look-at target) for the two states.
const IDLE = {
  pos: new THREE.Vector3(1.6, 0.7, 5.3),
  target: new THREE.Vector3(0, 0, 0),
};
const ENTERED = {
  pos: new THREE.Vector3(0, 0.02, 5.25),
  target: new THREE.Vector3(0, 0.02, 0),
};

export default function CameraRig() {
  const entered = useExperience((s) => s.entered);
  const currentTarget = useRef(IDLE.target.clone());
  const desired = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const key = entered ? ENTERED : IDLE;
    const k = 1 - Math.pow(0.001, delta); // frame-rate independent lerp

    // Subtle mouse parallax only while idle.
    const parallaxX = entered ? 0 : state.pointer.x * 0.5;
    const parallaxY = entered ? 0 : state.pointer.y * 0.3;
    desired.current.copy(key.pos);
    desired.current.x += parallaxX;
    desired.current.y += parallaxY;

    state.camera.position.lerp(desired.current, k);
    currentTarget.current.lerp(key.target, k);
    state.camera.lookAt(currentTarget.current);
  });

  return null;
}
