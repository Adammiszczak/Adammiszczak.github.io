---
layout: article
translation_key: gmc_business_agent_another_layer
title: "Business Agent w Google Merchant Center: kolejna warstwa e-commerce"
date: "2026-12-23 09:00:00 +0100"
description: "Dlaczego Google Merchant Center staje się infrastrukturą wiedzy o produktach dla SEO, GEO i handlu konwersacyjnego."
essence: >-
  Zespoły e-commerce powinny traktować Business Agent jako kolejne zastosowanie dobrze zarządzanych danych produktowych, a nie osobny program optymalizacji. Warto zadbać o kompletność i spójność feedów, danych strukturalnych i stron produktów, a następnie osobno oceniać jakość odpowiedzi i wyniki biznesowe. Obecnie personalizację mogą wdrażać kwalifikujące się sklepy z siedzibą w USA, a atrybuty konwersacyjne mają szerszą dostępność.
section: articles
categories:
  - articles
permalink: /pl/artykuly/business-agent-google-merchant-center-kolejna-warstwa-ecommerce
tags:
  - ecommerce-seo
  - google-merchant-center
  - geo
  - ai-search
localized_keywords:
  - Google Merchant Center
  - Business Agent
  - dane produktowe
  - SEO e-commerce
  - GEO
  - handel konwersacyjny
lang: pl
locale: pl_PL
author:
  name: Adam Miszczak
  url: https://adammiszczak.github.io/pl/o-mnie/
image:
  path: /assets/img/articles/gmc-business-agent-product-discovery.jpg
  alt: "Ilustracja asystenta zakupowego, który dobiera buty do biegania do pytania o szeroką stopę."
image_alt: "Ilustracja asystenta zakupowego, który dobiera buty do biegania do pytania o szeroką stopę."
image_caption: "Atrybuty produktów mogą pomagać odpowiadać na konkretne pytania o dopasowanie, warianty i produkty powiązane."
gallery:
  - path: /assets/img/articles/gmc-business-agent-product-discovery.jpg
    alt: "Ilustracja asystenta AI, który dobiera buty do biegania do pytania o szeroką stopę."
    caption: "Business Agent dodaje do odkrywania produktów warstwę konwersacyjną."
  - path: /assets/img/articles/nike-search-business-agent-overview.jpg
    alt: "Zrzut ekranu z amerykańskich wyników Google Search dla Nike, z profilem marki i przyciskiem Chat."
    caption: "Przykładowe wyszukiwanie marki Nike z wejściem do Business Agent w Google Search."
  - path: /assets/img/articles/nike-business-agent-conversation.jpg
    alt: "Zrzut ekranu rozmowy o Nike w Google Search z kartami produktów i podpowiedziami pytań."
    caption: "Rozmowa łączy rekomendacje produktów z propozycjami kolejnych pytań."
  - path: /assets/img/articles/nike-business-agent-product-recommendations.jpg
    alt: "Zrzut ekranu rekomendacji produktów Nike wyświetlanych w rozmowie Google Search."
    caption: "Odpowiedź uzupełniająca grupuje buty do biegania i wyjaśnia ich przeznaczenie."
linkedin_url: "https://lnkd.in/p/dmCVvtGq"
substack_url: "https://amiszczak.substack.com/p/gmc-business-agent-another-layer"
---

W poprzednim artykule, [SEO e-commerce coraz bardziej zależy od jakości danych produktowych](/pl/artykuly/seo-e-commerce-problem-danych-produktowych), opisałem rosnące znaczenie feedów Google Merchant Center, atrybutów konwersacyjnych, danych strukturalnych i treści na stronach produktów.

Business Agent od Google dodaje do tej dyskusji kolejny wymiar. Merchant Center służy już nie tylko do dystrybucji produktów w reklamach produktowych i bezpłatnych informacjach o produktach. Staje się warstwą wiedzy o produktach, która może wspierać różne etapy ścieżki klienta.

## Business Agent: od odkrywania produktów do rozmowy z marką

Google opisuje Business Agent jako konwersacyjne doświadczenie w Search, w którym klient może rozmawiać z marką. Agent może korzystać z informacji w Merchant Center i witrynie sprzedawcy, by odpowiadać na pytania o produkty. Według Google może pojawiać się w profilu marki albo pod linkami do podstron witryny w wynikach Search.

