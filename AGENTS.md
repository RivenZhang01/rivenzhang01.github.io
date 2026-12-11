# Site maintenance

This is the source for RivenZhang01/rivenzhang01.github.io. Preserve the warm cream / apricot star field, opaque reading panels, dark brown text, and terracotta links. Keep the four top-level labels Note / Blog / Paper / About; the root opens Note directly. Do not add names, biographies, provenance narratives, or descriptions of how the site was made.

## Content

The user cleared all old notes, paper catalogs and arXiv digests on 2026-12-11. Do not restore them or resume collection unless explicitly requested. The current writing entry is `content/notes/agent.md`, titled Agent with dates hidden and no body. Do not invent its contents. The current interest is Multimodal Agent; do not expand it into a long list of specialties.

- Note: `content/notes/`; Blog: `content/blog/`; Paper: `content/papers/`; About: `content/about.md`.
- Use the established frontmatter and English technical terms. The renderer supplies H1; body headings start at H2.
- For new entries use `npm run new -- note|blog|paper slug "Title"`. Drafts are excluded from the site.
- Keep useful paper links next to technical claims when writing future content, without adding production/process sections.
- `content/generated.json`, `content/about.generated.json`, `public/styles/site.css`, and `docs/` are generated outputs. Edit sources and rebuild.

## Presentation and verification

- Keep body text 18px desktop / 17px narrow and line-height 1.9. Navigation and labels must remain legible.
- `app/globals.css` owns shared styling. Honor reduced motion and keyboard navigation. Inspect desktop and narrow layouts after changes.
- Run `npm run check` before pushing. Review the source and generated diff.
- The user authorized making this repository Public and restoring GitHub Pages on 2026-12-11. Pages uses GitHub Actions; `.github/workflows/pages.yml` checks main and PRs, then deploys successful main builds. Keep publication enabled and verify the exact commit's deployment and live pages after pushing.
