import { getStarColor } from "@/lib/utils/starColorMap";
import { getRandomStarShape, getStarGeometry } from "@/lib/utils/starShape";
import { randomSpherePoint } from "@/lib/utils/mathUtils";
import type { DeedCategory } from "@/lib/utils/starColorMap";

export interface StarParams {
  color: string;
  size: number;
  position: [number, number, number];
  rotation: [number, number, number];
  brightness: number;
  shape: string;
}

// Generate star parameters from deed classification
export function generateStarParams(
  category: DeedCategory,
  intensity: number = 0.8
): StarParams {
  const colorData = getStarColor(category);
  const shape = getRandomStarShape();
  const geometry = getStarGeometry(shape);

  // Size scales with intensity
  const baseSize = 0.35;
  const size = baseSize + intensity * 0.4;

  // Position is random on sphere
  const position = randomSpherePoint(5 + Math.random() * 3);

  // Rotation is random
  const rotation: [number, number, number] = [
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
  ];

  // Brightness based on intensity
  const brightness = Math.min(intensity, 1);

  return {
    color: colorData.hex,
    size,
    position,
    rotation,
    brightness,
    shape,
  };
}

// Generate multiple stars for visualization
export function generateStarParamsArray(
  category: DeedCategory,
  count: number = 1,
  intensity: number = 0.8
): StarParams[] {
  const stars: StarParams[] = [];
  for (let i = 0; i < count; i++) {
    stars.push(generateStarParams(category, intensity));
  }
  return stars;
}

// Generate star with custom parameters
export function generateCustomStar(
  color: string,
  intensity: number = 0.8,
  categoryHint?: DeedCategory
): StarParams {
  const shape = getRandomStarShape();
  const size = 0.35 + intensity * 0.4;
  const position = randomSpherePoint(5 + Math.random() * 3);
  const rotation: [number, number, number] = [
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
  ];
  const brightness = Math.min(intensity, 1);

  return {
    color,
    size,
    position,
    rotation,
    brightness,
    shape,
  };
}
