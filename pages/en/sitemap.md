---
layout: main-page
translation_key: sitemap
title: HTML Sitemap
description: Browse Adam Miszczak’s articles, archive and main site pages.
permalink: /sitemap/
---

# HTML Sitemap

## Main pages

- [Home]({{ '/' | relative_url }})
- [About Adam]({{ '/about-me/' | relative_url }})
- [Services]({{ '/services/' | relative_url }})
- [Recommendations]({{ '/recommendations/' | relative_url }})
- [Articles]({{ '/articles/' | relative_url }})
- [History archive]({{ '/history/' | relative_url }})
- [LinkedIn](https://www.linkedin.com/in/adam-miszczak/)
- [Substack](https://substack.com/@adammiszczak)

## Services

- [Enterprise SEO, GEO & Automation Consulting]({{ '/services/' | relative_url }})
- [Enterprise SEO & GEO Audits]({{ '/services/seo-geo-audits/' | relative_url }})
- [Enterprise & International SEO Consulting]({{ '/services/seo/' | relative_url }})
- [GEO & AI Search Consulting]({{ '/services/geo-ai-search/' | relative_url }})
- [Business & Marketing Automation]({{ '/services/automation/' | relative_url }})
- [Local SEO, GEO & Google Business Profile Management]({{ '/services/local-seo-geo/' | relative_url }})
- [Product Management for SEO & GEO]({{ '/services/seo-geo-product-management/' | relative_url }})

## Articles

{% assign articles = site.posts | where: "section", "articles" | where: "lang", "en" | sort: "date" | reverse %}
{% if articles.size > 0 %}
<ul>
{% for post in articles %}
  <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <span class="post-meta">{{ post.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
{% else %}
<p>No articles published yet.</p>
{% endif %}

## History

{% assign history = site.posts | where: "section", "history" | where: "lang", "en" | sort: "date" | reverse %}
<ul>
{% for post in history %}
  <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <span class="post-meta">{{ post.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
