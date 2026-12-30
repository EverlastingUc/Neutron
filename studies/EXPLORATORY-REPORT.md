# Electa versus Malbolge exploratory report

## Findings

- V3: six fixed output tasks passed exact byte and termination checks in
  both runtimes. See [evidence](electa-v3/TECHNICAL-VALIDATION.json).
- Internal review found substantial reuse of straight line strategies.
  These tasks are useful for smoke tests. They do not measure human difficulty.
- V4: six input dependent candidates have specified byte oracles.
  A bounded Electa search found no solutions. This is not an impossibility
  proof. No candidate passed the dual runtime verifier.
  See [search results](electa-v4/FEASIBILITY-RESULTS.md).

## Conclusion

There is insufficient evidence to rank the languages by human programming
difficulty. No participant sessions or measured solve times are available.

## Work remaining for a measured comparison

1. Select meaningful tasks with a verified unchanged solution for every input
   in both languages. Revise or discard tasks that fail.
2. Freeze the tasks, documentation, tool policy and scoring.
3. Enroll consenting volunteers and collect balanced sessions in both languages.
4. Analyze paired results, timeouts, hints and order effects.
5. Report the observed results and limitations of the sample.

The internal review was performed by the project assistant. Independent review
is desirable for stronger evidence. The present results are exploratory.