🔎 [Zobacz przykład Nike w amerykańskim Google Search](https://www.google.com/search?pws=0&ie=UTF-8&oe=UTF-8&gws_rd=cr&q=nike&uule=w+CAIQICINVW5pdGVkIFN0YXRlc&gl=US&hl=en).

Zamiast otwierać kilka stron produktów, klient może zapytać:

- Które buty do biegania sprawdzą się przy szerokiej stopie?
- Czy ta kurtka jest wodoodporna, czy tylko odporna na zachlapanie?
- Które akcesoria pasują do tego produktu?
- Czym różnią się dostępne warianty?

Kwalifikujący się sprzedawcy mogą dostosować ton wypowiedzi agenta, jego wygląd, wiadomość powitalną, propozycje pytań i przekazanie rozmowy do obsługi klienta. Aktualne wymagania Google dotyczące personalizacji obejmują sklep e-commerce z siedzibą w USA, zweryfikowane konto Merchant Center, co najmniej 50 zatwierdzonych bezpłatnych informacji o produktach oraz zgłoszony profil marki. Google wymienia też wzbogacanie danych biznesowych, statystyki skuteczności i zakup realizowany przez agenta jako funkcje planowane.

Trzeba uwzględnić różnicę między rynkami. Google podaje, że wcześniejsza funkcja konwersacyjna na profilach marek była dostępna w USA, Kanadzie, Australii i Indiach od 2025 roku. Business Agent rozwija to doświadczenie, a jego personalizacja jest wdrażana najpierw w USA. Obecne kryteria personalizacji nie opisują więc zasięgu wszystkich powiązanych funkcji konwersacyjnych. [Dokumentacja Google dotycząca Business Agent](https://support.google.com/merchants/answer/16410382?hl=en) opisuje usługę i aktualne wymagania.

{% include article-gallery.html images=page.gallery label="Przykłady Business Agent Nike w Google Search" previous_label="Poprzedni obraz" next_label="Następny obraz" slide_word="Obraz" %}

## Atrybuty konwersacyjne dostarczają kontekstu o produkcie

Po Google Search Central Live w Barcelonie pisałem o atrybutach konwersacyjnych jako rozszerzeniu tradycyjnych danych produktowych. Merchant Center opisuje obecnie sześć opcjonalnych atrybutów:

| Atrybut | Zastosowanie |
| --- | --- |
| `question_and_answer` | Pytania i odpowiedzi dotyczące produktu |
| `document_link` | Dokumentacja techniczna i instrukcje |
| `related_product` | Akcesoria, alternatywy i kompatybilne produkty |
| `item_group_title` | Oznaczenie rodziny produktów |
| `variant_option` | Szczegółowe cechy wariantów produktu |
| `popularity_rank` | Względna popularność produktu |

Google wyraźnie łączy tę inicjatywę danych produktowych z AI Mode, Gemini i Business Agent. Atrybuty te nie są po prostu dodatkowymi słowami kluczowymi. Opisują relacje, cechy i informacje przydatne podczas podejmowania decyzji zakupowej. [Przewodnik Google po atrybutach konwersacyjnych](https://support.google.com/merchants/answer/17085370?hl=en) objaśnia ich przeznaczenie i sposoby przekazywania.

We wrześniu 2026 roku Google podało, że podczas testów atrybuty konwersacyjne przesłane przez lululemon zostały uwzględnione w 50% trafnych rekomendacji produktów w AI Mode. To dowód, że przekazane informacje były wykorzystywane w tych rekomendacjach. Nie oznacza to wzrostu widoczności ani sprzedaży o 50% i nie dowodzi, że ten sam odsetek będzie dotyczył innych sprzedawców. [Wrześniowa aktualizacja zakupowa Google](https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/) podaje ten wynik.

## Jedna podstawa danych produktowych, wiele doświadczeń zakupowych

Z perspektywy SEO i GEO w dużym e-commerce rosnąca wartość Merchant Center wynika z liczby usług, które mogą skorzystać z dokładnych i wzbogaconych informacji o produktach. Należą do nich:

- tradycyjne Search i bezpłatne informacje o produktach;
- Google AI Overviews;
- Google AI Mode;
- Gemini;
- Business Agent.

Nie należy traktować tych usług jak równoważnych. Mogą mieć inne wymagania kwalifikacyjne, mechanizmy wyszukiwania informacji i kryteria doboru produktów. Raport AI Performance Insights w Merchant Center pokazuje między innymi udział w widoczności, wyświetlenia produktów, popularne zapytania i brakujące atrybuty w organicznych doświadczeniach zakupowych AI Mode i AI Overviews. Może pomóc wskazać możliwości uzupełnienia danych, ale nie oznacza to, że oba rozwiązania działają tak samo. [Dokumentacja Google AI Performance Insights](https://support.google.com/merchants/answer/17200695?hl=en) wymienia obecnie zapytania w języku angielskim na kontach Merchant Center w Australii, Kanadzie, Indiach, Nowej Zelandii i USA.

Business Agent dodaje kolejny przypadek użycia: odpowiadanie na pytania o konkretną markę i jej produkty, gdy klient porównuje dostępne opcje. Te same informacje o produktach mogą wspierać zarówno odkrywanie bez wskazanej marki, jak i rozważanie zakupu u konkretnego sprzedawcy.

## Co powinny zrobić zespoły e-commerce w dużych firmach?

Nie traktowałbym Business Agent jako odrębnej funkcji Google wymagającej osobnej strategii optymalizacji. Zamiast tego rozwijałbym wielokrotnego użytku architekturę danych produktowych obejmującą:

- **Kompletność:** dostępność istotnych cech produktu, informacji o kompatybilności i atrybutów wariantów.
- **Spójność:** zgodność feedów Merchant Center, danych strukturalnych Product i treści widocznej w witrynie.
- **Rozszerzenie konwersacyjne:** identyfikację powtarzających się pytań klientów i uzupełnianie danych o sprawdzone odpowiedzi.
- **Skalowalność:** wykorzystanie feedów uzupełniających, API i zweryfikowanej automatyzacji przy rozbudowanych katalogach.
- **Zarządzanie danymi:** jasny podział odpowiedzialności, kontrolę jakości i mechanizmy aktualizacji.

AI może wspierać wzbogacanie danych produktowych, ale wygenerowane informacje trzeba sprawdzać względem wiarygodnych faktów o produkcie. Błędne informacje o kompatybilności, rozmiarze albo aktualnej dostępności mogą bezpośrednio wpłynąć na decyzję klienta.

## Mierz więcej niż widoczność

Dojrzały pomiar powinien rozróżniać odkrywanie produktów, jakość rekomendacji, interakcje klientów i wyniki handlowe. W przypadku Business Agent przygotowałbym reprezentatywne scenariusze zakupowe dla różnych produktów, kategorii i potrzeb. Następnie oceniałbym poprawność odpowiedzi, wskazanie właściwego wariantu, trafność rekomendacji i zgodność z rzeczywistą ofertą sprzedawcy.

Gdy będą dostępne odpowiednie dane, warto powiązać te sygnały z zaangażowaniem, konwersją i przychodem. Sama widoczność w AI nie mówi, czy klient otrzymał przydatne informacje ani czy dokonał udanego zakupu.

## Przygotuj się na dalsze wdrożenia

Personalizacja Business Agent koncentruje się obecnie na rynku amerykańskim, a atrybuty konwersacyjne są dostępne globalnie. Dla międzynarodowych platform e-commerce oznacza to możliwość przygotowania podstawowej infrastruktury danych przed rozszerzeniem funkcji na kolejne rynki.

Optymalizacja Merchant Center powinna coraz częściej angażować zespoły SEO i GEO, Product, Data, Engineering, Marketing oraz zespoły komercyjne. Im więcej doświadczeń zakupowych zależy od danych produktowych, tym większą wartość ma ich jakość, spójność i skalowalność.

Google Merchant Center staje się czymś więcej niż kanałem dystrybucji produktów. Staje się infrastrukturą, dzięki której AI rozumie, rekomenduje i omawia produkty.

## Źródła i materiały uzupełniające

- [Pierwsze kroki z Business Agent](https://support.google.com/merchants/answer/16410382?hl=en)
- [Jak korzystać z atrybutów konwersacyjnych](https://support.google.com/merchants/answer/17085370?hl=en)
- [Strategia Google dotycząca handlu agentowego](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/)
- [Wrześniowa aktualizacja zakupowa Google i test z lululemon](https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/)
- [Informacje o AI Performance Insights](https://support.google.com/merchants/answer/17200695?hl=en)
- [Bezpłatne informacje o produktach](https://support.google.com/merchants/answer/13889434?hl=en)

Powiązany artykuł: [Feedy produktowe OpenAI i ChatGPT stają się infrastrukturą SEO/GEO](/pl/artykuly/openai-chatgpt-feedy-produktowe-seo-geo).
