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

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const bytes = await readFile(manifestUrl);
    const hash = manifestHash(bytes);
    if (process.argv[2] === "--hash") console.log(hash);
    else {
      if (!process.argv[2]) throw new Error("Usage: node scripts/study-report.js <records.json> or --hash");
      const report = summarize(JSON.parse(bytes), hash, JSON.parse(await readFile(process.argv[2], "utf8")));
      console.log(JSON.stringify({manifestSha256: hash, results: report}, null, 2));
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
