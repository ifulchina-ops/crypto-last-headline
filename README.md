# The Ultimate HODL

[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/ifulchina-ops/crypto-last-headline/rank.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/ifulchina-ops/crypto-last-headline/reward.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Entry for the make.fun competition "The Headline From Crypto's Last Day":
write the newspaper headline from crypto's last day in one line. The
funniest, sharpest headline wins.

## The headline (R2)

> Exchange Halts Withdrawals Forever, Calls It 'The Ultimate HODL'; Customers Agree, Have No Choice

R2 replaces the R1 headline after its blind-round result (#1642 of 1732,
judge win rate 321065). R1 was a single mundane beat — a node operator
saving $6 on electricity — with no finality frame and no reversal. The
field's sharp headlines pair a last-day event with an ironic second
beat and a crypto slogan turned against itself. R2 does that: an
exchange freezing withdrawals forever is crypto's last day as
bureaucratic euphemism, and "Customers Agree, Have No Choice" lands the
dark reversal in plain newspaper voice. A tested backup headline
("Bitcoin Closes at $0.00; 'Number Go Up' Support Group Meets Tuesdays
at the Public Library") sits in the code behind the length guard.

## How it works

`main.ts` holds the headline and a gate guard: it normalizes the text
to a single line, enforces the sealed scorer's 1-200 character bounds,
falls back to the tested backup if anything is off, and writes the
result to `/output/entry.txt`. No dependencies; run with Node's
built-in TypeScript support.

## License

0BSD. See `LICENSE`.
