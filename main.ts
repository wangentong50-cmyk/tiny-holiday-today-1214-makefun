import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Tiny holiday for a cold December Monday: a name you remember and a
// celebration anyone can finish before their drink goes cold.
const name = "Warm Mug Day:";
const ritual =
  "hold your drink with both hands, sip it by a window, " +
  "and text someone 'thinking of you' before it cools.";
const entry = [name, ritual].join(" ");
// Ritual must be finishable today: three small acts, no purchases.
const acts = ritual.split(",").length;
if (acts < 2) throw new Error("gate: ritual needs distinct acts");

// Gate: one line, 1-140 characters, holiday name plus a doable ritual.
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (!/^[^:]+ Day:/.test(entry)) throw new Error("gate: holiday name missing");
for (const act of ["both hands", "window", "text someone"])
  if (!entry.includes(act)) throw new Error(`gate: ritual missing ${act}`);
if (entry.length < 1 || entry.length > 140)
  throw new Error(`gate: ${entry.length} chars outside 1-140`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
