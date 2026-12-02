// One Pound, One Perfect Banana Cake — make.fun program/v1 entry.
//
// Writes the complete recipe text to /output/entry.txt (the path the
// competition's gate reads). Pure deterministic output: no input, no
// network, no randomness, no environment reads. The file is plain
// JavaScript syntax inside a .ts file so `node main.ts` runs it on
// node22 with no flags and no type stripping surprises.

const fs = require("node:fs");
const path = require("node:path");

const RECIPE = [
  "ONE POUND, ONE PERFECT BANANA CAKE",
  "",
  "Oven 175C (350F). Grease and flour a 12-cup bundt pan.",
  "",
  "Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar for 5 minutes until pale. Beat in 1 lb (454 g) eggs (about 9 large, shelled) one at a time, then 1 lb (454 g) fork-mashed very ripe bananas and 2 tsp vanilla.",
  "",
  "Sift 1 lb (454 g) flour with 2 tsp baking soda, 1 tsp baking powder and 1 tsp salt. Fold in until just combined.",
  "",
  "Pour in, smooth the top and bake 60-70 minutes, until a skewer comes out clean. Cool 15 minutes in the pan, turn out and cool fully. Slice thick: golden, damp and loud with banana.",
  "",
  "Variations: Chocolate - 60 g of the flour becomes cocoa, plus 100 g dark chocolate chips. Nutty - brown the butter, use 100 g brown sugar and fold in 100 g toasted pecans.",
  "",
  "Tips: 1) Stop the moment the flour disappears - overmixing dries the crumb. 2) Room-temperature ingredients, hot oven, batter straight in - an even rise. 3) Black-spotted bananas only; pale ones taste of nothing.",
  "",
].join("\n");

function main() {
  const outDir = "/output";
  const outFile = path.join(outDir, "entry.txt");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, RECIPE, "utf8");
  const check = fs.readFileSync(outFile, "utf8");
  if (check !== RECIPE) {
    throw new Error("verification failed: written entry differs from recipe");
  }
  const chars = [...check].length;
  if (chars < 1 || chars > 1000) {
    throw new Error("entry is " + chars + " characters, outside the 1-1000 gate");
  }
  console.log("wrote " + outFile + " (" + chars + " characters)");
}

main();
