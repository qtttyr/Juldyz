import type { DeedCategory } from "@/lib/utils/starColorMap";

export interface ClassificationResult {
  category: DeedCategory;
  confidence: number;
  description: string;
}

// Simple classification based on keywords
export function classifyDeed(text: string): ClassificationResult {
  const lowerText = text.toLowerCase();

  // Define category keywords
  const categoryKeywords: Record<DeedCategory, string[]> = {
    care: ["care", "look after", "take care", "помощь", "забота", "помогал"],
    empathy: [
      "empathy",
      "understand",
      "support",
      "sympathy",
      "сочувствие",
      "понимал",
      "поддержал",
    ],
    responsibility: [
      "responsibility",
      "responsible",
      "duty",
      "ответственность",
      "обязан",
      "выполнил",
    ],
    ecology: [
      "ecology",
      "environment",
      "eco",
      "green",
      "recycle",
      "экология",
      "природа",
      "переработка",
    ],
    generosity: ["generous", "donate", "give", "share", "щедрость", "пожертвовал", "дал"],
    self_control: [
      "control",
      "patience",
      "restrain",
      "calm",
      "самоконтроль",
      "терпение",
      "сдержался",
    ],
    emotional_support: [
      "support",
      "encourage",
      "motivate",
      "listen",
      "поддержка",
      "ободрил",
      "выслушал",
    ],
    leadership: ["lead", "guide", "inspire", "mentor", "лидер", "вдохновлял", "руководил"],
    community: [
      "community",
      "team",
      "together",
      "collaborate",
      "сообщество",
      "вместе",
      "команда",
    ],
  };

  // Count keyword matches for each category
  const scores: Record<DeedCategory, number> = {
    care: 0,
    empathy: 0,
    responsibility: 0,
    ecology: 0,
    generosity: 0,
    self_control: 0,
    emotional_support: 0,
    leadership: 0,
    community: 0,
  };

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        scores[category as DeedCategory]++;
      }
    }
  }

  // Find highest scoring category
  let maxCategory: DeedCategory = "generosity";
  let maxScore = 0;

  for (const [category, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      maxCategory = category as DeedCategory;
    }
  }

  // Calculate confidence (0-1)
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const confidence = totalScore > 0 ? Math.min(maxScore / totalScore, 1) : 0.5;

  return {
    category: maxCategory,
    confidence,
    description: `Classified as ${maxCategory}`,
  };
}

// More advanced classification using patterns
export function classifyDeedAdvanced(text: string): ClassificationResult {
  // Patterns for more accurate classification
  const patterns: Array<[RegExp, DeedCategory]> = [
    (/donate|charity|give|gift/i, "generosity"),
    (/listen|understand|empathize|support/i, "empathy"),
    (/recycle|eco|green|environment/i, "ecology"),
    (/lead|guide|mentor|teach/i, "leadership"),
    (/patient|calm|control|restrain/i, "self_control"),
    (/care|look.?after|nurture/i, "care"),
    (/cheer|encourage|motivate|uplift/i, "emotional_support"),
    (/community|team|together|collaborate/i, "community"),
    (/responsibility|duty|commit/i, "responsibility"),
  ];

  let category: DeedCategory = "generosity";
  let confidence = 0;

  for (const [pattern, cat] of patterns) {
    if (pattern.test(text)) {
      category = cat;
      confidence = 0.8;
      break;
    }
  }

  return {
    category,
    confidence: confidence || 0.5,
    description: `Classified as ${category}`,
  };
}
