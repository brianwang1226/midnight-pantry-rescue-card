import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = [
  "CRISPY CHICKPEA & TUNA SMASH TOAST — 10 minutes, one pan",
  "You need: 1 tin chickpeas (240g drained), 1 small tin tuna (95g drained),",
  "2 thick slices bread, 2 tbsp olive oil, 1 tsp smoked paprika,",
  "1/2 tsp garlic powder, 1 tbsp lemon juice or vinegar,",
  "2 tbsp mayo or yoghurt, salt, chilli flakes, any soft herbs.",
  "1. Chickpeas into a dry hot pan, medium-high. Leave 3 minutes",
  "untouched to blister, shake, cook 3 more.",
  "2. Add 1 tbsp oil, paprika, garlic powder, 1/2 tsp salt. Toss 1 minute",
  "until brick-red and crisp. Tip onto a plate.",
  "3. Same pan, remaining oil: fry bread 90 seconds a side until deep",
  "gold. It drinks the spiced oil — that is the flavour base.",
  "4. Fork-mash tuna with mayo, lemon juice and black pepper. Spread",
  "thick on toast, pile chickpeas on top, finish with chilli and herbs.",
  "Pro tip: mash a third of the chickpeas into the tuna. The paste glues",
  "the crisp ones down, so nothing rolls onto your pyjamas at 1 a.m.",
].join("\n");

const chars = [...card].length;
if (chars < 600 || chars > 950) throw new Error(`card is ${chars} chars, outside 600-950`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
console.log(`wrote ${[...card].length} chars`);
