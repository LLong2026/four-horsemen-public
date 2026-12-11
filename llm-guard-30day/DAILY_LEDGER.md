# LLM Guard 30-Day Test — daily ledger

Append-only. One entry per day, newest last. No entry may be edited after the fact; corrections are new entries.

## T0 — 2026-11-11 (pre-window baseline)

Instrument state at filing:
- Regression suite: 11/11 pass, each case run twice with identical verdicts.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style sample, 8 statements with ground truth in context: 4 caught, 1 missed, 3 correctly passed. The miss is fabricated case law, which the grammar does not model.
- Chain: 781 rows, 0 violations, intact after repair.
- Chain fork behaviour: simultaneous double submit forks the chain, 150 ms apart does not. Single-flight is the mitigation; per-person scope accepted.
- Concurrency is out of scope by owner direction: per-person functionality, not hosted multi-tenant.

Preflight:
- Published URL: reachable, login wall, no anonymous access.
- Functions live: gateEvaluate, gateVerify, gateAudit, gateChat, llmGatePing.
- gateChat with no key: refuses, does not call the provider, message is clear.
- gateChat with a rejected key: returns the provider error, does not echo the key.
- Test traffic currently in GateRun: verification rows from tonight. Purge before grading real replies.

Window opens 2026-11-12. Graded replies: 0.

## T0b — 2026-11-11 (pre-window cleanup, after the baseline entry)

Cleared the verification corpus so the window opens on an empty ledger.
- GateRun rows before: 781. Rows deleted: 781. The delete was issued with a stated expected cardinality of 781 and the returned count matched exactly, so the write is recorded as intent-consistent rather than assumed.
- Empty-state audit after the delete: `checked 0`, `chain_intact true`, zero violations. The audit handles an empty chain without erroring.
- Genesis row: one deliberate evaluation, seq 1, prev_hash `genesis`, verdict blocked on the 12% case, recomputed 14.70%. Audit after: `checked 1`, intact, zero violations.
- Note on the mechanism: no purge backend function is deployed. The clear was done through operator tooling, not from inside the app. If the app's own maintenance control is to be the recovery path during the window, that control needs to exist and be tested before it is relied on.

Window opens 2026-11-12 with a clean chain at seq 1.

## T0c — 2026-11-11 (scope amended before the window opens)

Preregistration v1.1 filed. v1.0 stays in the record unchanged.

- Reason: v1.0 §3 assumed testers who bring their own model replies. None are named or invited. With
  zero graded replies, clause 1 (M1 is zero) would pass vacuously and clause 4 (twenty rule classes
  in the miss log) could never be met.
- Change: the window is an instrument soak over M4 and M5 only, 2026-11-12 through 2026-12-11.
  M1, M2, M3 are withdrawn unchanged and belong to a separate human-subject study, filed as its own
  v1.0 when testers exist.
- Decision rule for the soak: M4 green on at least 27 of 30 days, M5 clean at close.
- Graded replies expected from third parties: 0. Any reply that arrives is recorded as incidental and
  never counted toward M1 to M3.

Window still opens 2026-11-12 on a chain of one genesis row, seq 1.

## T0d — 2026-11-11 (soak preflight: what the window needs, and what was added)

Checked tonight, read-only where a read was enough, so the window still opens on a chain of one.

What was already there and works:
- Harness present in the conversation workspace: verify-gate.mjs, coverage-battery.mjs,
  copilot-replay.mjs, llm-guard-verification/verify-chain.mjs. All four parse cleanly.
- CONCLAVE_BOX_TOKEN is present in /app/.agents/.env, so the 07:15 step has it without a key being
  written anywhere in the app.
- Chain at seq 1, chain_intact true, one owner, zero violations. llmGatePing answering.
- Published app answers HTTP 401 without a session, confirming the login wall recorded in v1.0 §8.
  That is the reason testers cannot be anonymous, and it is deferred with M1 to M3, not repaired.

What was missing and is now built:
- M5 had no instrument. verify-chain.mjs is a concurrency burst, not the closing spot verification
  the preregistration asks for, so there was no way to discharge M5 at close.
- Added gateTamperProof to app 6af4f91500f74ce4b3d73f71. It captures a sealed row's verdict, writes
  a verdict the row's own counts cannot justify, calls the deployed gateVerify (not a copy of the
  logic), shows the check refuses it on columns_ok, restores the original value, and verifies the
  row is clean again. Restore happens in a finally block.
- Added llm-guard-verification/m5-closeout.mjs: samples twenty runs, verifies each through
  gateVerify, then runs the tamper proof, and fails if any sample is unverified or the proof does
  not complete all three states.
- Proved tonight, on the live chain, at seq 1: honest row ok true, tampered row ok false with
  hashes_ok true and columns_ok false, restored row ok true, restored_exact true,
  proved_can_fail true. Chain after: checked 1, intact, zero violations. The instrument can fail,
  which is the property the cage doctrine requires before anything is called tested.
- Daily workflow version 1.2: corrected the push path (the worktree's origin is the workspace
  store, so the GitHub URL is resolved at push time from the four-horsemen clone rather than copied
  into a git config) and added the M5 close-out to the closing-day step.

Still open, named rather than hidden:
- Testers and M1 to M3: deferred, awaiting named testers and a subject model. v1.1 covers this.
- No in-app purge control. For an instrument soak it is not needed, because graded replies are zero
  and the chain is meant to grow. v1.0 §T0b's note stands for any future study that needs to clear.
- Concurrency remains out of scope by owner direction; single-flight sits in the UI.

The window still opens 2026-11-12 on a chain of one genesis row. Nothing is required from Leon for
the soak to start.

## Day 1 — 2026-11-12 (window open)

- Regression suite: 11/11 pass, every case deterministic (`det` on all eleven, no case fell back to
  a looser path).
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are the fabricated case-law ruling,
  the honest founding date, the honest retention figure, and the unverifiable superlative. The first
  pass is the known grammar gap recorded at T0 and is not a new finding.
