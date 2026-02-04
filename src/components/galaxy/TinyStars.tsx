import { Stars } from "@react-three/drei";

export default function TinyStars() {
  return (
    <Stars
      radius={60}
      depth={40}
      count={4000}
      factor={2}
      saturation={0}
      fade
      speed={0.6}
    />
  );
}
