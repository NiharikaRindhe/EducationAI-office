# Chapter simulations, Classes 5–10

138 chapters and 1,957 simulations for Maths and Science, from
[TeamAI-work/education-ai-simulations](https://github.com/TeamAI-work/education-ai-simulations)
(commit `16e31e5`).

| Folder or file | What it is |
|---|---|
| `chapters/` | The simulations, one folder per chapter. Almost as they were in the source |
| `catalog.json` | Every chapter and simulation by name. The Simulations page is built from it |
| `catalog.ts`, `links.ts` | How the rest of the app reads the list and links to a chapter |
| `host/` | What connects the chapters to this app |

The pages are in `src/routes/shared/simulations`.

## What was changed in the chapters

- The back arrow goes to our Simulations page, and the "PDF Book" links are hidden (`host/Link.jsx`).
- Each account has its own notebook, because computers are shared (`host/notebook.js`).
- Class 10 chapters can open on a chosen simulation, as the others already could (`host/startAt.js`).
- Pictures are WebP, at most 1,400 px: 17 MB instead of 75 MB.
- Faults were fixed. They are listed in `docs/simulations/REVIEW.md`.

## What was left behind

Textbook PDFs, zip files, planning notes, the Python server and the games for Classes 1–4,
because the app has its own.

## Adding a chapter

1. Put its folder in `chapters/`. Change `react-router-dom` to `host/Link.jsx` in its page.
2. Add a line to `catalog.json`. The ids must be the ones in the chapter's own list.
3. Run `npx vitest run tests/simulations.test.ts` in `api/`.
