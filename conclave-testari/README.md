# Conclave™ and Testari™ — one setup

Two halves of a single arrangement: a presenter whose output is checked and receipted, and a
council that decides what the checks mean. This document describes them as one system because that
is how they are being built from 2026-11-18 forward. It also states, plainly, which parts of the
join are not built yet.

> Prototype. Educational and research use only. Not for production, commercial deployment or
> safety-critical environments. All systems here are experimental and may contain defects.

## The two halves

**Testari™ (the presenter).** A conversational agent that answers, and whose answers are passed
through a deterministic gate before they are shown. The gate does not judge whether an answer is
true. It checks the figures an answer declares against the figures its own supplied context
supports, and it records a receipt bound to the exact reply bytes: gate version, provider and model
as recorded at call time, the reply digest, the context digest, and the position of the receipt in a
hash chain. Where the gate cannot run, the receipt says so instead of staying silent.

**Conclave™ (the council).** Three seats, a 2-of-3 quorum, ML-DSA-87 (FIPS 204) signatures over
each vote. A vote is signed over a shaped message that names the proposal, the digest and the seat,
so a signer can refuse anything that does not match the shape it was told to sign. The council's job
is to turn a proposal into a decision that can be checked later by someone who was not there.

## What the join is meant to be

A figure that Testari™ declares and the gate cannot support becomes a proposal the seats vote on,
and the signed vote is the output: not "the model was right" but "this figure was flagged, this is
who agreed, this is the digest they agreed over." That is the loop a reader can watch close.

## What is actually true today

The join is **not built**. Stating it as built would be the exact failure this arrangement exists to
catch. As measured on 2026-11-18:

- **Testari™ gates her own replies and issues receipts. She does not file proposals.** Nothing she
  produces reaches the council automatically.
- **The council has three seats registered and none active.** All three are in a pending
  possession-challenge state: public keys are recorded, no challenge has been signed, so no vote can
  be cast and the quorum is not exercisable today.
- **All three seat private keys are held by one custodian.** Even once the seats are active, a
  2-of-3 result certifies agreement driven by a single holder, and any artifact reporting one must
  say so in the same place as the vote count.
- **Gate coverage is partial.** On the 50 newest replies, 14 percent carry a verdict; the rest are
  documented as not run or not recorded. Lifetime coverage across the whole table is 64 percent.
  Documenting a gap is not the same as closing it.
- **The gate's accuracy against human-adjudicated ground truth is unmeasured.** Published detection
  rates come from preregistered fault-injection runs on synthetic fixtures, not from a labelled
  real-world set, and every receipt from the current series is labelled `unmeasured_against_ground_truth`
  for that reason.
- **The signature chain is sealed and unsigned.** Rows in the second chain series carry SHA-384 entry
  hashes anchored to the tip of the first series. Their integrity is checkable; their authorship is
  not yet attested.

## Why they are published as one thing anyway

Because they are one commitment: that a machine's output should be inspectable by a party who does
not trust the machine, the operator, or the vendor. Testari™ produces the thing to be inspected and
the receipt that makes inspection possible. The Conclave™ is where a disagreement about that
inspection becomes a decision with names attached.

A reader should be able to tell, from this folder alone, which of those two statements is working
today and which is still a design. That distinction is the deliverable.

## Reading order

1. `STATE.md` — the measured state, with the numbers and their dates.
2. `JOIN.md` — what the connection between the halves is specified to do, and what it will not do.
3. `NON-CLAIMS.md` — the sentences this programme will not say, and why.

Nothing in this folder asserts that the cage is proven, that the gate is accurate, that the quorum
is independent, or that the system is live. See `NON-CLAIMS.md` before quoting anything here.

*Owner authorization: chat, 2026-11-18. Two-key vetting: assistant vet, owner approval. Personal-data
and PHI screen run over every file in this folder before commit.*
