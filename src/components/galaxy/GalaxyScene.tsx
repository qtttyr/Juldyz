// src/components/galaxy/GalaxyScene.tsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Star from "./Stars/Star";
import InstancedStars from "./InstancedStars";
import SpaceDust from "./SpaceDust";
import Comets from "./Comets";

const GalaxyScene: React.FC = () => {
  // positions for a few hero stars (3 focal points)
  const heroPositions: [number, number, number][] = [
    [1.2, 0.4, -0.2],
    [-1.6, -0.3, 0.6],
    [0.3, 0.8, 1.0],
  ];

  return (
    <div className="w-full h-screen fixed inset-0 bg-black">
      <Canvas camera={{ position: [0, 2.5, 8], fov: 55 }}>
        {/* background */}
        <color attach="background" args={["#000010"]} />

        {/* lights */}
        <ambientLight intensity={0.3} />
        <pointLight position={[8, 10, 6]} intensity={0.8} />

        {/* hero stars (big, organic) */}
        {heroPositions.map((pos, i) => (
          <Star
            key={i}
            scale={0.7 + i * 0.08}
            color={["#FFD966", "#FF7FC2", "#A1E3F9"][i % 3]}
            position={pos}
            rotation={[0.2 * i, 0.4 * i, 0.1 * i]}
          />
        ))}

        {/* instanced stars (cheap) */}
        <InstancedStars count={5} />

        {/* background tiny stars */}
        <Stars radius={60} depth={40} count={800} factor={3} saturation={0} fade speed={0.3} />

        {/* space dust */}
        <SpaceDust count={150} />

        {/* comets */}
        <Comets />

        {/* bloom for soft glow (optimized for perf) */}
        <EffectComposer>
          <Bloom intensity={0.6} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
        </EffectComposer>

        <OrbitControls enableDamping />
      </Canvas>
    </div>
  );
};

export default GalaxyScene;
