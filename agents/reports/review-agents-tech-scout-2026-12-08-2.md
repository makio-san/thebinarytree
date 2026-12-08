branch: agents/tech-scout-2026-12-08-2
reviewed-head: efc1ab0437b87ced1a010a4b40ec1efd7c185d37
verdict: reject

## Reasons

The inbox `agents/inbox/2026-12-08-2.md` proposes parents that no source supports, which the curator then copied:

1. Telegram under `whatsapp`: "Telegram (software)" names WhatsApp only as a competitor.
2. GDB under `gcc`: GCC (1987) is younger than GDB (1986), and the article ties GDB to Emacs; the inbox's own note says so.
3. Valgrind under `gdb` or `gcc`: the article only says Valgrind contains a GDB stub.
4. Dropout, Batch normalization, U-Net and YOLO all under `alexnet`, and FAISS under `word2vec` (marked "a judgement" in the inbox). Batch normalization, U-Net, YOLO and FAISS do not descend from those nodes on any cited page. Give each a parent its source supports, or a group node.

## Checked and fine

- Type check, 226 of 226 tests and the demo build pass in a throwaway worktree; merges cleanly into origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268.
- Two commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes; only the inbox and the report changed.
- Years and founders for WikiWikiWeb, Project Gutenberg, GeoCities, Slashdot, Reddit, Telegram and GDB agree with the Wikipedia articles read for the curator review.
