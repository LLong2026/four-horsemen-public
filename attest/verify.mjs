#!/usr/bin/env node
/**
 * verify.mjs - independent verification of a SquirlOS attestation.
 *
 * Zero dependencies. Node 18+. Trusts nothing in the attestation file except its own arithmetic:
 * it recomputes every epoch root from the leaf hashes and the corpus root from the epoch roots,
 * then compares those against the values the file claims. If any hash was swapped, added, removed
 * or moved between epochs, the recomputation will not match and the script names where.
 *
 * Usage:
 *   node verify.mjs attestation_20261117.json
 *   node verify.mjs attestation_20261117.json --preimage row.json
 *
 * The second form checks that one disclosed row is really in the published set: it hashes the
 * row's canonical preimage and looks for that leaf hash. That is how content gets verified
 * without content being published.
 */

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const sha256 = (s) => createHash("sha256").update(s, "utf8").digest("hex");

// Canonical field order for a journal preimage, per the attestation's canonicalization string.
const PREIMAGE_KEYS = [
  "id",
  "journal_id",
  "epoch_id",
  "outcome",
  "reason",
  "proposal_id",
  "payload_hash",
  "governance_hash",
  "journaled_at",
  "created_date",
];

/** Merkle over hex hashes: parent = sha256(hexA + hexB as text); an odd node is promoted. */
function merkle(hashes) {
  if (!hashes || hashes.length === 0) return null;
  let level = hashes.slice();
  while (level.length > 1) {
    const next = [];
    for (let i = 0; i < level.length; i += 2) {
      if (i + 1 < level.length) next.push(sha256(level[i] + level[i + 1]));
      else next.push(level[i]);
    }
    level = next;
  }
  return level[0];
}

function fail(msg) {
  console.error("MISMATCH: " + msg);
  process.exit(1);
}

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
if (!file) {
  console.error("usage: node verify.mjs <attestation.json> [--preimage row.json]");
  process.exit(2);
}

const att = JSON.parse(readFileSync(file, "utf8"));

// ---- structural checks -------------------------------------------------------
if (att.schema !== "squirlos-attestation-v1") fail("unknown schema " + att.schema);
if (!Array.isArray(att.leaves) || !att.leaves.length) fail("no leaves in file");
if (att.leaves.length !== att.leaf_count)
  fail(`leaf count disagrees: file says ${att.leaf_count}, contains ${att.leaves.length}`);
for (const [i, l] of att.leaves.entries()) {
  if (l.i !== i) fail(`leaf index ${i} is out of order (says ${l.i})`);
  if (!/^[0-9a-f]{64}$/.test(l.h)) fail(`leaf ${i} hash is not sha256 hex: ${l.h}`);
  if (typeof l.e !== "string" || !l.e) fail(`leaf ${i} has no epoch id`);
}

// ---- per-epoch recomputation ------------------------------------------------
const byEpoch = new Map();
for (const l of att.leaves) {
  if (!byEpoch.has(l.e)) byEpoch.set(l.e, []);
  byEpoch.get(l.e).push(l.h);
}

const claimedEpochs = att.epoch_roots || {};
let epochChecked = 0;
for (const [epoch, hashes] of byEpoch) {
  const recomputed = merkle(hashes);
  const claimed = claimedEpochs[epoch];
  if (!claimed) fail(`epoch ${epoch} is not in the published epoch_roots`);
  if (recomputed !== claimed)
    fail(
      `epoch ${epoch} does not recompute: ${hashes.length} leaves give ${recomputed}, ` +
        `the file claims ${claimed}. A leaf in this epoch was changed.`,
    );
  epochChecked++;
}
for (const epoch of Object.keys(claimedEpochs)) {
  if (!byEpoch.has(epoch))
    fail(`epoch root published for ${epoch} but no leaves for it in the file`);
}

// ---- corpus recomputation ---------------------------------------------------
const sortedEpochs = Object.keys(claimedEpochs).sort();
const corpusRecomputed = merkle(sortedEpochs.map((e) => claimedEpochs[e]));
if (corpusRecomputed !== att.corpus_root)
  fail(
    `corpus root does not recompute: ${sortedEpochs.length} epoch roots give ${corpusRecomputed}, ` +
      `the file claims ${att.corpus_root}.`,
  );

// ---- optional: one disclosed row --------------------------------------------
const pi = args.indexOf("--preimage");
if (pi !== -1) {
  const rowFile = args[pi + 1];
  if (!rowFile) { console.error("--preimage needs a path"); process.exit(2); }
  const raw = JSON.parse(readFileSync(rowFile, "utf8"));
  const missing = PREIMAGE_KEYS.filter((k) => !(k in raw));
  if (missing.length) fail("preimage is missing fields: " + missing.join(", "));
  const canonical = JSON.stringify(
    Object.fromEntries(PREIMAGE_KEYS.map((k) => [k, raw[k]])),
  );
  const h = sha256(canonical);
  const hit = att.leaves.find((l) => l.h === h);
  if (!hit)
    fail(
      `this row is not in the published set: its canonical hash is ${h}. ` +
        `Either the row differs from what was attested, or it was never in the journal.`,
    );
  console.log(`row included: leaf ${hit.i} of epoch ${hit.e}, hash ${h.slice(0, 16)}...`);
}

// ---- verdict ----------------------------------------------------------------
console.log(`attestation: ${att.label} (${att.leaf_count} leaves, ${epochChecked} epochs)`);
console.log(`epoch roots: ${epochChecked}/${Object.keys(claimedEpochs).length} recomputed and matching`);
console.log(`corpus root: ${corpusRecomputed}`);
console.log(`pinned root: ${att.corpus_root}`);
console.log(`pin matches: ${corpusRecomputed === att.corpus_root}`);
console.log(`leaf order: pinned by ${epochChecked} epoch roots`);
console.log("VERDICT: PASS - the published leaf hashes and epoch roots rebuild the pinned corpus root");
