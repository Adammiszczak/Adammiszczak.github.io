# Redakcja polskich treści na stronie Adama Miszczaka

Dobra wersja polska pozwala podjąć tę samą decyzję co angielska. Po przeczytaniu oferty klient potrafi powiedzieć, z czym może się zgłosić, co zrobi Adam i z czym zostanie zespół. Po przeczytaniu analizy odróżnia wyniki pomiaru od interpretacji autora i wie, co warto sprawdzić dalej.

## 1. Zanim napiszesz po polsku

Przeczytaj całą parę stron, jeśli istnieje. Przy nowej publikacji przeczytaj cały materiał źródłowy. Dla każdej sekcji ustal, kto działa, czego dotyczy problem, co potwierdzają dane i od czego zależy wynik. Sprawdź też, dokąd prowadzą linki, w granicach obowiązujących zasad importu. Tytuł i podpis na przycisku nabierają sensu w kontekście tego, co czytelnik zobaczy po kliknięciu.

Odłóż angielskie zdanie. Wyjaśnij sprawę tak jak na spotkaniu z osobą prowadzącą e-commerce. Zbuduj po polsku cały akapit, łącznie z nagłówkiem. Możesz zmienić szyk, podzielić zdanie lub przenieść wyjaśnienie z tytułu do pierwszego zdania. Zachowaj hierarchię i pełną treść. Jeżeli źródło dopuszcza dwa znaczenia, poszukaj rozstrzygnięcia w przykładzie, tabeli, definicji lub materiale źródłowym. Zachowaj niepewność, jeśli pozostaje istotna.

## 2. Kiedy zostawić angielski termin

| Co właściwie nazywasz? | Jak pisać? |
| --- | --- |
| Produkt, funkcję, markę lub identyfikator | Zachowaj nazwy AI Search, Google AI Overviews, AI Mode, Google Merchant Center, Search Console, BigQuery, ChatGPT, n8n. Przepisz bez zmian `OAI-SearchBot`, `hreflang`, `Product` jako typ Schema.org, `utm_source` i nazwy pól API. W instrukcji obsługi użyj etykiety z konkretnej wersji interfejsu. |
| Pojęcie używane w polskiej branży | Zachowaj m.in. SEO, GEO, e-commerce, prompt, feed produktowy, backlog, roadmapę i link building. Odmieniaj wyrazy w zdaniu, np. „aktualizuję roadmapę”, „w backlogu”, „dane z feedu”. Gdy nazwa źle się odmienia, przebuduj zdanie. |
| Specjalistyczny mechanizm | W artykule dla praktyków zachowaj termin, jeśli umożliwia precyzyjne rozróżnienie. Przy pierwszym użyciu objaśnij go w kontekście, np. „System może rozwinąć pytanie klienta w kilka powiązanych zapytań (query fan-out)”. W krótkiej ofercie zwykle wystarczy opisać czynność. |
| Zwykłą czynność lub relację | Powiedz, kto co robi. Użyj „kto zatwierdza zmianę”, „co zespół sprawdzi po wdrożeniu”, „skąd pochodzą dane o cenie”. Nie zostawiaj obcego rzeczownika tylko dlatego, że występuje w oryginale. |

**Ten sam wyraz może pełnić trzy różne funkcje.** W kodzie i opisie danych zachowaj `Product`. W tabeli podziału ról można zachować etykietę „Product” zgodną z diagramem. W zdaniu o współpracy napisz „z zespołem produktowym”. Tak samo rozstrzygaj Engineering, Data, Operations i Content. Nie przypisuj firmie nazw działów, jeśli źródło wskazuje tylko funkcje.

## 3. Słowa, których nie da się przełożyć bez kontekstu

