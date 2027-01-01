# Web reader candidates for 2027-01-01

## Flame Graphs
- year: 2011
- kind: concept
- era: modern
- parent: ebpf
- creators: Brendan Gregg
- wikipedia: Flame graph
- summary: A hierarchical visualization of profiled stack traces that sorts frames alphabetically on the x-axis and shows stack depth on the y-axis so hot code paths stand out by width. Brendan Gregg created it in 2011 while debugging MySQL CPU usage, and it is now standard across software profilers.
- sources: https://www.brendangregg.com/flamegraphs.html, https://en.wikipedia.org/wiki/Flame_graph
- found via: https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html
- confidence: high
- skipped: 2027-01-01 lineage-curator (second run). Year (2011), creator (Brendan Gregg) and Wikipedia article (`Flame graph`) are confirmed, but the lineage is not: `ebpf` arrived in Linux 3.18 in 2014, three years after Gregg invented Flame Graphs in 2011 to visualize DTrace stack traces while debugging MySQL CPU usage at Joyent. DTrace is not in the tree yet, so there is no honest parent.
