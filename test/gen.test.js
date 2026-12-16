import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("generated files are up to date with tools.json", () => {
  const r = spawnSync(process.execPath, [new URL("../scripts/gen.mjs", import.meta.url).pathname, "--check"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
});
