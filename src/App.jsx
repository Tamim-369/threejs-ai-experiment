import React, { useEffect, useRef } from "react";
import "./App.css";
import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  useAnimations,
} from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { Blacki } from "./components/Blacki";
import { OrbitalControls } from "./components/OrbitalControls";
import { blacki_animations } from "./data/model";
import { useAppContext } from "./context/AppContext";
const App = () => {
  const { setAction, setDuration, action, duration, allAnimations } =
    useAppContext();
  return (
    <>
      <Canvas
        camera={{ position: [0, 0, 200], fov: 40 }}
        dpr={[1, 2]}
        gl={{ powerPreference: "high-performance" }}
        style={{ width: "100vw", height: "100vh" }}
      >
        <Blacki action={action} duration={duration} />
        <Environment preset="sunset" />
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={3} />
        <directionalLight position={[-5, 5, -5]} intensity={1.5} />
        <OrbitalControls />
      </Canvas>
      <div className="absolute flex flex-col top-10 gap-1 px-1">
        {allAnimations.map((anim) => (
          <button
            onClick={() => {
              setAction(anim);
            }}
            key={anim}
            className="py-2 px-4  bottom-4 left-4  rounded-lg bg-white border-white/50 text-black font-bold border-2 transition font-mono cursor-pointer"
          >
            {anim.replaceAll("_", " ")}
          </button>
        ))}
      </div>
    </>
  );
};

useGLTF.preload("/models/blacki-optimized.glb");

export default App;
