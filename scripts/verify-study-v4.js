import { readFile, stat } from "node:fs/promises";
import { resolve, join } from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { parse } from "../src/parser.js";
import { execute } from "../src/runtime.js";
import { taskIds, casesFor } from "./study-v4-oracle.js";

const [dir, executable] = process.argv.slice(2);
if (!dir || !executable) {
  console.error("Usage: node scripts/verify-study-v4.js <solutions-dir> <malbolge-executable>");
  process.exitCode = 1;
} else {
  try {
    const hash = b => createHash("sha256").update(b).digest("hex");
    const results = [];
    for (const id of taskIds) {
      const elPath = join(dir, id + ".el");
      const malPath = resolve(dir, id + ".mal");
      for (const path of [elPath, malPath]) {
        const info = await stat(path);
        if (!info.isFile() || !info.size || info.size > 1048576) throw Error("Invalid source file.");
      }
      const el = await readFile(elPath);
      const mal = await readFile(malPath);
      const program = parse(el.toString("utf8"));
      for (const item of casesFor(id)) {
        const input = Buffer.from(item.input);
        const expected = Buffer.from(item.output);
        const e = execute(program, { input, fuel: 1000000 });
        const m = spawnSync(resolve(executable), [malPath], {
          input, timeout: 5000, maxBuffer: 1048576
        });
        if (e.status !== "HALTED" || !Buffer.from(e.output).equals(expected) ||
            m.error || m.status !== 0 || m.stderr.length || !m.stdout.equals(expected)) {
          throw Error("Verification failed: " + id + " input " + input.toString("hex"));
        }
      }
      results.push({ id, cases: casesFor(id).length, electaSha256: hash(el), malbolgeSha256: hash(mal) });
    }
    console.log(JSON.stringify({ results }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
