import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const heroes = JSON.parse(readFileSync(join(__dirname, "heroes.json"), "utf8"));

for (const hero of heroes) {
  test(`${hero.name} image is reachable`, async () => {
    const response = await fetch(hero.image, { method: "HEAD" });
    assert.equal(
      response.ok,
      true,
      `Expected 2xx for ${hero.name} but got ${response.status}: ${hero.image}`,
    );
  });
}
