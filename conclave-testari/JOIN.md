# The join — specification and limits

## Specified behaviour

1. Testari™ emits a reply carrying a structured claims block: each declared figure with its subject,
   unit and provenance.
2. The gate compares declared figures against the supplied context and records a verdict bound to the
   reply bytes. Unsupported figures are named individually.
3. A finding the gate cannot resolve becomes a proposal. The proposal carries the reply digest, the
   finding, and the gate receipt reference — never the raw conversation.
4. The seats vote over a shaped message naming the proposal, the digest and the seat. A signer refuses
   any message that does not match the shape.
5. The signed vote is the artifact. It records agreement about a digest, not a judgement about truth.

## Limits that are part of the specification, not defects to be fixed later

- **A quorum certifies agreement about bytes.** It says nothing about whether the flagged figure was
  correct. A 2-of-3 result over a wrong premise is still a valid signature.
- **The gate is bounded by what it can parse.** Figures it cannot attribute are reported as not
  checked, never as clean.
- **One custodian is one principal.** Until each seat holds its own key, a quorum is three labels
  driven by one holder, and must be described that way wherever it appears.
- **No proposal leaves the system.** Nothing here is auto-filed, auto-approved or auto-published. A
  human decides what becomes public.

## What is not built

Steps 3, 4 and 5 exist as specification only. Nothing in this repository demonstrates the loop
closing. When it closes, the first closed loop will be recorded as a ledger entry with its receipt,
and not before.