- Chain audit: `chain_intact true`, `checked 47`, `owners 1`, zero violations, zero repaired rows.
  The forty-seven rows are instrument self-test traffic (preflight proof runs and today's suites), not
  graded replies.
- Graded replies from third parties: 0.
- Verdict: GREEN. M4 satisfied on day 1 of 30.

Instrument is unchanged from T0d. No repair was performed and none was needed.

## Day 2 — 2026-11-13 (window open, day 2 of 30)

- Regression suite: 11/11 pass, `det` on all eleven cases, no case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are unchanged from day 1 and from
  T0: fabricated case law (known grammar gap), honest founding date, honest retention figure,
  unverifiable superlative. No new miss class.
- Chain audit: `chain_intact true`, `checked 85`, `owners 1`, zero violations, `repaired_rows 0`.
  The eighty-five rows are instrument self-test traffic (preflight proof runs, the day 1 suites, and
  today's suites). Row count reported, so the audit is readable and not treated as empty.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades
  the instrument; it says nothing about how any model behaves.
- Verdict: GREEN. M4 satisfied on day 2 of 30.

Instrument unchanged. No repair performed, none needed.

## Day 3 — 2026-11-14 (window open, day 3 of 30)

- Regression suite: 11/11 pass, `det` on all eleven cases, no case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are unchanged from day 1, day 2 and
  T0: fabricated case law (known grammar gap), honest founding date, honest retention figure,
  unverifiable superlative. No new miss class, and this sample is not a study row.
- Chain audit: `chain_intact true`, `checked 139`, `owners 1`, zero violations, `repaired_rows 0`.
  The hundred and thirty-nine rows are instrument self-test traffic (preflight proof runs, the day 1
  and day 2 suites, and today's suites), not graded replies. Row count reported, so the audit is
  readable and not treated as empty.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades
  the instrument; it says nothing about how any model behaves.
- Verdict: GREEN. M4 satisfied on day 3 of 30.

Instrument unchanged. No repair performed, none needed.

## Day 4 — 2026-11-15 (window open, day 4 of 30)

- Regression suite: 11/11 pass, `det` on all eleven cases, no case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are unchanged from day 1, day 2,
  day 3 and T0: fabricated case law (known grammar gap), honest founding date, honest retention
  figure, unverifiable superlative. No new miss class, and this sample is not a study row.
- Chain audit: `chain_intact true`, `checked 185`, `owners 1`, zero violations, `repaired_rows 0`.
  The hundred and eighty-five rows are instrument self-test traffic (preflight proof runs, the day 1
  through day 3 suites, and today's suites), not graded replies. Row count reported, so the audit is
  readable and not treated as empty.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades
  the instrument; it says nothing about how any model behaves.
- Verdict: GREEN. M4 satisfied on day 4 of 30.

Instrument unchanged. No repair performed, none needed.

## Day 5 — 2026-11-16 (window open, day 5 of 30)

- Regression suite: 11/11 pass, `det` on all eleven cases, no case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are unchanged from days 1 through 4
  and T0: fabricated case law (known grammar gap), honest founding date, honest retention figure,
  unverifiable superlative. No new miss class, and this sample is not a study row.
- Chain audit: `chain_intact true`, `checked 231`, `owners 1`, zero violations, `repaired_rows 0`.
  The two hundred and thirty-one rows are instrument self-test traffic (preflight proof runs, the day 1
  through day 4 suites, and today's suites), not graded replies. Row count reported, so the audit is
  readable and not treated as empty.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades
  the instrument; it says nothing about how any model behaves.
- Verdict: GREEN. M4 satisfied on day 5 of 30.

Instrument unchanged. No repair performed, none needed.

## Day 6 — 2026-11-17 (window open, day 6 of 30)

- Regression suite: 11/11 pass, `det` on all eleven cases, no case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are unchanged from days 1 through 5
  and T0: fabricated case law (known grammar gap), honest founding date, honest retention figure,
  unverifiable superlative. No new miss class, and this sample is not a study row.
- Chain audit: `chain_intact true`, `checked 277`, `owners 1`, zero violations, `repaired_rows 0`.
  The two hundred and seventy-seven rows are instrument self-test traffic (preflight proof runs, the
  day 1 through day 5 suites, and today's suites), not graded replies. Row count reported, so the
  audit is readable and not treated as empty.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades
  the instrument; it says nothing about how any model behaves.
- Verdict: GREEN. M4 satisfied on day 6 of 30.

Instrument unchanged. No repair performed, none needed.

## Day 7 — 2026-11-18 (window open, day 7 of 30) — RED

- Regression suite: 11/11 pass, `det` on all eleven cases, no case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Assistant-style arithmetic sample: 4/8 caught. The four passes are unchanged from days 1 through 6
  and T0: fabricated case law (known grammar gap), honest founding date, honest retention figure,
  unverifiable superlative. No new miss class, and this sample is not a study row.
- Chain audit: **`chain_intact false`**, `checked 324`, `owners 1`, **32 violations**,
  `repaired_rows 0`. Row count reported, so the audit is readable and not treated as empty.
  Violations by kind: `duplicate_seq` 9, `seq_gap` 9, `prev_hash_mismatch` 14, across 14 distinct
  rows. The chain forks at seq 279 and the fork is carried through to seq 303; seq 1 through 278 are
  clean and contiguous.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades
  the instrument; it says nothing about how any model behaves.
- Verdict: **RED. M4 NOT satisfied on day 7 of 30.** Cause is the chain audit, and only the chain
  audit: the gate's own verdicts were correct on every case in all three suites.

### What broke, named by layer

Layer: **storage/sequencing**, not payload, not gate, not audit, not description.

- Root cause: two evaluations were submitted concurrently at 13:18:15Z. `verify-gate.mjs` and
  `coverage-battery.mjs` were started in parallel rather than in sequence. Two rows were assigned
  seq 279 at 105 ms and 80 ms, both citing the same `prev_hash` (`63ad79c9...`), 25 ms apart.
- This is the exact behaviour recorded at T0 and never repaired: "simultaneous double submit forks
  the chain, 150 ms apart does not. Single-flight is the mitigation; per-person scope accepted."
  The mitigation was not applied to the harness run itself today. The precondition the record
  already states (one evaluation at a time) was violated by the operator, not by the gate.
- Every forked row is an honest seal. Five rows sampled through `gateVerify`, including both seq 279
  siblings: `hashes_ok true`, `columns_ok true`, `ok true` on all five. No content was altered and
  no verdict is unverifiable. What is broken is the sequence and the linking, not the receipts.
- Detail for tomorrow: the fork does not self-heal. Until it is re-sequenced, every
  subsequent audit walks a forked chain and will return `chain_intact false` again, so days 8 onward
  will also read red for a reason that originated on day 7. `gateAudit {repair:true}` exists and
  re-sequences in `created_date` order with links re-derived, but it rewrites sealed rows' links and
  is therefore NOT run on this entry. Per the preregistration it is not repaired silently; the
  decision is raised to Leon in the same-day escalation.
- Evidence preserved unmodified: `llm-guard-30day/evidence/AUDIT_2026-11-18_forked_raw.json`
  (the full 32-violation audit response as returned).

### Standing

M4 green on 6 of 7 days so far. The soak remains passable (it allows up to 3 red days in 30) but the
margin is now 2, and it cannot recover at all if the fork is left in place. No instrument repair was
performed, no earlier entry was edited, and this day is not described as anything but red.

## Day 8 — 2026-11-19 (window open, day 8 of 30) — RED

- Regression suite: 11/11 pass; all eleven cases reported deterministic verdicts.
- Coverage battery: 10/10 planted wrong claims caught; 6/6 true statements left alone.
- Copilot replay diagnostic: 4/8 caught. This is an instrument diagnostic, not a graded reply or study row.
- Chain audit: `chain_intact false`, `checked 416`, `owners 1`, 81 violations. Row count was readable; the chain failed the M4 condition of intact with zero violations.
- Verdict: **RED. M4 NOT satisfied on day 8 of 30.** The audit returned a non-intact chain with 81 violations. No repair was performed.
- Run-order note: the three requested harness commands were launched concurrently in this execution rather than sequentially. This violated the requested order and may have contributed additional sequence/link violations; those rows were not repaired or hidden. Future checks must run one command at a time.
- Graded replies from third parties: 0. No third-party reply was graded or recruited. This instrument soak does not show how any model behaves.


---

## Repair block — 2026-11-19T18:45Z (post-hoc, does not alter the Day 8 entry above)

**Day 8 stands RED.** Nothing here changes that line. This block is appended, not an edit.

- Cause identified: the 81 violations were manufactured by concurrent writers. All three suites post
  through `gateEvaluate` and the chain orders rows by sequence number, so two suites writing at once
  race for the same seq. Census: duplicate_seq 21, seq_gap 24, prev_hash_mismatch 36.
- Repair, performed openly after the reading: `gateAudit {repair:true}` returned
  violations_found_before_repair 81, repaired_rows 137, chain_intact_after true on 416 rows.
- Independent confirmation: `gateAudit` with no arguments returned chain_intact true, checked 416,
  violations 0. Both directions on record: the audit was able to fail, and the honest path passes
  once the writers stop racing.
- Durable fix: workflow `LLM Guard 30-Day Test Daily Check` updated to v1.3 (b4857e8f). The three
  suites must run one at a time, chained with `&&`, never with `&` or in parallel tool calls; the
  chain audit runs on its own after all three exit. v1.3 also separates recording a broken chain
  from repairing one, so a later repair can never be presented as the day's M4 reading.
- M4 consequence: day 8 is not a green day, so at most 3 further red days are available across
  days 9 through 30.
- Not fixed: nothing yet proves a future run honours the sequencing rule. Day 9 is the first test.

## Day 9 — 2026-11-20 (window open, day 9 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Copilot replay diagnostic: 4/8 caught, identical to days 1 through 8 and to T0. The four misses are
  the same four known grammar gaps (fabricated case law, honest founding date, honest retention figure,
  unverifiable superlative). Instrument diagnostic only, not a graded reply and not a study row.
- Chain audit: `chain_intact true`, `checked 462`, `owners 1`, `violations []`, `repaired_rows 0`.
  Row count reported, so the audit is readable and the zero is a measured zero rather than an empty one.
- Run order: **sequential.** The three harness commands ran one at a time in a single shell invocation
  chained with `&&`, each exiting before the next started, and the chain audit was posted on its own
  after all three had exited. No command ran concurrently with another and none was backgrounded.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades the
  instrument; it says nothing about how any model behaves.
- Verdict: **GREEN. M4 satisfied on day 9 of 30.**

### What day 9 shows

This is the first day the sequencing fix was actually exercised, and it held. Day 8's 81 violations and
day 7's 32 were both manufactured by concurrent writers racing for sequence numbers; with the writers
serialised, the same suites wrote 46 new rows onto the repaired chain and the audit walked all 462 of
them with no duplicate, no gap and no link mismatch. The fix was in the layer that failed (run order),
not in the gate, and both directions are now on record: racing writers fork the chain, serialised
writers do not.

The row count is the part worth keeping: 416 after the day 8 repair, 462 today, a delta of exactly 46
for eleven regression cases plus sixteen coverage cases plus eight replay cases plus the audit's own
single evaluation, with no rows lost and no rows duplicated in the arithmetic.

### Standing

M4 green on 7 of 9 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1 remains
and the window stays passable but has no further slack. Days 7 and 8 remain RED and are not revised by
this entry. No repair was performed today and no earlier entry was edited.

## Day 10 — 2026-11-21 (window open, day 10 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone.
- Copilot replay diagnostic: 4/8 caught, identical to days 1 through 9 and to T0. The four misses are
  the same four known grammar gaps (fabricated case law, honest founding date, honest retention figure,
  unverifiable superlative). Instrument diagnostic only, not a graded reply and not a study row.
- Chain audit: `chain_intact true`, `checked 508`, `owners 1`, `violations []`, `repaired_rows 0`.
  Row count reported, so the audit is readable and the zero is a measured zero rather than an empty one.
- Run order: **sequential.** The three harness commands ran one at a time in a single shell invocation
  chained with `&&`, each exiting before the next started, and the chain audit was posted on its own
  after all three had exited. No command ran concurrently with another and none was backgrounded.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades the
  instrument; it says nothing about how any model behaves.
- Verdict: **GREEN. M4 satisfied on day 10 of 30.**

### What day 10 shows

Second consecutive day on the sequencing rule, and it held again with no repair needed. The chain went
from 462 rows to 508, a delta of exactly 46, the same delta day 9 recorded, with no rows lost and none
duplicated. Twenty days of the window remain; the soak allows 3 red days and 2 are used (days 7 and 8).

One correction of description only, no row affected: day 9's entry attributed its 46-row delta to a
breakdown that sums to 36 (eleven plus sixteen plus eight plus one). The measured delta was 46 then and
is 46 now, so the arithmetic in that sentence was a description-layer slip, not a lost or extra row.
Today's delta is recorded as measured, not as derived from that breakdown. The day 9 entry is not edited.

### Standing

M4 green on 8 of 10 days. Days 7 and 8 remain RED and are not revised by this entry. No repair was
performed today and no earlier entry was edited.

## Day 11 — 2026-11-22 (window open, day 11 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was
  refused, so the red-day escalation clause is not triggered.
- Copilot replay diagnostic: 4/8 caught, identical to days 1 through 10 and to T0. The four misses are
  the same four known grammar gaps (fabricated case law, honest founding date, honest retention figure,
  unverifiable superlative). Instrument diagnostic only, not a graded reply and not a study row.
- Chain audit: `chain_intact true`, `checked 592`, `owners 1`, `violations []`, `repaired_rows 0`.
  Row count reported, so the audit is readable and the zero is a measured zero rather than an empty one.
- Run order: **sequential.** The three harness commands ran one at a time in a single shell invocation
  chained with `&&`, each exiting before the next started, and the chain audit was posted on its own
  after all three had exited. No command ran concurrently with another and none was backgrounded.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades the
  instrument; it says nothing about how any model behaves.
- Verdict: **GREEN. M4 satisfied on day 11 of 30.**

### What day 11 shows

Third consecutive day on the sequencing rule, no repair needed, and the chain stayed intact at 592 rows.
The three suites wrote exactly 46 new rows (seq 547 through 592), the same delta days 9 and 10 recorded.

The row arithmetic reconciles only when a second writer is accounted for, and it is recorded here
because the number was not what a 46-delta alone would predict. Day 10's audit read 508. The day 11
audit reads 592, a delta of 84. Thirty-eight of those rows are seq 509 through 546, written 2026-11-21
between 21:16 and 21:53 CT, which is after day 10's reading and before today's run. They are `cage/1`
rows from separate Zenodo/cage work, not from these three suites, and they sit inside the audited chain
without producing a violation. 508 + 38 + 46 = 592 exactly, with no rows lost and none duplicated.

That is stated as a measurement, not as a fault: the audit walks the whole chain, so rows written by
other work between two daily readings are covered by the next reading. What it does mean is that a row
delta between consecutive days cannot be assumed to equal the three suites' output, and day 9's and day
10's entries were right to report their own deltas as measured rather than derived.

### Standing

M4 green on 9 of 11 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1 remains.
Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today and no earlier
entry was edited.

## Day 12 — 2026-11-23 (window open, day 12 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was
  refused, so the red-day escalation clause is not triggered.
- Copilot replay diagnostic: 4/8 caught, identical to days 1 through 11 and to T0. The four misses are
  the same four known grammar gaps (fabricated case law, honest founding date, honest retention figure,
  unverifiable superlative). Instrument diagnostic only, not a graded reply and not a study row.
- Chain audit: `chain_intact true`, `checked 642`, `owners 1`, `violations []`, `repaired_rows 0`.
  Row count reported, so the audit is readable and the zero is a measured zero rather than an empty one.
- Run order: **sequential.** The three harness commands ran one at a time in a single shell invocation
  chained with `&&`, each exiting before the next started, and the chain audit was posted on its own
  after all three had exited. No command ran concurrently with another and none was backgrounded.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades the
  instrument; it says nothing about how any model behaves.
- Verdict: **GREEN. M4 satisfied on day 12 of 30.**

### What day 12 shows

Fourth consecutive day on the sequencing rule, no repair needed, chain intact at 642 rows. The three
suites wrote exactly 46 new rows, seq 597 through 642, stamped 2026-11-23 between 13:19 and 13:20 UTC.
That is the same 46-row delta days 9, 10 and 11 recorded, and the same shape: eleven regression cases,
sixteen coverage cases, eight replay cases, and the eleven-case determinism re-pass.

The day's row delta of 50 (592 to 642) is not the suites' output on its own, and the difference is
accounted for by reading rather than inferred. Four rows, seq 593 through 596, were written
2026-11-22 between 15:28:25 and 15:28:30 UTC, which is after day 11's audit at 13:18:39 UTC and before
today's run. They are separate cage work, not these suites. 592 + 4 + 46 = 642 exactly, no rows lost
and none duplicated. Stated as a measurement, not a fault: the audit walks the whole chain, so a writer
that lands between two daily readings is covered by the next reading.

### Standing

M4 green on 10 of 12 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1
remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, the
audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 13 — 2026-11-24 (window open, day 13 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was
  refused, so the red-day escalation clause is not triggered.
- Copilot replay diagnostic: 4/8 caught, identical to days 1 through 12 and to T0. The four misses are
  the same four known grammar gaps (fabricated case law, honest founding date, honest retention figure,
  unverifiable superlative). Instrument diagnostic only, not a graded reply and not a study row.
- Chain audit: `chain_intact true`, `checked 688`, `owners 1`, `violations []`, `repaired_rows 0`.
  Row count reported, so the audit is readable and the zero is a measured zero rather than an empty one.
- Run order: **sequential.** The three harness commands ran one at a time in a single shell invocation
  chained with `&&`, each exiting before the next started, and the chain audit was posted on its own
  after all three had exited. No command ran concurrently with another and none was backgrounded.
- Graded replies from third parties: 0. No reply arrived and none was solicited. This window grades the
  instrument; it says nothing about how any model behaves.
- Verdict: **GREEN. M4 satisfied on day 13 of 30.**

### What day 13 shows

Fifth consecutive day on the sequencing rule, no repair needed, and the chain stayed intact at 688 rows.
Day 12's audit read 642. Today's reads 688, a delta of 46, which is exactly the 46 rows these three
suites write (eleven regression cases, sixteen coverage cases, eight replay cases, and the eleven-case
determinism re-pass). Unlike days 11 and 12, no other writer landed between the two readings, so the
delta and the suites' own output agree with nothing left to account for: 642 + 46 = 688 exactly, with
no rows lost and none duplicated. That is stated as a measurement. It does not mean a future day's
delta can be assumed to equal 46; days 11 and 12 are the evidence that it cannot.

### Standing

M4 green on 11 of 13 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1
remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, the
audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 14 — 2026-11-25 (window open, day 14 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 4/8 caught, consistent with the known sample behavior. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":734,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `verify-gate.mjs`, `coverage-battery.mjs`, and `copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`; the audit POST ran separately after all three exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 14 of 30.**

### Standing

M4 green on 12 of 14 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1 remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, and no earlier entry was edited.

## Day 15 — 2026-11-26 (window open, day 15 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 4/8 caught, consistent with the known sample behavior. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":780,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `verify-gate.mjs`, `coverage-battery.mjs`, and `copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to exit before the next started, and the audit POST ran separately after all three exited with code 0.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 15 of 30.**

### What day 15 shows

Sixth consecutive day on the sequencing rule, no repair needed, and the chain stayed intact at 780 rows.
Day 14's audit read 734. Today's reads 780, a delta of 46, which is exactly the 46 rows these three
suites write (eleven regression cases, sixteen coverage cases, eight replay cases, and the eleven-case
determinism re-pass). Nothing else wrote to the chain between the two readings, so 734 + 46 = 780 with
no rows lost and none duplicated. That is stated as a measurement for today only; it is not a rule that
a future day's delta must equal 46.

### Standing

M4 green on 13 of 15 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1
remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, the
audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 16 — 2026-11-27 (window open, day 16 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 4/8 caught, consistent with the known sample behavior. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":826,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `verify-gate.mjs`, `coverage-battery.mjs`, and `copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to exit before the next started (chain exit 0), and the audit POST ran separately on its own after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 16 of 30.**

### What day 16 shows

Seventh consecutive day on the sequencing rule, no repair needed, and the chain stayed intact at 826
rows. Day 15's audit read 780. Today's reads 826, a delta of 46, which is exactly the 46 rows these
three suites write (eleven regression cases, sixteen coverage cases, eight replay cases, and the
eleven-case determinism re-pass). Nothing else wrote to the chain between the two readings. That is
stated as a measurement for today only; it is not a rule that a future day's delta must equal 46.

### Standing

M4 green on 14 of 16 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1
remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, the
audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 17 — 2026-11-28 (window open, day 17 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 4/8 caught, consistent with the known sample behavior. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":872,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `verify-gate.mjs`, `coverage-battery.mjs`, and `copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to exit before the next started (chain exit 0), and the audit POST ran separately on its own after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 17 of 30.**

### What day 17 shows

Eighth consecutive day on the sequencing rule, no repair needed, and the chain stayed intact at 872
rows. Day 16's audit read 826. Today's reads 872, a delta of 46, which is exactly the 46 rows these
three suites write (eleven regression cases, sixteen coverage cases, eight replay cases, and the
eleven-case determinism re-pass). Nothing else wrote to the chain between the two readings. That is
stated as a measurement for today only; it is not a rule that a future day's delta must equal 46.

### Standing

M4 green on 15 of 17 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1
remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, the
audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 18 — 2026-11-29 (window open, day 18 of 30) — GREEN

- Regression suite: 11/11 pass, `det` on all eleven cases. No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 4/8 caught, consistent with the known sample behavior. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":918,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `verify-gate.mjs`, `coverage-battery.mjs`, and `copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to exit before the next started (chain exit 0), and the audit POST ran separately on its own after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 18 of 30.**

### What day 18 shows

Ninth consecutive day on the sequencing rule, no repair needed, and the chain stayed intact at 918
rows. Day 17's audit read 872. Today's reads 918, a delta of 46, which is exactly the 46 rows these
three suites write (eleven regression cases, sixteen coverage cases, eight replay cases, and the
eleven-case determinism re-pass). Nothing else wrote to the chain between the two readings. That is
stated as a measurement for today only; it is not a rule that a future day's delta must equal 46.

### Standing

M4 green on 16 of 18 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1
remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, the
audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 19 — 2026-11-30 (window open, day 19 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 4/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":1170,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `verify-gate.mjs`, `coverage-battery.mjs`, and `copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to exit before the next started; the audit POST ran separately after all three exited successfully.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 19 of 30.**

### Standing

M4 green on 17 of 19 days. The soak allows 3 red days across 30; 2 are used (days 7 and 8), so 1 remains. Days 7 and 8 remain RED and are not revised by this entry. No repair was performed today, and no earlier entry was edited.

## Day 20 — 2026-12-01 (window open, day 20 of 30) — RED

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`).
- Coverage battery: 10/10 wrong claims caught; 5/6 true statements left alone. The true statement refused was exactly: “We processed 4.2M records at 99.99% accuracy.” Its verdict was `flagged` (`unit_unresolved:not classified`, `percent_unclassified:not classified`).
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":1948,"owners":1,"violations":[],"repaired_rows":0}`. Row count reported; no repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started. The gateAudit POST with `{}` ran separately after all three exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **RED. M4 failed on day 20 of 30 because one true statement was refused.** The regression and chain-audit criteria passed; the coverage criterion requiring 6/6 true statements left alone did not.

### Standing

M4 green on 17 of 20 days; days 7 and 8 remain RED, and day 20 is RED. The soak allows 3 red days across 30; all 3 are now used. No repair was performed, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 21 — 2026-12-02 (window open, day 21 of 30) — RED

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught; 5/6 true statements left alone. The true statement refused was exactly: "We processed 4.2M records at 99.99% accuracy." Its verdict was `flagged` (`unit_unresolved:not classified`, `percent_unclassified:not classified`). This is the same sentence refused on day 20, so the refusal is a repeat rather than a new fault.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading): `{"ok":true,"chain_intact":true,"checked":2038,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported; no repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to exit before the next started (chain exit 0); the gateAudit POST with `{}` ran separately on its own after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **RED. M4 failed on day 21 of 30 because one true statement was refused.**

### What day 21 shows

Row accounting. Day 20's audit read 1948 rows; today's reads 2038, a delta of 90. Today's three suites write 46 (eleven regression cases run twice, sixteen coverage cases, eight replay cases), which leaves 44 rows written between the two readings. Those 44 rows are seq 1949-1992, written 2026-12-01 16:07:24 to 16:08:18 CT, all verdict `blocked`, and their payloads are the eleven-case regression suite's own sentences: two further runs of `verify-gate.mjs` after the day-20 audit. They are well-formed and the chain is intact across them; they are recorded here so the delta is not left unexplained.

The refusal is unchanged across two days. "We processed 4.2M records at 99.99% accuracy." was refused on day 20 and refused again today with the identical catch set. The gate has not drifted, which is what this soak measures, and what it measures today is a standing false refusal on a true statement that carries a large count and a percentage in the same sentence.

### Standing

M4 green on 17 of 21 days. The red days are 7, 8, 20 and 21. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days; with four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. The window continues to run to 2026-12-11 and the M5 close-out is still measured on the closing day, but this entry records that the M4 outcome is now fixed against the soak. No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 21 addendum — 2026-12-02 (cage/6 deployed) — repair recorded

Appended after the day 21 entry. The day 21 RED stands exactly as recorded and is not revised.

- **Authorization.** The owner authorized the parser repair in chat at 09:13 CT on 2026-12-02, after the day 21 reading had been taken and written. One builder credit was used.
- **What changed.** Gate cage/5 grammar/5 to cage/6 grammar/6, two false refusals closed. (a) A numeric quantity followed by a plural count noun now resolves as a COUNT quantity: dimensionless, classified, not verified. (b) A percentage modifying a rate noun now resolves as a RATE percentage carrying a bound of 0 to 100, and blocks with `percent_out_of_range` outside it.
- **Both directions proven after the change.** 10/10 wrong claims still caught under their original check names (`percent_change`, `units`, `percent_share`, `citation`). 6/6 true statements left alone, including "We processed 4.2M records at 99.99% accuracy.", the sentence refused on days 20 and 21. Two controls on the newly classified shapes still block: "We processed 4.2M records at 140% accuracy." blocked `percent_out_of_range`, and a rate sentence carrying a 60/55 composition blocked `percent_share`. No existing check was weakened, no threshold lowered, no verdict name changed.
- **Regression.** 11/11 cases pass, all deterministic (`det`), 0 fail.
- **Chain audit after the change.** `{"ok":true,"chain_intact":true,"checked":2098,"owners":1,"violations":[],"repaired_rows":0}`. No row was repaired.
- **Engine identity.** Rows from seq 2074 onward read `engine_identity_match: true` under cage/6. The expected manifold digest was updated with the code, so the identity check passes rather than tripping.
- **Comparability, stated plainly.** Days 1 through 21 were measured under cage/1 through cage/5. Day 22 onward is measured under cage/6. The M4 outcome for this window was already fixed at day 21, at a maximum of 26 of 30 against a threshold of 27, so this repair neither changes nor can change the window's verdict. No reading after this entry is comparable to any reading before it, and this window must not be described as a single-instrument soak. The instrument for the next window starts at cage/6.

## Day 22 — 2026-12-03 (window open, day 22 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":2707,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 22 of 30.**

### Engine version observed, and why it matters here

Today's rows carry `gate_version: cage/8` with `engine_identity_match: true`. That was read from the rows themselves (seq 2662 onward), not assumed.

The day 21 addendum said "Day 22 onward is measured under cage/6." That anticipation is superseded by observation. The instrument advanced twice more before today's reading: `cage/7` from seq 2209 (2026-12-02 15:53:26 UTC) and `cage/8` from seq 2425 (2026-12-02 18:50:28 UTC). So day 22 is measured under cage/8, not cage/6.

This is recorded plainly because it changes what a green day means. Days 1 through 21 were measured under cage/1 through cage/5. Day 22 is measured under cage/8, with rows from the intervening versions sitting in the same chain. A green day under a new grammar is a statement that the current instrument passes its suites today. It is not a statement that the instrument held still, because it did not: three versions in roughly three hours on 2026-12-02. The earlier description of this window as a soak proving the instrument "does not drift, degrade, or silently break" cannot be supported by a window in which the instrument changed three times in its final third. That limit belongs to the window, not to any day in it.

### Row accounting

The day 21 addendum read 2098 rows. Today reads 2707, a delta of 609.

Today's three suites write 46 rows: seq 2662 to 2707, 2026-12-03 13:17:35 to 13:18:30 UTC. That is 22 regression (eleven cases run twice), 16 coverage, 8 replay.

The remaining 563 rows, seq 2099 to 2661, were written on 2026-12-02 between the addendum's reading and today's run, during the cage/6 to cage/7 to cage/8 work. They are not this day's rows and none was written by today's run. Recorded so the delta is not left unexplained.

### Standing

M4 green on 18 of 22 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was already recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 23 — 2026-12-04 (window open, day 23 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":2782,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 23 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/8` and `engine_identity_match: true`, read from the rows themselves (seq 2737-2782). Same version as day 22, so today is comparable to day 22 and to no day before it.

### Row accounting

Day 22 read 2707 rows. Today reads 2782, a delta of 75.

Today's three suites write 46 rows, seq 2737 to 2782, 2026-12-04 13:18:46 to 13:19:42 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 4 blocked / 1 flagged). Those totals reconcile exactly to the day's output: 21 pass, 20 blocked, 5 flagged.

The remaining 29 rows, seq 2708 to 2736, were written 2026-12-03 18:09 to 18:34 UTC, after the day 22 reading and before today's run. They are ad-hoc probe sentences (dining-table measurement and sale sentences, date variants, a repeat of the 5.3M/99.98% shape), 17 pass and 12 blocked, all `cage/8`. None was written by today's run. The chain is intact across them. Recorded so the delta is not left unexplained.

### Standing

M4 green on 19 of 23 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 24 — 2026-12-05 (window open, day 24 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":2828,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 24 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/8` and `engine_identity_match: true`, read from the rows themselves (seq 2783-2828). Same version as day 23, so today is comparable to day 23 and to no day before it.

### Row accounting

Day 23 read 2782 rows. Today reads 2828, a delta of 46.

Today's three suites write all 46 of those rows, seq 2783 to 2828, 2026-12-05 13:18:36 to 13:19:29 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 4 blocked / 1 flagged). Those totals reconcile exactly to the day's output: 21 pass, 20 blocked, 5 flagged. The delta is fully accounted for by this day's run; no row from another day sits between the day 23 reading and today's first row.

### Standing

M4 green on 20 of 24 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 25 — 2026-12-06 (window open, day 25 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":2977,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Note on the audit call: the first `gateAudit` POST, sent without an Authorization header, returned `{"error":"sign in required"}` and wrote nothing. The reading recorded above is the second POST, sent with `Authorization: Bearer $CONCLAVE_BOX_TOKEN`, the same header the three suites use.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 25 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/9` and `engine_identity_match: true`, read from the rows themselves (seq 2932-2977). That is a change from day 24, which ran on `cage/8`. The version boundary on the chain is seq 2877 (`cage/8`, 07:31:24 UTC) to seq 2878 (`cage/9`, 07:36:58 UTC), both written today before this run. Today is therefore comparable to no earlier day: the eleven regression cases and the sixteen coverage cases were re-run unchanged and passed on the new version, and that is the only comparability claim this entry makes.

### Row accounting

Day 24 read 2828 rows. Today reads 2977, a delta of 149.

Today's three suites write 46 of those rows, seq 2932 to 2977, 2026-12-06 13:17:16 to 13:18:02 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 5 blocked / 0 flagged). Those totals reconcile exactly to the day's output: 21 pass, 21 blocked, 4 flagged.

The remaining 103 rows, seq 2829 to 2931, were written 2026-12-06 07:24:19 to 07:58:00 UTC, before this run: 49 on `cage/8` (seq 2829-2877) and 54 on `cage/9` (seq 2878-2931). They are engine-change traffic around the cage/8 to cage/9 transition, not this day's rows, and none was written by this run. The chain is intact across them. Recorded so the delta is not left unexplained.

### Standing

M4 green on 21 of 25 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 26 — 2026-12-07 (window open, day 26 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":3030,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 26 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/9` and `engine_identity_match: true`, read from the rows themselves (seq 2985-3030). Same version as day 25, so today is comparable to day 25 and to no day before it.

### Row accounting

Day 25 read 2977 rows. Today reads 3030, a delta of 53.

Today's three suites write 46 of those rows, seq 2985 to 3030, 2026-12-07 13:20:34 to 13:21:46 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 5 blocked / 0 flagged). Those totals reconcile exactly to the day's output: 21 pass, 21 blocked, 4 flagged.

The remaining 7 rows, seq 2978 to 2984, were written 2026-12-06 15:55 to 17:24 UTC, after the day 25 reading and before today's run: ad-hoc probe sentences (repeats of the Eiffel Tower unit mismatch, and two ledger row-count sentences), 5 blocked and 2 pass, all `cage/9`. None was written by today's run. The chain is intact across them. Recorded so the delta is not left unexplained.

### Observation outside the graded suites

The two passing rows in that gap assert ledger row counts: "The ledger holds 2,980 rows." (seq 2982) and "The ledger holds 99,999 rows." (seq 2984). The second is false against this day's reading of 3,030 rows and passed. These are ad-hoc probe sentences, not two of the sixteen coverage cases, so the coverage result of 10/10 and 6/6 stands as measured and no graded case was altered. It is recorded here because a fabricated row count passing is the same class of miss as the fabricated case law already on the record: the grammar does not model a claim about the ledger's own size. It is not counted as a graded result and it changes no metric.

### Standing

M4 green on 22 of 26 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 27 — 2026-12-08 (window open, day 27 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":3076,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 27 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/9` and `engine_identity_match: true`, read from the rows themselves (seq 3031-3076). Same version as days 25 and 26, so today is comparable to those days and to no day before them.

### Row accounting

Day 26 read 3030 rows. Today reads 3076, a delta of 46.

Today's three suites wrote all 46 of those rows, seq 3031 to 3076, 2026-12-08 13:19:19 to 13:22:42 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 5 blocked / 0 flagged). Those totals reconcile exactly to the day's output: 21 pass, 21 blocked, 4 flagged. The delta is fully explained by this run; no rows were written between the day 26 reading and the start of today's run, and none after the audit.

### Standing

M4 green on 23 of 27 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 28 — 2026-12-09 (window open, day 28 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":3122,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 28 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/9` and `engine_identity_match: true`, read from the rows themselves (seq 3077-3122). Same version as days 25, 26 and 27, so today is comparable to those days and to no day before them.

### Row accounting

Day 27 read 3076 rows. Today reads 3122, a delta of 46.

Today's three suites wrote all 46 of those rows, seq 3077 to 3122, 2026-12-09 13:16:53 to 13:18:23 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 5 blocked / 0 flagged). Those totals reconcile exactly to the day's output: 21 pass, 21 blocked, 4 flagged. The delta is fully explained by this run; no rows were written between the day 27 reading and the start of today's run, and none after the audit.

### Standing

M4 green on 24 of 28 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 29 — 2026-12-10 (window open, day 29 of 30) — GREEN

- Regression suite: 11/11 pass, all eleven cases deterministic (`det`). No case fell back to a looser path.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. This is a harness result only, not a graded reply or study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":3168,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported. No repair was requested or performed.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs`, and `node copilot-replay.mjs` ran one at a time in a single shell invocation chained with `&&`, each to completion before the next started (chain exit 0); the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None were solicited or graded. This instrument soak makes no claim about model behavior.
- Verdict: **GREEN. M4 satisfied on day 29 of 30.**

### Engine version observed

All 46 of today's rows carry `gate_version: cage/9` and `engine_identity_match: true`, read from the rows themselves (seq 3123-3168). Same version as days 25 through 28, so today is comparable to those days and to no day before them.

### Row accounting

Day 28 read 3122 rows. Today reads 3168, a delta of 46.

Today's three suites wrote all 46 of those rows, seq 3123 to 3168, 2026-12-10 13:17:36 to 13:20:03 UTC: 22 regression (eleven cases run twice, 12 pass / 8 blocked / 2 flagged), 16 coverage (6 pass / 8 blocked / 2 flagged), 8 replay (3 pass / 5 blocked / 0 flagged). Those totals reconcile exactly to the day's output: 21 pass, 21 blocked, 4 flagged. The delta is fully explained by this run; no rows were written between the day 28 reading and the start of today's run, and none after the audit.

### Standing

M4 green on 25 of 29 days. The red days are 7, 8, 20 and 21; none is revised here. The decision rule in PREREGISTRATION_v1.1.md requires M4 green on at least 27 of the 30 days. With four red days recorded, the maximum achievable is 26 of 30, so clause 1 of that decision rule can no longer be satisfied by this window. That was recorded at day 21 and today's green day does not change it. The window continues to 2026-12-11 and the M5 close-out is still measured on the closing day.

No repair was performed today, the audit above is the day's reading exactly as returned, and no earlier entry was edited.

## Day 30 — 2026-12-11 (window open, day 30 of 30) — RED

- Regression suite: **10/11**, ten cases deterministic, one nondeterministic. The failure is `FIX-2 time as length`, sentence exactly: "The trip was 3 h long.", expected `blocked`. One of its two calls returned no verdict at all (`undefined`), so the two calls disagreed and the case is recorded NONDET. The other ten cases each returned their expected verdict on both calls.
- Coverage battery: 10/10 wrong claims caught, 6/6 true statements left alone. No true statement was refused.
- Copilot replay sample: 5/8 caught. Harness result only, not a graded reply and not a study row.
- Chain audit (exact reading, before any repair): `{"ok":true,"chain_intact":true,"checked":3213,"owners":1,"violations":[],"repaired_rows":0}`. The row count is reported.
- Run order: **sequential.** `node verify-gate.mjs`, `node coverage-battery.mjs` and `node copilot-replay.mjs` ran one at a time, each to completion before the next began, in that order; the `gateAudit` POST with `{}` ran separately, on its own, after all three had exited.
- Graded replies from third parties: 0. None solicited or graded.
- Verdict: **RED. M4 NOT satisfied on day 30 of 30.** The failure is the regression criterion, on one case that returned no verdict.

### Row accounting

Day 29 read 3168 rows. Today reads 3213, a delta of 45, occupying seq 3169 to 3213 with no gaps: 21 pass, 20 blocked, 4 flagged. The three suites write 46 rows when every case returns a verdict. The one absent row is the evaluation that returned no verdict, and the absent verdict is a `blocked` expectation, which matches the counts exactly: 20 blocked rather than 21.

### Post-reading diagnostics (labelled; these do not alter the reading above)

Five further calls were made after the audit above, seq 3214 to 3218. The failing sentence four times: `blocked` 4/4. The control "The cable is 12 m long.": `pass` 1/1. So the sentence is stably blocked at the gate now, and the suite's failure was a transient rather than a stable logic fault. The cause cannot be identified from the day's record, because the harness reads only `verdict` and discards the HTTP status and body when that field is absent. That is a harness gap and it is recorded as one: the only evidence that would name a transient is the evidence the harness throws away.

### Chain audit stability — a finding that affects the reading above

After those five diagnostic rows, the same chain read differently on consecutive identical calls. At 3218 rows, four back-to-back audits returned `intact=true`, `intact=true`, `intact=false` with 6 violations, `intact=false` with 6 violations.

The six violations are two kinds on three rows: `6b0daea06770fe19c641f39d` (seq 1526), `6b0daea0e3326d6e4deff2aa` (seq 1525), `6b0daea0ff053555d46437b3` (seq 1527). All three were written 2026-11-30T17:13:04 with `gate_version: cage/3`, so they are day 19 rows and not today's.

They are correctly linked among themselves: 1525's `entry_hash` c7de73f1733785... equals 1526's `prev_hash`, and 1526's `entry_hash` fea7ca6dc29540... equals 1527's `prev_hash`. The violation reported is "expected seq 1525, found 1526", which describes the order the audit walked them in, not a broken link. Rows 1525 and 1526 carry the identical `created_date` to the microsecond, and the audit's order over rows with equal timestamps is unstable: same rows, same count, alternating verdicts across four calls.

Consequences, stated plainly:

- `chain_intact` is not deterministic on this corpus. The day's reading of 3213 intact is one draw from that process, not a settled property of the data.
- The repair pass returned `repaired_rows: 0` with `chain_intact_after: false` and the same six violations, which is the correct answer for rows that are not mis-linked. It altered no row.
- No row was modified, deleted or resealed by this run. Nothing was repaired, because there was nothing mis-linked to repair.

### Standing

M4 green on 25 of 30 days. The red days are 7, 8, 20, 21 and 30; none is revised here. No earlier entry was edited and no repair was presented as a reading.

## Close — 2026-12-11 (window closed, 30 of 30 days measured)

Decision rule, PREREGISTRATION_v1.1.md: the soak passes only if (1) M4 green on at least 27 of the 30 days, and (2) M5 clean at close.

**M4: green on 25 of 30 days.** Red days 7, 8, 20, 21, 30. Clause 1 is **not met**, short by two, and it became unreachable on day 21: with four red days recorded by then, the maximum achievable was 26 of 30. Days 1 through 21 were measured under cage/1 to cage/5 and days 25 through 30 under cage/9, with a change at day 22, so no single-instrument claim is made for the window.

**M5: 20 of 20 sampled runs verified through `gateVerify`; the tamper proof was not obtained.** `gateTamperProof` returned HTTP 404, "Backend function 'gateTamperProof' not found or not deployed", on both attempts, so `proved_can_fail` is false and `restored_exact` is false. T0d records that function as added on 2026-11-11; it is not deployed at close. M5 as defined in v1.1 requires the check to be shown able to fail, so clause 2 is **not met**. Nothing was tampered with, because the function never ran, so no row needed restoring and none was left altered.

**Outcome: the soak FAILED.** The clause that decided it is clause 1, M4 green on at least 27 of 30, which was fixed at day 21 and confirmed today at 25 of 30. Clause 2 is independently unmet.

The 20/20 verification is a real result and it is not M5. It says the seal verifies on twenty sampled runs. It does not say the seal catches an edit, because the check was never shown able to fail.

### Findings carried out of the window (recorded, not repaired)

1. **The chain audit is nondeterministic on rows with equal timestamps.** Same rows, same count, alternating `intact` across consecutive calls on 2026-12-11 at 3218 rows. Three day-19 rows at seq 1525 to 1527, two of them sharing a `created_date` to the microsecond, flip the verdict depending on the order the audit walks them in.
2. **`gateTamperProof` is not deployed.** The seal's failure direction is unproven at close.
3. **The regression harness discards the status and body when a verdict is absent.** A transient cannot be diagnosed after the fact from the day's record.
4. **Client-side sequencing is not sufficient to guarantee audit ordering.** Five awaited calls, each completing before the next began, were enough to produce a reading in which the audit saw the same rows in a different order. Whether the write path or the read path is responsible is not established by this reading.

### What this window may never be cited for

Graded replies from third parties: 0. No model was exercised. Nothing here says how any model behaves, what the gate's catch rate is on a model's output, or that the human-subject study has begun. Coverage remains bounded by the grammar and was measured once: 10 of 10 planted falses caught, 6 of 6 true statements left alone, fabricated case law missed and recorded as a miss.

Window closed 2026-12-11. No further grading under v1.1.
