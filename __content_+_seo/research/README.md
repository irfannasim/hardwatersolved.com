# Research & Experiments

Everything exploratory lives here — **not** in `../plan/` and **not** in `content/`.

Those two directories hold work that is finished and acted on:

- `../plan/` — the single current content plan, plus the content-growth work plan
- `content/blog/money-pages/` and `content/blog/info-pages/` — published commercial and informational articles

This directory holds everything that led to those decisions but isn't a deliverable itself.

## Layout

| Folder | Holds |
|---|---|
| `asin/` | The Amazon product dossier (`2026-09-29-amazon-high-ticket-products/`), the ASIN verification checklist, and the affiliate availability notes |
| `audits/` | Site and content audits, such as `content-growth-audit.md` |
| `gsc/` | Google Search Console exports and the analysis built on them |

Put a new investigation in the folder that matches its kind. If it needs more than one file, give it a dated subfolder (`YYYY-MM-DD-topic/`) with a short `README.md`. If nothing fits, add one new top-level folder here rather than leaving files loose.

## What goes here

- SERP and competitor analysis for a topic
- Keyword research, clustering experiments, volume notes
- Audit scripts and their output (SEO checks, duplicate-content checks, link validation)
- Product and ASIN research, and the checks that confirm an ASIN is the product the site says it is
- Search Console exports and the proposals drawn from them
- Draft angles or outlines that were considered and rejected

## What does not go here

- Throwaway scripts that only mattered for one command — use the session scratchpad, not the repo
- Anything superseded. Delete it rather than leaving a stale copy; git history is the archive
- Copies of the content plan. There is exactly one content plan file, and it lives in `../plan/`

## Committed or not

Data exports and personal working notes stay out of git:

- `gsc/*.xlsx`, `gsc/*.csv` and `gsc/gsc-tiein-proposal.md` are excluded locally through `.git/info/exclude`.
- `asin/affiliate-availability-audit.md`, `asin/affiliate-fix-plan.md` and `asin/affiliate-verify-asins.md` are listed in `.gitignore`.

Everything else here is committed. When you add a new raw export or a private note, add it to `.git/info/exclude` before the first `git add`.

## Convention

If an investigation produced a decision that shapes the plan, record the *conclusion* in the plan file and leave the *evidence* here. The plan should be readable without opening this directory.

## Housekeeping

Superseded research is garbage, not history. When an investigation is closed and its conclusion is in the plan, delete it — git keeps it if anyone ever needs it back.
