# Web reader inbox, 2026-12-05

One candidate named in a piece read this morning that the tree lacks. The name was searched in `src/data`, in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the post that led to it.

## Structured concurrency
- year: 2016
- kind: concept
- era: modern
- parent: go
- creators: Martin Sústrik, Nathaniel J. Smith
- wikipedia: Structured concurrency
- summary: A way of writing concurrent programs in which every task started inside a block must finish before the block ends, so that a failure in one task reaches the code that started it. Martin Sústrik put the idea forward in 2016 with his C library libdill, starting from Go's goroutines, and Nathaniel J. Smith's Trio library for Python and his 2018 essay "Notes on structured concurrency, or: Go statement considered harmful" made it widely known. Kotlin coroutines, Swift task groups and Java's StructuredTaskScope followed.
- sources: https://vorpus.org/blog/notes-on-structured-concurrency-or-go-statement-considered-harmful/, https://en.wikipedia.org/wiki/Structured_concurrency
- confidence: medium
- found via: https://blog.aenix.io/paleocomputing-part-4-two-more-adas-blue-and-yellow-a71048bf94a5
- note: Smith's essay (25 April 2018) is the primary source I opened; it introduces the nursery construct and credits Sústrik's article on structured concurrency and his work on libdill as prior art. The year 2016 for Sústrik's article comes from Wikipedia only: his old blog address now returns 404 and libdill.org refused the request. The parent is a judgment call: `go` because the idea began as a reply to the go statement, though `csp` would also fit.