| EN | Jak podjąć decyzję w PL |
| --- | --- |
| roadmap / prioritised roadmap | Gdy chodzi o plan rozwoju produktu lub SEO, wybierz „roadmapa”, „roadmapa SEO z priorytetami”, „warsztat poświęcony roadmapie”. W tym znaczeniu wyklucz „mapę drogową”. Priorytety dotyczą działań, więc opisz kolejność prac. |
| backlog / action plan / timeline | Backlog zawiera zadania. Plan działań mówi, co zrobić po audycie. Harmonogram zakłada rozłożenie prac w czasie. Nie dopisuj do roadmapy dat, których nie ma w źródle. Zachowaj „lub”, jeśli klient otrzymuje jeden z dwóch materiałów. |
| search opportunity / opportunity assessment | Wybierz np. „potencjał SEO” lub „analizę potencjału SEO”. W pytaniu wskaż, gdzie warto poprawić widoczność. Szansa może dotyczyć kategorii, rynku lub ścieżki klienta. Nie przeliczaj jej samodzielnie na prognozę ruchu lub sprzedaży. |
| technical and content requirements | „Wymagania dla zespołów technicznych i redakcyjnych” albo „Co trzeba zmienić w serwisie i w treściach?”. W opisie uwzględnij zależności, odpowiedzialność i kryteria odbioru, jeśli są w źródle. Gdy wymagania są wiążące, nie osłabiaj ich do poziomu sugestii. |
| discovery | Robot znajduje adres URL. Klient trafia na ofertę. W analizie GEO można sprawdzić, czy system wymienia markę, poleca produkt lub podaje źródło. Dobierz czynność do tego, co rzeczywiście zaobserwowano. |
| search surfaces / AI experiences | Ustal, czy chodzi o usługi, tryby wyszukiwania, miejsca wyświetlania ofert czy korzystanie z produktu. Napisz np. „w usługach Google”, „w badanych trybach AI Search”, „to, co widzi użytkownik”. Nie zgaduj nazwy funkcji. |
| ownership / owner | Dla zadania „kto odpowiada za wdrożenie”, dla decyzji „kto ją podejmuje”, dla profilu „właściciel profilu”. Zachowaj nazwę stanowiska product owner, jeśli o niej mowa. Proponowany podział ról nie oznacza formalnego przydziału. |
| delivery / handover / acceptance criteria | W pracach produktowych dobierz „wdrożenie”, „realizacja prac”, „przekazanie materiałów” lub „kryteria odbioru”. W opisie zamówienia *delivery* może oznaczać dostawę. Odbiór wdrożenia i późniejszy pomiar efektu odpowiadają na różne pytania. |
| scoped / bounded / eligible | „W uzgodnionym zakresie” opisuje umowę. „Agent może wykonywać tylko dozwolone działania” opisuje ograniczenia. „Jeśli konto spełnia warunki dostępu do API” opisuje uprawnienia. Zachowaj warunek w zdaniu, którego dotyczy. |
| evidence / confidence / baseline | Nazwij podstawę wniosku, np. logi, dane z testu, dokumentację lub przykład. Tłumacząc *confidence*, wyjaśnij, na ile można polegać na ocenie. *Baseline* to np. „wyniki pierwszego pomiaru”. Nie twórz przedziału ufności ani obowiązkowego raportu bez podstawy. |
| coverage / source of truth | Dla próby podaj zakres analizy, dla archiwum ustal, które adresy w nim znaleziono, dla profili sprawdź, które placówki mają wizytówki. Przy danych pokaż, który system rozstrzyga o cenie lub stanie magazynowym. Nazwę Single Source of Truth zachowaj, gdy omawiasz ten wzorzec. |
| workflow / evals / recovery | W n8n można nazwać konkretny workflow. Klientowi opisz proces i to, które czynności da się zautomatyzować. W analizie metodycznej przydatna jest „ewaluacja”, w opisie pracy „testy jakości”. Po błędzie można wznowić zadanie, ponowić żądanie albo wycofać zmianę. Sprawdź, o którą operację chodzi. |
| referral / mention / citation | W analityce opisz ruch z danego źródła lub przejścia z linków. Oddziel nazwę kanału w narzędziu od własnego opisu. Wzmianka o marce, rekomendacja, odwołanie do witryny i cytowanie mogą być odrębnymi miarami. Zachowaj definicję dostawcy. |

Jeśli w interfejsie lub na diagramie widnieje etykieta „Roadmap”, zachowaj jej oryginalną pisownię. W narracji odmieniaj słowo „roadmapa” jak polski rzeczownik. Zachowuj brzmienie cytatów, oficjalnych tytułów, przykładów kodu, nazw opcji i tekstów przytoczonych do analizy zgodnie z konwencją źródła. Nie wykonuj masowej zamiany.

## 4. Strony usługowe

