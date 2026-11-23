# LEDGER — SQUIRL OS™ public continuation log

**Series start: 2026-11-18. Entry numbering restarts at 0001.**

This ledger is a continuation, not a resumption. The earlier ledger series (entries 0001–0400 and
the working corpus behind them) is not carried forward into this repository and its entries are not
reproduced here. That series was compiled inside an operator working tree that also held personal
records, household and financial entries, mail and network identifiers. Copying it forward would
have carried those records with it. It was therefore left behind in full rather than edited down.

Nothing in the earlier series is retracted by this break. Runs that happened still happened, and
receipts that exist still exist. What changes is the container: from 2026-11-18 the public record
starts here, and a reader who finds an old reference to "ledger 0350" should read it as belonging to
the retired series, not to this one.

## Rules this ledger runs under

1. **Forward-only.** Entries are appended. Nothing is edited after the fact and nothing is deleted.
   A correction is a new entry that names the entry it corrects.
2. **Measured or not stated.** A number appears here only if a run produced it and the run's receipt
   is named. Where something was not measured, the entry says so instead of estimating.
3. **Personal-data gate before publish.** Every entry passes the personal-data and PHI screen before
   it is committed. Clinical values, household and financial records, credentials, custody material
   and operator identifiers are never written here, and an entry that trips the screen is withheld
   rather than scrubbed.
4. **Routing rule.** Sims and instruments that run correctly publish to this repository. A sim or
   path that is not working keeps writing to its original location until it is fixed, so a broken
   producer cannot corrupt the new ledger's continuity. A gap in this ledger is therefore sometimes
   a routing decision and is stated as one when it is.
5. **Two keys.** Anything published from here is vetted by the assistant and approved by the owner.
   The approval is recorded in the entry itself.

---

## 0001 — 2026-11-18 — THE CONTINUATION LOG STARTS HERE

**Why this entry exists.** The public record is being rebuilt on a clean surface. The working
repository behind the previous series held operator personal data alongside research output, which
made every future publish a disclosure risk that had to be re-checked file by file. The owner's
decision on 2026-11-18 was to stop carrying that history forward: start a new ledger on today's
date, on the clean surface, and continue from here. This is a deliberate break and it is recorded
rather than smoothed over.

**What is deliberately not here.** Entries from the previous series. They are not summarised,
paraphrased or sampled. Reproducing their content would reproduce what they contained.

**State of the programme on the day this series opens, as measured:**

- **LINDY-B and LINDY-C are paused** by owner decision on 2026-11-18. Both last ran 2026-10-31
  (03:02Z and 03:32Z). Two weekly slots were missed before the pause (2026-11-06 and 2026-11-13)
  and no backfill was attempted. The pause is a coverage decision, not a fault: the honest
  consequence is that the sustained-conformance claim covers fewer days than its window, and any
  later receipt from those programmes must state the deduction rather than an unbroken run.
- **The Conclave has three seats registered and none of them active.** All three are in a pending
  possession-challenge state: public keys are recorded, but no challenge has been signed, so no vote
  can be cast and the 2-of-3 quorum is not exercisable today. Separately, all three seat private
  keys are held by one custodian, which means a quorum would certify agreement driven by a single
  holder and must be described that way in any artifact that reports one.
- **The presenter has been renamed Testari** (Latin, "to bear witness"). Historical identifiers that
  already appear in receipts, tables and workflow names are left unchanged on purpose, because
  renaming an identifier that a past receipt is keyed to would break the linkage between the receipt
  and the thing it describes.
- **The gate chain's second series is sealed but unsigned.** Rows in the second series carry SHA-384
  entry hashes anchored to the tip of the first series. They are not yet signed with the operator's
  key, so their integrity is checkable and their authorship is not yet attested.

**What this entry does not claim.** That the system is live, that the cage is proven, that the
checker's accuracy against adjudicated ground truth is known, or that any of the above state is
final. It is a starting line with the numbers as they stood on it.

**Disclosure gate.** Personal-data and PHI screen run over this entry and the repository tree before
commit. No clinical values, household or financial records, credentials, custody material or
operator identifiers are present in this entry.

**Approval.** Owner authorization: chat, 2026-11-18 ~10:48 CT ("continuation log… clean on today's
date and we move forward"). Assistant vet: this entry.

*Prototype disclaimer applies to every artifact referenced from this ledger. Educational and
research use only.*

---

## 0002 — 2026-11-18 — CONCLAVE™ AND TESTARI™ PUBLISHED AS ONE SETUP

**What changed.** The council and the presenter now have a single public home, `conclave-testari/`,
instead of being described separately. Four files: `README.md` (the arrangement in one page),
`STATE.md` (measured state with observation dates), `JOIN.md` (the specified connection and its
limits), `NON-CLAIMS.md` (ten sentences the programme will not say).

**Why as one thing.** They are one commitment: that a machine's output should be inspectable by a
party who trusts neither the machine, the operator, nor the vendor. The presenter produces the thing
to be inspected and the receipt that makes inspection possible; the council is where a disagreement
about that inspection becomes a decision with names attached. Published apart, each half reads as a
product claim. Published together, with the unwired parts named, the pair reads as what it is.

**The honest state, stated in the folder itself rather than only here.** Three seats registered, none
active, no vote castable, all three private keys with one custodian. Gate verdicts on 14 percent of
the 50 newest replies, 64 percent lifetime, accuracy against adjudicated truth unmeasured, second
chain series sealed with SHA-384 and unsigned. The wire between presenter and council is specified and
not built.

**Why the non-claims file is part of the artifact.** The failure mode this programme is built to
catch is a confident sentence with nothing behind it. `NON-CLAIMS.md` writes down the ten sentences
that would be false today, so a reviewer can hold this project to them and a future entry can name
which line it supersedes.

**Disclosure gate.** Personal-data and PHI screen run over the folder and the repository tree before
commit. No clinical values, household or financial records, credentials, custody material or operator
identifiers present.

**Approval.** Owner authorization: chat, 2026-11-18 ~10:52 CT ("upload new conclave and Testari
together make them one as it's a new set up"). Assistant vet: this entry.

*Prototype disclaimer applies.*

---

## 0003 — 2026-11-22 — VERIFICATION HARNESS MOVED OUT; THIS REPO HOLDS NO EXECUTABLE SOURCE

**What changed.** The five verification scripts that sat at `llm-guard-30day/harness/` were removed
from this repository. They are unchanged and now live in the private `testari` repository at
`02_llm-cage/instrument/harness/`, where all five were already present byte-identically before this
removal (sha256 compared file by file, 5 of 5 identical).

**Why.** This repository is the benchmark and ledger record: data, receipts and prose. Executable
source does not belong in it, and `verify-gate.mjs` in particular carries the labelled test corpus,
which names the rule boundaries the gate enforces. Keeping code out of this repo means it can be
archived, re-scoped or have its visibility changed without carrying executable source or the corpus
with it.

**What stayed.** `attest/verify.mjs` remains, deliberately. It is the verifier for
`attest/attestation_20261117.json` in this same repository, and the README instructs a reader to run
it against that file. A verifier separated from the artifact it verifies is not verifiable.

**Effect on the daily check.** None. The 30-day instrument runs its harness from the working
workspace, not from this repository.

**No content was deleted from the record.** The scripts are in `testari`; this entry is the pointer.

*Prototype disclaimer applies.*
