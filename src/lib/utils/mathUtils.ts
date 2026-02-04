// Математические утилиты для работы со звёздами и позициями

// Расчёт расстояния между двумя точками в 3D пространстве
export function distance3D(
  p1: [number, number, number],
  p2: [number, number, number]
): number {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const dz = p2[2] - p1[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Получить случайную позицию на сфере
export function randomSpherePoint(radius: number = 1): [number, number, number] {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(Math.random() * 2 - 1);

  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta);
  const z = radius * Math.cos(phi);

  return [x, y, z];
}

// Интерполяция между двумя числами
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

// Нормализация значения от 0 до 1
export function normalize(value: number, min: number, max: number): number {
  return (value - min) / (max - min);
}

// Вычисление "brightness" звезды от 0 до 1 на основе размера и интенсивности
export function calculateBrightness(size: number, intensity: number): number {
  return Math.min(size * intensity, 1);
}

// Получить угол между двумя точками
export function angleBetweenPoints(
  p1: [number, number, number],
  p2: [number, number, number]
): number {
  const x1 = p1[0],
    y1 = p1[1],
    z1 = p1[2];
  const x2 = p2[0],
    y2 = p2[1],
    z2 = p2[2];

  const dotProduct = x1 * x2 + y1 * y2 + z1 * z2;
  const magnitude1 = Math.sqrt(x1 * x1 + y1 * y1 + z1 * z1);
  const magnitude2 = Math.sqrt(x2 * x2 + y2 * y2 + z2 * z2);

  return Math.acos(dotProduct / (magnitude1 * magnitude2));
}