- **Głos autora.** „Sprawdzam”, „proponuję”, „mogę przygotować” opisują pracę Adama. „Ustalamy” pasuje do wspólnej decyzji z klientem. „Twój zespół” wskazuje wykonawcę po stronie firmy. Unikaj agencyjnego „nasz zespół”. Nie przenoś na Adama uprawnień organizacji.
- **Pierwszy ekran.** Rozpocznij od sytuacji, którą klient rozpoznaje. Następnie nazwij analizę lub rezultat, jaki może zamówić. Dobierz krótki tekst przycisku do jego funkcji, np. „Zobacz zakres audytu” dla odsyłacza do sekcji albo „Napisz w sprawie audytu” dla e-maila.
- **Karty i tabele.** Nazwij konkretny materiał lub decyzję. Odczytaj każdy wiersz z nagłówkami kolumn. Pytanie „Kto zareaguje na alert?” zrozumie też osoba spoza zespołu wdrożeniowego. W serii kart zachowaj jeden sposób budowania nagłówków. Czytane osobno powinny wyjaśniać różne elementy oferty.
- **Granice usługi.** Zachowaj różnice między audytem, warsztatem, doradztwem, pilotażem, wdrożeniem i utrzymaniem. Nie obiecuj pokrycia wszystkich rynków ani URL-i, pełnego wdrożenia, stałej dostępności, wyniku w AI lub zwrotu z inwestycji. Nie usuwaj informacji o dostępie, poufności ani warunkach współpracy.
- **Odsyłacze.** Gdy prezentujesz tytuł publikacji, pobierz aktualny tytuł PL. Krótki link opisowy wpleć w zdanie, np. „Opisuję też, jak mierzyć wyniki GEO”. Nie sklejaj tytułu zakończonego czasownikiem z drugim orzeczeniem.

### Wzorzec sekcji SEO

Poniższy przykład zakłada zakres obejmujący cztery elementy. W zastosowaniu dopasuj go do aktualnego źródła.

**Co może otrzymać Twój zespół?**

| Nagłówek karty | Tekst |
| --- | --- |
| Analiza potencjału SEO | Wskazuję, na których stronach, rynkach i etapach ścieżki klienta warto poprawić widoczność. Pokazuję, jakie dane za tym przemawiają. |
| Roadmapa SEO | Proponuję kolejność prac. Uwzględniam znaczenie zmian dla firmy, potrzebny nakład pracy, skalę zastosowania i ryzyko. Pokazuję, na jakich danych opieram ocenę i jak bardzo jestem jej pewien. |
| Wymagania dla zespołów technicznych i redakcyjnych | Opisuję, co trzeba zmienić w serwisie i w treściach, od czego zależy wdrożenie, kto za nie odpowiada i jak sprawdzić, czy spełnia wymagania. |
| Plan weryfikacji i pomiaru | Ustalamy, co sprawdzić przed wdrożeniem i po jakich wskaźnikach zespół oceni później jego efekty. |

## 5. Artykuły i listy publikacji

