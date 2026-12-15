#!/usr/bin/env node

// The Stonks collection generator

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

interface WeightedOption<T extends string | number = string> {
  id: T;
  weight: number | string;
}

interface BodyTypeConfig {
  id: string;
  weight: number | string;
}

interface TraitCategoryConfig {
  key: string;
  required?: boolean;
  noneWeight?: number | string;
  options?: WeightedOption<string>[];
}

interface TraitsConfig {
  bodyTypes?: BodyTypeConfig[];
  categories?: TraitCategoryConfig[];
}

interface TokenTraits {
  bodyType: string;
  body?: string | null;
  [key: string]: string | null | undefined;
}

interface StonkToken {
  id: number;
  traits: TokenTraits;
  rarityScore?: number;
  rarityRank?: number;
}

const HERE = dirname(fileURLToPath(import.meta.url));
const CONFIG_PATH = join(HERE, 'data', 'traits-config.json');
const OUTPUT_PATH = join(HERE, 'data', 'stonks-collection.json');
const TOTAL_SUPPLY = 10000;
const COLLECTION_SEED = 'stonks-v1';

// Seeded random
function hashSeed(str: string): () => number {
  let h = 1779033703 ^ str.length;

  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }

  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRng(seedStr: string): () => number {
  const seedFn = hashSeed(seedStr);
  return mulberry32(seedFn());
}

// Weighted choice
function weightedChoice<T extends string | number>(
  rng: () => number,
  options: WeightedOption<T>[],
  noneWeight: number = 0
): T | null {
  const validOptions = options.filter((option) => Number(option.weight) > 0);
  const optionWeight = validOptions.reduce((sum, option) => sum + Number(option.weight), 0);
  const totalWeight = Number(noneWeight) + optionWeight;

  if (totalWeight <= 0) {
    return null;
  }

  const r = rng() * totalWeight;
  if (r < noneWeight) {
    return null;
  }

  let cumulative = noneWeight;
  for (const option of validOptions) {
    cumulative += Number(option.weight);
    if (r < cumulative) {
      return option.id;
    }
  }

  return validOptions[validOptions.length - 1].id;
}

// Main
function main(): void {
  console.log('');
  console.log('========================================');
  console.log(' The Stonks Collection Generator');
  console.log('========================================');
  console.log('');

  const config = JSON.parse(readFileSync(CONFIG_PATH, 'utf8')) as TraitsConfig;
  const bodyTypes = config.bodyTypes || [];
  const categories = config.categories || [];

  if (!bodyTypes.length) {
    throw new Error('No bodyTypes found in traits-config.json');
  }
  if (!categories.length) {
    throw new Error('No categories found in traits-config.json');
  }

  const rng = makeRng(COLLECTION_SEED);
  const seenCombos = new Set<string>();
  const collection: StonkToken[] = [];
  let attempts = 0;

  // Generate unique tokens
  for (let tokenId = 1; tokenId <= TOTAL_SUPPLY; tokenId++) {
    let traits: TokenTraits;
    let comboKey: string;

    while (true) {
      attempts++;

      const bodyTypeIndex = weightedChoice(
        rng,
        bodyTypes.map((bodyType, index) => ({
          id: index,
          weight: bodyType.weight
        }))
      );

      const selectedBodyType = bodyTypeIndex !== null ? bodyTypes[bodyTypeIndex] : undefined;
      if (!selectedBodyType) {
        throw new Error('Failed to select body type');
      }

      traits = { bodyType: selectedBodyType.id };

      for (const category of categories) {
        const options = category.options || [];
        const noneWeight = category.required === true ? 0 : Number(category.noneWeight || 0);
        traits[category.key] = weightedChoice(rng, options, noneWeight);
      }

      comboKey = [
        traits.bodyType,
        ...categories.map((category) => (traits[category.key] === null ? 'NONE' : String(traits[category.key])))
      ].join('|');

      if (!seenCombos.has(comboKey)) {
        seenCombos.add(comboKey);
        break;
      }
    }

    collection.push({ id: tokenId, traits });
  }

  // Configured trait probabilities
  const frequency: Record<string, Record<string, number>> = {};

  for (const category of categories) {
    const options = category.options || [];
    const noneWeight = category.required === true ? 0 : Number(category.noneWeight || 0);
    const optionWeight = options.reduce((sum, option) => sum + Number(option.weight || 0), 0);
    const totalWeight = noneWeight + optionWeight;

    frequency[category.key] = {};

    if (noneWeight > 0) {
      frequency[category.key].NONE = noneWeight / totalWeight;
    }

    for (const option of options) {
      frequency[category.key][option.id] = Number(option.weight || 0) / totalWeight;
    }
  }

  // Body type probabilities
  const bodyTypeFrequency: Record<string, number> = {};
  const totalBodyTypeWeight = bodyTypes.reduce((sum, bodyType) => sum + Number(bodyType.weight || 0), 0);

  for (const bodyType of bodyTypes) {
    bodyTypeFrequency[bodyType.id] = Number(bodyType.weight || 0) / totalBodyTypeWeight;
  }

  // Rarity score
  for (const token of collection) {
    let rarityScore = 0;

    const bodyTypeProbability = bodyTypeFrequency[token.traits.bodyType] || 0.0001;
    rarityScore += 1 / bodyTypeProbability;

    for (const category of categories) {
      const value = token.traits[category.key];
      const frequencyKey = value == null ? 'NONE' : value;
      const probability = frequency[category.key]?.[frequencyKey] || 0.0001;
      rarityScore += 1 / probability;
    }

    token.rarityScore = Math.round(rarityScore * 1000) / 1000;
  }

  // Rarity rank
  const ranked = [...collection].sort((a, b) => {
    const scoreA = a.rarityScore ?? 0;
    const scoreB = b.rarityScore ?? 0;
    if (scoreB !== scoreA) {
      return scoreB - scoreA;
    }
    return a.id - b.id;
  });

  ranked.forEach((token, index) => {
    token.rarityRank = index + 1;
  });

  // Restore token ID order
  collection.sort((a, b) => a.id - b.id);

  // Statistics
  const bodyTypeCounts: Record<string, number> = {};
  for (const bodyType of bodyTypes) {
    bodyTypeCounts[bodyType.id] = 0;
  }

  let goldenCount = 0;
  for (const token of collection) {
    const bodyType = token.traits.bodyType;
    bodyTypeCounts[bodyType]++;
    if (token.traits.body === 'golden') {
      goldenCount++;
    }
  }

  const output = {
    totalSupply: TOTAL_SUPPLY,
    seed: COLLECTION_SEED,
    generatedWithAttempts: attempts,
    generatedAt: new Date().toISOString(),
    tokens: collection
  };

  writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf8');

  console.log(`✓ Generated ${TOTAL_SUPPLY} unique Stonks`);
  console.log('');
  console.log(`Output: ${OUTPUT_PATH}`);
  console.log(`Attempts: ${attempts}`);
  console.log(`Collisions: ${attempts - TOTAL_SUPPLY}`);
  console.log('');
  console.log('Body type distribution:');

  for (const bodyType of bodyTypes) {
    const count = bodyTypeCounts[bodyType.id] || 0;
    const percentage = ((count / TOTAL_SUPPLY) * 100).toFixed(2);
    console.log(`  ${bodyType.id}: ${count} (${percentage}%)`);
  }

  console.log('');
  console.log(`Golden candles: ${goldenCount} (${((goldenCount / TOTAL_SUPPLY) * 100).toFixed(2)}%)`);
  console.log('');
  console.log('Done.');
  console.log('');
}

main();
