import type { DeedCategory } from "./starColorMap";

// Правила для создания созвездий
// Когда у пользователя есть N добрых дел из M категорий, появляется созвездие

export interface ConstellationRule {
  name: string;
  emoji: string;
  description: string;
  requiredCategories: DeedCategory[];
  minDeeds: number; // Минимум добрых дел всего
  message: string; // Вдохновляющее сообщение при разблокировке
}

export const constellationRules: ConstellationRule[] = [
  {
    name: "Созвездие Заботы",
    emoji: "🤝",
    description: "Вы научились действительно заботиться о людях",
    requiredCategories: ["care", "empathy", "emotional_support"],
    minDeeds: 5,
    message: "Забота — это не только слова, но и действия. Вы это поняли! 💝",
  },
  {
    name: "Созвездие Внутренней Силы",
    emoji: "💪",
    description: "Вы укрепили свой характер и самоконтроль",
    requiredCategories: ["self_control", "responsibility"],
    minDeeds: 5,
    message: "Сила характера рождается из маленьких побед каждый день. 🌟",
  },
  {
    name: "Созвездие Лидера",
    emoji: "👑",
    description: "Вы вдохновляете других своим примером",
    requiredCategories: ["leadership", "community", "emotional_support"],
    minDeeds: 6,
    message: "Настоящий лидер — это тот, кто поднимает других. Вы это делаете! 🚀",
  },
  {
    name: "Созвездие Наставника",
    emoji: "📚",
    description: "Вы делитесь знаниями и помогаете расти другим",
    requiredCategories: ["leadership", "community"],
    minDeeds: 4,
    message: "Знание, переданное другому, становится мудростью. 📖",
  },
  {
    name: "Созвездие Чистой Энергии",
    emoji: "🌱",
    description: "Вы заботитесь о планете и её будущем",
    requiredCategories: ["ecology", "responsibility"],
    minDeeds: 4,
    message: "Каждое действие за экологию — это голос будущего поколения. 🌍",
  },
  {
    name: "Созвездие Радости",
    emoji: "✨",
    description: "Вы делаете мир ярче щедростью и добротой",
    requiredCategories: ["generosity", "emotional_support"],
    minDeeds: 5,
    message: "Радость, которую вы даёте, возвращается бесконечностью. 🎁",
  },
  {
    name: "Созвездие Сбалансированной Жизни",
    emoji: "⚖️",
    description: "Вы развиваетесь во всех сферах добра одновременно",
    requiredCategories: [
      "care",
      "empathy",
      "self_control",
      "ecology",
      "generosity",
      "leadership",
      "community",
    ],
    minDeeds: 7,
    message: "Баланс — это искусство жить полной жизнью. Вы его освоили! 🌀",
  },
];

// Получить доступные созвездия для пользователя
export function getUnlockedConstellations(
  deeds: { category: DeedCategory }[]
): ConstellationRule[] {
  const unlockedConstellations: ConstellationRule[] = [];

  for (const rule of constellationRules) {
    const userHasRequiredCategories = rule.requiredCategories.every((category) =>
      deeds.some((deed) => deed.category === category)
    );

    if (userHasRequiredCategories && deeds.length >= rule.minDeeds) {
      unlockedConstellations.push(rule);
    }
  }

  return unlockedConstellations;
}

// Получить следующее созвездие для достижения
export function getNextConstellation(
  deeds: { category: DeedCategory }[]
): ConstellationRule | null {
  const unlockedNames = new Set(getUnlockedConstellations(deeds).map((c) => c.name));

  for (const rule of constellationRules) {
    if (unlockedNames.has(rule.name)) continue;

    const hasEnoughDeeds = deeds.length >= rule.minDeeds;
    const hasAllCategories = rule.requiredCategories.every((category) =>
      deeds.some((deed) => deed.category === category)
    );

    if (hasEnoughDeeds && hasAllCategories) {
      return rule;
    }

    // Если не полностью, показываем как цель
    const hasPartialCategories = rule.requiredCategories.some((category) =>
      deeds.some((deed) => deed.category === category)
    );

    if (hasPartialCategories) {
      return rule;
    }
  }

  return constellationRules[0]; // First constellation as default goal
}
