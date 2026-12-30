import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { reviewStructure } from "../scripts/review-study-v2.js";

test("candidate review describes output-only tasks without assigning difficulty scores", async () => {
  const manifest = JSON.parse(await readFile(new URL("../studies/electa-v2/tasks.json", import.meta.url)));
  const report = reviewStructure(manifest);
  assert.equal(report.taskCount, 5);
  assert.equal(report.inputDependentTasks, 0);
  assert.equal(report.distinctOutputBytes, 3);
  assert.equal(report.distances.length, 10);
  assert.ok(report.distances.every(pair => pair.distance >= 1 && pair.distance <= 2));
  manifest.tasks[0].cases[0].inputHex = "00";
  assert.throws(() => reviewStructure(manifest));
});
