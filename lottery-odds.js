/**
 * Exact BigInt binomial coefficient C(n, k).
 */
export function combinations(n, k) {
  if (k < 0 || k > n) return 0n;
  if (k === 0 || k === n) return 1n;
  const kk = BigInt(Math.min(k, n - k));
  const nn = BigInt(n);
  let res = 1n;
  for (let i = 1n; i <= kk; i++) {
    res = (res * (nn - i + 1n)) / i;
  }
  return res;
}

/**
 * Total jackpot combinations for C(n, k) * C(b, m).
 */
export function jackpotOdds(n, k, b = 0, m = 0) {
  const main = combinations(n, k);
  const bonus = m > 0 ? combinations(b, m) : 1n;
  return main * bonus;
}

/**
 * Exact hypergeometric match breakdown for all (mainMatches, bonusMatches) pairs.
 */
export function matchBreakdown(n, k, b = 0, m = 0) {
  const total = jackpotOdds(n, k, b, m);
  const results = [];
  for (let km = k; km >= 0; km--) {
    const mainWays = combinations(k, km) * combinations(n - k, k - km);
    if (m > 0) {
      for (let bm = m; bm >= 0; bm--) {
        const bonusWays = combinations(m, bm) * combinations(b - m, m - bm);
        const ways = mainWays * bonusWays;
        if (ways > 0n) {
          results.push({ mainMatches: km, bonusMatches: bm, ways, total });
        }
      }
    } else if (mainWays > 0n) {
      results.push({ mainMatches: km, bonusMatches: 0, ways: mainWays, total });
    }
  }
  return results;
}