1. **Zachowaj tezę i głos.** Angielską grę słów przełóż przez jej sens. Przykładowo „Co się stanie, gdy agent AI dwa razy kliknie przycisk zamówienia?” może otwierać sekcję o duplikatach. Tytuł całego tekstu o gotowości sklepu musi obejmować również inne scenariusze. Zachowaj „sprawdziłbym”, „zaobserwowałem” lub „według autorów badania” zgodnie z oryginałem.
2. **Rozdziel trzy zadania.** Tytuł formułuje tezę lub stawia pytanie. `description` mówi, co czytelnik znajdzie w tekście, także na karcie w archiwum. `essence` pomaga zdecydować, co zrobić, na jakiej podstawie i z jakim ograniczeniem. Pisz je osobno na podstawie całego tekstu. Dla `essence` stosuj 1–3 zdania, zwykle 30–65 słów. Nie zastępuj nim właściwej analizy i nie dopisuj sprzedażowego CTA.
3. **Zachowaj definicje.** Liczba wyjątków i ich odsetek to różne miary. Jeżeli miarą jest odsetek poprawnie wykonanych prób, w których marka była pierwszą rekomendacją, zachowaj ten mianownik. Przy wskaźniku z panelu podaj oryginalną etykietę, jeśli jest znana i pomaga w interpretacji. Zaznacz zakres czasowy, wersję produktu, rynek, grupę porównawczą i ograniczenia istotne w źródle.
4. **Pilnuj etapów.** Robot może znaleźć URL, pobrać stronę, a system może ją wyrenderować i zindeksować. Wyszukanie materiału do odpowiedzi (retrieval), użycie go jako podstawy odpowiedzi, cytowanie i trenowanie modelu to różne operacje. Na podstawie samego żądania w logach nie wnioskuj, jak brzmiał prompt ani czy AI poleciło produkt. Nie zakładaj, że w interfejsie użytkownik zobaczy taką samą odpowiedź, jaką zwróciło API.
5. **Zachowaj siłę wniosku.** „Może” nie znaczy „spowoduje”. Oddziel kliknięcie, wizytę, konwersję przypisaną według modelu atrybucji i efekt przyrostowy. Propozycja autora, komentarz ekspercki, relacja z wydarzenia i dokumentacja dostawcy wymagają różnych form przypisania. Nie aktualizuj dawnej prognozy na podstawie nowszego wpisu.
6. **Sprawdź publikację jako całość.** Zachowaj źródła i ich powiązanie z twierdzeniami, liczby i jednostki, kod, podpisy, autorstwo ilustracji i odsyłacze. W polskim tekście stosuj naturalny zapis, np. „8,2%” i „15 października 2026 roku”. W kodzie zachowaj zapis techniczny. Tekst alternatywny opisuje widoczny obraz. Podpis może dodawać kontekst i autorstwo. Sprawdź także zajawkę, spis treści, kontekst linku z usługi i wspólne zaproszenie do dyskusji.

### Przykład trzech różnych tekstów o tej samej analizie

- **Tytuł** · Spadł ruch z ChatGPT? Najpierw sprawdź atrybucję
- **Opis** · Jak brak tagu UTM i informacji o stronie odsyłającej może zmienić obraz ruchu z ChatGPT w raportach analitycznych.
- **Podsumowanie** · Zanim ograniczysz inwestycje w GEO, sprawdź, czy część wizyt z ChatGPT nie trafiła w raportach do kanału Direct. Porównaj tagi UTM, informacje o źródle wejścia i logi z tego samego okresu. Przywrócenie oznaczeń nie odtworzy brakujących danych historycznych.

## 6. Dwie lektury po przygotowaniu wersji roboczej

**Najpierw przeczytaj wyłącznie PL.** Przejdź po samych nagłówkach i przyciskach. Potem przeczytaj na głos lub w naturalnym tempie cały tekst. Czy wiesz, do czego odnoszą się „to”, „zakres”, „wynik”, „ocena”, „dane” i „możliwości”? Zamień szeregi rzeczowników na zdania z czasownikami. Popraw odmianę, przyimki, zgodę gramatyczną, składnię wyliczeń, polskie cudzysłowy i interpunkcję. W nagłówku zapisuj wielką literą pierwszy wyraz i nazwy własne. Zachowuj pisownię skrótów. W tytułach i nagłówkach nie używaj pauzy typograficznej.

**Następnie wróć do EN.** Dla każdego fragmentu porównaj podmiot, działanie, przedmiot, warunki, liczbę, jednostkę, zakres i pewność. Sprawdź m.in. „mogę” wobec „zrobię”, „lub” wobec „i”, kompatybilność produktów wobec dopasowania oferty do potrzeb oraz gotowość do testu wobec wdrożenia. Sprawdź też, czy skrócenie nie usunęło ważnego przykładu lub ograniczenia. Po korekcie ponów obie lektury dla zmienionych fragmentów.

Jeśli angielski oryginał też jest niejasny, nieaktualny lub sprzeczny ze źródłem, odnotuj rozbieżność dla obu wersji. Nie usuwaj po cichu warunku ani nie dodawaj nowego twierdzenia tylko w PL.

Wyszukiwanie fraz pomaga odnaleźć miejsca do oceny. „Mapa drogowa” w znaczeniu produktowym wymaga poprawki. „Właściciel profilu”, „mapa witryny” i „mapa zależności” mogą być w pełni poprawne. Każdy przypadek oceń wraz z otoczeniem. Dokumentuj istotne rozstrzygnięcia i niewyjaśnione rozbieżności w raporcie z pracy, poza publicznym tekstem strony.
