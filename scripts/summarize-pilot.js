import { readFile } from "node:fs/promises";

export function summarize(rows) {
  if (!Array.isArray(rows)) throw new Error("Expected an array.");
  const groups = { Electa: [], Malbolge: [] };
  const seen = new Set();
  for (const row of rows) {
    if (!row || !["Electa", "Malbolge"].includes(row.language) ||
        typeof row.participant !== "string" || !row.participant ||
        typeof row.task !== "string" || !row.task ||
        !["solved", "timeout", "technical", "withdrawn"].includes(row.status)) {
      throw new Error("Invalid record.");
    }
    const key = JSON.stringify([row.participant, row.task, row.language]);
    if (seen.has(key)) throw new Error("Duplicate record.");
    seen.add(key);
    if (row.status === "solved" && (row.verified !== true ||
        !Number.isFinite(row.seconds) || row.seconds < 0)) {
      throw new Error("Solved records require verified output and elapsed time.");
    }
    groups[row.language].push(row);
  }
  return Object.fromEntries(Object.entries(groups).map(([language, records]) => {
    const solved = records.filter(r => r.status === "solved");
    const eligible = records.filter(r => ["solved", "timeout"].includes(r.status));
    const times = solved.map(r => r.seconds).sort((a,b) => a-b);
    const n = times.length;
    const median = n ? (times[Math.floor((n-1)/2)] + times[Math.floor(n/2)]) / 2 : null;
    return [language, { records: records.length, solved: n,
      timeouts: records.filter(r => r.status === "timeout").length,
      technical: records.filter(r => r.status === "technical").length,
      withdrawn: records.filter(r => r.status === "withdrawn").length,
      solveRate: eligible.length ? n / eligible.length : null,
      medianSuccessfulSeconds: median }];
  }));
}
if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file:").href) {
  try {
    const rows = JSON.parse(await readFile(process.argv[2], "utf8"));
    console.log(JSON.stringify(summarize(rows), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
