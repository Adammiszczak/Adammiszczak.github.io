---
layout: main-page
lang: pl
locale: pl_PL
translation_key: sitemap
permalink: /pl/mapa-strony/
title: Mapa HTML
description: Przegląd polskich stron i artykułów Adama Miszczaka.
author:
  name: Adam Miszczak
  url: https://adammiszczak.github.io/pl/o-mnie/
image:
  path: /assets/img/adam-miszczak.jpg
  alt: Adam Miszczak, ekspert SEO, GEO i AI Search
---

# Mapa HTML

## Główne strony

- [Strona główna]({{ '/pl/' | relative_url }})
- [O mnie]({{ '/pl/o-mnie/' | relative_url }})
- [Usługi]({{ '/pl/uslugi/' | relative_url }})
- [Rekomendacje]({{ '/pl/rekomendacje/' | relative_url }})
- [Badania]({{ '/pl/badania/' | relative_url }})
- [Artykuły]({{ '/pl/artykuly/' | relative_url }})
- [Archiwum wcześniejszych projektów]({{ '/pl/historia/' | relative_url }})
- [LinkedIn](https://www.linkedin.com/in/adam-miszczak/)
- [Substack](https://substack.com/@adammiszczak)

## Usługi

- [Doradztwo SEO, GEO i automatyzacja dla dużych organizacji]({{ '/pl/uslugi/' | relative_url }})
- [Audyty enterprise SEO i GEO]({{ '/pl/uslugi/audyty-seo-geo/' | relative_url }})
- [Enterprise SEO i międzynarodowe SEO]({{ '/pl/uslugi/seo-dla-duzych-i-miedzynarodowych-serwisow/' | relative_url }})
- [Doradztwo GEO i AI Search]({{ '/pl/uslugi/geo-ai-search/' | relative_url }})
- [Automatyzacja procesów biznesowych i marketingu]({{ '/pl/uslugi/automatyzacja/' | relative_url }})
- [Lokalne SEO, GEO i profile firm w Mapach Google]({{ '/pl/uslugi/lokalne-seo-geo-i-profile-w-mapach-google/' | relative_url }})
- [Zarządzanie inicjatywami SEO i GEO]({{ '/pl/uslugi/zarzadzanie-produktem-seo-geo/' | relative_url }})

## Artykuły

{% assign articles = site.posts | where: "section", "articles" | where: "lang", "pl" | sort: "date" | reverse %}
{% if articles.size > 0 %}
<ul>
{% for post in articles %}
  <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <span class="post-meta">{{ post.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
{% else %}
<p>Nie opublikowano jeszcze artykułów.</p>
{% endif %}

## Archiwum wcześniejszych projektów

{% assign history = site.posts | where: "section", "history" | where: "lang", "pl" | sort: "date" | reverse %}
<ul>
{% for post in history %}
  <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <span class="post-meta">{{ post.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
