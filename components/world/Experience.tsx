"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { Html, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { world } from "@/lib/content";
import {
  CAMERA_FOV,
  CAMERA_OFFSET,
  CAMERA_TARGET,
  COLORS,
  FOG_FAR,
  FOG_NEAR,
} from "@/lib/world-config";
import Island from "./Island";
import Lights from "./Lights";

// The condition must stay inline so the bundler drops these imports in production.
const DevScene =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./dev/DevScene"), { ssr: false })
    : null;
const DevHud =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./dev/DevHud"), { ssr: false })
    : null;

const loading = (
  <Html center>
    <p role="status" className="font-mono text-sm whitespace-nowrap text-lo">
      {world.loading}
    </p>
  </Html>
);

export default function Experience() {
  return (
    <div data-world className="fixed inset-0 bg-base">
      <Canvas
        // The default soft shadow type is deprecated in current three.
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ fov: CAMERA_FOV, position: CAMERA_OFFSET }}
      >
        <color attach="background" args={[COLORS.base]} />
        <fog attach="fog" args={[COLORS.base, FOG_NEAR, FOG_FAR]} />
        <Suspense fallback={loading}>
          <Lights />
          <Island />
          {DevScene && <DevScene />}
        </Suspense>
        {/* TEMPORARY, for inspecting the layout. Remove before the final build. */}
        <OrbitControls
          makeDefault
          target={CAMERA_TARGET}
          minDistance={8}
          maxDistance={38}
          maxPolarAngle={Math.PI / 2.1}
        />
      </Canvas>
      {DevHud && <DevHud />}
    </div>
  );
}
