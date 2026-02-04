import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

type Props = {
  count?: number;
};

export default function SpaceDust({ count = 150 }: Props) {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const velocities: number[] = [];

    for (let i = 0; i < count; i++) {
      positions.push(
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50
      );

      velocities.push(
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.01
      );
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(positions), 3));
    geometry.userData.velocities = new Float32Array(velocities);

    return geometry;
  }, [count]);

  useFrame(() => {
    if (!particlesRef.current) return;

    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    const velocities = particlesRef.current.geometry.userData.velocities;

    for (let i = 0; i < count; i++) {
      positions[i * 3] += velocities[i * 3];
      positions[i * 3 + 1] += velocities[i * 3 + 1];
      positions[i * 3 + 2] += velocities[i * 3 + 2];

      // Wrap around
      if (Math.abs(positions[i * 3]) > 25) positions[i * 3] *= -1;
      if (Math.abs(positions[i * 3 + 1]) > 25) positions[i * 3 + 1] *= -1;
      if (Math.abs(positions[i * 3 + 2]) > 25) positions[i * 3 + 2] *= -1;
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef} geometry={particles}>
      <pointsMaterial size={0.05} color="#888888" sizeAttenuation transparent opacity={0.6} />
    </points>
  );
}
