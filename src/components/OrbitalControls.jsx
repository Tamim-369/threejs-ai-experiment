import React, { useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  useAnimations,
} from "@react-three/drei";
import { Box3, Vector3 } from "three";

export const OrbitalControls = () => {
  const { camera } = useThree();
  return (
    <OrbitControls
      onChange={() => {
        console.log("[Camera] position:", {
          x: camera.position.x.toFixed(3),
          y: camera.position.y.toFixed(3),
          z: camera.position.z.toFixed(3),
        });
      }}
    />
  );
};
