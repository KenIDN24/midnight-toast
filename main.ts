import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Midnight Toast Recipe Contest — one slice, four pantry ingredients.
// Writes the recipe to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
const recipe = `Peanut Butter & Pickle Toast

One thick slice of white sandwich bread, toasted until golden and crisp at the edges. Spread on two tablespoons of creamy peanut butter while the toast is still warm, so it melts just slightly into the crumb. Lay over a few thin dill pickle slices - the cold, briny crunch cuts straight through the richness. Drizzle with a teaspoon of honey, then finish with a crack of black pepper. Sweet, salty, tangy and crunchy in every bite: the midnight toast that sounds wrong until the first bite proves it right.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
