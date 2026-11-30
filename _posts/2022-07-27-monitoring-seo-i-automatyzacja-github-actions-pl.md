---
layout: repo-desc
lang: pl
locale: pl_PL
translation_key: history_github_actions_monitor
title: "Monitoring SEO i automatyzacja w GitHub Actions"
author: "Adam Miszczak"
categories: [history]
section: history
permalink: /pl/historia/monitoring-seo-i-automatyzacja-github-actions
image:
  path: /assets/img/adam-miszczak.jpg
  alt: Adam Miszczak, specjalista SEO, GEO i AI Search dla międzynarodowego e-commerce.
technologies: [javascript, typescript, node.js, cron, github actions, mysql, slack]
---

### Kontekst

W miejscu, w którym wtedy pracowałem jako specjalista SEO, nasz zespół potrzebował stałego monitorowania wybranych elementów i automatyzacji ważnych procesów, które zabierały nam cenny czas. Dlatego zaczęliśmy rozwijać narzędzie nazwane przez nas „SEO Monitor”. **Nie mogę pokazać kodu ani opowiedzieć o szczegółowej specyfikacji, ale mogę zdradzić trochę informacji :).**

### Wyzwania

Nasz zespół nie zajmował się programowaniem, dlatego nie mieliśmy bezpośredniego dostępu do wielu wewnętrznych narzędzi, API, surowych danych i środowisk. Czasami musiałem więc szukać i tworzyć obejścia.

### Główne cele

* Przygotowanie i uruchamianie codziennych kontroli związanych z SEO.
* Automatyzacja wewnętrznych procesów.

### Szczegółowe cele

* Integracja z wewnętrznymi i zewnętrznymi interfejsami API oraz bazami danych, aby uzyskiwać wgląd w dane SEO pochodzące z różnych narzędzi i aplikacji.
* Stałe pobieranie wybranych stron z naszych domen i uruchamianie kontroli SEO: poprawności HTML-a, dyrektyw, potencjalnie szkodliwych zmian wewnętrznych oraz kontroli logiki.
* Integracja z endpointami usług wewnętrznych w celu pobierania określonych danych lub wykonywania konkretnych operacji.
* Przechowywanie danych i wykonywanie na nich operacji.
* Integracja ze Slackiem na potrzeby powyższych zadań: wysyłanie danych, wyników oraz szczegółowych informacji o powodzeniu i błędach.
* Implementacja workflowów GitHub Actions uruchamianych przez harmonogram cron: codziennie, co tydzień, co miesiąc lub co określoną liczbę godzin. Każdy workflow obejmował budowanie, wykonywanie kroków, sprawdzanie błędów na każdym etapie oraz kontrolę zmian w Git i ewentualny commit warunkowy.
