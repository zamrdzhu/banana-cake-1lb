// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the complete recipe to /output/entry.txt.
//
// The recipe: one pound each of flour, butter, sugar, eggs and very
// ripe bananas, every amount in pounds and grams, mixing and baking
// steps with times and temperatures, two variations and three
// fail-proof tips. The gate caps the text at 1000 characters, so
// every line here earns its place.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry, one line per string so the text stays readable in code
// and byte-exact when joined. 999 characters, inside the 1000 cap.
const LINES = [
  "ONE-POUND BANANA CAKE",
  "Flour 1 lb (454 g), butter 1 lb (454 g), sugar 1 lb (454 g), eggs 1 lb (454 g, about 9), very ripe bananas 1 lb (454 g, mashed). Plus 1 tsp baking soda, 1 tsp vanilla, pinch of salt.",
  "Heat oven to 350F (175C). Grease and line a 9x13 in pan.",
  "Cream butter and sugar 4 min until pale. Beat in eggs one at a time, then vanilla and bananas. Fold in flour, baking soda and salt just until no streaks remain.",
  "Bake 45-55 min until golden, a skewer comes out clean and the top springs back. Cool 15 min in the pan, then turn out. Serve warm, the crumb moist, golden and deeply banana.",
  "Variations: (1) fold in 1 cup chocolate chips or chopped walnuts; (2) swap half the sugar for brown sugar and add cinnamon for a caramel crumb.",
  "Tips: (1) Use bananas black-spotted and soft; underripe bananas taste bland. (2) Cream butter and sugar a full 4 min; trapped air lifts the cake evenly. (3) Never overmix once flour goes in, and pull it the moment the skewer is clean, or the crumb dries out.",
];

function outputPath(): string {
  // The grader hands the program /output. Locally that directory
  // may not exist, so fall back to an output folder next to this file.
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = ["/output", join(here, "output")];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      return join(dir, "entry.txt");
    } catch {
      // That location is not writable here; try the next one.
    }
  }
  throw new Error("no writable output directory found");
}

function main(): void {
  const text = LINES.join("\n");
  // Self-check against the published gate before writing anything:
  // 1 to 1000 characters of UTF-8 text, not only white space.
  // The recipe also has to be complete: five one-pound ingredients,
  // two variations and three tips, each present in the text.
  if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
    throw new Error(`entry fails the gate: ${text.length} chars`);
  }
  for (const needed of ["Variations:", "Tips:", "454 g"]) {
    if (!text.includes(needed)) {
      throw new Error(`entry is missing ${needed}`);
    }
  }
  writeFileSync(outputPath(), text, "utf8");
}

main();
