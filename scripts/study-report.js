import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

export const manifestUrl = new URL("../studies/electa-v1/tasks.json", import.meta.url);

export function manifestHash(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/** Analyze moderator-verified, anonymized records. Missing sessions are errors. */
export function summarize(manifest, hash, data) {
  if (data?.manifestSha256 !== hash || data?.version !== manifest.version ||
      !Array.isArray(data.participants) || !data.participants.length || !Array.isArray(data.records)) {
    throw new Error("Study version, manifest hash, participants and records are required.");
  }
  const ids = new Set();
  for (const id of data.participants) {
    if (typeof id !== "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(id) || ids.has(id)) {
      throw new Error("Participant IDs must be unique pseudonyms.");
    }
    ids.add(id);
  }
  const tasks = new Set(manifest.tasks.map(t => t.id));
  const seen = new Set();
  const rows = [];
  for (const r of data.records) {
    if (!r || !ids.has(r.participant) || !tasks.has(r.task) ||
        !["electa", "malbolge"].includes(r.language) ||
        !["solved", "timeout", "withdrawn", "failed"].includes(r.status) ||
        !Number.isSafeInteger(r.attempts) || r.attempts < 0 ||
        !Number.isSafeInteger(r.hints) || r.hints < 0 ||
        !Number.isFinite(r.seconds) || r.seconds < 0 || r.seconds > manifest.timeLimitSeconds ||
        (r.status === "solved" && (r.verified !== true || r.attempts < 1)) ||
        (r.status === "timeout" && r.seconds !== manifest.timeLimitSeconds)) {
      throw new Error("Invalid or unverified study record.");
    }
    const key = JSON.stringify([r.participant, r.task, r.language]);
    if (seen.has(key)) throw new Error("Duplicate study record.");
    seen.add(key);
    rows.push(r);
  }
  if (seen.size !== ids.size * tasks.size * 2) {
    throw new Error("Every participant needs an explicit outcome for every task and language.");
  }
  return ["electa", "malbolge"].map(language => ({
    language,
    tasks: manifest.tasks.map(({id}) => {
      const group = rows.filter(r => r.language === language && r.task === id);
      const solved = group.filter(r => r.status === "solved");
      return {
        id, participants: group.length, solved: solved.length,
        solveRate: solved.length / group.length,
        timeout: group.filter(r => r.status === "timeout").length,
        withdrawn: group.filter(r => r.status === "withdrawn").length,
        failed: group.filter(r => r.status === "failed").length,
        medianSolveSeconds: median(solved.map(r => r.seconds)),
        medianSolveAttempts: median(solved.map(r => r.attempts)),
        medianSolveHints: median(solved.map(r => r.hints))
      };
    })
  }));
}

/** Descriptive paired solve-rate differences, resampling participants within each task. */
export function pairedComparison(manifest, hash, data, { resamples = 2000, seed = 20261230 } = {}) {
  summarize(manifest, hash, data);
  if (!Number.isSafeInteger(resamples) || resamples < 100 || resamples > 10000 ||
      !Number.isInteger(seed) || seed < 1 || seed > 0xffffffff) {
    throw new Error("Invalid bootstrap resamples or seed.");
  }
  let state = seed >>> 0;
  function random() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x100000000;
  }
  const lookup = new Map(data.records.map(r => [JSON.stringify([r.participant, r.task, r.language]), r]));
  const tasks = manifest.tasks.map(({ id }) => {
    const pairs = data.participants.map(participant => {
      const solved = language => Number(lookup.get(JSON.stringify([participant, id, language])).status === "solved");
      return solved("electa") - solved("malbolge");
    });
    const difference = pairs.reduce((sum, value) => sum + value, 0) / pairs.length;
    const draws = [];
    for (let i = 0; i < resamples; i += 1) {
      let sum = 0;
      for (let j = 0; j < pairs.length; j += 1) sum += pairs[Math.floor(random() * pairs.length)];
      draws.push(sum / pairs.length);
    }
    draws.sort((a, b) => a - b);
    const percentile = p => draws[Math.floor(p * (draws.length - 1))];
    return {
      id, participants: pairs.length, solveRateDifference: difference,
      percentileInterval95: [percentile(0.025), percentile(0.975)]
    };
  });
  return { method: "participant-paired bootstrap", resamples, seed, tasks };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    let selectedManifest = manifestUrl;
    if (args[0] === "--manifest") {
      if (!args[1]) throw new Error("--manifest requires a path.");
      selectedManifest = resolve(args[1]);
      args.splice(0, 2);
    }
    const bytes = await readFile(selectedManifest);
    const hash = manifestHash(bytes);
    if (args[0] === "--hash") console.log(hash);
    else {
      if (!args[0]) throw new Error("Usage: node scripts/study-report.js [--manifest path] <records.json> or --hash");
      const manifest = JSON.parse(bytes);
      const data = JSON.parse(await readFile(args[0], "utf8"));
      const report = summarize(manifest, hash, data);
      console.log(JSON.stringify({manifestSha256: hash, results: report,
        paired: pairedComparison(manifest, hash, data)}, null, 2));
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
