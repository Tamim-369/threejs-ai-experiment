import React, { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { useAppContext } from "../context/AppContext";

export const Blacki = ({ action: actionName, seconds }) => {
  const model = useGLTF("/models/blacki-optimized.glb");
  const ref = useRef();
  const { actions, names, mixer } = useAnimations(model.animations, ref);
  const { setAllAnimations } = useAppContext();
  useEffect(() => {
    if (names.length > 0) {
      setAllAnimations(names);
    }
  }, [names, setAllAnimations]);
  const playIdle = () => {
    const idle = actions["Standing Idle_7"];
    if (!idle) return;
    idle.reset().fadeIn(0.3).play();
    idle.loop = 2201; // THREE.LoopRepeat — keeps looping forever
  };

  const playUntil = (name, seconds) => {
    const action = actions[name];
    if (!action) return;

    mixer.stopAllAction();
    action.reset().play();

    const duration = seconds ?? action.getClip().duration;

    setTimeout(
      () => {
        action.fadeOut(0.3);
        playIdle(); // ✅ Start idle 1 second before animation ends
      },
      (duration - 1) * 1000,
    );
  };
  useEffect(() => {
    if (!actions || names.length === 0) return;

    if (!actionName) {
      playIdle();
    } else {
      playUntil(actionName, seconds);
    }
  }, [actions, names, actionName, seconds]);

  useEffect(() => {
    if (!ref.current) return;

    const bbox = new Box3();
    model.scene.traverse((child) => {
      if (child.isMesh && child.geometry) {
        child.geometry.computeBoundingBox();
        const geomBox = child.geometry.boundingBox.clone();
        geomBox.applyMatrix4(child.matrixWorld);
        bbox.union(geomBox);
      }
    });

    const size = new Vector3();
    const center = new Vector3();
    bbox.getSize(size);
    bbox.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 1 / maxDim;

    ref.current.scale.setScalar(scale);
    ref.current.position.set(
      -center.x * scale,
      -center.y * scale - 50,
      -center.z * scale,
    );
  }, [model]);
  useEffect(() => {
    if (!actions || names.length === 0) return;
    actions["Standing Idle_7"]?.reset().fadeIn(0).play();
  }, [actions]);
  return <primitive ref={ref} object={model.scene} />;
};
