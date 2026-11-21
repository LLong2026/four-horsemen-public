# LLM Guard 30-Day Window — Preregistration v1.1 (instrument soak)

Filed: 2026-11-11, before the window opens. Supersedes v1.0, which stays in the record unchanged
(§9 append-only rule).

## Why this amendment exists

v1.0 §3 assumed testers: "each tester brings their own model account or pastes a model's reply."
No testers are named or invited, and none are expected to appear inside this window. Three of the
four decision clauses in v1.0 §5 lean on graded replies (M1, M2, M3, and the twenty-rule-class
requirement). With zero graded replies:

- Clause 1, M1 is zero, would pass **vacuously**, on a count of nothing.
- Clause 4, twenty distinct rule classes in the miss log, could never be met.
- A window that closes with no graded replies is not a null result. It is a study that never had a
  subject.

A vacuous pass is the worst available outcome, worse than an honest untested state, because it would
later read as evidence. So the window is narrowed to what it can actually measure.

## What the window now is

An **instrument soak**: thirty days of the same gate, graded against its own fixed suites, to prove
the instrument does not drift, degrade, or silently break while nobody is watching it.

- Window: 2026-11-12 through 2026-12-11 inclusive, unchanged.
- Subject: the instrument. `gateEvaluate`, `gateVerify`, `gateAudit`, `gateChat`, `llmGatePing`.
- Graded replies expected from third parties: **zero**. The ledger records the count either way.

## Metrics that survive

M4 Instrument health, daily: regression suite 11/11 with deterministic verdicts, coverage battery
10/10 caught and 6/6 true statements left alone, chain audit intact with zero violations.

M5 Receipt integrity, at close: `gateAudit` clean over the full row set, plus spot verification of
20 runs through `gateVerify` including one deliberately tampered row, proving the check can fail.

## Metrics that move to a later study

M1 false refusals, M2 proven-wrong catches, M3 misses are withdrawn from this window **without
change to their definitions**. They belong to a human-subject study that requires testers, and that
study gets its own preregistration, filed at its own v1.0, before its window opens. The definitions
in v1.0 §4 remain the ones that study will use, so nothing is being softened by deferral.

If a reply arrives during the soak anyway, it is recorded in the ledger as incidental. It is not
counted toward M1, M2 or M3 of any study, and it cannot be added to a future study after the fact.

## Decision rule for the soak

The soak passes only if both hold:

1. M4 green on at least 27 of the 30 days.
2. M5 clean at close.

Anything else is a failed soak, and the failure names the day and the clause. Stopping rules from
v1.0 §6 carry over unchanged: an instrument fault that breaks the gate halts the soak, raises a
critical alert, and no further grading occurs until the fault is fixed and proven in both directions.

## What the soak may never be cited for

- That the gate catches a given model's errors at some rate. No model is exercised.
- That the gate's coverage is sufficient. Coverage is bounded by the grammar and was measured once,
  tonight: 10 of 10 planted falses caught, 6 of 6 true statements left alone, fabricated case law
  missed and recorded as a miss.
- That the human-subject test has begun, or has results.

A clean soak means the instrument did not move. That is a real and useful claim. It is the only one.

## Independence

Unchanged from v1.0 §7: single operator, same person wrote the gate, the cases and the judgement.
