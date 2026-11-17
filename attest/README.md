# SquirlOS attestation — commitments only

This folder contains no journal content. It contains the hashes that pin the journal, so an
outsider can check that a record they were shown is the record that was attested, without the
corpus ever leaving private storage.

Label: `ROOT-C3-2026-11-17-NIGHT` — 341 journal rows across 41 epochs.

## Verify it yourself

    node verify.mjs attestation_20261117.json

Expected output ends `VERDICT: PASS`. Node 18 or newer, no dependencies, no network calls, no
account. The script trusts nothing in the file except its own arithmetic: it rebuilds every epoch
root from the leaf hashes and then the corpus root from the epoch roots, and compares what it
computed against what the file claims.

To check one row you were shown, ask for its preimage and run:

    node verify.mjs attestation_20261117.json --preimage row.json

`row included` means that row's canonical hash is in the published set. Change one field of that
row and it prints `MISMATCH: this row is not in the published set`, naming the hash it computed.

## What this proves

- The published leaf hashes rebuild exactly the pinned corpus root, so the set was not edited
  after the pin was written.
- Membership and order are fixed. Every epoch root depends on the order of its leaves, so moving,
  dropping or reordering a leaf changes an epoch root and fails the check naming that epoch.
- A row disclosed to you is either in the attested set or provably not.

## What this does not prove

- **Nothing about truth.** A hash set certifies agreement about bytes. It does not certify that a
  decision was correct, that a rule was wise, or that the journal is complete. It certifies that
  what is now claimed is what was committed to.
- **Nothing about the corpus before the pin.** This is one night's commitment. Continuity back to
  the first entry requires the chain of earlier pins, not this file.
- **Not a secret.** Leaf counts and epoch cadence are visible.
- **A hash is a commitment, not encryption.** Anyone who can already guess a row's full content
  can confirm the guess against its hash. That is why preimages are disclosed case by case rather
  than published, and why the rows in this corpus are governance records rather than
  low-entropy facts about people.

## What is deliberately not here

Journal row content, preimages, payload bytes, escrow text, proposal text, identifiers, customer
data, operator data. The published set is three files: this README, `attestation_20261117.json`
and `verify.mjs`.

The box also returns a leaf-set digest under a convention this verifier could not reproduce, so
it is not published. Epoch roots plus the corpus root already pin membership and order, so
nothing verifiable is lost by omitting it.

## Regenerating

The attestation is written from the live Conclave-3 journal via its `conclaveAttest` read
(`root` and `leaves`), which returns leaf hashes and preimages to the caller and hashes only to
this file. Every generation is a new file and a new label; earlier labels stay as they were.
