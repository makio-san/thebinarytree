import { describe, expect, it } from 'vitest'
import { computerHistory } from '../src/data'
import { hierarchy } from '../src/model/hierarchy'
import { searchScore } from '../src/model/search-score'
import { fold } from '../src/the-binary-tree'

const tree = hierarchy(computerHistory)
const index = tree.nodes.map((node) => ({
  node,
  name: fold(node.data.name),
  summary: node.data.summary ? fold(node.data.summary) : '',
}))

/** The same ranking the explorer's search box uses, over the real dataset. */
function top(query: string, limit = 5): string[] {
  const needle = fold(query)
  return index
    .map(({ node, name, summary }) => ({ node, score: searchScore(name, summary, needle, node.depth) }))
    .filter((s): s is { node: (typeof index)[number]['node']; score: number } => s.score !== undefined)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((s) => s.node.data.name)
}

describe('search ranking', () => {
  it('puts an exact name first even when it sits deep in the tree', () => {
    // "Trusted Platform Module" is shallower and contains "rust" mid-word.
    expect(top('Rust')[0]).toBe('Rust')
  })

  it('ranks a word-start match above a mid-word one', () => {
    expect(searchScore('rust belt', '', 'belt', 3)!).toBeLessThan(searchScore('seatbelts', '', 'belt', 1)!)
  })

  it('ranks names that start with the query above words later in the name', () => {
    expect(searchScore('linux kernel', '', 'linux', 9)!).toBeLessThan(searchScore('arch linux', '', 'linux', 1)!)
  })

  it('ranks any name match above a summary-only match', () => {
    expect(searchScore('trusted', '', 'rust', 1)!).toBeLessThan(searchScore('c', 'like rust', 'rust', 0)!)
  })

  it('returns nothing for no match', () => {
    expect(searchScore('cobol', 'a business language', 'rust', 1)).toBeUndefined()
  })
})
