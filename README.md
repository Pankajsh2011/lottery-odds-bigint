# lottery-odds-bigint

Zero-dependency JavaScript library to compute **exact lottery jackpot odds and hypergeometric prize-tier distributions** using native `BigInt` arithmetic — zero floating-point overflow on large factorials.

Updated for official 2025–2026 draw matrices, including **US Mega Millions (April 2025: 5/70 + 1/24)**, **Millionaire for Life (Feb 2026 Cash4Life successor: 5/58 + 1/5)**, and **Canada Lotto Max (April 14, 2026: 7/52)**.

## Formula

```text
Total Combinations = C(n, k) × C(b, m)
C(n, k)            = n! / [ k! × (n − k)! ]
Jackpot Odds       = 1 in Total Combinations
```

## Quick Start

```js
import { combinations, jackpotOdds, matchBreakdown } from "./lottery-odds.js";

console.log("US Powerball (5/69 + 1/26):", jackpotOdds(69, 5, 26, 1).toString());       // 292201338
console.log("US Mega Millions (5/70 + 1/24):", jackpotOdds(70, 5, 24, 1).toString()); // 290472336
console.log("Millionaire for Life (5/58 + 1/5):", jackpotOdds(58, 5, 5, 1).toString()); // 22910580
console.log("EuroMillions / EuroJackpot:", jackpotOdds(50, 5, 12, 2).toString());     // 139838160
console.log("Canada Lotto Max (7/52 line):", jackpotOdds(52, 7).toString());          // 133784560
console.log("SuperEnalotto (6/90):", jackpotOdds(90, 6).toString());                  // 622614630
console.log("Australian Powerball (7/35 + 1/20):", jackpotOdds(35, 7, 20, 1).toString()); // 134490400
console.log("Lotto India (6/50 + 1/5):", jackpotOdds(50, 6, 5, 1).toString());        // 79453500
console.log("Classic 6/49:", jackpotOdds(49, 6).toString());                          // 13983816
console.log("Lotto 6/45:", jackpotOdds(45, 6).toString());                            // 8145060
console.log("UK Thunderball (5/39 + 1/14):", jackpotOdds(39, 5, 14, 1).toString());   // 8060598
```

## Interactive Live Calculators & Step-by-Step Proofs

- Step-by-step odds solver & Web Crypto RNG: https://fst-lotto.info/
- Complete combinatorics formula guide: https://fst-lotto.info/how-to-calculate-lottery-odds
- 27 Pick k/n calculators (5/35 through 7/52 & 6/90): https://fst-lotto.info/pick-k-out-of-n-odds
- Lottery tax & lump-sum estimator: https://fst-lotto.info/lottery-tax-calculator
- Expected Value (EV) & syndicate split calculator: https://fst-lotto.info/lottery-ev-syndicate-calculator

## License

MIT — educational & informational use only.
