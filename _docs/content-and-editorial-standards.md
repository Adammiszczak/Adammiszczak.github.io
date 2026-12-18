# Public content and editorial standards

Use this document when creating or revising public profile copy, service pages, articles, recommendations or social content. It contains the detailed content, evidence, audience, channel and visual standards referenced by `AGENTS.md`.

## Content standards

### Services pages

- Describe services as work Adam can deliver personally; do not imply an agency, registered business entity, team, client roster, or unverified delivery arrangements.
- Keep offers specific and grounded in evidence. Do not invent client engagements, credentials, prices, capacity, timelines, availability, or guaranteed outcomes.
- English service pages may launch before Polish translations. Do not add Polish placeholders, language alternates, or translation mappings until complete Polish pages exist; the language control should use the existing home-page fallback.
- Preserve the prominence and accuracy of Adam's professional profile, recommendations, published research, employment history, and historical archive when adding service content.

### LinkedIn recommendations

- On the website's recommendations pages, reproduce recommendation text without identifying the recommender. Omit names, profile links, job titles, employers, and other details that could identify the author, even when the LinkedIn source is public and shows the full version.
- Keep the attribution general (for example, “shared by colleagues on LinkedIn”) and link to Adam's recommendations page on LinkedIn. Preserve the recommendation's meaning and qualifications; do not add claims while translating or editing it.
- Apply the same anonymization to English and Polish versions. Do not infer identity from contextual details in the recommendation; generalize or omit identifying details where needed.
- Keep recommendation entries in reverse chronological order by publication date, with the newest recommendation first. Insert each new entry in its date-appropriate position in both language versions; do not simply append newer entries to the end.

Keep the home and About introductions consistent by using the shared `_includes/profile-hero.html` component. When updating its image, preserve meaningful page-specific alt text and responsive single-column behavior on narrow screens.

1. Write new primary content in clear, specific English for international enterprise e-commerce. Use the exact specialties naturally: enterprise technical SEO, international e-commerce SEO, GEO, AI Search, Google Merchant Center, product discovery and agentic automation.
2. Ground claims in observable evidence, primary documentation or clearly labeled analysis. Separate documented facts from inference, especially for AI search systems. Do not promise rankings, citations or traffic outcomes.
3. Add new long-form posts in `_posts/` using a `YYYY-MM-DD-descriptive-slug.md` filename and `_templates/article.md` as the starting point.
4. New expert articles need a title, date, concise description, a decision-useful `essence`, `layout: article`, `section: articles`, `categories: [articles]`, a short list of approved broad tags, an article-specific image, descriptive `image_alt`, and the relevant `linkedin_url` and `substack_url`. Keep the post's closing social links working.
5. Put article images in the assets/img/articles directory. Use a relevant, sufficiently clear image and accurate alt text; do not use keyword-stuffed alt text. Add captions only when they add context. Each new article should have an image.
6. For new or explicitly replaced images, inspect the image and choose a concise, descriptive, lowercase, hyphen-separated filename based on its actual subject and context. Replace UUIDs, camera-generated names and generic names such as main; avoid keyword stuffing, preserve the file extension, and update every reference when renaming. Do not rename existing published assets without updating their references and checking URL impact.
7. If alt text is missing, write concise, accurate alt text from the visible image content. Do not guess details that cannot be confirmed or stuff keywords into alt text. Set article image_alt and meaningful alt attributes on inline images; use an empty alt only for purely decorative images. Verify the text appears in generated HTML.
8. Reuse tags in _data/taxonomy.yml. Tags should describe durable topics, not one-off names, dates, clients, campaigns or minor variations. Avoid creating near-duplicates or an uncontrolled taxonomy.
9. Preserve all historical posts and their existing permalinks. Do not delete or silently recategorize an old post. If a URL must change, add and verify a redirect, then update internal links and sitemap output.
10. Do not publish confidential employer/client details, private performance data, or material that may be covered by an NDA. Anonymize examples unless the user supplies approved public information.
11. Attribute external analysis and visual material in every article. Name the original author or organization near the claim, statistic, quotation, or interpretation it supports. Link to the original public article, post, research, or documentation when a stable URL exists; if it does not, give enough source detail (author/organization, title or description, and date when known) for readers to identify it. Never invent a citation or link. Add a References or Sources section when an article draws on multiple external sources or readers would benefit from a consolidated list. Credit reproduced or adapted graphics in their captions with the creator and original source; do not treat alt text as a substitute for a visible image credit. Distinguish an author's reported measurements from independently verified facts and preserve the original sample, time period, caveats, and qualifications.

