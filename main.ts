// Donut Duel: The 1 kg High-Protein Recipe — make.fun bounty
// u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
//
// The program writes one complete donut recipe for 1 kg of high-protein
// flour to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only, no network, no input, deterministic.
//
// Gate: the entry must be UTF-8 text of 1 to 1000 characters.
// Refuse rather than write an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: exact amounts, knead/proof/fry with times and temperatures,
// two glaze variations, three fail-proof tips.
const RECIPE = `Fluffy High-Protein Donuts (1 kg flour) — makes about 35 soft, golden, pillowy rings.
Dough: 1000 g high-protein flour, 11 g instant yeast, 120 g sugar, 12 g salt, 2 large eggs, 420 ml warm milk (40°C), 80 g soft butter.
1. Bloom yeast in warm milk + 1 tbsp sugar, 5 min, until foamy.
2. Mix flour, sugar, salt, eggs, milk; knead 8 min. Add butter; knead 7 min until smooth, soft and elastic.
3. Proof 60–90 min at 28°C until doubled.
4. Roll 1.5 cm thick; cut 8 cm rings with a 3 cm hole. Proof 30–40 min until puffy.
5. Fry at 170–175°C, 60–90 sec a side, until deep golden and puffed. Drain on a rack.
Glaze A (vanilla): 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla.
Glaze B (chocolate): 150 g dark chocolate + 80 ml warm cream.
Tips: hold oil at 170–175°C or donuts soak up grease; never over-proof — a poke should spring back slowly; store airtight, best eaten the same day.`;

// Gate: 1–1000 characters (counted by code point), not only whitespace.
const length = [...RECIPE].length;
if (length < 1 || length > 1000) {
  throw new Error(`recipe is ${length} characters, must be 1–1000`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${length} characters to ${join(outDir, "entry.txt")}`);
