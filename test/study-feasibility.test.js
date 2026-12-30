import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "../src/parser.js";
import { execute } from "../src/runtime.js";
import { SOURCE_ALPHABET } from "../src/lexer.js";
import { readFile } from "node:fs/promises";
import { commonNextSymbols, reviewFeasibility, checkDraftOracles } from "../scripts/study-feasibility.js";

test("all draft byte oracles match the language-neutral task definitions", async () => {
  const manifest = JSON.parse(await readFile(new URL("../studies/electa-v1/tasks.json", import.meta.url)));
  assert.doesNotThrow(() => checkDraftOracles(manifest));
  manifest.tasks[0].cases[0].outputHex = "ff";
  assert.throws(() => checkDraftOracles(manifest));
});

test("runtime READ updates the key with the input byte", () => {
  for (const byte of [0, 1, 0xa5, 255]) {
    const result = execute(parse(SOURCE_ALPHABET[6]), { input: [byte], fuel: 1 });
    assert.equal(result.state.key, (6 + byte + 1) & 63);
  }
});

test("zero-test inputs cannot share a valid instruction immediately after READ", () => {
  for (let base = 0; base < 64; base += 1) {
    assert.deepEqual(commonNextSymbols(base, [0, 0xa5]), []);
  }
  for (const symbol of SOURCE_ALPHABET) {
    const program = parse(SOURCE_ALPHABET[6] + symbol);
    const outcomes = [0, 0xa5].map(byte => {
      try {
        execute(program, { input: [byte], fuel: 2 });
        return true;
      } catch (error) {
        if (error.code !== "E002") throw error;
        return false;
      }
    });
    assert.ok(outcomes.includes(false));
  }
});

test("arbitrary byte reads cannot be followed by a universally valid symbol", () => {
  assert.deepEqual(reviewFeasibility(), {
    zeroTest: { inputsHex: ["00", "a5"], sharedNextSymbolPossible: false },
    unrestrictedByteRead: { sharedNextSymbolPossible: false }
  });
  assert.throws(() => commonNextSymbols(64, [0]), TypeError);
});
