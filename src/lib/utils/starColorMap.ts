// Классификация типов добрых дел на сферы
export type DeedCategory =
  | "care"
  | "empathy"
  | "responsibility"
  | "ecology"
  | "generosity"
  | "self_control"
  | "emotional_support"
  | "leadership"
  | "community";

export interface StarColor {
  hue: number; // 0-360
  saturation: number; // 0-100
  lightness: number; // 0-100
  hex: string;
}

// Маппинг категорий на цвета звёзд
export const categoryColorMap: Record<DeedCategory, StarColor> = {
  generosity: {
    hue: 45,
    saturation: 85,
    lightness: 60,
    hex: "#FFD966", // Золотистый, тёплый
  },
  empathy: {
    hue: 330,
    saturation: 70,
    lightness: 65,
    hex: "#FF7FC2", // Мягко-розовый
  },
  self_control: {
    hue: 210,
    saturation: 75,
    lightness: 60,
    hex: "#A1E3F9", // Синее сияние
  },
  ecology: {
    hue: 120,
    saturation: 70,
    lightness: 55,
    hex: "#4ADE80", // Зелёный
  },
  emotional_support: {
    hue: 280,
    saturation: 60,
    lightness: 65,
    hex: "#D946EF", // Сиреневый
  },
  leadership: {
    hue: 195,
    saturation: 75,
    lightness: 60,
    hex: "#06B6D4", // Бело-голубой
  },
  care: {
    hue: 0,
    saturation: 80,
    lightness: 65,
    hex: "#EF4444", // Теплый красный (забота)
  },
  responsibility: {
    hue: 40,
    saturation: 70,
    lightness: 55,
    hex: "#F97316", // Оранжевый (ответственность)
  },
  community: {
    hue: 150,
    saturation: 65,
    lightness: 60,
    hex: "#14B8A6", // Бирюзовый (сообщество)
  },
};

// Получить цвет по категории
export function getStarColor(category: DeedCategory): StarColor {
  return categoryColorMap[category];
}

// Получить случайный цвет
export function getRandomStarColor(): StarColor {
  const categories = Object.keys(categoryColorMap) as DeedCategory[];
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  return categoryColorMap[randomCategory];
}
