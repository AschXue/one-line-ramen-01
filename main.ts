import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const bowl =
  "Whisk 1 tbsp miso, 1 tsp soy, 1 tsp sesame oil, 1 garlic clove into 500ml dashi; boil 120g noodles 90s, add with 6.5min jammy egg, scallion, nori, chili oil; torch sesame seeds for smoky crunch.";

if (bowl.length > 200) throw new Error(`bowl too long: ${bowl.length} chars`);
const enders = bowl.match(/[.!?](?=\s|$)/g) ?? [];
if (enders.length !== 1 || !bowl.endsWith(".")) {
  throw new Error(`bowl must be one sentence, found ${enders.length} enders`);
}
for (const must of ["500ml", "120g", "90s", "6.5min", "torch sesame"]) {
  if (!bowl.includes(must)) throw new Error(`bowl missing: ${must}`);
}

const target = new URL("./output/entry.txt", import.meta.url).pathname;
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, bowl + "\n", "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bowl + "\n", "utf8");
console.log(bowl);
console.log(`chars=${bowl.length} sentences=${enders.length}`);
