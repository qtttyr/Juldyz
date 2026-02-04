import * as THREE from "three";

export type StarShape = "sphere" | "pointy" | "burst" | "twinkle";

// Создание классической формы звезды (2D) - оригинальная функция
export function createStarShape(
  spikes: number = 5,
  outerRadius: number = 1,
  innerRadius: number = 0.5
) {
  const shape = new THREE.Shape();
  const step = Math.PI / spikes; // Звезда = внешний-внутренний-внешний

  let rot = (Math.PI / 2) * 3;
  let x = 0;
  let y = 0;

  shape.moveTo(0, -outerRadius);

  for (let i = 0; i < spikes; i++) {
    x = Math.cos(rot) * outerRadius;
    y = Math.sin(rot) * outerRadius;
    shape.lineTo(x, y);
    rot += step;

    x = Math.cos(rot) * innerRadius;
    y = Math.sin(rot) * innerRadius;
    shape.lineTo(x, y);
    rot += step;
  }

  shape.closePath();

  return shape;
}

// Получить случайную форму звезды
export function getRandomStarShape(): StarShape {
  const shapes: StarShape[] = ["sphere", "pointy", "burst"];
  return shapes[Math.floor(Math.random() * shapes.length)];
}

// Получить геометрию звезды по форме (для Three.js)
export function getStarGeometry(
  shape: StarShape
): { type: string; args: number[] } {
  switch (shape) {
    case "sphere":
      return { type: "sphere", args: [1, 32, 32] };
    case "pointy":
      // Icosahedron даёт остро-звёздный эффект
      return { type: "icosahedron", args: [1, 4] };
    case "burst":
      // Octahedron даёт эффект взрыва
      return { type: "octahedron", args: [1, 2] };
    case "twinkle":
      return { type: "sphere", args: [1, 16, 16] };
    default:
      return { type: "sphere", args: [1, 32, 32] };
  }
}

// Получить описание формы для UI
export function getShapeDescription(shape: StarShape): string {
  const descriptions: Record<StarShape, string> = {
    sphere: "Плавная, классическая звезда",
    pointy: "Острая, выделяющаяся звезда",
    burst: "Взрывная, энергичная звезда",
    twinkle: "Мерцающая, нежная звезда",
  };
  return descriptions[shape];
}
