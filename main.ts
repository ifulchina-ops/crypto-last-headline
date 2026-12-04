// The Headline From Crypto's Last Day — make.fun entry.
// Writes one newspaper headline (1 line, 1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const headline =
  "Last Node Operator Turns Off Server to Save $6 on Electricity Bill";

// Tested backup, used only if the primary headline ever fails the gate guard.
const backupHeadline =
  "Final Exchange Tweet 'We Are So Back' Posted 14 Years After Everyone Left";

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 characters,
// not only white space, on one line. Normalize to a single line and
// enforce the bounds before writing, falling back if anything is off.
function toValidHeadline(text: string): string {
  const oneLine = text.replace(/\s+/g, " ").trim();
  if (oneLine.length >= 1 && oneLine.length <= 200) return oneLine;
  return backupHeadline;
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
