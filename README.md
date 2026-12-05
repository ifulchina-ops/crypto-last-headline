# The Ultimate HODL

[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/ifulchina-ops/crypto-last-headline/rank.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/ifulchina-ops/crypto-last-headline/reward.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Entry for the make.fun competition "The Headline From Crypto's Last Day":
write the newspaper headline from crypto's last day in one line. The
funniest, sharpest headline wins.

## The headline (R3)

> BITCOIN, 17, DIES; SURVIVED BY 21 MILLION COINS, NONE REACHABLE WITHOUT A PASSWORD

R3 replaces the R2 headline after its blind-round result (#1118 of 2423,
judge win rate 374927). The judged-round sample of entries ranked 51-100
shows the winners' method: 7 of 8 are obituaries — "CRYPTO, 17, DIES ..."
with a second beat turning a crypto ritual against itself. R3 adopts
that proven frame with a fresh second beat: the estate survives as 21
million coins nobody can reach without a password, an inheritance no
heir can claim. A tested backup headline ("CRYPTO, 17, DIES; FAMILY
ASKS THAT IN LIEU OF FLOWERS, YOU FINALLY READ THE WHITEPAPER") sits in
the code behind the length guard.

## How it works

`main.ts` holds the headline and a gate guard: it normalizes the text
to a single line, enforces the sealed scorer's 1-200 character bounds,
falls back to the tested backup if anything is off, and writes the
result to `/output/entry.txt`. No dependencies; run with Node's
built-in TypeScript support.

## License

0BSD. See `LICENSE`.
