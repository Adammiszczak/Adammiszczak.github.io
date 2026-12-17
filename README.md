# Adam Miszczak | SEO & GEO Executive

Adam Miszczak is an SEO & GEO Executive focused on international enterprise e-commerce, AI-powered discovery, engineering, automation and cross-functional strategy. His professional approach connects enterprise search, product data, infrastructure, AI evaluation and scalable automation with end-to-end initiative ownership and business-oriented decisions.

**Enterprise Search · Strategy · Technology · Business Growth**

Adam has worked in SEO since 2018 and currently works at Allegro as a **Senior SEO Specialist**. SEO & GEO Executive describes his professional positioning; it does not change his formal employment title.

This repository contains the source code for Adam's bilingual professional website, technical research platform and article archive. It presents practical perspectives on enterprise search, emerging AI technologies, agentic commerce, scalable platform capabilities and the relationship between technology and business growth. The site is a public knowledge base and professional portfolio for business leaders, search practitioners, product teams, engineers and organisations working through changes in digital discovery.

## Professional areas of expertise

- Enterprise SEO and GEO strategy connected to business priorities and measurable outcomes.
- Cross-functional ownership and delivery across Product, Engineering, Data, Marketing and commercial teams.
- International e-commerce and marketplace search, product discovery, Google Merchant Center and product data.
- Technical SEO, programming, APIs, observability, infrastructure and reusable platform capabilities.
- AI Search, automation, evaluation, quality assurance and agentic systems.

## Website and selected publications

- [Home](https://adammiszczak.github.io/)
- [About Adam](https://adammiszczak.github.io/about-me/)
- [Services](https://adammiszczak.github.io/services/)
- [Usługi po polsku](https://adammiszczak.github.io/pl/uslugi/)
- [Professional recommendations](https://adammiszczak.github.io/recommendations/)
- [Research and contributions](https://adammiszczak.github.io/research/)
- [Articles](https://adammiszczak.github.io/articles/)
- [History archive](https://adammiszczak.github.io/history/)
- [LinkedIn](https://www.linkedin.com/in/adam-miszczak/) · [Substack](https://amiszczak.substack.com/) · [GitHub](https://github.com/Adammiszczak)

Selected writing:

- [Managing SEO / GEO in an Enterprise E-commerce Platform](https://adammiszczak.github.io/articles/managing-seo-geo-enterprise-ecommerce)
- [SEO and GEO Should Work as a System](https://adammiszczak.github.io/articles/seo-and-geo-should-work-as-a-system)
- [AI SEO Automation Needs Evals, Not Vibes](https://adammiszczak.github.io/articles/ai-seo-automation-needs-evals-not-vibes)
- [Advanced agent readiness for enterprise e-commerce platforms](https://adammiszczak.github.io/articles/advanced-agent-readiness-enterprise-ecommerce)
- [How to Measure GEO Performance Beyond Prompt Monitoring](https://adammiszczak.github.io/articles/how-to-measure-geo-performance-beyond-prompt-monitoring)

## Repository structure

- `pages/en/` and `pages/pl/`: English and Polish site pages with explicit public permalinks.
- `pages/en/services/` and `pages/pl/uslugi/`: English and Polish service pages using the shared service layout; equivalent routes are mapped in `_data/localized_pages.yml`.
- `_posts/`: current expert articles and the preserved history archive.
- `_templates/article.md`: starting point for new expert-article front matter; automated-import checks are in `_scripts/validate_article_import.rb`.
- `_layouts/`, `_includes/` and `_data/`: shared page layouts, interface components, navigation, localized copy and route mappings.
- `_plugins/`: Jekyll extensions for article schema and article archive pagination.
- `assets/`: site styles, scripts, profile photography and article images.
- `_scripts/`: localization, article-import, build and content-automation validation utilities.
- `_docs/`: technical documentation for localization and publishing automation.
- `.github/workflows/`: site build, pull-request preview, deployment and article-import workflows.

## Localization and site architecture

The site uses Jekyll and GitHub Pages. English pages retain their existing root routes; Polish equivalents live under `/pl/`. `_data/localized_pages.yml` maps equivalent pages, while `_data/navigation.yml`, `_data/site_copy.yml` and `_data/locale_routes.yml` hold localized interface text and destinations. Translated pages have their own canonical URL and reciprocal language alternates; each configured `x-default` points to the English page. Translated posts share a stable `translation_key`. The language switch links to an equivalent only when one is configured and otherwise falls back to the other language's home page.

Language and theme controls appear in the header and footer. Light mode is the default, and an explicit theme choice is saved in `localStorage`. Keep the controls localized, keyboard accessible and usable on narrow screens.

Current expert articles use `section: articles` and `categories: [articles]`; earlier work remains in the history archive with its existing permalinks. `jekyll-seo-tag` supplies page-level SEO and social metadata. The local article-schema plugin extends its existing BlogPosting entity. Jekyll generates `sitemap.xml`, and Pagefind builds the client-side search index.

## Local development

Use the Ruby version configured in `.github/workflows/build-and-release.yml` and the checked-in Bundler dependencies:

```bash
bundle install
bundle exec jekyll serve --host 127.0.0.1 --livereload
```

To build the production site and preview its search index locally:

```bash
JEKYLL_ENV=production bundle exec jekyll build --trace
npx --yes pagefind@1.5.2 --site ./_site --serve
```

## Build and verification

After content, route or metadata changes, run the production build and localization checks:

```bash
JEKYLL_ENV=production bundle exec jekyll build --trace
npx --yes pagefind@1.5.2 --site ./_site
ruby _scripts/check_localization.rb
git -c core.whitespace=cr-at-eol diff --check
```

The localization checker inspects generated language attributes, canonicals, reciprocal alternates, configured local links, language and theme controls, feeds, crawler access and sitemap membership. Inspect affected HTML in `_site/` after the build. `_site/` is generated output and must not be committed.

## Publishing automation

The publishing workflow uses a Google Sheet manifest, Google Docs article source and version-checked Google Drive image. Telegram triggers n8n, GitHub Actions acquires and validates the source material, and the workflow opens a normal pull request for human review. Imports create the bilingual Jekyll article pair. GitHub Pages remains production; there is no automatic merge. See [content automation documentation](_docs/content-automation.md) for workflow contracts, permissions and operational details, and [localization strategy](_docs/localization-strategy.md) for translation and route requirements.

## Deployment

The **Build and release** GitHub Actions workflow builds and validates pull requests but does not deploy them to production. Same-repository pull requests may receive a Cloudflare Pages preview, which is checked for `X-Robots-Tag: noindex`. Production deployment occurs through GitHub Pages after a human-approved change reaches `main` or `master`, or through an explicitly dispatched workflow. Configure GitHub Pages to use **GitHub Actions**. Keep the workflow's least-privilege permissions and deployment guard intact.
