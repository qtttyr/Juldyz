import { Line } from "@react-three/drei";

export default function Constellation({ points }: { points: [number, number, number][] }) {
  if (points.length < 2) return null;

  return (
    <Line
      points={points}
      color="#ffffff"
      lineWidth={1}
      transparent
      opacity={0.6}
    />
  );
}
