# Electa vs Malbolge study plan

Status: planning draft complete. Independent review, pilot, preregistration and
participant data collection remain pending. No difficulty ranking is established.

## 1. Objective

Compare how often the same participants solve matched programming tasks in
Electa and Malbolge under equal time and tool conditions. The study concerns
these tasks, participants and tools. It cannot establish a universal ranking.

## 2. Criteria and design

Use a randomized, counterbalanced within-participant crossover. Assign equal
numbers to Electa-first and Malbolge-first using a concealed, seeded allocation
in blocks within experience strata. Randomize task order independently in each
period and record the assignment. Use the same task briefs and byte oracles,
with equal documentation, reference tools, hints and 900 seconds per task.
Allow a break between periods. Schedule two sessions, each with up to 75 minutes
of scored work plus 15 minutes of standardized training and breaks.

Primary descriptive outcome is the paired solve-rate difference for each task,
Electa minus Malbolge. A solve requires all hidden cases to pass within the
time limit. Record distinct submissions, hints, elapsed seconds, failures,
timeouts and withdrawals. Report paired bootstrap intervals and task-level
counts. Treat comparisons as exploratory, with no universal significance claim.
Report period/order effects and complete-case sensitivity alongside the
all-enrolled analysis. Learning can carry over between periods, so use
counterbalancing and disclose residual carryover.

## 3. Evidence review

- [Technical comparison](TECHNICAL-REVIEW.md) records design differences and
  the limits of historical evidence.
- [Ben Olmstead interview](https://esoteric.codes/blog/interview-with-ben-olmstead)
  provides the creator's account of Malbolge's design and early attempts.
  It supplies no matched Electa measurements.
- [Crossover reporting guidance](https://doi.org/10.1136/bmj.l4378) informs
  sequence and within-participant reporting. It was written for clinical trials,
  so use its relevant design principles as guidance for this programming study.
- The original Malbolge paper linked in the technical review was not accessible
  during this planning review. Verify it and the chosen interpreter during pilot
  preparation. Historical evidence cannot substitute for participant data.

## 4. Eligibility and recruitment

Recruit consenting adults aged 18 or older who can read the task instructions
and have basic programming experience. Exclude study authors, pilot participants
from the main sample, and anyone who has seen the scored solutions. Ask about
prior Electa and Malbolge experience using none, introductory, or experienced
categories for each. Stratify by prior esolang experience (none or any), record
both language categories, and report imbalance. Invite volunteers through
programming communities. Participation is voluntary and unrelated to grades,
employment or access to the project.

## 5. Sample-size plan

Run a separate feasibility pilot with 6–10 participants to check task fairness,
time limits and tool parity. For the main study aim for 100 completers and recruit
125 to allow an assumed 20% attrition. This is a precision target, not a
power guarantee. For a paired binary difference bounded by -1 and 1, the
worst-case standard error is at most 1/sqrt(n) under independent participants.
A normal approximation gives 1.96/sqrt(n) about 0.196 at n=100. This is an
approximate per-task 95% half-width, before multiplicity adjustments. Pilot
results may inform a revised target before preregistration. If resources permit
fewer participants, report the achieved precision and label findings exploratory.
Record all enrolled participants and withdrawals. Never invent missing outcomes.

## 6. Consent and privacy

Use the [consent template](CONSENT.md) before any session. Fill in investigator
contact, storage location, retention deadline and withdrawal procedure first.
Keep consent records separate from pseudonymous outcome data. Limit access to
the study team and publish only suitably anonymized summaries. Do not publish
identifiable submissions or contact details. Obtain any required institutional
review before recruitment. Record consent separately, never in the public repo.

## Planning checklist

- [x] Objective and scope defined
- [x] Outcomes and comparison design specified
- [x] Available evidence reviewed with access limitations recorded
- [x] Eligibility and recruitment plan drafted
- [x] Precision-based sample-size target documented
- [x] Consent template and privacy procedure drafted

Before enrollment, obtain independent review, run the pilot, resolve tool
differences, finalize the consent details and preregister the manifest hash.
