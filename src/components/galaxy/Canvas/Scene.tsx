// src/components/galaxy/Canvas/Scene.tsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, PerspectiveCamera } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette, ToneMapping } from "@react-three/postprocessing";
import Star from "../Stars/Star";
import InstancedStars from "../InstancedStars";
import SpaceDust from "../SpaceDust";
import Comets from "../Comets";

const GalaxyScene: React.FC = () => {
  // positions for a few hero stars (3 focal points)
  const heroPositions: [number, number, number][] = [
    [0, 0, 0], // The main star at the center
    [4, 2, -5],
    [-5, -1, -3],
  ];

  return (
    <div className="w-full h-screen fixed inset-0 bg-black">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={55} />
        
        {/* background */}
        <color attach="background" args={["#000005"]} />

        {/* lights */}
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />

        {/* hero stars (big, organic) */}
        {heroPositions.map((pos, i) => (
          <Star
            key={i}
            scale={i === 0 ? 1.5 : 0.6}
            color={["#FFD966", "#A1E3F9", "#FF7FC2"][i % 3]}
            intensity={i === 0 ? 2.5 : 1.2}
            position={pos}
            pulseSpeed={0.5 + i * 0.1}
          />
        ))}

        {/* instanced stars (cheap) */}
        <InstancedStars count={100} />

        {/* background tiny stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {/* space dust and cosmic effects */}
        <SpaceDust count={200} />
        <Comets />

        {/* Advanced post-processing for "premium" look */}
        <EffectComposer disableNormalPass>
          <Bloom 
            intensity={1.5} 
            luminanceThreshold={0.1} 
            luminanceSmoothing={0.9} 
            mipmapBlur
          />
          <Noise opacity={0.05} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
          <ToneMapping />
        </EffectComposer>

        <OrbitControls 
          enableDamping 
          dampingFactor={0.05} 
          rotateSpeed={0.5}
          maxDistance={20}
          minDistance={3}
        />
      </Canvas>
    </div>
  );
};

export default GalaxyScene;
