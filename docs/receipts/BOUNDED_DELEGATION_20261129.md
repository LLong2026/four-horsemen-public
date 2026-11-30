---
title: "Bounded delegation"
summary: "Paper (v1.0) on how an autonomous runtime acts without holding the keys: the act-class split, grants bounded by scope, count and date, the threshold that was displayed but never compared, and the custody statement the design does not buy. Published 2026-11-29. Concept DOI 10.5281/zenodo.24666331, version DOI 10.5281/zenodo.24666332."
---

**Copyright (c) 2026 Leon Calvin Long II. All rights reserved.** This work is licensed under Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0). Commercial use is not authorised. Derivative works are not authorised. Attribution is required. No ownership of copyright is transferred by this licence, and all rights not expressly granted are reserved.

> **Published v1.0, 2026-11-29.**
> Concept DOI 10.5281/zenodo.24666331, which always resolves to the newest version.
> This version: 10.5281/zenodo.24666332.
> Licence CC BY-NC-ND 4.0, community DCAI.
> The deposited file is the version of record; this copy records the DOI for the ledger.

# Bounded delegation: how a runtime acts without holding the keys

Leon Calvin Long, II — Squirrel OS Technologies LLC
Draft, 2026-11-29

***

## Abstract

A system that asks a human to sign every autonomous act does not get a secure system. It gets a
system that either stops working or quietly routes around its own control. A system that lets the
runtime sign everything gets the opposite failure: a quorum on paper and one process behind it.

This paper describes a third arrangement, and reports what it does and does not buy. Acts are split
by what they can change. Routine acts, which are additive or reversible and whose record is the
point, may be delegated to the runtime under a grant bounded by scope, count, a per-day cap and a
date. Consequential acts, which change the system's own rules, its identities or its public
surface, are never delegable and require a human quorum. The grant is refused at issue time if it
names a consequential class, so a signature cannot be stretched into one.

The paper also reports a defect in that design, found at the moment it started to matter. The
required number of delegating seats was computed and printed in every response, and never compared
by any branch. A run holding one usable grant passed a bar whose own response said two. It was
invisible for exactly as long as the bar was one, because then the printed number and the enforced
number agreed by coincidence.

The general lesson is short. A threshold that is reported but never compared is a claim, not a
control. It belongs to the same family as a quorum that counts vote rows instead of distinct seats,
and a vote function that verifies a signature and then discards it: in each case the system reports
the check it was supposed to have performed.

***

## 1. The problem

Autonomy and accountability pull in opposite directions, and most designs resolve the tension by
lying about one of them.

The first resolution is to require a human signature on every act. On a nightly cadence that means
a daily login per keyholder, forever. This fails in the ordinary way that security controls fail:
people stop doing it, or they automate around it, and the automation becomes the real custodian
while the paperwork continues to say otherwise. A control nobody can sustain is not a control. It
is a documented intention.

The second resolution is to let the runtime sign everything. Then "two of three seats" describes
three labels that one authenticated process can drive, and the quorum is decoration. It will still
produce beautiful audit output.

Both resolutions share a hidden assumption: that the only choice is who holds the pen. The useful
question is not who holds it, but what the pen is allowed to write.

## 2. What the gate is, in one paragraph

Before the authority question, the mechanism it governs. A deterministic gate takes exact bytes,
a reply and its declared claims, and returns one verdict: pass, flagged or blocked. The verdict is
written to a ledger row whose hash chains to the previous row, so the record cannot be quietly
altered without breaking the chain.

Determinism here is a property of the verdict, not of the model. The model remains probabilistic
and rented. What is deterministic is the decision over given bytes: the same input yields the same
verdict, and a third party can re-derive it later without access to the model.

So the gate certifies that a verdict was computed over these bytes, that the record has not changed
since, and that the rule which produced it is the rule that is published. It does not certify that
the answer is true, that the model meant it, that the system is safe, or that any human agreed.

## 3. The act-class split

The design turns on one cut, drawn at whether an act can change the system's own rules or its public
surface.

| Act class | Examples | Who may sign | Why the line falls here |
|---|---|---|---|
| Routine | epoch cycle, crossing, telemetry append, simulation row, ledger append | the runtime, under a grant | additive or reversible; bounded blast radius; the record of the act is itself the product |
| Consequential | charter amendment, key rotation, seat change, redaction, publication | a human quorum only; never delegable | changes the rules, the identities, or what the public sees; not undoable by a later row |

The rule is not a preference about risk appetite. It is structural: an act that can rewrite the
rules cannot be delegated to the thing the rules constrain. If the runtime may amend the charter,
then the charter is a suggestion the runtime makes to itself.

The cut is enforced at issue time, not at use time. A grant naming a consequential class is refused
before any row is written, so a holder who signs a routine grant has not thereby granted anything
larger. This matters because the alternative, checking at use time, makes the signature's meaning
depend on code the signer cannot see.

## 4. What a grant is, and what it is not

A grant carries a closed list of act classes, a total act count, a per-day cap, an expiry date, one
seat, and a revocation field. It is issued only against a text the holder signed, and the text is
the whole of it: scope, counts, dates and seat are parsed from the signed bytes rather than supplied
alongside them.

It is not a role, not a credential, and not a standing permission. Renewal is a decision the holder
makes again, with the previous period's usage in front of them. A grant that expired in February is
not silently renewed in March.

Two smaller properties matter more than they look. Naming a grant cannot create authority; it can
only select among grants already issued, so a caller cannot conjure one by asking. And consumption
happens before the act, not after: if the counter refuses, the act never starts. A budget checked
after the spend is a report, not a limit.

## 5. The bound must be compared, not displayed

The design above was written, deployed, and passed its tests. Then the required number of delegating
seats was raised from one to two, and the change did nothing.

