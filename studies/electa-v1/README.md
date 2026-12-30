# Electa comparison study draft

**Do not preregister this task set.** The [challenge review](CHALLENGE-REVIEW.md)
found input-dependent tasks incompatible with the current Electa decoder.
See the [v2 candidates](../electa-v2/README.md) for output-only replacements
verified against both runtimes. Independent difficulty review remains pending.

The [study plan](STUDY-PLAN.md) covers objectives, evidence, eligibility,
sample-size planning and the [consent template](CONSENT.md). Independent
review and pilot approval are pending.

The task file contains language-neutral briefs and byte-level test cases.
These are proposed scored tasks. Independent review and piloting must check
that the tasks, tools and time budget are fair for both languages before
registration. The starter fixtures remain separate.

## Before collecting data

1. Recruit consenting independent participants and record prior experience
   using a consistent rubric. Use pseudonyms in the analysis data.
2. Prepare equivalent language documentation, reference interpreters and
   submission procedures. Independently validate the Malbolge environment
   against each task's byte oracle.
3. Counterbalance language order across participants and randomize task
   order within each language. Record the assignment and tool versions.
4. Freeze the manifest and record its SHA-256 with
   `node scripts/study-report.js --hash`. Archive the protocol and hash before
   the first session. A changed task set requires a new study version.
5. Give each task the same time limit. Record distinct submissions, hints,
   elapsed seconds and outcome. A moderator must run submissions against
   all cases before marking a result verified. Record withdrawals and failures.

## Analysis

Provide a JSON file with version, manifestSha256, participants and records.
Each participant needs one record per task and language, including explicit
withdrawals. Record fields are participant, task, language (electa or malbolge),
status (solved, timeout, withdrawn or failed), attempts, hints, seconds and
verified. Solved records require verified true. Timeouts use the full time limit.

Run `node scripts/study-report.js path/to/records.json` to produce per-task
solve rates, counts and medians among successful participants, plus paired
solve-rate differences (Electa minus Malbolge). The report includes a seeded
participant-paired bootstrap percentile interval for each task. Rates include
withdrawals in the denominator. Report withdrawals separately and consider
sensitivity analyses before drawing comparative conclusions. Intervals are
descriptive, especially with small samples, and do not establish a universal
difficulty ranking. The tool does not adjust for multiple comparisons.

No participant data or study results are included. The reporting tool trusts
moderator verification and does not independently validate submitted programs.
