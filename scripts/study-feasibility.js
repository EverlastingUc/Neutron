import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { SOURCE_ALPHABET } from "../src/lexer.js";

/** Language-neutral byte oracle for the draft tasks. */
export function expectedBytes(taskId, inputHex) {
  if (typeof inputHex !== "string" || !/^(?:[0-9a-f]{2})*$/i.test(inputHex)) {
    throw new TypeError("Expected an even-length hexadecimal input.");
  }
  const bytes = Buffer.from(inputHex, "hex");
  const first = bytes[0] ?? 0;
  switch (taskId) {
    case "literal": return Buffer.from([0x41]);
    case "pair": return Buffer.from([0x41, 0x42]);
    case "echo": return Buffer.from([first]);
    case "increment": return Buffer.from([(first + 1) & 255]);
    case "zero-test": return Buffer.from([Number(first === 0)]);
    default: throw new Error("Unknown study task.");
  }
}

export function checkDraftOracles(manifest) {
  for (const task of manifest.tasks) {
    if (!task.cases.length) throw new Error(`Missing cases for ${task.id}.`);
    for (const item of task.cases) {
      if (expectedBytes(task.id, item.inputHex).toString("hex") !== item.outputHex.toLowerCase()) {
        throw new Error(`Incorrect byte oracle for ${task.id}.`);
      }
    }
  }
}

/**
 * After the first READ, the next source symbol must decode to a defined
 * opcode (0..15). Before that READ the machine state is input-independent.
 * The key update adds the input byte modulo 64, so the common state terms
 * can be represented by any base key. Return possible shared next symbols.
 */
export function commonNextSymbols(baseKey, inputBytes) {
  if (!Number.isInteger(baseKey) || baseKey < 0 || baseKey > 63 ||
      !Array.isArray(inputBytes) || !inputBytes.length ||
      inputBytes.some(b => !Number.isInteger(b) || b < 0 || b > 255)) {
    throw new TypeError("Expected a six-bit base key and byte inputs.");
  }
  return Array.from(SOURCE_ALPHABET).filter((_, symbol) =>
    inputBytes.every(byte => (symbol ^ ((baseKey + byte) & 63)) < 16));
}

export function reviewFeasibility() {
  const impossibleAtEveryBase = bytes =>
    Array.from({ length: 64 }, (_, base) => commonNextSymbols(base, bytes).length)
      .every(count => count === 0);
  return {
    zeroTest: {
      inputsHex: ["00", "a5"],
      sharedNextSymbolPossible: !impossibleAtEveryBase([0, 0xa5])
    },
    unrestrictedByteRead: {
      sharedNextSymbolPossible: !impossibleAtEveryBase(Array.from({ length: 256 }, (_, i) => i))
    }
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const manifest = JSON.parse(await readFile(new URL("../studies/electa-v1/tasks.json", import.meta.url)));
  if (!manifest.tasks.some(task => task.id === "zero-test" &&
      ["00", "a5"].every(hex => task.cases.some(c => c.inputHex === hex)))) {
    throw new Error("Revisit the zero-test proof after changing the manifest.");
  }
  checkDraftOracles(manifest);
  console.log(JSON.stringify({ oracles: "pass", feasibility: reviewFeasibility() }, null, 2));
}
