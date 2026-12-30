import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { resolve, join } from "node:path";
import { parse } from "../src/parser.js";
import { execute } from "../src/runtime.js";

const [directory, interpreter] = process.argv.slice(2);
if (!directory || !interpreter) {
  console.error("Usage: node scripts/verify-study-v3.js <private-solutions-dir> <malbolge-executable>");
  process.exitCode = 1;
} else {
  try {
    const raw = await readFile(new URL("../studies/electa-v3/tasks.json", import.meta.url));
    const manifest = JSON.parse(raw);
    const hash = value => createHash("sha256").update(value).digest("hex");
    if (!Array.isArray(manifest.tasks) || !manifest.tasks.length) throw new Error("Empty task set.");
    const seen = new Set();
    const results = [];
    for (const task of manifest.tasks) {
      if (!/^[a-z0-9-]+$/.test(task.id) || seen.has(task.id) ||
          !/^(?:[0-9a-f]{2})+$/i.test(task.outputHex) || task.inputHex !== "") {
        throw new Error("Invalid or duplicate output-only task.");
      }
      seen.add(task.id);
      const elPath = join(directory, task.id + ".el");
      const malPath = resolve(directory, task.id + ".mal");
      for (const path of [elPath, malPath]) {
        const info = await stat(path);
        if (!info.isFile() || info.size < 1 || info.size > 1048576) throw new Error("Invalid solution file.");
      }
      const el = await readFile(elPath);
      const mal = await readFile(malPath);
      const expected = Buffer.from(task.outputHex, "hex");
      const e = execute(parse(el.toString("utf8")), { fuel: 1000000 });
      const m = spawnSync(resolve(interpreter), [malPath], {
        input: Buffer.alloc(0), timeout: 5000, maxBuffer: 1048576
      });
      if (e.status !== "HALTED" || !Buffer.from(e.output).equals(expected) ||
          m.error || m.status !== 0 || m.stderr.length || !m.stdout.equals(expected)) {
        throw new Error("Verification failed for " + task.id);
      }
      results.push({ id: task.id, electa: "pass", malbolge: "pass",
        electaSourceSha256: hash(el), malbolgeSourceSha256: hash(mal) });
    }
    console.log(JSON.stringify({ manifestSha256: hash(raw), results }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
