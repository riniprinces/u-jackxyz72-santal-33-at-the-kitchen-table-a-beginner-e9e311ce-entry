// Santal 33 at the kitchen table, as a program.
// It holds one beginner recipe: a weighed 100 g formula in the spirit of
// sandalwood, cardamom, iris, violet, ambrox, leather, papyrus and cedar,
// plus mixing, maceration, curing and patch-test notes. Before writing,
// it verifies the batch total and the 1000-character cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ingredients: ReadonlyArray<readonly [string, number]> = [
  ["perfumer's alcohol, 95%", 76.0],
  ["sandalwood oil", 6.0],
  ["ambroxan, 10% dilution", 5.0],
  ["Atlas cedarwood oil", 3.5],
  ["iris butter, 10% dilution", 3.0],
  ["leather accord", 2.0],
  ["dipropylene glycol", 1.5],
  ["cardamom oil", 1.2],
  ["violet leaf absolute, 10% dilution", 1.0],
  ["papyrus (cypriol) oil", 0.8],
];

function total(): number {
  return ingredients.reduce((sum, [, grams]) => sum + grams, 0);
}

function describe(): string {
  return ingredients
    .map(([name, grams]) => `${name} ${grams.toFixed(1)} g`)
    .join("; ");
}

function compose(): string {
  const blocks = [
    "Santal 33 at the Kitchen Table (100 g, inspired by its notes)",
    `Weigh (0.01 g scale, bottle): ${describe()}. Total 100.0 g.`,
    "Sandalwood leads; iris and violet powder it, cardamom sparkles, " +
      "ambrox, leather, papyrus and cedar dry it down.",
    "Mix: swirl glycol, iris, violet, ambroxan first; add sandalwood, " +
      "cedar, leather, papyrus, cardamom last. Top with alcohol, cap, " +
      "shake 1 minute.",
    "Macerate 4 weeks, dark and cool: shake daily week 1, then weekly. " +
      "Blotter-test at week 2. Rest 1 more week, coffee-filter if cloudy, " +
      "decant into a spray bottle.",
    "Safety: patch-test on your inner elbow 24-48 hours; stop for " +
      "redness, itch or burning. Never on broken skin or near eyes. " +
      "Flammable: keep from flames and children; follow supplier limits.",
  ];
  return blocks.join("\n") + "\n";
}

if (Math.abs(total() - 100) > 0.0001) {
  throw new Error(`ingredients total ${total()} g, not 100 g`);
}

const entry = compose();
const characters = [...entry].length;
if (characters === 0 || characters > 1000) {
  throw new Error(`entry is ${characters} characters; limit is 1000`);
}

const target = process.argv[2] ?? process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
console.log(`${characters} characters written to ${target}`);
