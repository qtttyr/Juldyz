// src/components/galaxy/Stars/Star.tsx
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

// @ts-ignore
import vertexShader from "./starVertex.glsl?raw";
// @ts-ignore
import fragmentShader from "./starFragment.glsl?raw";

type Props = {
  color?: string;
  intensity?: number;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  pulseSpeed?: number;
};

export default function Star({
  color = "#FFD966",
  intensity = 1.5,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  pulseSpeed = 0.5,
}: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: intensity },
      uPulseSpeed: { value: pulseSpeed },
      uSize: { value: scale },
    }),
    [color, intensity, pulseSpeed, scale]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale} rotation={rotation}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}
