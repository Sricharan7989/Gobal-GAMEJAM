"use client";

import { Suspense, useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { KeyboardControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import ControlsHud from "@/components/hud/controls/ControlsHud";
import Discovered from "@/components/hud/Discovered";
import LabelLayer from "@/components/hud/labels/LabelLayer";
import Hints from "@/components/hud/hints/Hints";
import LoadingScreen from "@/components/hud/LoadingScreen";
import Minimap from "@/components/hud/Minimap";
import Panel from "@/components/hud/Panel";
import {
  CAMERA_FOV,
  CAMERA_OFFSET,
  MAX_PIXEL_RATIO,
  SPAWN,
  type Vec3,
} from "@/lib/world-config";
import { useIntro } from "./arrival/useIntro";
import { useThroneArrival } from "./arrival/useThroneArrival";
import { KEY_MAP } from "./controls";
import FollowCamera from "./FollowCamera";
import Island from "./Island";
import LabelProjector from "./labels/LabelProjector";
import Lights from "./Lights";
import Player from "./Player";
import SceneReady from "./SceneReady";
import Atmosphere from "./sky/Atmosphere";
import { useReleaseKeysOnBlur } from "./useReleaseKeysOnBlur";
import Wisp from "./wayfinding/Wisp";

// The condition must stay inline so the bundler drops these imports in production.
const DevScene =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./dev/DevScene"), { ssr: false })
    : null;
const DevHud =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./dev/DevHud"), { ssr: false })
    : null;
const DevPanel =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./dev/DevPanel"), { ssr: false })
    : null;

// Where the follow camera rests, so the first frame does not swoop.
const START: Vec3 = [
  SPAWN[0] + CAMERA_OFFSET[0],
  SPAWN[1] + CAMERA_OFFSET[1],
  SPAWN[2] + CAMERA_OFFSET[2],
];

export default function Experience() {
  useReleaseKeysOnBlur();
  const [isReady, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const [isLoading, setLoading] = useState(true);
  const onLoadingGone = useCallback(() => setLoading(false), []);
  useIntro(!isLoading);
  useThroneArrival();

  return (
    <div data-world className="fixed inset-0 bg-base">
      <KeyboardControls map={KEY_MAP}>
        <Canvas
          // No filmic tone mapping: it crushes the night, and the scene colour
          // pickers should mean what they show.
          flat
          // The default soft shadow type is deprecated in current three.
          shadows="percentage"
          dpr={[1, MAX_PIXEL_RATIO]}
          camera={{ fov: CAMERA_FOV, position: START }}
          // Focusable, so a closing panel can hand focus back to the game.
          onCreated={({ gl }) => {
            // The platform tiles are trimmed to its outline.
            gl.localClippingEnabled = true;
            gl.domElement.tabIndex = -1;
            gl.domElement.classList.add("outline-none");
          }}
        >
          <Suspense>
            <Lights />
            <Island />
            {/* Order matters: the camera reads the position set this frame. */}
            <Player />
            <Wisp />
            <FollowCamera />
            <LabelProjector />
            {/* After the camera, which the sky follows. */}
            <Atmosphere />
            {DevScene && <DevScene />}
            <SceneReady onReady={onReady} />
          </Suspense>
        </Canvas>
      </KeyboardControls>
      {isReady && (
        <>
          <LabelLayer />
          <Hints />
          <Discovered />
          <Minimap />
          <Panel />
        </>
      )}
      {/* Plain DOM: drei's Html errors when it unmounts as a Suspense fallback. */}
      {isLoading && <LoadingScreen ready={isReady} onGone={onLoadingGone} />}
      {!isLoading && <ControlsHud />}
      {DevHud && <DevHud />}
      {DevPanel && <DevPanel />}
    </div>
  );
}
