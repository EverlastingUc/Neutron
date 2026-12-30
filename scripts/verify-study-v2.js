import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { resolve, join } from "node:path";
import { parse } from "../src/parser.js";
import { execute } from "../src/runtime.js";

const [directory, reference] = process.argv.slice(2);
if (!directory || !reference) {
  console.error("Usage: node scripts/verify-study-v2.js <trusted-solutions-dir> <trusted-malbolge-executable>");
  process.exitCode = 1;
} else {
  try {
    const manifestBytes = await readFile(new URL("../studies/electa-v2/tasks.json", import.meta.url));
    const manifest = JSON.parse(manifestBytes);
    const hash = bytes => createHash("sha256").update(bytes).digest("hex");
    const results = [];
    for (const task of manifest.tasks) {
      if (!/^[a-z0-9-]+$/.test(task.id)) throw new Error("Invalid task ID.");
      const el = await readFile(join(directory, task.id + ".el"));
      const malPath = resolve(directory, task.id + ".mal");
      const info = await stat(malPath);
      if (!info.isFile() || info.size < 2 || info.size > 59049 || el.length > 1048576) {
        throw new Error("Invalid solution size.");
      }
      const mal = await readFile(malPath);
      for (const item of task.cases) {
        if (item.inputHex !== "") throw new Error("This verifier supports output-only tasks.");
        const expected = Buffer.from(item.outputHex, "hex");
        const electa = execute(parse(el.toString("utf8")), { fuel: 1048576 });
        const malbolge = spawnSync(resolve(reference), [malPath], {
          input: Buffer.alloc(0), timeout: 3000, maxBuffer: 1048576
        });
        if (electa.status !== "HALTED" || !Buffer.from(electa.output).equals(expected) ||
            malbolge.error || malbolge.status !== 0 || !malbolge.stdout.equals(expected) ||
            malbolge.stderr.length !== 0) throw new Error(`Verification failed for ${task.id}.`);
        results.push({ id: task.id, outputHex: expected.toString("hex"),
          electaSha256: hash(el), malbolgeSha256: hash(mal), status: "pass" });
      }
    }
    console.log(JSON.stringify({ manifestSha256: hash(manifestBytes), results }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
