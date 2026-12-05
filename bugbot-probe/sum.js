// Bugbot probe (2026-12-05): deliberate bug, PR will be closed unmerged.
export function sumTo(n) {
  let total = 0
  for (let i = 1; i < n; i++) total += i  // off by one: should be i <= n
  return total
}
