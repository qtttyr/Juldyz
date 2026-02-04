import { useCallback } from "react";
import { getStarColor, getRandomStarColor } from "@/lib/utils/starColorMap";
import { randomSpherePoint, distance3D } from "@/lib/utils/mathUtils";
import { getRandomStarShape, getStarGeometry } from "@/lib/utils/starShape";
import type { DeedCategory } from "@/lib/utils/starColorMap";

export function useStars() {
  // Generate star parameters based on deed category and intensity
  const generateStarParams = useCallback((category: DeedCategory, intensity: number = 1) => {
    const colorData = getStarColor(category);
    const position = randomSpherePoint(5 + Math.random() * 3);
    const shape = getRandomStarShape();
    const geometry = getStarGeometry(shape);

    const size = 0.3 + intensity * 0.3;
    const brightness = Math.min(intensity, 1);

    return {
      color: colorData.hex,
      colorData,
      position,
      shape,
      geometry,
      size,
      brightness,
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [
        number,
        number,
        number,
      ],
    };
  }, []);

  // Generate random star
  const generateRandomStar = useCallback(() => {
    const colorData = getRandomStarColor();
    const position = randomSpherePoint(5 + Math.random() * 3);
    const shape = getRandomStarShape();
    const geometry = getStarGeometry(shape);
    const size = 0.3 + Math.random() * 0.3;

    return {
      color: colorData.hex,
      colorData,
      position,
      shape,
      geometry,
      size,
      brightness: Math.random(),
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [
        number,
        number,
        number,
      ],
    };
  }, []);

  // Calculate distance between stars (for constellation lines)
  const getStarDistance = useCallback(
    (star1: [number, number, number], star2: [number, number, number]) => {
      return distance3D(star1, star2);
    },
    []
  );

  // Find nearby stars for constellation
  const findNearbyStars = useCallback(
    (
      targetStar: [number, number, number],
      allStars: Array<{ position: [number, number, number]; id: string }>,
      maxDistance: number = 3
    ) => {
      return allStars.filter((star) => getStarDistance(targetStar, star.position) <= maxDistance);
    },
    [getStarDistance]
  );

  return {
    generateStarParams,
    generateRandomStar,
    getStarDistance,
    findNearbyStars,
  };
}
