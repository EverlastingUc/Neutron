import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

function byteDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 0; i < a.length; i += 1) {
    const next = [i + 1];
    for (let j = 0; j < b.length; j += 1) {
      next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (a[i] === b[j] ? 0 : 1)));
    }
    row = next;
  }
  return row[b.length];
}

/** Structural description only. Byte distance does not measure difficulty. */
export function reviewStructure(manifest) {
  if (!Array.isArray(manifest.tasks) || !manifest.tasks.length) throw new Error("Tasks required.");
  const tasks = manifest.tasks.map(task => {
    if (task.cases.length !== 1 || task.cases[0].inputHex !== "" ||
        !/^(?:[0-9a-f]{2})+$/i.test(task.cases[0].outputHex)) {
      throw new Error("Expected one output-only byte case per task.");
    }
    return { id: task.id, bytes: Buffer.from(task.cases[0].outputHex, "hex") };
  });
  const distances = [];
  for (let i = 0; i < tasks.length; i += 1) {
    for (let j = i + 1; j < tasks.length; j += 1) {
      distances.push({ a: tasks[i].id, b: tasks[j].id, distance: byteDistance(tasks[i].bytes, tasks[j].bytes) });
    }
  }
  return {
    taskCount: tasks.length,
    outputLengths: tasks.map(t => ({ id: t.id, bytes: t.bytes.length })),
    distinctOutputBytes: new Set(tasks.flatMap(t => [...t.bytes])).size,
    inputDependentTasks: 0,
    distances
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const manifest = JSON.parse(await readFile(new URL("../studies/electa-v2/tasks.json", import.meta.url)));
  console.log(JSON.stringify(reviewStructure(manifest), null, 2));
}