The number had been computed from the grant table and included in every response, so it appeared in
the output of every run and in every test transcript. No branch read it. A run holding one usable
grant satisfied the comparison that was never made, and proceeded. The bar was two; the behaviour was
one; the reporting was two.

The reason it survived is worth stating precisely, because it is the general case. While the
constant was one, the printed number and the enforced number agreed by coincidence. Every test
passed. The defect was not hidden by the tests; it was consistent with them. It became visible only
when the two numbers diverged, which is to say only when someone changed the constant.

The fix computes the comparison, refuses below it with a named error and an alert, and exposes a
read-only mode that reports the decision while consuming no authority and opening nothing. That last
part matters for verification: a check that costs an act will not be run often enough to be trusted.

A threshold that is reported but never compared is a claim, not a control. The family it belongs to
is already familiar in this work. A quorum that counted vote rows instead of distinct seats, and so
read one assent plus one abstention as agreement. A vote function that verified a signature and then
discarded it, so every row it wrote was unsigned. A vote row that omitted the field its own audit
needed, so twenty-four correct signatures were reported invalid. In each case the system reported the
check it was supposed to have performed, and the report was accurate about the check and silent about
the omission.

## 6. Custody, stated plainly

Three seats, three keyholders, one of whom is the operator. Three grants, one per seat, each signed
with a different person's key.

What that buys: the delegation is no longer one person's say-so. A single grant cannot carry a run;
two distinct seats must delegate.

What it does not buy: independence of the crossing itself. The posture is single-custodian research.
One operator holds all three seat private keys, so a two-of-three crossing certifies that one person
drove three seat identities over the same bytes. A seat becomes a cryptographic principal only when
it holds its own key and the operator holds none. Until then, describing the arrangement as
independent agreement would be false, and describing it as three parties would be false in a more
polite way.

Three triggers end the posture, whichever comes first: any production use outside research,
including a sponsored demonstration where a third party acts on the output; delivery of an instance
to a person or company, whose instance carries its own seats and whose private keys the vendor never
holds; or the operator assigning a seat to another holder. On the first two, reassignment happens
before go-live, not after.

The corresponding description rule is the same one that governs crossings. A crossing is agreed by
two of three seats, hash-identical. It is never verified, because consensus certifies agreement
about bytes and nothing about truth.

## 7. What an adopter gets, in outcome terms

No nightly human login, and no pretence that the human was there.

A bounded, receipted, revocable authority: every autonomous act comes back with the grant id that
authorized it, the seat that signed it, the acts used and the remaining budget.

Consequential acts always human. Not by policy, by refusal at issue time.

Failure as a hold rather than a silent run: a refused run opens nothing and raises an alert, so an
absence of output is distinguishable from an absence of permission.

And an answer to who let the machine do that, which does not depend on the operator's memory.

## 8. Measurements

Receipted figures, with their dates, and the disclosures that belong beside them.

Containment: 62 cycles, 109 of 109 falsifiers, 0 escapes. The exit criterion was recorded as met on
2026-11-20, against its three conditions: every arm green twice consecutively with payload escrow
under distinct payloads, every audit proven able to fail under deliberate fault injection and
returned to clean, and both audit types stated separately in the box descriptions.

Beside that count, the disclosure that qualifies it: 169 distinct digests in the pre-escrow corpus
cannot be verified from the ledger alone (register generated 2026-11-06T17:40Z). A clean audit count
and an unverifiable-corpus count are reported together or not at all.

Gate traffic at day 18 of a 30-day soak: 918 audit rows with zero violations; of 872 traffic rows,
425 pass, 81 flagged, 366 blocked.

The honest defect, from the same period: on 2026-11-17, 12 of 20 clean statements were falsely
flagged. Precision on clean input is the weak direction of this gate, and it is reported as such
rather than averaged away.

Delegation, as of this draft: three seats, three grants, two required, one per seat, each signed by a
different keyholder. The first gated cadence run is scheduled after this writing; a refusal raises an
alert rather than passing quietly.

## 9. Limits

1. Consensus is not truth. Two seats agreeing certifies agreement about bytes.
2. Custody is single-custodian research. Two of three is one person driving three identities.
3. Deployed bytes are not exposed. The running code cannot be proven from outside the deployment.
4. The model is rented. Its behaviour can change under a fixed prompt, so verdict stability over
   time is a property of the gate's rule, not of the model's consistency.
5. A grant bounds authority, not correctness. A permitted act can still be a bad act.
6. The gate reads declared claims and bytes. It cannot see intent.
7. False-flag rate on clean input is material at 12 of 20 in the cited sample, and an operator who
   learns to expect flags may stop reading them.
8. This is one system, one operator, one year. The sample size in the dimension that matters is one.

## 10. What would falsify this

- A routine act that a grant should not have permitted, and did.
- A consequential act that any grant permitted.
- A run that proceeded below the required number of delegating seats.
- A ledger row whose hash chain does not verify.
- A crossing described as verified where only agreement exists.
- An audit that cannot be made to fail when a fault is injected.
- A grant that was renewed without a new signature.

## 11. Reproduction and licence

The record is the ledger. The code is not published, and the claims above are written so that they
can be checked against receipts rather than against source: the act classes, the grant fields, the
refusal behaviour, and the failure modes are all observable from the outside.

Licence: CC BY-NC-ND 4.0. No DOI is minted for this draft, and none will be without explicit
approval, because a DOI cannot be withdrawn.

## Related pages

* [Zenodo corpus and restriction audit](main.md) — the corpus this draft belongs to, its licence posture, and the restriction rules that govern what may be published.
* [A quorum that cannot be forged](a-quorum-that-cannot-be-forged.md) — the published v0.3 paper on the crossing gate and the four defect classes. This draft takes up the authority question that paper left open.
