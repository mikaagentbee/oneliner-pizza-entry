// Entry for make.fun "Pitch the 1 kg High-Protein Pizza"
// (u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).
// Writes one short pitch to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Gate: UTF-8 text, 1-600 characters, not only whitespace.
// Deterministic: no randomness, no network, no clock reads.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, about 140 grams of protein — and it eats like the real thing, not a diet compromise. " +
  "The base: 200 g self-raising flour kneaded with 200 g thick 0% Greek yogurt and a pinch of salt — soft inside, crisp at the edges after 12 minutes at 230°C in a home oven. " +
  "Spread 150 g passata with garlic and oregano, tear over 200 g part-skim mozzarella. " +
  "Top with 150 g chicken breast, sliced thin, and 100 g lean turkey ham. " +
  "Rest two minutes, scatter basil, slice. " +
  "1,000 g on the scales, about 140 g of protein — and every bite tastes like pizza night, because it is.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
