---
layout: repo-desc
lang: pl
locale: pl_PL
translation_key: history_scraper_comparer
title: "Komercyjny scraper i porównywarka rekordów"
author: "Adam Miszczak"
categories: [history]
section: history
permalink: /pl/historia/komercyjny-scraper-i-porownywarka
image:
  path: /assets/img/adam-miszczak.jpg
  alt: Adam Miszczak, specjalista SEO, GEO i AI Search dla międzynarodowego e-commerce.
technologies: [javascript, typescript, node.js, nest.js, handlebars.js, mongodb, chrome api]
---

### Kontekst

Miałem okazję pracować przy jednym komercyjnym projekcie. Nie mogę pokazać kodu bez zgody, ponieważ prawa do niego przekazano klientowi. Mogę jednak opowiedzieć o projekcie w ogólnym zarysie :). Klientem był software house obsługujący kilka sklepów internetowych. Na potrzeby tego opisu nazwijmy go Software House XYZ :). 

### Główne cele

Wszystkie te sklepy działały na Shopify. XYZ migrował je do systemu headless CMS. Podczas migracji musiał mieć pewność, że wszystkie kluczowe dane zostały przeniesione i pozostały identyczne. Głównym celem było dostarczenie narzędzia automatyzującego część procesu, a konkretnie **pobieranie tych kluczowych elementów**. Wcześniej robiono to ręcznie. Dane trzeba było też gdzieś przechowywać.

Oprócz pobierania potrzebne było **porównywanie rekordów**, na przykład dla tej samej ścieżki między środowiskiem deweloperskim lub testowym a produkcyjnym.

Wyniki miały być **prezentowane w tabeli HTML**, aby można je było łatwo kopiować i wklejać do Arkuszy Google lub plików takich jak `.xlsx`.

Nie było potrzeby tworzenia pięknego interfejsu. Wystarczył działający, zaakceptowany przez klienta interfejs.

### Szczegółowe cele

* Pobieranie kluczowych elementów sekcji `<head>`, takich jak meta tagi, elementy SEO, Open Graph, Twitter Cards i inne, oraz prezentowanie wyników w tabeli HTML.
* Pobieranie wszystkich mikrodanych Schema zapisanych w znacznikach HTML i prezentowanie wyników w tabeli HTML.
* Pobieranie wszystkich skryptów Schema w formacie JSON-LD, czyli innej formy implementacji Schema, i prezentowanie wyników w tabeli HTML.
* Przygotowanie rozszerzenia Chrome do pobierania kodu HTML po stronie klienta i uruchamiania konkretnych funkcji aplikacji jednym kliknięciem.
* Utworzenie zewnętrznej bazy danych i przechowywanie w niej wszystkich rekordów.
* Przygotowanie interfejsu do porównywania rekordów: komunikacji z bazą, wyboru rekordów, walidacji i kontroli oraz prezentacji wyników w tabeli HTML.
* Umieszczenie całej aplikacji na serwerze, na przykład Heroku lub AWS.

### Problemy

Dzięki doświadczeniu w SEO wiedziałem, że pobranie pełnego i poprawnego HTML-a z tych sklepów może sprawiać problemy. Dokumentacja Shopify nie wyjaśnia, jak pobrać pełny HTML ze wszystkimi zasobami. Na otrzymany HTML mogły wpływać różne zależności: dozwolone adresy IP, boty lub user-agenty, wymagania dotyczące żądań, zabezpieczenia przed scrapingiem i botami, typ urządzenia, lazy loading, SSR i inne. Każda z nich mogła zmienić wynik.

Pojawiły się też konkretne różnice. Na przykład nie mogłem pobrać skryptów Schema JSON-LD, gdy żądania wysyłała moja aplikacja, ale mogłem je pobrać z przeglądarki, ponieważ okazało się, że są wczytywane leniwie. To zresztą nie jest dobre dla SEO :).

Dlatego potrzebne było **rozszerzenie Chrome**. Pobiera ono HTML po stronie klienta wraz z zasobami. Jednym kliknięciem można pobrać HTML, wyświetlić wynik w tabeli i wysłać dane w tle do bazy. Rozszerzenie realizuje też inne cele projektu: pobieranie i porównywanie danych jednym kliknięciem. Następnie przekierowuje użytkownika do aplikacji.

### Możliwe dalsze cele

* Integracja z Arkuszami Google i Dyskiem Google.
* Generowanie i przechowywanie plików `.har` (HTTP Archive) za pomocą Cypress Har Generator.
* Dodanie ostrzeżeń związanych z SEO w interfejsie porównywania.
