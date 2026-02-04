import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

export default function Comets() {
  const ref = useRef<(Mesh | null)[]>([]);

  useFrame(() => {
    ref.current.forEach((c) => {
      if (!c) return;
      c.position.x -= 0.03;
      c.position.y -= 0.01;

      if (c.position.x < -6) {
        c.position.x = 6;
        c.position.y = Math.random() * 3 - 1.5;
      }
    });
  });

  return (
    <>
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (ref.current[i] = el)}
          position={[Math.random() * 6, Math.random() * 3 - 1.5, Math.random() * 3 - 1.5]}
        >
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </>
  );
}
