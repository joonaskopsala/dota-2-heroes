#!/usr/bin/env node
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const heroes = require(
  join(dirname(fileURLToPath(import.meta.url)), "../heroes.json"),
);

const args = process.argv.slice(2);
const flags = Object.fromEntries(
  args
    .filter((a) => a.startsWith("--"))
    .map((a) => {
      const [k, v] = a.slice(2).split("=");
      return [k, v ?? true];
    }),
);

if (flags.help) {
  console.log(`
Usage: npx dota2-heroes [options]

Options:
  --attribute=<value>   Filter by primary attribute (strength, agility, intelligence, charisma)
  --name=<value>        Find a hero by name (case-insensitive, partial match)
  --list                Print only hero names
  --help                Show this help message

Examples:
  npx dota2-heroes
  npx dota2-heroes --attribute=strength
  npx dota2-heroes --name=invoker
  npx dota2-heroes --attribute=agility --list
`);
  process.exit(0);
}

let result = heroes;

if (flags.attribute) {
  result = result.filter(
    (h) => h.primary_attribute === flags.attribute.toLowerCase(),
  );
}

if (flags.name) {
  const query = flags.name.toLowerCase();
  result = result.filter((h) => h.name.toLowerCase().includes(query));
}

if (result.length === 0) {
  console.error("No heroes matched.");
  process.exit(1);
}

if (flags.list) {
  result.forEach((h) => console.log(h.name));
} else {
  console.log(JSON.stringify(result, null, 2));
}
