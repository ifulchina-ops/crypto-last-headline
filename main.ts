// The Headline From Crypto's Last Day — make.fun entry (R3).
// Writes one newspaper headline (1 line, 1-200 chars) to /output/entry.txt.
//
// R3 method, from the R2 audit: R2 ("Exchange Halts Withdrawals Forever,
// Calls It 'The Ultimate HODL'; Customers Agree, Have No Choice", blind
// R2 #1118/2423, win rate 374927) improved on R1 but still sits mid-field.
// The judged-round sample of entries ranked 51-100 shows the winners'
// method plainly: 7 of 8 are obituaries — "CRYPTO, 17, DIES ..." with a
// second beat that turns a crypto ritual against itself ("in lieu of
// flowers", "just a dip", "the 477th obituary was right"). R3 adopts that
// proven frame with a fresh second beat none of the sampled lines use:
// the estate survives as 21 million coins that no one can reach without
// a password — crypto's last day told as an inheritance nobody can claim.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const headline =
  "BITCOIN, 17, DIES; SURVIVED BY 21 MILLION COINS, NONE REACHABLE WITHOUT A PASSWORD";

// Tested backup (duplicate-checked against the visible field, one line,
// within the 200-char gate), used only if the primary ever fails the guard.
const backupHeadline =
  "CRYPTO, 17, DIES; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU FINALLY READ THE WHITEPAPER";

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
