---
layout: main-page
lang: pl
locale: pl_PL
translation_key: history_archive
title: Archiwum wcześniejszych projektów
description: Wcześniejsze teksty i projekty Adama Miszczaka dotyczące SEO, oprogramowania i automatyzacji.
permalink: /pl/historia/
author:
  name: Adam Miszczak
  url: https://adammiszczak.github.io/pl/o-mnie/
image:
  path: /assets/img/adam-miszczak.jpg
  alt: Adam Miszczak, specjalista SEO, GEO i AI Search dla międzynarodowego e-commerce.
---

# Wcześniejsze teksty i projekty

To archiwum zachowuje wpisy i projekty z wcześniejszych etapów mojej pracy w SEO, programowaniu i automatyzacji. Bieżące analizy i artykuły specjalistyczne znajdziesz w sekcji [Artykuły]({{ '/pl/artykuly/' | relative_url }}).

{% assign history = site.posts | where: "section", "history" | where: "lang", "pl" | sort: "date" | reverse %}
<ul class="article-list">
{% for post in history %}
  <li>
    <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
    <span class="post-meta">{{ post.date | date: "%Y-%m-%d" }}</span>
    {% if post.description %}<p>{{ post.description | escape }}</p>{% endif %}
  </li>
{% endfor %}
</ul>
