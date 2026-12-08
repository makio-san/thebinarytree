/**
 * Ranking for the name search. Lower is better; `undefined` means no match.
 * Both `name` and `summary` must already be folded, and so must `needle`.
 *
 * Tiers, best first: the exact name, a name that starts with the query, a
 * match at the start of a later word ("Rust" in "Rust Belt"), a match inside
 * a word ("rust" in "Trusted"), and last a hit in the summary only. Depth and
 * length only break ties inside a tier, so a deep exact match such as Rust,
 * many levels below C, still beats a shallow node that merely contains the
 * letters.
 */
export function searchScore(name: string, summary: string, needle: string, depth: number): number | undefined {
  if (!needle) return undefined
  const at = name.indexOf(needle)
  if (at < 0) return summary.includes(needle) ? 4000 + depth : undefined

  const tieBreak = depth + name.length * 0.05
  if (name === needle) return tieBreak
  if (at === 0) return 1000 + tieBreak

  const word = wordStart(name, needle)
  if (word >= 0) return 2000 + word * 4 + tieBreak
  return 3000 + at * 4 + tieBreak
}

/** Index of the first match of `needle` that begins a word in `name`, or -1. */
function wordStart(name: string, needle: string): number {
  for (let at = name.indexOf(needle); at >= 0; at = name.indexOf(needle, at + 1)) {
    if (at === 0 || !/[\p{L}\p{N}]/u.test(name[at - 1])) return at
  }
  return -1
}
