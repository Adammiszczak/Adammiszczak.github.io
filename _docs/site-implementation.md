# Site implementation and publishing

Use this document for site structure, metadata, interface, implementation, build, deployment and verification work. Pair it with `localization-strategy.md` or `content-automation.md` when those workflows apply.

## SEO, social cards and localization

- `jekyll-seo-tag` in `_layouts/default.html` is the single source for global/page-level title, canonical, Open Graph, Twitter/X and JSON-LD output. Configure defaults in `_config.yml` and page-specific metadata in front matter. Do not hand-add duplicate meta tags. Do not hand-add a second Article JSON-LD block.
- `_plugins/article_schema.rb` extends the existing BlogPosting entity with article section, keywords, language, free-access status, author identity links, image caption/description, publisher and copyright-holder references, website relation and copyright year. Keep additions accurate and limited to visible page content. The Build and release workflow uses Bundler and Jekyll directly so this local plugin executes.
- Keep the site's English language (`lang: en`) and current public URLs stable. The default social-card image is configured in `_config.yml`; current articles should override it with their own lead image.
- Preserve the human sitemap grouped by content category and the generated `sitemap.xml`. New pages/posts should appear where relevant without maintaining duplicate manual URL lists.
- Do not emit `hreflang` tags or create a language switcher for translations that do not exist. English remains at its existing root URLs; Polish equivalents use localized `/pl/` paths and slugs. Give each translated page its own canonical and emit the same complete set of absolute, reciprocal alternates on every translated pair, including self-references. For this site, each configured `x-default` points to the English equivalent. Keep existing English URLs unless the user approves a planned migration; redirects and sitemap/internal-link changes must accompany any URL move.
- Keep metadata factual and specific. Never use hidden text, keyword stuffing, or unsupported structured-data claims.

## Interface behavior

- Light mode is the default. The theme control saves an explicit visitor choice in `localStorage`; do not change the default to follow the operating system unless requested.
- Keep the localized theme and language controls in both the header and footer. Preserve accessible names, visible focus states, keyboard operation, touch-friendly sizing and responsive layout.
- The language control links to an equivalent page only when one is configured. For an untranslated page, link to the other language's home page and do not imply that an alternate page exists.
- Keep shared navigation, repeated copy and article calls to action in their data/includes sources. Do not duplicate a shared article CTA in Markdown content.

## Implementation method

1. Read this file, inspect relevant files and `git status` before editing. Preserve existing user changes; do not revert unrelated work.
2. Trace the existing layout, data and URL conventions before changing them. Prefer small, consistent edits over new dependencies or duplicated content/configuration.
3. Keep article content responsive at narrow viewport widths. Long URLs and other unbroken link text must wrap within the article column; code blocks, including syntax-highlighted `<pre><code>` output, must not force page-wide horizontal overflow. Check both rendered code and links when reviewing articles with long tokens.
4. For content, check front matter, category, tags, image/alt text, social links, heading hierarchy, references and internal links. Attribute other authors' analysis and claims inline, cite stable original sources where available, and visibly credit externally created or adapted images in captions. Never fabricate a citation or link. For templates/config, consider all affected page types and GitHub Pages' `baseurl`/URL behavior.
5. Use Ubuntu-compatible Bash commands in repo instructions and examples. Do not document PowerShell commands.
6. After substantive content, layout, localization or configuration changes, make a production build and run the localization checker. Review the diff and generated HTML; do not claim a check passed unless it was actually run.
7. Before finishing, inspect generated HTML for the affected pages, ensure global SEO/social tags are present once, verify article images and required links resolve, confirm sitemap membership and redirects where relevant, check all configured locale alternates, and confirm generated `_site/` output is not staged.
8. Summarize the files changed and checks performed, including any verification that could not be run.

## Build and deployment

- Use Bundler for local Jekyll commands so the checked-in dependencies and local plugins are loaded. Keep `Gemfile.lock` committed and update it when dependencies change. Keep the Ruby version used locally aligned with `.github/workflows/build-and-release.yml`.
- The production workflow builds with `JEKYLL_ENV=production`, runs `_scripts/check_localization.rb`, uploads `_site/`, and deploys through GitHub Pages. Pull requests validate but do not deploy; pushes to `main`/`master` and manual workflow dispatch can deploy.
- Keep GitHub Pages configured to use **GitHub Actions**. Preserve least-privilege workflow permissions and the PR deployment guard. Do not commit generated `_site/` files.
- Run the same local build and localization checks before proposing a change to routes, metadata, content templates or deployment configuration. See the README for copy-ready commands.

## Verification commands (Ubuntu)

Install dependencies once, then build the production site, check localized output and inspect whitespace changes:

```bash
bundle install
JEKYLL_ENV=production bundle exec jekyll build --trace
ruby _scripts/check_localization.rb
git -c core.whitespace=cr-at-eol diff --check
```

For local browser review, start the dev server:

```bash
bundle exec jekyll serve --host 127.0.0.1 --livereload
```

Inspect generated output in `_site/`. Useful checks include:

```bash
grep -nE 'og:title|og:description|og:image|twitter:card|canonical' _site/index.html
grep -nE 'sitemap.xml|User-agent' _site/robots.txt
```

`_scripts/check_localization.rb` requires the generated `_site/`; run it after the production build. The GitHub Actions **Build and release** workflow is the final build/deploy gate; GitHub Pages must be configured to use GitHub Actions.
