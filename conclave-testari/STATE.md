# Measured state — 2026-11-18

Every line below is something that was read or run, with the date it was observed. Where a number
has not been measured, the line says so.

| Item | Value | Observed |
|---|---|---|
| Conclave™ seats registered | 3 | 2026-11-18 |
| Conclave™ seats active | 0 — all three pending a possession challenge | 2026-11-18 |
| Votes castable today | 0 (a pending seat cannot sign a vote) | 2026-11-18 |
| Seat key custody | 3 of 3 private keys held by one custodian | 2026-11-18 |
| Vote signature algorithm | ML-DSA-87 (FIPS 204) | 2026-11-18 |
| Gate chain, live lineage | contiguous rows, no seq gaps | 2026-11-18 |
| Gate chain, second series | sealed with SHA-384, anchored to the first series tip | 2026-11-18 |
| Second series signatures | unsigned — authorship not yet attested | 2026-11-18 |
| Replies with a verdict, 50 newest | 14 percent | 2026-11-18 |
| Replies with a verdict, whole table | 64 percent | 2026-11-18 |
| Gate accuracy vs adjudicated truth | unmeasured | 2026-11-18 |
| Testari™ → Conclave™ proposal path | not built | 2026-11-18 |

## What these numbers mean together

Zero active seats means the council cannot currently produce a decision. Partial coverage means the
presenter's receipts describe a minority of her replies. Unmeasured accuracy means a verdict is a log
line, not a quality score. The honest description of the pair today is: a working gate and a working
receipt chain on one side, a registered but inactive council on the other, and no wire between them.

## Standing finding

The blocker on the council is a signing step, not a design defect: the challenges exist, the keys are
registered, and one possession proof per seat converts a pending seat into an active one. The blocker
on the join is that nothing yet converts a gate finding into a proposal.
