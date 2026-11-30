---
layout: repo-desc
lang: pl
locale: pl_PL
translation_key: history_har_exporter
title: "Rozszerzenie Chrome HAR Exporter"
author: "Adam Miszczak"
description: "Projekt rozszerzenia Chrome do eksportowania żądań sieciowych z przeglądarki do plików HTTP Archive, zachowany w archiwum wcześniejszych projektów."
section: history
categories: [history]
permalink: /pl/historia/rozszerzenie-chrome-har-exporter
image:
  path: /assets/img/adam-miszczak.jpg
  alt: Adam Miszczak, specjalista SEO, GEO i AI Search dla międzynarodowego e-commerce.
tags: [technical-seo, ecommerce-seo]
technologies: [javascript, chrome api]
---

### Kontekst

Po jednym z wcześniejszych zadań, czyli [projekcie scrapera i porównywarki]({{ '/pl/historia/komercyjny-scraper-i-porownywarka' | relative_url }}), dostałem kolejne: przygotować rozwiązanie umożliwiające eksportowanie wszystkich żądań w formacie HTTP Archive (`.har`) podczas przeglądania strony internetowej.

### Motywacja

Rozszerzenie pozwala eksportować żądania z perspektywy klienta i symulować różne zdarzenia. Istnieje wiele metod, ale na przykład użycie Cypressa z wtyczką generującą pliki `.har` sprawiało problemy z kilku powodów. Ogólnie brakowało możliwości dostosowania i konfiguracji. Istnieją też wrappery Chromium dla bibliotek takich jak `node-fetch`, ale nie pozwalają eksportować konkretnych żądań, na przykład zdarzeń Google Tag Managera uruchamianych przez interakcje użytkownika. Dlatego powstało to rozszerzenie.

### Cele

* Eksportowanie wszystkich żądań w formacie HTTP Archive (`.har`).
* Prosta obsługa bez konieczności wykonywania wielu działań.
* Panel ustawień.
* Filtrowanie żądań według adresu URL, na przykład domeny lub całej ścieżki.
* Możliwość włączenia lub wyłączenia zapisywania treści odpowiedzi na żądania.
* Wybór typów MIME żądań, które mają być zapisywane.
* Wysyłanie żądań do bazy danych w celu ich wzajemnego porównywania.
* Wysyłanie powiadomień do systemów operacyjnych po zapisaniu żądania w bazie danych.
