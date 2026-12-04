// The Headline From Crypto's Last Day — make.fun entry (R2).
// Writes one newspaper headline (1 line, 1-200 chars) to /output/entry.txt.
//
// R2 method, from the R1 audit: R1 ("Last Node Operator Turns Off Server
// to Save $6 on Electricity Bill", blind R1 #1642/1732, win rate 321065)
// was a single mundane beat with no finality frame, no crypto-culture
// slogan turned against itself, and no second-beat reversal. The visible
// field's sharp headlines pair a last-day event with an ironic reversal
// and a specific detail. R2 fixes exactly that: an exchange freezing
// withdrawals forever is crypto's last day told as bureaucratic
// euphemism — "the ultimate HODL" — and the second beat ("Customers
// Agree, Have No Choice") lands the dark reversal in newspaper voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const headline =
  "Exchange Halts Withdrawals Forever, Calls It 'The Ultimate HODL'; Customers Agree, Have No Choice";

// Tested backup (duplicate-checked against the visible field, one line,
// within the 200-char gate), used only if the primary ever fails the guard.
const backupHeadline =
  "Bitcoin Closes at $0.00; 'Number Go Up' Support Group Meets Tuesdays at the Public Library";

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 characters,
// not only white space, on one line. Normalize to a single line and
// enforce the bounds before writing, falling back if anything is off.
// Revision: the fallback now goes through the same normalization, so the
// backup can never smuggle in a newline or stray spacing either.
function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function toValidHeadline(text: string): string {
  const oneLine = normalize(text);
  if (oneLine.length >= 1 && oneLine.length <= 200) return oneLine;
  return normalize(backupHeadline);
}

const entry = toValidHeadline(headline);
if (entry.length < 1 || entry.length > 200 || entry.trim() === "") {
  throw new Error(`Headline failed length guard: ${entry.length} chars`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to ${outPath}`);
console.log(entry);