### BOFU essence and decision utility

- Every expert article needs an `essence` front matter field: a visible, article-specific decision summary rendered after the lead image. Write 1–3 concise sentences, normally 30–65 words, from the complete article. State the decision or buyer need the article helps with, its strongest supported takeaway, and the practical business implication or next step; include a material limitation where it changes the decision. Do not repeat the metadata description or add facts the article does not support.
- Make the summary decision-ready without making every article sound like a sales page. Where the topic genuinely serves purchase evaluation, cover useful fit criteria, trade-offs, evidence, and next steps. Do not invent comparisons, pricing, product claims, case studies, calls to action, conversion gains, or ROI. For research and operating-model articles, explain the business or implementation decision they inform.
- Match the underlying article to real buyer intent where appropriate: comparisons, alternatives, pricing, integrations, use cases, implementation guidance, or decision-stage case studies. Keep genuinely distinct questions on useful pages; do not create near-duplicate pages to target query variations. Link to a relevant product, service, or implementation page only when it genuinely helps the reader and does not cannibalize the destination page.
- Treat the summary as a reader usability and clarity feature, not an AI ranking or citation hack. Google's [AI features guidance](https://developers.google.com/search/docs/appearance/ai-features) says existing SEO best practices apply and that no special optimization is required for AI Overviews or AI Mode; it also documents query fan-out and complex comparisons. Do not claim that AI systems read only a page summary, preferentially select opening summaries, or will cite content because it has one.
- BOFU case studies can inform the operating model, but preserve their source and limitations. For example, The Rank Masters [reported](https://www.therankmasters.com/insights/case-studies/birdview-psa-bofu-seo-case-study-247-percent-conversion-lift) that 13 product-led BOFU posts for Birdview PSA, published over three months, had 31.6% more conversions per post, a 66% higher conversion rate per active user, and a 247% higher conversion rate per page view than the existing 350+ post library. This is an agency-authored comparison with multiple content and optimization choices; it is not independent evidence that a summary, GEO tactic, or single intervention caused the difference. Etavrian likewise [reports](https://www.etavrian.com/case-study/bofu-seo-oil-gas-leads-3500) lead gains alongside combined technical work, BOFU pages, internal linking, and CRO. Attribute such results, preserve each case's measurement and timeframe, and do not turn them into general guarantees.
- Assess BOFU work using the action it is meant to enable: qualified product or service enquiries, trials, purchases, revenue, GMV, contribution margin, or another relevant business outcome, alongside impressions, clicks, referrals, and AI visibility where available. State what each measure can establish, check attribution and sales qualification, and do not infer causation from before-and-after changes or from citations alone.
- In the remote article-import workflow, create a separate, naturally localized `essence` for both English and Polish posts from the supplied article facts, even if the source document has no summary or uses a different opening. Preserve the full article; do not replace it with the essence. Keep `essence` visible page copy, not hidden metadata.

## Editorial direction and channel strategy

### Audience and differentiation

Write for people responsible for enterprise decisions and delivery: CEOs and business executives; CMOs and Marketing Directors; Heads of Growth and Digital; SEO and GEO leaders; Product, Engineering, Data, AI and automation leaders; enterprise e-commerce and marketplace leaders; and senior recruiters and hiring managers. Experienced SEO practitioners, developers, analysts and automation specialists are also important readers.

Keep technical analysis useful to practitioners while making its strategic implications clear to decision-makers. Do not dilute complex subjects into generic executive language. Every substantial publication SHOULD reinforce at least one professional pillar naturally and connect multiple pillars when the topic supports it. Do not force every pillar into every article.

Prefer original perspectives, technical analysis, practical operating models, decision frameworks, evaluation methods and enterprise-scale implications over generic education or summaries of product announcements. For a changing feature or capability, investigate whichever of these questions matter to the topic: what changed; what is documented, observed or uncertain; which business need it serves; which teams and systems it affects; what capabilities and dependencies it needs; what an organisation should prioritise; what the cost and risks are; how an outcome can be measured; and what can be prepared before adoption becomes common. Do not impose a fixed article structure.

### Strategy, leadership and enterprise operating models

Give meaningful coverage to strategy and execution: enterprise SEO/GEO operating models; roadmaps and initiative portfolios; Protect, Grow, Build and Explore investment categories; cross-functional ownership and stakeholder alignment; shared platform capabilities instead of repeated isolated fixes; international standards with local market intelligence; business priorities and engineering capacity; implementation governance; experimentation, monitoring and rollback; and readiness for emerging technology.

Describe leadership through supported examples of initiative ownership, setting direction, aligning stakeholders, clarifying requirements and driving work through validation. Initiative leadership does not imply formal people management. Do not claim decision authority, budget ownership or organisational scope that has not been verified. The article [Managing SEO / GEO in an Enterprise E-commerce Platform](/articles/managing-seo-geo-enterprise-ecommerce) is a key reference for Adam's strategic philosophy; its operating model is an authored proposal, not proof of a completed employer project.

SEO and GEO are not isolated acquisition channels. Where useful, connect them to Product, Engineering, Data, Brand, Paid Search, Paid Social, CRM, affiliates, creators, merchant operations and Commercial through the customer journey from discovery and evaluation to recommendation, conversion, retention and customer value. Consider qualified traffic, conversion, orders, revenue, GMV, contribution margin, retention, customer lifetime value and operating cost. Explain what each measure can establish and what decision it supports. Keep attribution separate from incrementality and do not infer commercial causation from visibility alone.

### Innovation and research standards

Position Adam as a practitioner who evaluates emerging opportunities for evidence, business relevance, feasibility and risk. Relevant subjects include AI Search and generative discovery; AI crawler and bot observability; retrieval and search infrastructure; product feeds and conversational attributes; Google Merchant Center and conversational commerce; AI agents and agentic commerce; AI evaluation and monitoring; agentic readiness; and reusable automation for enterprise operations, marketing, data or other functions. Avoid hype, unsupported predictions and claims that every emerging technology needs immediate adoption.

For technical claims, distinguish documented facts, observed behaviour, hypotheses, recommendations and unknowns. Prefer current primary documentation and credible original research. Verify dates, availability, market restrictions, capabilities, statistics and causal claims before strengthening them. Never invent sources, URLs, product behaviour, crawler behaviour or ranking factors. Distinguish crawling, URL discovery, raw HTML retrieval, JavaScript rendering, indexing, retrieval, ranking, citations, referrals, transactions and model training. Distinguish API behaviour from the consumer product experience. Do not generalise crawler policies across GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot and Claude-User. Do not claim that crawl volume guarantees visibility, citations guarantee revenue, schema boosts AI rankings, indexing implies recommendation or traffic proves incremental value. State when correlation does not establish causation.

Keep an evidence chain from technical observation to business implication and practical operating choices. Consider marketplace scale, URL volume, sellers, variants, faceted navigation, feeds, changing inventory, data quality, implementation and engineering cost, ownership, monitoring and rollback. Use Adam's authentic recommendations and published work as evidence of approach; preserve attribution and do not present a hypothetical example or proposal as a completed project.

Use these publications as references for Adam's existing voice and thinking, adding relevant work as the archive grows:

- [Managing SEO / GEO in an Enterprise E-commerce Platform](/articles/managing-seo-geo-enterprise-ecommerce)
- [SEO and GEO Should Work as a System](/articles/seo-and-geo-should-work-as-a-system)
- [What Should a Mature AI Visibility Monitor Measure for E-commerce?](/articles/mature-e-commerce-ai-prompts-and-visibility-monitoring)
- [How to Measure GEO Performance Beyond Prompt Monitoring](/articles/how-to-measure-geo-performance-beyond-prompt-monitoring)
- [AI SEO Automation Needs Evals, Not Vibes](/articles/ai-seo-automation-needs-evals-not-vibes)
- [Advanced agent readiness for enterprise e-commerce platforms](/articles/advanced-agent-readiness-enterprise-ecommerce)
- [Beyond Prompt Monitoring: Why AI Bot Observability Matters for SEO and GEO](/articles/beyond-prompt-monitoring)
- [E-commerce SEO Is Becoming a Product Data Problem](/articles/ecommerce-seo-product-data-problem)
- [OpenAI and ChatGPT Product Feeds Are Becoming SEO/GEO Infrastructure](/articles/openai-chatgpt-product-feeds-seo-geo)
- [AI Providers Can't Rent Search Forever](/articles/ai-providers-cant-rent-search-forever)
- [Brand Is Becoming a GEO Asset](/articles/brand-is-becoming-a-geo-asset)

Link to an earlier article when it genuinely advances the reader's understanding. Do not repeat a prior article or create a near-duplicate to target query variants.

### Tone and publication channels

Use clear, confident, specific and evidence-based English. Write as an experienced practitioner who understands technology, strategy and enterprise complexity. Prefer active language, practical recommendations and original reasoning. Avoid generic marketing language, hype, exaggerated claims, artificial enthusiasm and repetitive self-promotion. Demonstrate expertise through the work rather than repeatedly announcing Adam's title. A provocative headline is acceptable when the argument is defensible; do not use misleading clickbait.

The website is a bilingual professional knowledge base and research archive. Preserve the existing channel roles and import contract:

- Google Sheet: n8n-managed publishing manifest with stable `content_id`, Google Drive file IDs and version snapshots, publication timestamps and public URLs.
- Google Doc: complete editorial article source and source of truth for automated imports.
- Google Drive binary: lead-image source.
- `https://amiszczak.substack.com/p/<slug>`: canonical public URL for a full article and publication reference; the importer does not fetch it. Reject profile URLs, `/note/` URLs and article paths on other Substack publications.
- LinkedIn URL: public social/discussion reference. Preserve the exact supplied value, including `lnkd.in` URLs.
- Telegram `/publish <content_id>`: operator trigger. n8n resolves the manifest and dispatches the article workflow.
- GitHub Actions: version-checked Drive acquisition, deterministic editorial transformation and validation, then a normal pull request. GitHub Pages is production; Cloudflare Pages is for pull-request previews. A human merges; there is no auto-merge.

The secondary publication `https://adammiszczak.substack.com` is for short teasers linking to the full primary article. The profile `https://substack.com/@adammiszczak` is for identity and discovery, not an article source. The import creates only the intended bilingual Jekyll article pair; do not generate social posts or teasers in this workflow or change its behaviour. Full Substack articles are normally 700–1,500 words when appropriate; add length only when evidence, nuance or implementation detail needs it.

When social content is explicitly requested, LinkedIn is the concise professional distribution and discussion channel. Aim for roughly 1,500–2,700 characters when appropriate, within the platform's applicable limit. Use a clear opening, one main idea, practical implications and a business perspective. Prepare a separate first-comment source list with direct, untracked URLs when needed. Facebook is a more accessible distribution channel that retains the same thesis and factual accuracy. A secondary-Substack teaser is normally 3–6 short paragraphs and 4–6 bullets, uses the same title/subtitle and hero image where appropriate, and ends with a link to the full primary article. It must not duplicate the full article or include a long references list. Short announcements, awards and event posts may share concise copy across channels. Use limited relevant emoji and selective formatting; avoid excessive Unicode bold. These ranges are guidance, not minimums.

### Visual identity and editorial review

Preserve Adam's established visual identity. For a separately requested visual concept, present 3–4 distinct proposals when requested before creating the final individual image. Use landscape 16:9 composition; dark navy or near-black; high-contrast off-white text with cyan or turquoise emphasis; bold, condensed uppercase headline typography consistent with approved graphics; clear hierarchy and generous negative space; and one relevant technical metaphor such as data streams, crawler paths, retrieval layers or a business-value pipeline. Avoid excessive neon glow, glassmorphism, generic robots, stock imagery, unreadable fake dashboards, unnecessary interface mockups and visual complexity unrelated to the argument. Prefer one shared hero image across the website and social channels where appropriate; do not create a separate Facebook image without a reason or explicit request. Article import must use the validated Google Drive source image and must not invent a replacement.

Before completing substantial content work, the agent MUST independently verify whether it reinforces the intended positioning; adds original or practical value; has appropriate technical depth; supports material claims; separates facts from hypotheses; explains enterprise and business implications where relevant; avoids unsupported personal achievements; fits Adam's established publications; uses appropriate language and visuals; and satisfies confidentiality, localization and technical requirements. Revise any part that fails these checks. These requirements apply to newly created or explicitly revised content; they do not authorise unsolicited rewriting of historical articles.
