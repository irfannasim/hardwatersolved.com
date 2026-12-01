@AGENTS.md

# Content & SEO working conventions

`__content_+_seo/` is organised so that finished work and exploratory work never mix (layout in `__content_+_seo/README.md`):

| Directory | Holds | Rule |
|---|---|---|
| `plan/` | The content plan, plus the content-growth work plan | **Exactly one content plan file.** Superseding it means deleting the old one, not keeping both |
| `prompts/` | Reusable prompt and constraint files | `seo-constraints.md` is authoritative for SEO rules |
| `research/` | Evidence, grouped by kind: `asin/` (product dossier and ASIN checks), `audits/`, `gsc/` (Search Console exports) | See `research/README.md` |
| `content/blog/money-pages/` | Published commercial-intent articles (`.md`) | One file per article; slug = filename |
| `content/blog/info-pages/` | Published informational articles (`.md`) | One file per article; slug = filename |

Rules that apply to every content task here:

- **Put experiments, research, audits and data exports in `__content_+_seo/research/`**, never loose in the repo root or alongside the plan. Throwaway scripts belong in the session scratchpad instead.
- **Delete superseded files rather than leaving them.** Git history is the archive. Stale plans and duplicate outlines get followed by mistake.
- **Never generate articles from a templated outline.** A plan that reuses one outline structure across many articles produces near-duplicate pages and is the thing this plan was rebuilt to fix. Each article carries its own angle.
- Article frontmatter fields the site actually reads: `title`, `seoTitle`, `seoDescription`, `excerpt`, `date`, `updatedDate`, `author`, `category`, `featuredImage`, `ogImageAlt`, `canonical`, `faqs`.
- **FAQs go in frontmatter only** (`faqs:`), never repeated in the body — the renderer emits them as a section plus FAQPage schema.
- **The folders are internal grouping only.** Every article publishes at `/blog/<slug>/` whichever folder holds it; the folder name never appears in a URL. A new commercial article (plan Part 2) goes in `money-pages/`, an informational one in `info-pages/`. Slugs must be unique across both folders: a duplicate fails the build.
- Body content starts at `##`; the `<h1>` comes from `title`.
- Internal links use `/blog/<slug>/` with a trailing slash (`trailingSlash: true`).
- Images: Pexels URLs in markdown, cached to `public/images/pexels/` by `npm run prebuild`. Every image on the site must be unique, with descriptive alt text.
- **Diagrams are SVG, and required wherever a reader needs one.** Every time you write or edit an article, check it for flows, anatomy, sequences, levels, decision chains and scales. Draw those as SVG in `public/diagrams/`, following `__content_+_seo/prompts/diagram-guidelines.md`. Never use ASCII/text diagrams. Never convert diagrams to PNG or JPG. Never use a metaphorical stock photo ("the kind of…", "similar to…") where a diagram belongs. Replace it or delete it. Before finishing, run `npm run check:diagrams` and look at every rendered PNG yourself to confirm nothing overlaps.
