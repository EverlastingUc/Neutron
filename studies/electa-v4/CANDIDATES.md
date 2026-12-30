# Behavioral challenge candidates

Status: unvalidated. These tasks require input dependent behavior. Each
submission must halt and produce exactly one output byte. No other output.
Each input is a finite sequence of two raw bytes, followed by EOF. Both
languages receive identical inputs. Values below are hexadecimal.

| ID | Rule |
| --- | --- |
| first | Output the first input byte. |
| second | Output the second input byte. |
| sum | Output the sum of both bytes modulo 256. |
| difference | Output first minus second modulo 256. |
| equal | Output 01 if both bytes match, otherwise 00. |
| maximum | Output the larger unsigned byte. |

The initial input alphabet is 00, 01, 02. Test all nine ordered pairs.
These tasks are exploratory candidates. Electa state dependent decoding may
prevent a single program from handling all cases. A separate program per
input is insufficient. Verify one unchanged source per task and language
against all nine cases before accepting any candidate.

## Selection

Record one source hash per language per task, interpreter versions, output
bytes and termination for every case. Reject or revise any task that cannot
be implemented on both runtimes within the agreed limits. Limit the study
to verified tasks. Distinct tasks may share implementation strategies.
Do not treat feasibility as a measure of human difficulty.

## Protocol

Use the same editor, training time, resource categories and byte checker.
Record time, attempts, hints, success and interruptions. Balance language
order. Record prior experience. Collect informed consent before sessions.
Publish only aggregate results and coded records as appropriate. Report
limitations of the small exploratory sample.
