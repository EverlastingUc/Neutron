import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { manifestUrl, manifestHash, summarize, pairedComparison } from "../scripts/study-report.js";

const bytes = await readFile(manifestUrl);
const manifest = JSON.parse(bytes);
const hash = manifestHash(bytes);

function fixture() {
  const participants = ["p01", "p02"];
  return {
    version: manifest.version, manifestSha256: hash, participants,
    records: participants.flatMap(participant => manifest.tasks.flatMap(({id: task}) =>
      ["electa", "malbolge"].map(language => ({
        participant, task, language, status: participant === "p01" ? "solved" : "timeout",
        verified: participant === "p01", attempts: 2, hints: 1,
        seconds: participant === "p01" ? 120 : manifest.timeLimitSeconds
      }))))
  };
}

test("draft study manifest has unique tasks and valid byte oracles", () => {
  assert.equal(new Set(manifest.tasks.map(t => t.id)).size, manifest.tasks.length);
  assert.ok(manifest.timeLimitSeconds > 0);
  for (const task of manifest.tasks) {
    assert.ok(task.brief && task.cases.length);
    for (const c of task.cases) {
      assert.match(c.inputHex, /^(?:[0-9a-f]{2})*$/i);
      assert.match(c.outputHex, /^(?:[0-9a-f]{2})*$/i);
    }
  }
});

test("reports all participants including timeouts", () => {
  const report = summarize(manifest, hash, fixture());
  assert.equal(report.length, 2);
  for (const language of report) for (const task of language.tasks) {
    assert.equal(task.solveRate, 0.5);
    assert.equal(task.timeout, 1);
    assert.equal(task.medianSolveSeconds, 120);
  }
});

test("rejects incomplete, duplicate, unverified and changed-manifest records", () => {
  for (const change of [
    d => d.records.pop(),
    d => d.records.push(d.records[0]),
    d => { d.records[0].verified = false; },
    d => { d.manifestSha256 = "wrong"; },
    d => { d.records[0].seconds = -1; }
  ]) {
    const data = fixture();
    change(data);
    assert.throws(() => summarize(manifest, hash, data));
  }
});

test("reports null medians when no one solves", () => {
  const data = fixture();
  for (const row of data.records) {
    row.status = "withdrawn";
    row.verified = false;
  }
  const report = summarize(manifest, hash, data);
  assert.equal(report[0].tasks[0].medianSolveSeconds, null);
  assert.equal(report[0].tasks[0].withdrawn, 2);
});

test("paired comparisons preserve participant pairs and are reproducible", () => {
  const data = fixture();
  for (const row of data.records) {
    if (row.language === "malbolge") {
      row.status = row.participant === "p02" ? "solved" : "timeout";
      row.verified = row.status === "solved";
      row.seconds = row.verified ? 120 : manifest.timeLimitSeconds;
    }
  }
  const report = pairedComparison(manifest, hash, data, { resamples: 500, seed: 42 });
  assert.deepEqual(report, pairedComparison(manifest, hash, data, { resamples: 500, seed: 42 }));
  for (const task of report.tasks) {
    assert.equal(task.solveRateDifference, 0);
    assert.deepEqual(task.percentileInterval95, [-1, 1]);
  }
  assert.throws(() => pairedComparison(manifest, hash, data, { seed: 0 }));
  data.records.pop();
  assert.throws(() => pairedComparison(manifest, hash, data));
});

test("paired comparison handles identical outcomes and withdrawals", () => {
  const data = fixture();
  for (const row of data.records) row.status = "withdrawn";
  for (const task of pairedComparison(manifest, hash, data).tasks) {
    assert.equal(task.solveRateDifference, 0);
    assert.deepEqual(task.percentileInterval95, [0, 0]);
  }
});
