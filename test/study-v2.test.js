import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const bytes = await readFile(new URL("studies/electa-v2/tasks.json", root));
const manifest = JSON.parse(bytes);
const hash = createHash("sha256").update(bytes).digest("hex");

test("replacement draft uses output-only byte cases", () => {
  assert.equal(manifest.version, "electa-comparison-2");
  assert.equal(new Set(manifest.tasks.map(t => t.id)).size, manifest.tasks.length);
  for (const task of manifest.tasks) for (const item of task.cases) {
    assert.equal(item.inputHex, "");
    assert.match(item.outputHex, /^(?:[0-9a-f]{2})+$/i);
  }
});

test("report tool accepts the replacement manifest", () => {
  const script = fileURLToPath(new URL("scripts/study-report.js", root));
  const path = fileURLToPath(new URL("studies/electa-v2/tasks.json", root));
  const run = spawnSync(process.execPath, [script, "--manifest", path, "--hash"], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout.trim(), hash);
});
