# Four Horsemen — public research line

Deterministic-machine benchmarks, preregistrations and receipts from the SQUIRL OS™ research
programme. Everything here is a record of something that was run, with the numbers, the pass
conditions and the failures left in place.

> This software is a prototype and is provided for educational and research purposes only. It is not intended for production use, commercial deployment, or safety-critical environments. All systems are experimental and may contain defects on them.

## What is in here

- `docs/benchmarks/` — benchmark runs, each named for the campaign and the date it ran.
- `docs/preregistrations/` — pass conditions written before the run, including the ones that later failed.
- `docs/specs/` — specifications for the cores under test.
- `docs/papers/` — long-form write-ups.
- `docs/receipts/` — machine-readable receipts: hashes, verdicts, counts.
- `attest/` — commitments over a private governance journal: leaf hashes and epoch roots, no content. Verifiable offline.
- `docs/curriculum/` — teaching material.
- `llm-guard-30day/` — a live preregistered test of a deterministic claim-checking gate, including its harness.
- `LEDGER.md` — the continuation log, started 2026-11-18. The previous ledger series is not carried forward; the reason is stated in its first entry.

## What is not in here, and why

This repository was built as a fresh export rather than opened from an existing working
repository. Source material contained operator working files, personal records, credentials in
config files, and third-party data that were never meant to be published. None of it was copied.
The export was produced by allowlist, screened for personal, health, financial, credential,
network and custody identifiers, and every file that tripped a screen was left out rather than
edited.

A receipt that is missing from `docs/receipts/` is not an accident. It either carried a
prohibited identifier or it quoted a private conversation. The omission is deliberate and the
underlying run still happened.

## Reading the receipts

A receipt names the inputs, the checker version and the verdict. A `pass` means the checker found
nothing it could prove wrong. It never means the claim is true. Coverage is bounded by what the
checker can parse, and every preregistration in this repository states that bound for the run it
covers.

## Checking the attestation yourself

`attest/` holds one night's commitment over a governance journal that stays private: 341 leaf
hashes across 41 epochs, plus the epoch roots. No journal entries, no payloads, no preimages.

    node attest/verify.mjs attest/attestation_20261117.json

Node 18 or newer, no dependencies, no network, no account. It rebuilds every epoch root from the
leaf hashes and the corpus root from the epoch roots, and prints `VERDICT: PASS` only if what it
computes equals what was pinned. Change one hash and it fails naming the epoch; delete one and it
fails on the count.

To check a single record you were shown, ask for its preimage and pass it:

    node attest/verify.mjs attest/attestation_20261117.json --preimage row.json

`row included` means that record is in the attested set. Alter one field and it reports that the
record is not in the set. Records are disclosed case by case rather than published, which is the
point: content is verifiable without being public.

A hash set certifies agreement about bytes, and nothing about whether a decision was right. What
it proves is narrower and more useful: nobody edited the set after the pin was written, and no
leaf can be moved, dropped or reordered without the check naming where.

## Corrections

Records here are append-only. When a receipt is superseded, the new version names the one it
replaces; nothing is quietly rewritten.

## Media

`media/` holds three short public demonstrations. The two chat recordings are nameless: the model side
is labelled "model" and the room is called the deterministic chat demo, so nothing there identifies the
system by name. The third shows the runtime itself executing, with no model in the loop.

| file | length | what it shows |
|---|---|---|
| `DETERMINISTIC_CHAT_DEMO_20261117.mp4` | 116 s | three rounds of chat where each answer is stamped with a verdict, and one round that comes back not checked because no figures were supplied to compare against |
| `RESEARCHER_QUESTIONS_20261118.mp4` | 5 min 11 s | the same system answering five questions a researcher would ask about running a company with it, including the round where it declines to deploy anything |
| `RUNTIME_IN_OPERATION_20261118.mp4` | 1 min 40 s | ten scenes of the runtime executing: a manifest that checks its own bytes, a rebrand that passes where a one-character edit fails, and a guardian that refuses a destructive action with its reason code |

---

SQUIRL OS™, DCAI™ and DSOS Science™ are trademarks of SquirlOS Technologies LLC. SQUIRL OS is an unregistered mark
claimed by use; the receipts here do not depend on any registration.
