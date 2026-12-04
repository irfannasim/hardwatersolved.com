# Content & SEO workspace

Everything about planning, writing rules, research, audits and search data lives here. Nothing in this folder is published. The articles themselves are in `content/blog/`.

```
__content_+_seo/
  plan/        the content plan (exactly one) and the content-growth work plan
  prompts/     writing prompts and rules; seo-constraints.md is authoritative
  research/
    asin/      Amazon product dossier, ASIN verification checklist, affiliate notes
    audits/    site and content audits
    gsc/       Google Search Console exports and analysis
```

## Where new material goes

- **A new Search Console export:** `research/gsc/`, named `gsc-<report>-YYYY-MM-DD.xlsx` (or `.csv`). These are excluded from git locally.
- **A new ASIN check or product research:** `research/asin/`. A new dated product dossier goes in its own `YYYY-MM-DD-topic/` folder with a `README.md`.
- **A new audit:** `research/audits/`.
- **A change to the plan:** edit the plan file in `plan/`. Do not add a second content plan.
- **New articles:** take them only from `plan/master-article-plan.md`, following the daily workflow in the root `CLAUDE.md` ("Daily workflow for new articles"). Run `npm run plan:status` before and after.
- **Improving existing pages:** take them only from `plan/page-improvement-plan.md`, in batch order, one commit per page, ticked the same way. `npm run plan:status` checks it too.
- **One-off scripts:** the session scratchpad, not this folder.

Nothing goes in the project root. More detail on what is committed and what stays local is in `research/README.md`.
