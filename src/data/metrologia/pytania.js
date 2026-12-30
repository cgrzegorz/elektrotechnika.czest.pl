// Metrologia – zaliczenie wykładu (pytania opisowe).
// Źródło: zdjęcia slajdów z wykładów (Metrologia/*.jpg, spis treści w Metrologia/NOTATKI_ze_slajdow.md)
// oraz zestaw z zeszłego roku (Metrologia/zeszly_Rok_chyba.png).
//
// Pole każdego pytania:
//   q     – treść pytania (styl zaliczenia: „Opisz…”, „Omów…”),
//   pts   – plan odpowiedzi (hasła do zapamiętania),
//   full  – pełna odpowiedź do napisania na kartce,
//   eqs   – najważniejsze wzory (LaTeX),
//   src   – 'slajdy' (wprost z prezentacji) albo 'wiedza' (tematu nie było na zdjęciach –
//           odpowiedź z ogólnej wiedzy z metrologii, warto porównać z wykładem/książką),
//   zr    – pozycja w zestawie z zeszłego roku, np. 'G1-5'.
//   short – krótka odpowiedź na egzamin (dołączana z krotkie.js).
// Pytania węższe (dodatkowe) są w pytania_extra.js.
// W tekstach działa $LaTeX$, symbole z indeksem (R_b, I_{we}) i **pogrubienie**.

import { EXTRA } from './pytania_extra.js'
import { SHORT } from './krotkie.js'

export const TOPICS = [
  { id: 'A', name: 'Podstawy metrologii, wielkości i układ SI', short: 'Podstawy i SI' },
  { id: 'B', name: 'Błędy i niepewność pomiaru', short: 'Błędy' },
  { id: 'C', name: 'Pomiary prądu', short: 'Prąd' },
  { id: 'D', name: 'Pomiary napięcia – wzorce i woltomierze', short: 'Napięcie' },
  { id: 'E', name: 'Pomiary mocy i energii', short: 'Moc i energia' },
  { id: 'F', name: 'Mostki pomiarowe', short: 'Mostki' },
  { id: 'G', name: 'Pomiary wielkości nieelektrycznych (przepływ, temperatura)', short: 'Przepływ, temp.' },
]

export const LAST_YEAR = {
  title: 'Zaliczenie wykładu z Metrologii',
  groups: [
    {
      name: 'Grupa 1',
      items: [
        ['G1-1', 'Układ jednostek SI.'],
        ['G1-2', 'Opisz ogólnie zasadę działania woltomierza cyfrowego.'],
        ['G1-3', 'Rozszerzanie zakresu woltomierzy.'],
        ['G1-4', 'Metoda pośrednia i bezpośrednia pomiaru prądu amperomierzem.'],
        ['G1-5', 'Pomiary mocy biernej w układach 3-fazowych.'],
        ['G1-6', 'Pomiary mocy prądu stałego – metody, układy i błędy pomiarowe.'],
      ],
    },
    {
      name: 'Grupa 2',
      items: [
        ['G2-1', 'Metrologia i jej rola w dzisiejszym świecie.'],
        ['G2-2', 'Elektroniczne woltomierze napięcia stałego – analogowe i cyfrowe.'],
        ['G2-3', 'Metody rozszerzania zakresu pomiarowego amperomierzy.'],
        ['G2-4', 'Klasyfikacja błędów pomiarowych.'],
        ['G2-5', 'Pomiary mocy czynnej w układach 3-fazowych.'],
        ['G2-6', 'Opisać metody pomiaru temperatury za pomocą przetworników metalowych.'],
      ],
    },
  ],
}

const BASE = [
  // =========================================================================
  // A. PODSTAWY
  // =========================================================================
  {
    id: 'A1', t: 'A', zr: 'G2-1', src: 'slajdy',
    q: 'Metrologia i jej rola w dzisiejszym świecie.',
    pts: [
      '**Metrologia** – nauka o pomiarach; pomiar = porównanie wielkości z wzorcem (jednostką), daje wynik liczbowy.',
      'Podstawowa część **infrastruktury** współczesnego świata (handel, przemysł, nauka).',
      '**Przemysł** – sukces ekonomiczny zależy od jakości produktów, a jakość od pomiarów.',
      '**Zdrowie i bezpieczeństwo** – wiarygodne pomiary w diagnostyce i opiece medycznej.',
      '**Ochrona środowiska** – skutki krótko- i długotrwałe działalności człowieka ocenia się tylko na podstawie dokładnych pomiarów.',
      '**Nauka** – poznanie nowych i weryfikacja znanych praw fizyki wymaga pomiarów najwyższej dokładności.',
    ],
    full:
      'Metrologia to nauka o pomiarach – o jednostkach miar, wzorcach, metodach pomiarowych i ocenie dokładności wyników. Pomiar polega na porównaniu wielkości mierzonej z wzorcem i daje wynik ilościowy, w odróżnieniu od obserwacji, której wyniki są subiektywne, niejednoznaczne i jakościowe. Metrologia jest podstawową częścią infrastruktury dzisiejszego świata: ekonomiczny sukces większości przemysłów wytwórczych zależy od jakości produktów, a tę zapewniają tylko wiarygodne pomiary. Od pomiarów zależą też zdrowie i bezpieczeństwo ludzi (diagnostyka i opieka medyczna) oraz ochrona środowiska przed krótko- i długotrwałymi skutkami działalności przemysłu. Wreszcie poznawanie nowych i weryfikacja znanych praw fizyki jest możliwa tylko wtedy, gdy hipotezy można sprawdzić pomiarami najwyższej dokładności. Aby wyniki z różnych miejsc były porównywalne, pomiary muszą być wiarygodne, dokładne i jednolite w skali krajowej i międzynarodowej (wspólny układ jednostek SI).',
  },
  {
    id: 'A2', t: 'A', src: 'slajdy',
    q: 'Czym różni się pomiar od obserwacji? Omów ogólny schemat procesu pomiarowego.',
    pts: [
      '**Obserwacja** – przyjmowanie przez obserwatora sygnałów ze źródła zjawiska (pole zjawiskowe → szumy → pole informacyjne).',
      'Wyniki obserwacji: **subiektywne, niejednoznaczne, niekompletne, jakościowe, pośrednie**.',
      '**Pomiar = obserwacja + pamięć wzorca + porównanie** (komparacja).',
      'Schemat: wytworzenie wielkości → przejęcie sygnału **A** → porównanie z zapamiętanym wzorcem **B**: $A/B = C$ → zapamiętanie i nadanie → przejęcie wyniku przez odbiorcę.',
      'Po drodze: pole zjawiskowe, przetwarzanie wejściowe, pole sygnałowe, wynik liczbowy, przetwarzanie wyjściowe, pole informacyjne; proces wymaga energii.',
    ],
    full:
      'Obserwacja to proces przyjmowania przez obserwatora sygnałów uzyskiwanych ze źródła obserwowanego zjawiska; na drodze od źródła do obserwatora działają szumy, więc wyniki obserwacji są subiektywne, niejednoznaczne, niekompletne, jakościowe i pośrednie. Pomiar powstaje, gdy do obserwacji dołączymy pamięć wzorca i porównanie (komparację) – dzięki temu wynik staje się liczbą. W ogólnym schemacie procesu pomiarowego źródło wytwarza wielkość badaną, układ wejściowy przejmuje sygnał A, następnie odszukuje się zapamiętany wzorzec wielkości B i wykonuje porównanie A/B = C. Wynik liczbowy C jest zapamiętywany i nadawany, a na końcu przejmuje go odbiorca. Sygnał przechodzi kolejno przez pole zjawiskowe, przetwarzanie wejściowe, pole sygnałowe, porównanie, przetwarzanie wyjściowe i pole informacyjne, a każdy etap wymaga dostarczenia energii.',
  },
  {
    id: 'A3', t: 'A', src: 'slajdy',
    q: 'Wyjaśnij pojęcia: wielkość, wielkość mierzona, jednostka miary, wartość wielkości, wzorzec. Jakie cechy powinien mieć wzorzec?',
    pts: [
      '**Wielkość** – cecha zjawiska lub ciała, którą można wyznaczyć jakościowo i ilościowo; **mierzona** – poddana mierzeniu.',
      '**Mierzalna** – istnieje wzorzec i jednostka; **niemierzalna** – brak wzorca i jednostki.',
      '**Jednostka miary** – umownie przyjęta wartość danej wielkości do porównań.',
      '**Wartość** – liczba mówiąca, ile razy wielkość jest większa od jednostki: $X = \\{X\\}\\cdot[X]$.',
      '**Wzorzec** – fizyczne ujęcie (odtworzenie) jednostki miary.',
      'Cechy wzorca: **niezmienność w czasie, łatwość odtwarzania, łatwość stosowania, niezbędna dokładność**.',
    ],
    full:
      'Wielkość to cecha zjawiska lub ciała, którą można wyznaczyć jakościowo i ilościowo, a wielkość mierzona to wielkość poddana mierzeniu. Wielkość jest mierzalna, gdy istnieje dla niej wzorzec i jednostka – w przeciwnym razie mówimy o wielkości niemierzalnej. Jednostka miary to umownie przyjęta wartość danej wielkości, służąca do porównania z wartością mierzoną, a wartość wielkości mierzonej to liczba określająca, ile razy dana wielkość jest większa od jednostki. Wynik pomiaru zapisuje się więc jako iloczyn wartości liczbowej i jednostki: X = {X}·[X]. Wzorzec to fizyczne ujęcie (realizacja) jednostki miary danej wielkości; dobry wzorzec musi być niezmienny w czasie, łatwy do odtworzenia i stosowania oraz mieć niezbędną dokładność. Zbiór wszystkich wielkości występujących w danej dziedzinie, powiązanych prawami przyrody, nazywamy układem wielkości.',
  },
  {
    id: 'A4', t: 'A', zr: 'G1-1', src: 'slajdy',
    q: 'Układ jednostek SI.',
    pts: [
      'SI (Système International) przyjęty w **1960 r.**; układ **spójny** – jednostki pochodne bez współczynników ($k_s = 1$).',
      '**7 jednostek podstawowych**: metr (m), kilogram (kg), sekunda (s), amper (A), kelwin (K), kandela (cd), mol.',
      'Jednostki **uzupełniające** (pomocnicze): radian (kąt płaski), steradian (kąt bryłowy).',
      '**Pochodne** – iloczyny potęg podstawowych: $N = kg\\cdot m\\cdot s^{-2}$, $J = N\\cdot m$, $W = J/s$, $V = W/A = kg\\cdot m^2\\cdot s^{-3}\\cdot A^{-1}$.',
      '**Krotności** – przedrostki od jokto $10^{-24}$ do jotta $10^{24}$ (k, M, G, m, µ, n, p…).',
    ],
    full:
      'Układ SI (Système International d’Unités) przyjęto w 1960 roku jako międzynarodowy, spójny układ jednostek miar. Opiera się on na siedmiu wzajemnie niezależnych wielkościach podstawowych: długości – metr (m), masie – kilogram (kg), czasie – sekunda (s), prądzie elektrycznym – amper (A), temperaturze termodynamicznej – kelwin (K), światłości – kandela (cd) i liczności materii – mol (mol). Na wykładzie podano ich definicje, np. metr to droga przebyta przez światło w próżni w czasie 1/299 792 458 s, sekunda to 9 192 631 770 okresów promieniowania atomu cezu 133, a amper to prąd, który płynąc w dwóch równoległych, nieskończenie długich przewodach odległych o 1 m w próżni, wywołuje między nimi siłę 2·10⁻⁷ N na metr długości. Jednostkami uzupełniającymi są radian (kąt płaski) i steradian (kąt bryłowy). Pozostałe jednostki są pochodne – powstają jako iloczyny potęg jednostek podstawowych ze współczynnikiem równym 1 (dlatego układ jest spójny), np. niuton N = kg·m·s⁻², dżul J = N·m, wat W = J/s, wolt V = W/A = kg·m²·s⁻³·A⁻¹. Krotności i podwielokrotności tworzy się przedrostkami: kilo 10³, mega 10⁶, giga 10⁹, mili 10⁻³, mikro 10⁻⁶, nano 10⁻⁹, piko 10⁻¹² itd. Poza SI funkcjonują jeszcze np. kaloria, koń mechaniczny czy jednostki anglosaskie (cal = 0,0254 m, funt = 0,45359 kg).',
    eqs: ['X = k_s\\, A^a B^b C^c \\dots,\\quad \\text{spójny gdy } k_s = 1', '1\\,\\mathrm{V} = \\frac{1\\,\\mathrm{W}}{1\\,\\mathrm{A}} = \\mathrm{kg\\,m^2\\,s^{-3}\\,A^{-1}}'],
    note: 'Slajdy podają definicje sprzed redefinicji SI z 2019 r. (wzorzec kilograma w Sèvres, mol przez 0,012 kg węgla 12). Na zaliczeniu pisz tak jak na wykładzie; możesz dodać, że od 2019 r. jednostki definiuje się przez stałe fizyczne (h, e, k, N_A).',
  },
  {
    id: 'A5', t: 'A', src: 'slajdy',
    q: 'Na czym polega koncepcja spójnego układu wielkości (jednostek)?',
    pts: [
      'Pogrupowanie wielkości w **klasy**; w danej klasie wielkości opisuje ten sam model.',
      '**Zredukowanie liczby wzorców** dzięki prawom fizyki i modelom matematycznym.',
      'Jednostki tworzy się z **kilku umownie ustalonych wielkości podstawowych** i ich wzorców.',
      'Wielkości podstawowe muszą być **wzajemnie niezależne**.',
      'Pochodne: $X = k_s A^a B^b\\dots$ – układ **spójny, gdy $k_s = 1$**.',
    ],
    full:
      'Zbiór wielkości mierzalnych to zbiór wielkości fizycznych, a każda z nich wymagałaby własnego wzorca – koncepcja spójnego układu pozwala tę liczbę wzorców ograniczyć. Wielkości grupuje się w klasy, w których obowiązuje ten sam model, a dzięki prawom fizyki i modelom matematycznym większość wielkości można wyrazić przez kilka innych. Wybiera się więc kilka umownie ustalonych, wzajemnie niezależnych wielkości podstawowych (z wzorcami), a pozostałe – pochodne – definiuje się wzorem X = k_s·A^a·B^b·C^c…, gdzie A, B, C to wielkości podstawowe. Układ nazywamy spójnym, gdy współczynnik k_s = 1, czyli jednostki pochodne są prostymi iloczynami potęg jednostek podstawowych. Przykładem takiego układu jest SI.',
  },
  {
    id: 'A6', t: 'A', src: 'slajdy',
    q: 'Jakie są zadania procesu pomiarowego i cechy dobrego pomiaru?',
    pts: [
      'Zadania: **wyznaczenie wartości znanej wielkości** (handel, technika).',
      '**Śledzenie zmian wartości** znanej wielkości (automatyka, sterowanie).',
      '**Identyfikacja wielkości i zjawisk** (proces poznawczy, nauka).',
      'Cechy pomiaru: **wiarygodność, dokładność, jednolitość** w skali krajowej i międzynarodowej.',
      'Cel: informacja o świecie materialnym, która pozwala go przekształcać według programu (model – energia – informacja).',
    ],
    full:
      'Celem pomiaru jest zdobycie informacji o otaczającym nas świecie materialnym, które umożliwiają przekształcanie go według określonego programu. Proces pomiarowy realizuje trzy zadania: wyznaczenie wartości znanej wielkości (np. pomiary handlowe i techniczne), śledzenie zmian wartości znanej wielkości (automatyka i sterowanie) oraz identyfikację wielkości i zjawisk, czyli proces poznawczy w nauce. Aby pomiar spełniał swoje zadanie, musi być wiarygodny i dokładny, a ponadto jednolity w skali krajowej i międzynarodowej – tak, by wyniki uzyskane w różnych miejscach można było porównywać. Jednolitość zapewnia wspólny układ jednostek i system wzorców.',
  },

  // =========================================================================
  // B. BŁĘDY
  // =========================================================================
  {
    id: 'B1', t: 'B', zr: 'G2-4', src: 'slajdy',
    q: 'Klasyfikacja błędów pomiarowych.',
    pts: [
      'Źródła błędów: niedokładność przyrządów, niedoskonałość zmysłów, niekontrolowana zmienność warunków otoczenia.',
      'Ze względu na sposób wyrażenia: **bezwzględny** $\\Delta X = X - X_r$ (w jednostkach) i **względny** $\\delta = \\Delta X / X$ (niemianowany, w %); **graniczny** – granica przedziału niepewności.',
      '**Systematyczne** – stałe przy powtarzaniu w tych samych warunkach (przesunięcie skali, błąd wzorca, wpływ temperatury, pominięcie rezystancji przewodów lub źródła); usuwa się je **poprawką**.',
      '**Przypadkowe** – wiele drobnych czynników, zmieniają się z pomiaru na pomiar; szacuje się je **statystycznie** (średnia, odchylenie standardowe).',
      '**Grube** – pomyłki: zła skala lub mnożnik, pomylone jednostki, przesunięty przecinek, zwarcie/rozwarcie; źródło – nieuwaga; takie wyniki się odrzuca.',
    ],
    full:
      'Wynik pomiaru jest zawsze tylko przybliżeniem wartości prawdziwej, ponieważ przyrządy są niedokładne, zmysły niedoskonałe, a warunki otoczenia zmieniają się w sposób niekontrolowany. Ze względu na sposób wyrażenia rozróżniamy błąd bezwzględny ΔX = X − X_r, wyrażany w jednostkach wielkości mierzonej, oraz błąd względny δ = ΔX/X, który jest niemianowany i zwykle podawany w procentach – lepiej opisuje dokładność (1 V błędu przy 200 V to mało, przy 5 V – dużo). W praktyce często podaje się błąd graniczny, czyli granicę przedziału, w którym z dużym prawdopodobieństwem leży wartość rzeczywista. Z punktu widzenia rachunku błędów dzielimy je na trzy grupy. Błędy systematyczne działają jednakowo przy wielokrotnym powtarzaniu pomiaru i mają wartość stałą – wywołuje je np. przesunięcie skali przyrządu, stały błąd wzorca, ustalony wpływ temperatury czy pominięcie rezystancji przewodów lub rezystancji wewnętrznej źródła; można je wyznaczyć analitycznie i usunąć poprawką. Błędy przypadkowe wynikają z działania wielu trudno uchwytnych czynników i mają różne wartości w kolejnych pomiarach – szacuje się je metodami rachunku prawdopodobieństwa i statystyki. Błędy grube to pomyłki popełnione przy pomiarze lub zapisie (pomylenie skali, pominięcie mnożnika zakresowego, przesunięcie przecinka, zwarcie lub rozwarcie obwodu), których źródłem jest niestaranność – wyniki z takim błędem odrzuca się.',
    eqs: ['\\Delta X = X - X_r', '\\delta_x = \\frac{\\Delta X}{X}\\cdot 100\\%'],
  },
  {
    id: 'B2', t: 'B', src: 'slajdy',
    q: 'Błąd bezwzględny, względny i graniczny. Jak poprawnie zapisać wynik pomiaru?',
    pts: [
      '$\\Delta X = \\varepsilon_x = X - X_r$ – w jednostkach wielkości; nie daje pełnej informacji o dokładności.',
      '$\\delta_x = \\varepsilon_x / X_{np} \\approx \\varepsilon_x / X$ – niemianowany, w %.',
      '**Błąd graniczny** $\\varepsilon_{xg}$: $X_r = X \\pm \\varepsilon_{xg}$ → **przedział niepewności** $[X - \\varepsilon_{xg},\\ X + \\varepsilon_{xg}]$, jego połowa to **niepewność**.',
      '**Poziom ufności** – prawdopodobieństwo, że wartość rzeczywista leży w przedziale (np. 70%, 95%).',
      'Zapis: $U = 200 \\pm 1\\ V$ lub $U = 200\\ V \\pm 0{,}5\\%$; niepewność zaokrąglona do 2 cyfr: $g = 9{,}82 \\pm 0{,}02\\ m/s^2$.',
    ],
    full:
      'Miarą niedokładności pomiaru jest błąd bezwzględny – różnica między wynikiem X a wartością rzeczywistą X_r; wyraża się go w jednostkach wielkości mierzonej, ale nie daje on pełnej charakterystyki dokładności. Lepszą miarą jest błąd względny, czyli stosunek błędu bezwzględnego do najlepszego przybliżenia wielkości mierzonej (w praktyce – do wyniku pomiaru); jest on niemianowany i zwykle wyrażany w procentach. Jako miarę niedokładności przyjmuje się często błąd graniczny, który wyznacza granicę przedziału, w którym na pewno lub z dużym prawdopodobieństwem znajduje się wartość mierzona. Wynik zapisuje się wtedy jako X_r = X ± ε_xg, a przedział [X − ε_xg, X + ε_xg] to przedział niepewności, którego połowa jest niepewnością pomiaru. Prawdopodobieństwo, że wartość rzeczywista leży w tym przedziale, nazywa się poziomem ufności; często wystarcza mniejszy poziom (70% lub 95%) i odpowiednio węższy przedział. Ponieważ niepewność szacuje się w przybliżeniu, podaje się ją z rozsądną liczbą cyfr znaczących (zwykle 2), np. g = 9,82 ± 0,02 m/s², a wynik zapisuje w postaci 200 ± 1 V albo 200 V ± 0,5%.',
    eqs: ['\\delta_x = \\frac{\\varepsilon_x}{X}', 'X_r = X \\pm \\varepsilon_{xg} = X(1 \\pm \\delta_{xg})'],
  },
  {
    id: 'B3', t: 'B', src: 'slajdy',
    q: 'Błędy przypadkowe w pomiarach bezpośrednich – histogram i rozkład normalny (Gaussa).',
    pts: [
      'Wyniki serii pomiarów **rozpraszają się** wokół $X_r$ – traktujemy je jako realizacje **zmiennej losowej**.',
      '**Histogram**: zakres rozproszenia dzielimy na przedziały $\\Delta X$, rysujemy $n_i/(n\\Delta X)$; gdy $n \\to \\infty$ i $\\Delta X \\to 0$ → **rozkład graniczny** (krzywa ciągła).',
      '**Rozkład Gaussa**: $p(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-(x-\\bar x)^2/2\\sigma^2}$ – dwuparametrowy: $\\bar x$ (wartość oczekiwana) i $\\sigma$ (odchylenie standardowe).',
      'Krzywa dzwonowa, symetryczna; bez błędów systematycznych $\\bar x = X_r$.',
      'W przedziale $\\bar x \\pm \\sigma$ leży **68,2%** wyników; estymator $\\bar x$ – **średnia arytmetyczna**.',
    ],
    full:
      'Wskutek błędów przypadkowych wyniki pomiarów wykonywanych w tych samych warunkach ulegają przypadkowemu rozproszeniu wokół wartości rzeczywistej, więc traktuje się je jako realizacje zmiennej losowej opisanej rozkładem gęstości prawdopodobieństwa. Jeśli wykonamy długą serię n pomiarów, zakres rozproszenia dzielimy na równe przedziały ΔX i rysujemy częstość znormalizowaną n_i/(nΔX) w funkcji X – otrzymujemy histogram. Gdy liczba pomiarów rośnie, a szerokość przedziałów maleje, histogram przechodzi w krzywą ciągłą zwaną granicznym rozkładem wyników. W większości sytuacji jest to rozkład normalny Gaussa – krzywa dzwonowa, symetryczna względem wartości oczekiwanej x̄, określona dwoma parametrami: x̄ i odchyleniem standardowym σ, które charakteryzuje rozproszenie wyników i może być miarą błędu. Przy braku błędów systematycznych wartość oczekiwana jest równa wartości rzeczywistej, a pole pod krzywą w przedziale x̄ ± σ wynosi 0,682 – tyle wynosi prawdopodobieństwo, że pojedynczy wynik leży w odległości jednego σ od wartości prawdziwej. Najlepszym oszacowaniem (estymatą) wartości oczekiwanej jest średnia arytmetyczna serii, która dąży do x̄, gdy n → ∞.',
    eqs: ['p(x) = \\frac{1}{\\sigma_x\\sqrt{2\\pi}}\\, e^{-\\frac{(x-\\bar x)^2}{2\\sigma_x^2}}', '\\bar{\\bar x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i \\to \\bar x \\ \\text{gdy}\\ n\\to\\infty'],
  },

  // =========================================================================
  // C. PRĄD
  // =========================================================================
  {
    id: 'C1', t: 'C', zr: 'G1-4', src: 'slajdy',
    q: 'Metoda pośrednia i bezpośrednia pomiaru prądu amperomierzem.',
    pts: [
      '**Bezpośrednia** – amperomierz włączony **szeregowo** w obwód; wynik $I_x = \\alpha_x C_I$, stała $C_I = I_n/\\alpha_{max}$ [A/dz].',
      'Błąd analogowego: $\\Delta I = \\pm \\frac{kl}{100} I_n$, $\\delta I = \\pm kl\\frac{I_n}{I_x}$ → mierzyć blisko końca zakresu; cyfrowego: $\\delta I = kl\\% + \\frac{\\Delta I_d}{I_x}100\\%$.',
      'Podstawowy ustrój DC – **magnetoelektryczny** (cewka ruchoma w polu magnesu trwałego).',
      '**Pośrednia** – woltomierz mierzy spadek napięcia $\\Delta U_w$ na **rezystorze wzorcowym** $R_w$ włączonym w obwód: $I = \\Delta U_w / R_w$.',
      'Błąd metody pośredniej: $\\delta I = \\delta R_w + \\delta U$ (błąd $R_w$ zwykle pomijalnie mały).',
      'Prąd przemienny pośrednio – przez **przekładnik prądowy**: $I_1 = \\frac{z_2}{z_1} I_2$.',
    ],
    full:
      'W metodzie bezpośredniej amperomierz włącza się szeregowo w obwód, tak by płynął przez niego cały mierzony prąd; powinien on mieć jak najmniejszą rezystancję wewnętrzną, aby nie zmieniał warunków w obwodzie. Do prądu stałego stosuje się głównie ustrój magnetoelektryczny, w którym odchylenie organu ruchomego wywołuje oddziaływanie pola magnesu trwałego na cewkę z prądem. Wynik oblicza się ze wskazania α_x i stałej amperomierza C_I = I_n/α_max (zakres przez liczbę działek), a błąd graniczny wynika z klasy: ΔI = ±kl·I_n/100, więc błąd względny δI = ±kl·I_n/I_x rośnie, gdy mierzymy w początkowej części skali. Dla przyrządu cyfrowego δI = kl% + ΔI_d/I_x·100%, gdzie ΔI_d to błąd dyskretyzacji (ostatnia cyfra). W metodzie pośredniej mierzy się woltomierzem spadek napięcia ΔU_w na rezystorze wzorcowym R_w włączonym w obwód mierzonego prądu i oblicza I = ΔU_w/R_w. Błąd takiego pomiaru jest sumą błędu rezystora wzorcowego (zwykle pomijalnie małego) i błędu pomiaru napięcia: δI = δR_w + δU. Przy prądzie przemiennym pomiar pośredni wykonuje się zwykle przez przekładnik prądowy, który transformuje duży prąd na mały (np. 5 A) i izoluje miernik od obwodu wysokiego napięcia.',
    eqs: ['C_I = \\frac{I_n}{\\alpha_{max}},\\quad I_x = \\alpha_x C_I', '\\Delta I = \\pm\\frac{kl}{100} I_n', 'I_{we} = \\frac{\\Delta U_w}{R_w},\\quad \\delta I = \\delta R_w + \\delta U'],
  },
  {
    id: 'C2', t: 'C', zr: 'G2-3', src: 'slajdy',
    q: 'Metody rozszerzania zakresu pomiarowego amperomierzy.',
    pts: [
      '**Bocznik** $R_b$ włączony **równolegle** do ustroju – przez miernik płynie tylko część prądu.',
      '$I_{we} = I_A\\frac{R_A + R_b}{R_b}$ → $R_b = \\frac{R_A}{n-1}$, $n = I_{we}/I_A$ – krotność rozszerzenia.',
      'Nowa stała: $C_r = n C_A = I_{we}/\\alpha_{max}$; błąd $\\delta I_{we} = \\delta R_b + \\delta I_A$.',
      '**Amperomierz wielozakresowy** – bocznik **Ayrtona** (kilka rezystorów z odczepami) lub bocznik nastawny w amperomierzu elektronicznym.',
      'Prąd przemienny – **przekładnik prądowy** ($z_1 I_1 \\approx z_2 I_2$, praca w stanie bliskim zwarcia; błąd prądowy i kątowy).',
      'Amperomierz elektroniczny: bocznik + wzmacniacz + miernik / woltomierz elektroniczny ($U_x = R_b I_x$).',
    ],
    full:
      'Zakres amperomierza prądu stałego rozszerza się, włączając równolegle do ustroju rezystor zwany bocznikiem – przez miernik płynie wtedy tylko część mierzonego prądu, a druga, zwykle większa, płynie przez bocznik. Ponieważ napięcie na bocznik i mierniku jest to samo, I_we = I_A·(R_A + R_b)/R_b, skąd rezystancja bocznika R_b = R_A/(n − 1), gdzie n = I_we/I_A to krotność rozszerzenia zakresu. Nowa stała amperomierza wynosi C_r = n·C_A = I_we/α_max, a błąd pomiaru z bocznikiem jest sumą błędu amperomierza i błędu rezystorów bocznikujących: δI_we = δR_k + δI_A. Aby uzyskać kilka zakresów, buduje się amperomierz wielozakresowy z bocznikiem Ayrtona – szeregiem rezystorów z odczepami, z których wybiera się zakres. W amperomierzach elektronicznych prąd zamienia się na napięcie na boczniku (U_x = R_b·I_x), wzmacnia i mierzy; zakres zmienia się bocznikiem nastawnym, na którym spadek napięcia jest stały niezależnie od zakresu. Przy prądzie przemiennym zakres rozszerza się przekładnikiem prądowym: pracuje on w stanie zbliżonym do zwarcia, więc z₁I₁ ≈ z₂I₂ i I₁ = (z₂/z₁)·I₂; wprowadza on błąd prądowy ΔI = k_In·I₂ − I₁ i błąd kątowy.',
    eqs: ['R_b = \\frac{R_A}{n-1},\\quad n = \\frac{I_{we}}{I_A}', 'C_r = n\\,C_A = \\frac{I_{we}}{\\alpha_{max}}', '\\delta I_{we} = \\delta R_k + \\delta I_A,\\quad \\delta R_k = \\frac{\\sum Kl_i R_i}{\\sum R_i}'],
  },
  {
    id: 'C3', t: 'C', src: 'slajdy',
    q: 'Przekładnik prądowy – budowa, zadania i błędy.',
    pts: [
      'Transformator: uzwojenie pierwotne $z_1$ (zaciski **P1, P2**, dawniej K, L) w obwodzie, wtórne $z_2$ (**S1, S2**, dawniej k, l) z amperomierzem.',
      'Zadania: **zmniejszenie dużych prądów** (i napięć) do wartości dla mierników, **izolacja** od WN, mierniki w **dogodnym, bezpiecznym miejscu**.',
      'Pracuje **w stanie bliskim zwarcia** – prąd magnesujący pomijalny: $z_1 I_1 \\approx z_2 I_2$, $I_1 = \\frac{z_2}{z_1} I_2$.',
      'Przekładnia znamionowa $k_{In} = I_{1n}/I_{2n}$.',
      '**Błąd prądowy** $\\delta I = \\frac{k_{In} I_2 - I_1}{I_1}100\\%$ i **błąd kątowy**.',
    ],
    full:
      'Przekładnik prądowy to transformator, którego uzwojenie pierwotne (zaciski P1, P2) włącza się szeregowo w obwód mierzonego prądu, a do uzwojenia wtórnego (zaciski S1, S2) dołącza się amperomierz. Jego zadaniem jest przetransformowanie dużych prądów na wartości odpowiednie do mierników, odizolowanie operatora i mierników od wysokiego napięcia oraz umożliwienie umieszczenia mierników w dogodnym miejscu, nawet daleko od obwodu, co zwiększa bezpieczeństwo i chroni je przed obcymi polami. Przekładnik pracuje w stanie zbliżonym do zwarcia, więc prąd magnesujący można pominąć i z₁I₁ ≈ z₂I₂ – mierząc prąd wtórny wyznaczamy pierwotny I₁ = (z₂/z₁)I₂. W praktyce posługujemy się przekładnią znamionową k_In = I_1n/I_2n. Przekładnik wprowadza dwa błędy: błąd prądowy ΔI = k_In·I₂ − I₁ (względny – odniesiony do I₁) oraz błąd kątowy, czyli przesunięcie fazy prądu wtórnego względem pierwotnego, ważne przy pomiarach mocy i energii.',
    eqs: ['I_1 = \\frac{z_2}{z_1} I_2,\\quad k_{In} = \\frac{I_{1n}}{I_{2n}}', '\\delta I = \\frac{k_{In} I_2 - I_1}{I_1}\\cdot 100\\%'],
    note: 'Obwodu wtórnego przekładnika prądowego nie wolno rozwierać pod obciążeniem (na uzwojeniu wtórnym pojawia się niebezpieczne napięcie) – tego nie było na slajdzie, ale to klasyczne dopowiedzenie.',
  },
  {
    id: 'C4', t: 'C', src: 'slajdy',
    q: 'Parametry przebiegów okresowych istotne przy pomiarach prądów przemiennych.',
    pts: [
      '**Wartość chwilowa** $i = f(t)$.',
      '**Średnia** $I_{\\text{śr}} = \\frac{1}{T}\\int_0^T i\\,dt$ (dla sinusa półokresowo $\\frac{2}{\\pi} I_m \\approx 0{,}637 I_m$).',
      '**Skuteczna** $I = \\sqrt{\\frac{1}{T}\\int_0^T i^2 dt}$ (sinus: $I_m/\\sqrt 2 \\approx 0{,}71 I_m$).',
      '**Współczynnik kształtu** $k_k = I/I_{\\text{śr}}$; **odkształcenia** $k_{od} = I_1/I$.',
      '**THD** $= \\sqrt{I_2^2 + I_3^2 + \\dots}/I_1$.',
    ],
    full:
      'Przy pomiarach prądów przemiennych istotne są parametry przebiegów okresowo zmiennych. Wartość chwilowa to wartość prądu w chwili t, i = f(t). Wartość średnia (arytmetyczna) to średnia z przebiegu w okresie; dla sinusoidy liczona z półokresu wynosi 2I_m/π ≈ 0,637 I_m. Wartość skuteczna to średnia kwadratowa – pierwiastek ze średniej z kwadratu prądu; dla sinusoidy I = I_m/√2 ≈ 0,71 I_m. Kształt przebiegu opisują współczynnik kształtu k_k = I/I_śr, współczynnik odkształcenia k_od = I₁/I (stosunek wartości skutecznej pierwszej harmonicznej do wartości skutecznej całego przebiegu) i współczynnik zniekształceń harmonicznych THD – pierwiastek z sumy kwadratów wyższych harmonicznych podzielony przez składową podstawową. Ma to znaczenie, bo wiele przyrządów (np. z prostownikiem wartości średniej) jest wzorcowanych w wartościach skutecznych sinusoidy i przy przebiegach odkształconych wskazuje z błędem.',
  },

  // =========================================================================
  // D. NAPIĘCIE
  // =========================================================================
  {
    id: 'D1', t: 'D', zr: 'G1-2', src: 'slajdy',
    q: 'Opisz ogólnie zasadę działania woltomierza cyfrowego.',
    pts: [
      'Napięcie analogowe zamieniane jest na **liczbę** (przetwarzanie A/C) i wyświetlane cyfrowo.',
      'Bloki: **układ wejściowy** (dzielnik, przełączanie zakresów i biegunowości) → **przetwornik A/C** → **dekoder** → **wskaźnik**; całością kieruje **układ sterujący** (zerowanie, zakres, biegunowość).',
      'Przetwornik A/C najczęściej **z podwójnym całkowaniem** (porównanie czasu rozładowania z napięciem wzorcowym) – lub kompensacyjny.',
      'Zalety: **duża dokładność, brak błędu paralaksy, automatyczny wybór zakresu i polaryzacji**, wyjście do drukarki/komputera, telemetria.',
      'Błąd: $\\delta = kl\\% + \\frac{\\Delta U_d}{U_x}100\\%$ – im więcej cyfr, tym dokładniej.',
    ],
    full:
      'Woltomierz cyfrowy przetwarza mierzone napięcie analogowe na liczbę i wyświetla ją w postaci cyfrowej. Napięcie trafia najpierw do układu wejściowego, który zawiera dzielnik napięcia i układy przełączania zakresów oraz biegunowości. Następnie przetwornik analogowo-cyfrowy (A/C) zamienia napięcie na kod cyfrowy – w woltomierzach najczęściej stosuje się przetwornik z podwójnym całkowaniem, w którym mierzone napięcie jest całkowane przez stały czas, a potem mierzy się czas rozładowania integratora napięciem wzorcowym, zliczając impulsy zegara. Wynik dekoder przetwarza na sygnały wskaźnika (wyświetlacza), a całą pracą – zerowaniem, przełączaniem zakresów i biegunowości – kieruje układ sterujący, przekazując informację o zakresie i znaku do wskaźnika. Woltomierze cyfrowe mają dużą dokładność, nie mają błędu paralaksy, automatycznie wybierają zakres i polaryzację, a wynik można wydrukować, przesłać do komputera lub wykorzystać w telemetrii. Ich błąd składa się z części zależnej od klasy i z błędu dyskretyzacji (jednostka ostatniej cyfry), dlatego pomiar jest tym dokładniejszy, im więcej cyfr ma wynik.',
    eqs: ['\\delta U = kl_{\\%} + \\frac{\\Delta U_d}{U_x}\\cdot 100\\%'],
    note: 'Schemat blokowy (układ wejściowy → A/C → dekoder → wskaźnik + układ sterujący) i zalety są ze slajdu; opis przetwornika z podwójnym całkowaniem to dopowiedzenie z ogólnej wiedzy.',
  },
  {
    id: 'D2', t: 'D', zr: 'G2-2', src: 'slajdy',
    q: 'Elektroniczne woltomierze napięcia stałego – analogowe i cyfrowe.',
    pts: [
      'Zakres: od **1 µV do kilku kV**; służą też jako **czułe wskaźniki zera**.',
      '**Analogowy bezpośredni**: dzielnik napięcia → wzmacniacz napięcia stałego → miernik magnetoelektryczny wyskalowany w V.',
      '**Z przetwarzaniem** (modulator–demodulator): dzielnik → filtr → przetwornik U= / U~ → wzmacniacz → prostownik fazoczuły → integrator; mały dryft zera przy dużym wzmocnieniu → podzakres **0÷1 µV**.',
      '**Elektrometryczne**: wzmacniacz operacyjny, rezystancja wejściowa **10¹²–10¹⁵ Ω**.',
      '**Cyfrowe**: układ wejściowy → A/C → dekoder → wskaźnik + układ sterujący; dokładne, bez paralaksy, auto-zakres, telemetria.',
    ],
    full:
      'Elektroniczne woltomierze napięć stałych mają szeroki zakres pomiarowy – od około 1 µV do kilku kV – i stosuje się je nie tylko do pomiaru napięcia, ale też jako czułe wskaźniki zera. Najprostszy woltomierz analogowy bezpośredni składa się z dzielnika napięcia wejściowego, wzmacniacza napięcia stałego i miernika magnetoelektrycznego wywzorcowanego w woltach. Odmianą są woltomierze z przetwarzaniem, w których napięcie stałe jest zamieniane (modulowane) na przemienne, wzmacniane wzmacniaczem prądu przemiennego, a potem prostowane prostownikiem fazoczułym sterowanym generatorem fali prostokątnej i uśredniane integratorem; taki wzmacniacz ma bardzo mały dryft zera przy bardzo dużym wzmocnieniu, co pozwala budować woltomierze o dolnym podzakresie 0÷1 µV. Do pomiarów w obwodach o dużej rezystancji stosuje się woltomierze elektrometryczne ze wzmacniaczem operacyjnym o sprzężeniu bezpośrednim, które mają rezystancję wejściową rzędu 10¹²–10¹⁵ Ω. Woltomierze cyfrowe zawierają układ wejściowy, przetwornik A/C, dekoder i wskaźnik cyfrowy oraz układ sterujący; w porównaniu z analogowymi mają wysoką dokładność, brak błędu paralaksy, automatyczny wybór zakresu i polaryzacji oraz możliwość przesłania wyników do drukarki, komputera lub systemu telemetrii.',
  },
  {
    id: 'D3', t: 'D', zr: 'G1-3', src: 'slajdy',
    q: 'Rozszerzanie zakresu woltomierzy.',
    pts: [
      '**Rezystor dodatkowy (posobnik)** $R_d$ włączony **szeregowo** z woltomierzem – nadmiar napięcia odkłada się na $R_d$.',
      '$R_d = R_V(m - 1)$, $m$ – krotność rozszerzenia zakresu; dla $m \\ge 100$: $R_d \\approx R_V m$.',
      'Stała: $C_{Vn} = U_{Vn}/\\alpha_n$, po rozszerzeniu $C_{Vp} = m\\,C_{Vn}$ [V/dz].',
      'Woltomierze elektroniczne – **dzielnik napięcia** na wejściu.',
      'Napięcia przemienne powyżej 600 V – **przekładnik napięciowy**.',
    ],
    full:
      'Zakres pomiarowy woltomierza prądu stałego rozszerza się, łącząc z nim szeregowo rezystor dodatkowy R_d. Przez woltomierz i rezystor płynie ten sam prąd, więc mierzone napięcie dzieli się między nie proporcjonalnie do rezystancji, a na woltomierz przypada tylko część, mieszcząca się w jego zakresie. Jeżeli zakres ma wzrosnąć m razy, to R_d = R_V(m − 1), gdzie R_V jest rezystancją woltomierza; przy dużym rozszerzeniu (m ≥ 100) można przyjąć R_d ≈ R_V·m. Nominalna stała woltomierza C_Vn = U_Vn/α_n zmienia się po rozszerzeniu na C_Vp = U/α_n = m·C_Vn, czyli każda działka odpowiada m razy większemu napięciu. W woltomierzach elektronicznych zakres zmienia się dzielnikiem napięcia na wejściu, a w obwodach prądu przemiennego wysokiego napięcia (powyżej ok. 600 V) woltomierz dołącza się przez przekładnik napięciowy.',
    eqs: ['R_d = R_V\\,(m-1)\\ \\ (\\approx R_V m \\text{ dla } m \\ge 100)', 'C_{Vp} = \\frac{U}{\\alpha_n} = m\\,C_{Vn}'],
  },
  {
    id: 'D4', t: 'D', src: 'slajdy',
    q: 'Jakie wzorce napięcia stosuje się w metrologii? Opisz źródło wzorcowe z diodą Zenera.',
    pts: [
      '**Ogniwa chemiczne Westona** (zmodyfikowane ogniwo Clarka).',
      '**Elektroniczne źródła z diodami Zenera** – napięcie na diodzie Zenera prawie nie zależy od prądu.',
      'Jakość: **współczynnik stabilizacji** $S = \\frac{\\Delta U_{wy}}{\\Delta U_{we}}\\cdot\\frac{U_{we}}{U_{wy}}$; prosty układ $S = 0{,}005 \\div 0{,}0005$, ze wzm. operacyjnym ok. $10^{-5}$, $U_{wy} = \\frac{R_2+R_3}{R_2} U_z$.',
      '**Kalibratory** – sterowane źródła z diodami Zenera (np. 0÷1000 V, błąd ±0,008%).',
      '**Wzorce Josephsona** – najdokładniejsze, bezwzględne wzorce SEM (nadprzewodniki w ciekłym helu).',
    ],
    full:
      'Jako wzorce napięcia stosuje się ogniwa chemiczne o budowie podanej przez Westona (zmodyfikowane ogniwo Clarka), elektroniczne źródła napięcia z diodami Zenera oraz – jako bezwzględne wzorce SEM najwyższej dokładności – układy oparte na zjawisku Josephsona. Prosty wzorcowy zasilacz napięcia stałego z diodami Zenera zawiera transformator, prostownik, filtr i dwa stopnie stabilizacji złożone z rezystorów i diod Zenera; przy wzroście napięcia sieci rośnie tylko prąd płynący przez rezystory i pierwszą diodę, a napięcie na ostatniej diodzie pozostaje bez zmian. Jakość takiego źródła opisuje współczynnik stabilizacji S, czyli stosunek względnej zmiany napięcia wyjściowego do względnej zmiany napięcia wejściowego; dla prostego układu wynosi on 0,005÷0,0005. Lepsze źródło uzyskuje się ze wzmacniaczem operacyjnym i diodą Zenera – napięcie wyjściowe U_wy = (R₂ + R₃)/R₂ · U_z, a współczynnik stabilizacji sięga 10⁻⁵. Na tej zasadzie budowane są kalibratory napięcia – sterowane źródła, które dają żądane napięcie (np. 0÷1000 V w czterech podzakresach) z błędem podstawowym rzędu ±0,008%, bez potrzeby ręcznego korygowania.',
    eqs: ['S = \\frac{\\Delta U_{wy}}{\\Delta U_{we}}\\cdot\\frac{U_{we}}{U_{wy}}', 'U_{wy} = \\frac{R_2 + R_3}{R_2}\\,U_z'],
  },
  {
    id: 'D5', t: 'D', src: 'slajdy',
    q: 'Wzorzec napięcia oparty na zjawisku Josephsona.',
    pts: [
      '**Złącze Josephsona**: dwa nadprzewodniki rozdzielone cienką warstwą dielektryka (1–2 nm).',
      'W temperaturze **ciekłego helu** przez warstwę płynie **prąd tunelowy**.',
      '**Przemiennoprądowy efekt Josephsona**: złącze spolaryzowane prądem stałym w słabym polu (1 mT) przepuszcza też prąd przemienny o **częstotliwości zależnej od napięcia** U.',
      'Charakterystyka I–U ma **schodki** (n = 1, 2, 3…) przy ściśle określonych napięciach.',
      'Napięcie wyznacza się przez **pomiar częstotliwości** – najdokładniejszy, bezwzględny wzorzec SEM ($f = \\frac{2e}{h}U$).',
    ],
    full:
      'Złącze Josephsona składa się z dwóch nadprzewodników rozdzielonych bardzo cienką warstwą dielektryka o grubości 1–2 nm. W temperaturze ciekłego helu przez taką warstwę może przepływać prąd tunelowy. Przemiennoprądowy wewnętrzny efekt Josephsona występuje, gdy złącze spolaryzowane prądem stałym umieści się w słabym (ok. 1 mT) polu magnetycznym – wtedy oprócz prądu stałego płynie przez nie prąd przemienny o częstotliwości zależnej od napięcia polaryzującego złącze. Na charakterystyce prądowo-napięciowej pojawiają się wówczas schodki przy ściśle określonych napięciach. Ponieważ zależność między częstotliwością a napięciem wyznaczają tylko stałe fizyczne (f = 2eU/h), a częstotliwość umiemy mierzyć bardzo dokładnie, złącza Josephsona są dziś bezwzględnymi wzorcami SEM o najwyższej dokładności.',
    note: 'Wzór f = 2eU/h (stała Josephsona ≈ 483,6 GHz/V) to dopowiedzenie – na slajdzie było tylko „częstotliwość zależna od napięcia”.',
  },
  {
    id: 'D6', t: 'D', src: 'slajdy',
    q: 'Woltomierze napięcia przemiennego: elektroniczne z przetwornikami prostownikowymi i elektromagnetyczne.',
    pts: [
      'Przetworniki prostownikowe wartości **średniej, skutecznej lub szczytowej**.',
      'Średniej i skutecznej – **małe częstotliwości**; szczytowej – woltomierze **szerokopasmowe i selektywne**.',
      'Wzorcowane napięciem **sinusoidalnym w wartościach skutecznych** → przy przebiegach odkształconych **błąd**.',
      'Struktury: a) układ wejściowy + prostownik; b) prostownik + wzmacniacz DC; c) dzielnik + wzmacniacz AC + prostownik.',
      '**Elektromagnetyczne**: cewka nieruchoma + rdzeń ferromagnetyczny ruchomy; AC i DC; szeregowo rezystor z manganinu/konstantanu; pobór kilku W; 6–600 V, wyżej przez przekładniki napięciowe.',
    ],
    full:
      'W elektronicznych woltomierzach napięć przemiennych stosuje się przetworniki prostownikowe wartości średniej, skutecznej lub szczytowej. Prostowniki wartości średniej i skutecznej używane są w woltomierzach małej częstotliwości, a przetworniki wartości szczytowej – w woltomierzach szerokopasmowych lub selektywnych. Spotyka się trzy struktury: układ wejściowy z prostownikiem bez wzmacniacza, prostownik ze wzmacniaczem napięcia stałego oraz dzielnik ze wzmacniaczem napięcia przemiennego i prostownikiem na końcu. Woltomierze z przetwornikiem wartości średniej i szczytowej są wzorcowane napięciem sinusoidalnym w wartościach skutecznych, dlatego przy pomiarze napięć odkształconych ich wskazania są obarczone błędem. Osobną grupą są woltomierze elektromagnetyczne, w których pole cewki wciąga ruchomy rdzeń ferromagnetyczny; działają przy prądzie przemiennym i stałym, mają szeregowo włączony rezystor z manganinu lub konstantanu, pobierają moc rzędu kilku watów i buduje się je na napięcia 6–600 V – wyższe napięcia mierzy się przez przekładniki napięciowe.',
  },

  // =========================================================================
  // E. MOC I ENERGIA
  // =========================================================================
  {
    id: 'E1', t: 'E', zr: 'G1-6', src: 'wiedza',
    q: 'Pomiary mocy prądu stałego – metody, układy i błędy pomiarowe.',
    pts: [
      '**Metoda pośrednia (techniczna)**: woltomierz + amperomierz, $P = UI$; dwa układy.',
      '**Poprawnie mierzonego napięcia** (V bezpośrednio na odbiorniku): A mierzy też prąd woltomierza → $\\Delta P = U^2/R_V$; dla **małych** rezystancji odbiornika.',
      '**Poprawnie mierzonego prądu** (A szeregowo z odbiornikiem): V mierzy też spadek na A → $\\Delta P = I^2 R_A$; dla **dużych** rezystancji.',
      'Granica wyboru: $R_{gr} = \\sqrt{R_A R_V}$; błąd przypadkowy $\\delta P = \\delta U + \\delta I$.',
      '**Metoda bezpośrednia**: **watomierz** (elektrodynamiczny – cewka prądowa szeregowo, napięciowa równolegle) $P = C_W\\alpha$, $C_W = \\frac{U_n I_n}{\\alpha_{max}}$; błąd $\\Delta P = \\frac{kl}{100}U_n I_n$; również watomierze cyfrowe.',
    ],
    full:
      'Moc prądu stałego wyznacza się metodą pośrednią (techniczną) – mierząc napięcie woltomierzem i prąd amperomierzem i obliczając P = U·I – albo metodą bezpośrednią, watomierzem. W metodzie technicznej stosuje się dwa układy. W układzie poprawnie mierzonego napięcia woltomierz dołączony jest bezpośrednio do odbiornika, więc amperomierz mierzy prąd odbiornika powiększony o prąd woltomierza i obliczona moc jest za duża o U²/R_V – układ ten stosuje się dla odbiorników o małej rezystancji. W układzie poprawnie mierzonego prądu amperomierz jest w szeregu z odbiornikiem, a woltomierz mierzy też spadek napięcia na amperomierzu, więc moc jest zawyżona o I²R_A – układ ten nadaje się do odbiorników o dużej rezystancji; granicą wyboru jest R = √(R_A·R_V). Błędy systematyczne metody usuwa się poprawką (odejmując moc pobieraną przez przyrząd), a błąd graniczny wyniku to suma błędów względnych obu przyrządów: δP = δU + δI. W metodzie bezpośredniej używa się watomierza – najczęściej elektrodynamicznego, którego cewkę prądową włącza się szeregowo, a napięciową równolegle do odbiornika; moc odczytuje się jako P = C_W·α ze stałą C_W = U_n·I_n/α_max, a błąd graniczny wynosi ΔP = kl·U_n·I_n/100, więc względny maleje, gdy mierzy się blisko końca skali. Watomierz także ma dwa możliwe układy połączeń (cewka napięciowa przed lub za cewką prądową) z analogicznymi błędami metody; obecnie stosuje się też watomierze elektroniczne i cyfrowe.',
    eqs: ['P = U I', '\\text{popr. napięcie: } P_o = UI - \\frac{U^2}{R_V}', '\\text{popr. prąd: } P_o = UI - I^2 R_A', 'R_{gr} = \\sqrt{R_A R_V},\\quad \\delta P = \\delta U + \\delta I'],
    note: 'Na zdjęciach nie ma wykładu o pomiarach mocy – odpowiedź z ogólnej wiedzy (standard podręcznikowy). Jeśli masz slajdy z tego wykładu, warto porównać.',
  },
  {
    id: 'E2', t: 'E', zr: 'G2-5', src: 'wiedza',
    q: 'Pomiary mocy czynnej w układach 3-fazowych.',
    pts: [
      '**4-przewodowy (z przewodem N), dowolne obciążenie** – **trzy watomierze**: $P = P_1 + P_2 + P_3$ (cewki napięciowe na napięciach fazowych).',
      '**Symetryczny** – **jeden watomierz**: $P = 3P_1$ (w 3-przewodowym ze sztucznym punktem zerowym).',
      '**3-przewodowy, dowolne obciążenie** – **układ Arona (dwóch watomierzy)**: $P = P_1 + P_2$; cewki napięciowe na $U_{13}$ i $U_{23}$.',
      'W Aronie przy symetrii: $P_1 = UI\\cos(30^\\circ - \\varphi)$, $P_2 = UI\\cos(30^\\circ + \\varphi)$; dla $\\varphi > 60^\\circ$ jedno wskazanie **ujemne** → przełączyć cewkę i **odjąć**.',
      'Duże prądy/napięcia – przez **przekładniki**; watomierze i liczniki **trójfazowe** (2- lub 3-systemowe).',
    ],
    full:
      'Sposób pomiaru mocy czynnej w układzie trójfazowym zależy od tego, czy sieć ma przewód neutralny i czy obciążenie jest symetryczne. W układzie czteroprzewodowym przy dowolnym obciążeniu stosuje się trzy watomierze: cewki prądowe w przewodach fazowych, cewki napięciowe na napięciach fazowych (między fazą a przewodem N), a moc całkowita jest sumą wskazań P = P₁ + P₂ + P₃. Gdy obciążenie jest symetryczne, wystarczy jeden watomierz i P = 3P₁; w sieci trójprzewodowej tworzy się wtedy sztuczny punkt zerowy z rezystorów. W układzie trójprzewodowym przy dowolnym obciążeniu stosuje się układ Arona, czyli metodę dwóch watomierzy: cewki prądowe w dwóch fazach (np. L1 i L2), a cewki napięciowe na napięciach między tymi fazami a trzecią (U₁₃ i U₂₃); moc całkowita P = P₁ + P₂, ponieważ suma prądów w sieci trójprzewodowej jest równa zeru. Przy obciążeniu symetrycznym watomierze wskazują P₁ = UI·cos(30° − φ) i P₂ = UI·cos(30° + φ), więc dla φ > 60° jedno wskazanie staje się ujemne – trzeba wtedy przełączyć końce cewki napięciowej i wskazanie odjąć. W praktyce stosuje się też watomierze i liczniki trójfazowe dwu- i trójsystemowe, które realizują te same układy w jednym przyrządzie, a przy dużych prądach i napięciach dołącza się je przez przekładniki.',
    eqs: ['P = P_1 + P_2 + P_3\\ \\ (\\text{4 przewody})', 'P = P_1 + P_2\\ \\ (\\text{Aron, 3 przewody})', 'P_{1,2} = U I\\cos(30^\\circ \\mp \\varphi)'],
    note: 'Na zdjęciach jest tylko wzmianka przy licznikach (3 organy napędowe w sieci 4-przewodowej, 2 w 3-przewodowej „podobnie jak trzy lub dwa watomierze przy pomiarach mocy”). Reszta – wiedza z elektrotechniki (masz ją też w dziale egzaminu z elektrotechniki).',
  },
  {
    id: 'E3', t: 'E', zr: 'G1-5', src: 'wiedza',
    q: 'Pomiary mocy biernej w układach 3-fazowych.',
    pts: [
      'Idea: watomierz zasilony napięciem **przesuniętym o 90°** wskazuje $UI\\cos(90^\\circ - \\varphi) = UI\\sin\\varphi = Q$.',
      'W 3f takie napięcie daje się „za darmo”: prąd fazy L1 i **napięcie międzyfazowe $U_{23}$** są przesunięte o $90^\\circ - \\varphi$.',
      '**Symetryczny – jeden watomierz**: $Q = \\sqrt 3\\, P_W$ (cewka prądowa L1, napięciowa na $U_{23}$).',
      '**Trzy watomierze** (dowolne obciążenie prądów, napięcia symetryczne): $Q = \\frac{P_1 + P_2 + P_3}{\\sqrt 3}$, każdy na napięciu „pozostałych” faz.',
      '**Układ Arona przy symetrii**: $Q = \\sqrt 3\\,(P_1 - P_2)$; ponadto **waromierze** i **liczniki energii biernej**.',
    ],
    full:
      'Moc bierną mierzy się watomierzami, jeśli ich cewkę napięciową zasili się napięciem przesuniętym o 90° względem napięcia fazowego – watomierz wskazuje wtedy UI·cos(90° − φ) = UI·sin φ, czyli moc bierną. W układzie trójfazowym takie napięcie jest dostępne bez dodatkowych układów przesuwających: napięcie międzyfazowe U₂₃ jest prostopadłe do napięcia fazowego U₁, więc watomierz z cewką prądową w fazie L1 i cewką napięciową na U₂₃ wskazuje √3·U_f·I·sin φ. Przy obciążeniu symetrycznym wystarczy jeden taki watomierz, a moc bierna całego układu Q = √3·P_W. Przy obciążeniu niesymetrycznym (napięcia symetryczne) stosuje się trzy watomierze, każdy z cewką prądową w swojej fazie i cewką napięciową na napięciu międzyfazowym dwóch pozostałych faz; Q = (P₁ + P₂ + P₃)/√3. W układzie Arona przy symetrycznym obciążeniu moc bierną można też wyznaczyć z różnicy wskazań: Q = √3·(P₁ − P₂). Ta sama zasada działa w licznikach energii biernej – na wykładzie pokazano licznik czynny włączony z prądem L1 i napięciem U₂₃, który wskazuje UI·cos(90° − φ) = UI·sin φ = Q. Stosuje się też waromierze – watomierze z wbudowanym układem przesuwającym napięcie o 90°.',
    eqs: ['UI\\cos(90^\\circ-\\varphi) = UI\\sin\\varphi = Q', 'Q = \\sqrt3\\,P_W\\ \\ (\\text{sym.}),\\qquad Q = \\frac{P_1+P_2+P_3}{\\sqrt3}', 'Q = \\sqrt3\\,(P_1 - P_2)\\ \\ (\\text{Aron, sym.})'],
    note: 'Zasada z przesunięciem napięcia o 90° (prąd L1, napięcie U₂₃) jest na slajdzie o licznikach energii biernej; wzory dla 1 i 3 watomierzy oraz Arona to wiedza ogólna.',
  },
  {
    id: 'E4', t: 'E', src: 'slajdy',
    q: 'Licznik indukcyjny energii elektrycznej – budowa i zasada działania, stała licznika.',
    pts: [
      'Energia $E = W = U I t = P t$ [kWh]; licznik **mierzy moc i całkuje ją w czasie**.',
      'Budowa: elektromagnes **napięciowy (U)** i **prądowy (I)**, aluminiowa **tarcza**, **magnes trwały** (hamujący), **liczydło**.',
      'Strumienie przesunięte o ~90° → **moment napędowy** $M_n = k U I\\cos\\varphi = kP$.',
      '**Moment hamujący** (prądy wirowe w tarczy w polu magnesu trwałego) – prędkość tarczy ∝ mocy; **moment tarcia** kompensuje **moment kompensujący**.',
      '**Stała licznika** $C_n$ – liczba obrotów tarczy na 1 kWh: $E = n/C_n$, $C_n = \\frac{3{,}6\\cdot10^6\\,n}{P t}$ [obr/kWh].',
    ],
    full:
      'Energia elektryczna to energia przekazywana odbiornikowi przez prąd, równa iloczynowi napięcia, prądu i czasu: E = U·I·t = P·t, mierzona w kilowatogodzinach. Licznik mierzy moc i jednocześnie całkuje ją w czasie. Licznik indukcyjny ma elektromagnes napięciowy, elektromagnes prądowy, aluminiową tarczę na osi połączonej z liczydłem oraz magnes trwały. Strumienie obu elektromagnesów są przesunięte względem siebie o blisko 90°, dzięki czemu w tarczy indukują się prądy wirowe i powstaje moment napędowy proporcjonalny do mocy czynnej: M_n = k·U·I·cos φ = k·P. Moment hamujący wytwarza magnes trwały – jest on proporcjonalny do prędkości obrotowej tarczy, więc w stanie równowagi prędkość jest proporcjonalna do mocy, a liczba obrotów do energii. Trzeci, szkodliwy moment tarcia (łożyska, liczydło) kompensuje się momentem kompensującym, uzyskanym przez rozdzielenie strumienia napięciowego na dwie przesunięte składowe. Licznik charakteryzuje stała C_n, czyli liczba obrotów tarczy odpowiadająca 1 kWh; energia wskazana E = n/C_n, a przy badaniu licznika C = 3,6·10⁶·n/(P·t) obr/kWh, gdzie P mierzy się watomierzem.',
    eqs: ['M_n = k\\,U I\\cos\\varphi = k P', 'E = \\frac{n}{C_n},\\qquad C_n = \\frac{3{,}6\\cdot10^6\\,n}{P\\,t}\\ \\left[\\frac{\\text{obr}}{\\text{kWh}}\\right]'],
  },
  {
    id: 'E5', t: 'E', src: 'slajdy',
    q: 'Liczniki energii trójfazowe i specjalne (wielotaryfowe, energii biernej, maksymalne).',
    pts: [
      '**Trójfazowe indukcyjne**: **3 organy napędowe** w sieci 4-przewodowej, **2 organy** w 3-przewodowej niesymetrycznej (jak 3 lub 2 watomierze); w sieci WN pośrednio przez przekładniki.',
      '**Taryfy**: różne ceny w porach doby, opłaty za moc bierną (mały cos φ), za przekroczenie mocy.',
      '**Dwutaryfowe**: dzień (np. 6–22) i noc na osobnych liczydłach → wyrównanie obciążenia elektrowni.',
      '**Energii biernej**: ta sama zasada, napięcie przesunięte o 90° → $UI\\sin\\varphi$.',
      '**Maksymalne**: dodatkowo mierzą **średnią moc maksymalną** w określonym czasie (zwykle 15 min).',
    ],
    full:
      'Do pomiaru energii czynnej w obwodach trójfazowych stosuje się liczniki indukcyjne o trzech lub dwóch organach napędowych na wspólnej osi: w sieciach czteroprzewodowych – trzy organy, a w trójprzewodowych obciążonych niesymetrycznie – dwa, podobnie jak przy pomiarze mocy trzema lub dwoma watomierzami. W sieciach wysokiego napięcia liczniki włącza się pośrednio, przez przekładniki prądowe i napięciowe. Rozliczenia między dostawcą a odbiorcą prowadzi się według taryf, które przewidują różne ceny energii w różnych porach doby, dodatkowe opłaty za pobór mocy biernej (mały cos φ) czy za przekroczenie przyznanej mocy, dlatego buduje się liczniki specjalne. Liczniki dwu- i trójtaryfowe rejestrują energię pobraną w dzień (np. 6–22) na jednym liczydle, a w nocy na drugim, rozliczanym taniej – zachęca to odbiorców do przesuwania poboru na noc i wyrównuje obciążenie elektrowni. Liczniki energii biernej działają na tej samej zasadzie co czynnej, ale moment napędowy jest proporcjonalny do UI·sin φ dzięki przesunięciu napięcia o 90°. Liczniki maksymalne dodatkowo mierzą średnią moc maksymalną w określonym czasie, najczęściej 15 minut.',
  },
  {
    id: 'E6', t: 'E', src: 'slajdy',
    q: 'Elektroniczny licznik energii – zasada działania i funkcje.',
    pts: [
      'Dwie operacje: **mnożenie u·i** (wielkość zależna od mocy) i **całkowanie** w czasie (energia).',
      '**Przetwornik mocy**: **mnożnik szerokości impulsów** (multiwibrator RC ~5 kHz sterowany napięciem: $T_{a,b} = T/2 \\pm k_1 u$) + **modulator amplitudy** (amplituda ±$k_2 i$).',
      'Wartość średnia $U_p$ napięcia zmodulowanego ∝ **mocy**; dalej filtr DP → **przetwornik napięcie–częstotliwość** → **licznik impulsów** (każdy impuls = $W_0$).',
      'Badanie: oględziny, wstępne (prąd rozruchu ≤0,5% I_n, bieg jałowy), ostateczne (stała, dokładność przy 20%, 100% I_N, I_max).',
      'Funkcje: 4 strefy czasowe, moc maksymalna i profil mocy (15/30/60 min), zegar RTC, rejestracja zdarzeń (otwarcie pokrywy, pole magnetyczne, zanik napięcia).',
    ],
    full:
      'Elektroniczne liczniki energii mają to samo przeznaczenie co indukcyjne, ale zupełnie inną budowę i znacznie lepsze właściwości metrologiczne. Podczas pomiaru muszą wykonać dwie operacje: pomnożyć wartości napięcia i prądu, aby otrzymać wielkość zależną od mocy, oraz scałkować moc w czasie, aby otrzymać energię. Rolę mnożnika spełnia analogowy przetwornik mocy złożony z mnożnika szerokości impulsów i modulatora amplitudy. Mnożnikiem szerokości impulsów jest astabilny multiwibrator RC o częstotliwości wielokrotnie większej od sieciowej (np. 5 kHz), sterowany wartością chwilową napięcia: czas impulsu T_a = T/2 + k₁u, a przerwy T_b = T/2 − k₁u. Modulator amplitudy nadaje tym impulsom amplitudy dodatnie i ujemne proporcjonalne do wartości chwilowej prądu, więc wartość średnia napięcia zmodulowanego U_p jest proporcjonalna do mocy. Napięcie to po filtrze dolnoprzepustowym zamienia przetwornik napięcie–częstotliwość na impulsy, których częstotliwość jest miarą mocy, a ich liczba – zliczana przez licznik impulsów – miarą energii. Nowoczesne liczniki elektroniczne mierzą energię w kilku strefach czasowych, rejestrują moc maksymalną i profil mocy w cyklach 15, 30 lub 60 minut, mają zegar czasu rzeczywistego, rejestrują zdarzenia (otwarcie pokrywy, działanie silnym polem magnetycznym, zanik napięcia) i mogą być odczytywane głowicą optyczną.',
    eqs: ['T_a = \\frac T2 + k_1 u,\\quad T_b = \\frac T2 - k_1 u', '\\frac{T_a - T_b}{T_a + T_b} = \\frac{2k_1}{T}u = k_3 u'],
  },
  {
    id: 'E7', t: 'E', src: 'slajdy',
    q: 'Jak bada się (sprawdza) licznik energii elektrycznej?',
    pts: [
      'Układ: autotransformatory, watomierz, amperomierz, woltomierz, licznik; obwód prądowy zasilany osobno (np. 220/24 V).',
      '**Oględziny**: stan obudowy, zgodność połączeń, **plomby**.',
      '**Wstępne**: **prąd rozruchu** (≤ 0,5% I_n, cos φ = 1, co najmniej 2 impulsy); **bieg jałowy** (obwody prądowe otwarte, 110% U_n, czas ≥ 60 000/k min, najwyżej 1 impuls).',
      '**Ostateczne**: **stała licznika** (błąd ≤ 1,5% przy 10 A); **dokładność** przy $I = 20\\% I_N,\\ 100\\% I_N,\\ I_{max}$ (kl. 1: ±1%).',
      'Metoda mocy i czasu: $t_n = \\frac{3600\\cdot10^3}{C P}N$ porównane z czasem zmierzonym $t_p$; $C_p = \\frac{3600\\cdot10^3\\,n}{P t_p}$.',
    ],
    full:
      'Do badania licznika stosuje się układ, w którym obwód napięciowy i prądowy licznika są zasilane z osobnych autotransformatorów, a moc przepływającą przez licznik mierzy się watomierzem (dodatkowo amperomierzem i woltomierzem). Badanie zaczyna się od oględzin zewnętrznych: sprawdza się stan obudowy, zgodność połączeń elektrycznych i stan plomb zabezpieczających. W badaniach wstępnych sprawdza się prąd rozruchu – przy równomiernym obciążeniu i cos φ = 1 licznik musi ruszyć przy prądzie nie większym niż 0,5% prądu znamionowego i wyemitować co najmniej dwa impulsy – oraz bieg jałowy: przy otwartych obwodach prądowych i napięciu 110% znamionowego licznik w czasie co najmniej 60 000/k minut może wyemitować najwyżej jeden impuls. W badaniach ostatecznych sprawdza się przekładnię (stałą) licznika i dokładność wskazań przy obciążeniach 20% I_N, 100% I_N i I_max – dla licznika klasy 1 błąd w tych punktach nie powinien przekroczyć ±1%. Dokładność sprawdza się metodą pomiaru mocy i czasu: oblicza się czas t_n trwania N impulsów przy znanej stałej i mocy i porównuje go z czasem t_p zmierzonym przy stałym obciążeniu; stąd wyznacza się poprawną stałą C_p i błąd względny licznika.',
    eqs: ['C_p = \\frac{n}{E_p} = \\frac{3600\\cdot10^3\\,n}{P\\,t_p}', 't_n = \\frac{3600\\cdot10^3}{C\\,P}\\,N'],
  },

  // =========================================================================
  // F. MOSTKI
  // =========================================================================
  {
    id: 'F1', t: 'F', src: 'slajdy',
    q: 'Mostek Wheatstone’a – budowa, warunek równowagi, zastosowanie.',
    pts: [
      'Mostek **czteroramienny** („pojedynczy”) do pomiaru rezystancji **$R_x \\ge 1\\ \\Omega$** przez porównanie z dokładnymi rezystorami.',
      'Przekątna **AB** – źródło zasilania U ($R_w$); przekątna **CD** – **galwanometr** (wskaźnik równowagi).',
      'Ramiona: $R_1 = R_x$, $R_2 = R_p$ (porównawczy), $R_3, R_4$ – **ilorazowe, nastawne**.',
      '**Równowaga** ($I_g = 0$): $R_x R_4 = R_p R_3$ → $R_x = R_p\\frac{R_3}{R_4}$.',
      '**Techniczne** (~1%, 0,1 Ω–100 kΩ, bateria 4,5 V) i **laboratoryjne** (<0,1%, 20°C, rezystory z manganinu 0,05–0,01%); **niezrównoważone** – tensometria, temperatura.',
    ],
    full:
      'Mostek Wheatstone’a to czteroramienny mostek („pojedynczy”) służący do pomiaru rezystancji większych od ok. 1 Ω przez porównanie jej z rezystancjami dokładnych rezystorów tworzących pozostałe ramiona. W jedną przekątną (AB) włącza się źródło zasilania o napięciu U, a w drugą (CD) galwanometr magnetoelektryczny jako wskaźnik równowagi. Ramiona tworzą: rezystor mierzony R_x, rezystor porównawczy (wzorcowy) R_p oraz nastawne rezystory ilorazowe R₃ i R₄. Regulując rezystory, doprowadza się do stanu równowagi, w którym prąd galwanometru I_g = 0; wtedy R_x·R₄ = R_p·R₃, czyli R_x = R_p·R₃/R₄ – wynik nie zależy od napięcia zasilania. Mostki pracujące w stanie równowagi nazywa się zrównoważonymi, a niezrównoważone (mierzy się prąd przekątnej) stosuje się do pomiaru wielkości nieelektrycznych, np. temperatury i odkształceń. W praktyce rozróżnia się mostki techniczne – proste, lekkie, przenośne, z wbudowanym galwanometrem i baterią 4,5 V, klasy ok. 1%, mierzące od 0,1 Ω do 100 kΩ (dziś wypierane przez multimetry) – oraz laboratoryjne, klasy poniżej 0,1%, z rezystorami z manganinu wykonanymi z dokładnością 0,05–0,01%, wymagające warunków laboratoryjnych (ok. 20°C, wilgotność do 80%, brak wstrząsów).',
    eqs: ['R_x R_4 = R_p R_3 \\;\\Rightarrow\\; R_x = R_p\\frac{R_3}{R_4}'],
  },
  {
    id: 'F2', t: 'F', src: 'slajdy',
    q: 'Mostek Thomsona – kiedy i dlaczego się go stosuje?',
    pts: [
      'Do **małych rezystancji $R_x < 1\\ \\Omega$** – Wheatstone daje duże błędy.',
      'Błędy od **rezystancji przewodów łączeniowych** (dziesiątki mΩ) i **styków** (mΩ).',
      'Mostek **podwójny, sześcioramienny**: dodatkowe rezystory $R_3^\\prime, R_4^\\prime$ sprzężone mechanicznie z $R_3, R_4$.',
      '$R_x$ i $R_p$ mają **zaciski prądowe (masywne) i napięciowe**.',
      'Równowaga: $\\frac{R_x}{R_p} = \\frac{R_3}{R_4}$ i $\\frac{R_3^\\prime}{R_4^\\prime} = \\frac{R_3}{R_4}$ → $R_x = R_p\\frac{R_3}{R_4}$.',
    ],
    full:
      'Przy pomiarze rezystancji mniejszych od 1 Ω mostek Wheatstone’a daje duże błędy, ponieważ do mierzonej rezystancji dodają się rezystancje przewodów łączeniowych (rzędu dziesiątek mΩ) i styków (rzędu mΩ). Błędy te eliminuje mostek Thomsona, zwany podwójnym – układ sześcioramienny. Rezystancję mierzoną R_x i porównawczą R_p o zbliżonej wartości dołącza się z zewnątrz, przy czym mają one osobne zaciski prądowe (masywne) i napięciowe (o małym przekroju); między zaciskami prądowymi jest mała rezystancja r. Mostek ma dwie pary rezystorów ilorazowych: R₃, R₄ oraz R₃′, R₄′, które są sprzężone mechanicznie tak, by zawsze R₃′ = R₃ i R₄′ = R₄. Po doprowadzeniu do równowagi (zerowe wychylenie galwanometru) spełnione są warunki R_x/R_p = R₃/R₄ i R₃′/R₄′ = R₃/R₄, więc R_x = R_p·R₃/R₄, a wpływ rezystancji r i przewodów praktycznie znika.',
    eqs: ['R_x = R_p\\frac{R_3}{R_4} = R_p\\frac{R_3^\\prime}{R_4^\\prime}'],
  },
  {
    id: 'F3', t: 'F', src: 'slajdy',
    q: 'Modyfikacje mostka Wheatstone’a: mostek Kirchhoffa, układ Mance’a, układ Kelvina.',
    pts: [
      '**Kirchhoff**: $R_3, R_4$ zastąpione **drutem ślizgowym** (manganin, nikrotal, 0,5–1 m); równowaga suwakiem: $R_x = R_p\\frac{l_3}{l_4}$; dokładność ~2%; przetworniki rezystancyjne (przesunięcie).',
      '**Mance**: pomiar **rezystancji wewnętrznej ogniwa** E (ogniwo w ramieniu); $R_w = \\frac{R_3}{R_4}R_p$.',
      '**Kelvin**: pomiar **rezystancji wewnętrznej galwanometru** G (galwanometr w ramieniu, w przekątnej wyłącznik W); reguluje się aż wychylenie jest **jednakowe przy zwarciu i rozwarciu W**: $R_g = \\frac{R_3}{R_4}R_p$.',
      'Inne: mostki **procentowe** (kontrola rezystorów), **tensometryczne**, **termometry mostkowe**.',
    ],
    full:
      'Mostek Kirchhoffa to modyfikacja mostka Wheatstone’a, w której rezystory ilorazowe R₃ i R₄ zastąpiono drutem ślizgowym ze stopu oporowego (manganinu lub nikrothalu) o długości ok. 0,5 m (czasem 1 m). Przy stałej R_p równowagę uzyskuje się, przesuwając suwak po drucie; wtedy R_x = R_p·l₃/l₄. Dokładność mieści się w granicach 2%, a układ stosuje się często w pomiarach wielkości nieelektrycznych z przetwornikiem rezystancyjnym, np. przesunięcia liniowego lub kątowego. Układ Mance’a służy do pomiaru rezystancji wewnętrznej ogniwa galwanicznego – ogniwo umieszcza się w jednym z ramion mostka, a wynik R_w = R₃/R₄·R_p. Układ Kelvina służy do pomiaru rezystancji wewnętrznej galwanometru magnetoelektrycznego, który sam stanowi jedno ramię; rezystory reguluje się tak, aby galwanometr wychylał się identycznie przy zwarciu i rozwarciu wyłącznika w przekątnej, i wtedy R_g = R₃/R₄·R_p. Oprócz tego stosuje się mostki procentowe do kontroli seryjnie produkowanych rezystorów, mostki tensometryczne do pomiaru naprężeń oraz mostkowe termometry elektryczne.',
    eqs: ['R_x = R_p\\frac{l_3}{l_4}', 'R_w = \\frac{R_3}{R_4}R_p,\\qquad R_g = \\frac{R_3}{R_4}R_p'],
  },
  {
    id: 'F4', t: 'F', src: 'slajdy',
    q: 'Mostki prądu zmiennego – Maxwella, Maxwella-Wiena i Wiena.',
    pts: [
      'Do pomiaru **L, C, R, tgδ**; zasilane napięciem sinusoidalnym; wskaźnik zera: **galwanometr wibracyjny**, słuchawka, **elektroniczne wskaźniki zera**.',
      '**Maxwell** – indukcyjność **bez rdzenia**, porównanie z $L_w$: $L_x = \\frac{R_3}{R_4}L_w$, $R_x = \\frac{R_3}{R_4}R_w$, $\\frac{L_x}{R_x} = \\frac{L_w}{R_w}$ (równe stałe czasowe).',
      '**Maxwell-Wien** – L przez porównanie z **pojemnością** $C_4$: $L_x = R_w R_3 C_4$, $R_x = \\frac{R_3}{R_4}R_w$; do ~10 H, 0,1–0,2%.',
      '**Wien** – **pojemność i kąt stratności** kondensatora: $C_x = \\frac{R_4}{R_3}C_w$, $R_x = \\frac{R_3}{R_4}(R_{wc} + R_2)$.',
      'Dwa warunki równowagi (moduł i faza); inne: **Schering**, rezonansowe, transformatorowe, **mostki RLC cyfrowe**.',
    ],
    full:
      'Pomiary parametrów elementów biernych – cewek i kondensatorów – oraz obwodów z indukcyjnością i pojemnością wykonuje się mostkami prądu przemiennego. Są to zwykle układy czteroramienne zasilane napięciem sinusoidalnym, a wskaźnikiem równowagi jest galwanometr wibracyjny (przy częstotliwości sieciowej), słuchawka (częstotliwości akustyczne) lub elektroniczny wskaźnik zera. Ponieważ impedancje są zespolone, równowaga wymaga spełnienia dwóch warunków, dlatego reguluje się dwa elementy. Mostek Maxwella służy do pomiaru indukcyjności obwodów liniowych (bez rdzenia): indukcyjność mierzoną L_x porównuje się z wzorcową L_w, a w równowadze L_x = R₃/R₄·L_w i R_x = R₃/R₄·R_w, co daje równość stałych czasowych L_x/R_x = L_w/R_w. W mostku Maxwella-Wiena wzorcem jest pojemność C₄ równoległa do R₄: L_x = R_w·R₃·C₄, R_x = R₃/R₄·R_w – oba mostki mierzą indukcyjności do ok. 10 H z niepewnością 0,1–0,2%. Mostek Wiena służy do pomiaru pojemności i kąta stratności kondensatorów: C_x = R₄/R₃·C_w, R_x = R₃/R₄·(R_wc + R₂), gdzie rezystancje reprezentują straty kondensatorów. Stosuje się też mostek Scheringa, mostki rezonansowe i transformatorowe, a obecnie przede wszystkim cyfrowe mostki RLC mierzące R, L, C, tgδ i dobroć Q.',
    eqs: ['L_x = \\frac{R_3}{R_4}L_w,\\quad R_x = \\frac{R_3}{R_4}R_w', 'L_x = R_w R_3 C_4', 'C_x = \\frac{R_4}{R_3}C_w,\\quad R_x = \\frac{R_3}{R_4}(R_{wc}+R_2)'],
  },
  {
    id: 'F5', t: 'F', src: 'slajdy',
    q: 'Źródła błędów w mostkach prądu stałego i zmiennego.',
    pts: [
      '**DC**: niedokładność rezystorów mostka; niedostateczna **czułość**; **rezystancja przewodów i zestyków** przełączników; czynniki zewnętrzne zmieniające rezystory (temperatura); **siły termoelektryczne**; **upływność izolacji**.',
      '**AC** (dokładność zwykle **mniejsza** niż DC): niedokładność elementów i **zmiany ich wartości z częstotliwością**; niedostateczna czułość.',
      'AC – czynniki dodatkowe: sprzężenia **rezystancyjne** (upływność izolacji), **indukcyjne** (pola elektromagnetyczne), **pojemnościowe** (pojemności pasożytnicze).',
    ],
    full:
      'W mostkach prądu stałego, których głównymi przedstawicielami są mostki Wheatstone’a i Thomsona, podstawowymi źródłami błędów są: niedokładność wykonania rezystorów mostka, niedostateczna czułość układu (nie da się dokładnie stwierdzić zerowego wychylenia), rezystancja przewodów łączących i zestyków w przełącznikach, wpływ czynników zewnętrznych – głównie temperatury – na wartości rezystorów, siły termoelektryczne powstające na złączach różnych metali oraz upływność izolacji. Dokładność mostków prądu przemiennego jest na ogół mniejsza. Wpływają na nią niedokładność elementów składowych i zmiany ich wartości z częstotliwością, niedostateczna czułość, a także czynniki dodatkowe: sprzężenia rezystancyjne (upływność izolacji), sprzężenia indukcyjne powstałe wskutek oddziaływania pól elektromagnetycznych oraz sprzężenia pojemnościowe wynikające z pojemności pasożytniczych między elementami mostka.',
  },

  // =========================================================================
  // G. WIELKOŚCI NIEELEKTRYCZNE
  // =========================================================================
  {
    id: 'G1', t: 'G', zr: 'G2-6', src: 'wiedza',
    q: 'Opisać metody pomiaru temperatury za pomocą przetworników metalowych.',
    pts: [
      '**Termorezystory metalowe**: rezystancja rośnie z temperaturą $R_t = R_0(1 + \\alpha t)$; **Pt100** (platyna, 100 Ω w 0°C, $\\alpha \\approx 0{,}00385\\ 1/K$, ok. −200…+850°C), Ni100, Cu.',
      'Pomiar rezystancji: **mostek Wheatstone’a niezrównoważony** (termometr mostkowy) lub **źródło prądowe + woltomierz**; mały prąd (~1 mA) – unikanie **samonagrzewania**.',
      'Podłączenie **2-, 3- lub 4-przewodowe** – kompensacja rezystancji przewodów.',
      '**Termoelementy (termopary)** – dwa różne metale, **zjawisko Seebecka**: $E = k(T_1 - T_0)$; spoina pomiarowa i **spoina odniesienia** (kompensacja); typy K (NiCr–Ni), J (Fe–CuNi), S (PtRh–Pt); do ok. 1600°C.',
      'Ten sam efekt w przepływomierzach **termoanemometrycznych** – włókno metalowe w mostku (CCA/CTA).',
    ],
    full:
      'Do pomiaru temperatury wykorzystuje się dwa rodzaje przetworników metalowych: termorezystory i termoelementy. Termorezystor metalowy wykorzystuje wzrost rezystancji metalu z temperaturą, w przybliżeniu liniowy: R_t = R₀(1 + αt). Najczęściej stosuje się czujniki platynowe Pt100 (100 Ω w 0°C, α ≈ 0,00385 1/K, zakres ok. −200…+850°C), a także niklowe i miedziane; są one dokładne, stabilne i powtarzalne. Rezystancję czujnika mierzy się w niezrównoważonym mostku Wheatstone’a – wychylenie miernika w przekątnej zależy od temperatury i można je wyskalować w °C (termometr mostkowy) – albo metodą techniczną, zasilając czujnik ze źródła prądowego i mierząc spadek napięcia. Prąd pomiarowy musi być mały (rzędu 1 mA), żeby czujnik nie nagrzewał się sam, a wpływ rezystancji przewodów eliminuje się połączeniem trój- lub czteroprzewodowym. Termoelement (termopara) składa się z dwóch różnych metali połączonych spoiną pomiarową; dzięki zjawisku Seebecka na wolnych końcach powstaje siła termoelektryczna proporcjonalna do różnicy temperatur spoiny pomiarowej i spoiny odniesienia, E = k(T₁ − T₀). Temperaturę spoiny odniesienia trzeba utrzymać stałą lub skompensować; popularne typy to K (NiCr–NiAl), J (Fe–CuNi) i S (PtRh–Pt), a zakres sięga ok. 1600°C. Ta sama zasada termorezystancyjna działa w termoanemometrach, gdzie cienkie włókno metalowe w mostku jest chłodzone przez przepływający gaz.',
    eqs: ['R_t = R_0(1 + \\alpha t)', 'E = k\\,(T_1 - T_0)'],
    note: 'Na zdjęciach z wykładu temperatury nie ma (są tylko „mostkowe termometry elektryczne” i termorezystancyjne włókno termoanemometru). Odpowiedź z ogólnej wiedzy – jeśli wykład o temperaturze dopiero będzie, warto ją uzupełnić.',
  },
  {
    id: 'G2', t: 'G', src: 'slajdy',
    q: 'Rodzaje przepływów i liczba Reynoldsa. Omów przepływomierze manometryczne (zwężkowe, z krzywizną, spiętrzające).',
    pts: [
      'Przepływ – przemieszczanie się **płynów** (cieczy, gazów, par) w rurociągach, kanałach, dyszach.',
      '$Re = \\frac{W L}{\\upsilon}$ (W – prędkość, L – wymiar charakterystyczny, υ – lepkość kinematyczna).',
      '**Laminarny** $Re \\le 2320$ ($w_{\\text{śr}} = 0{,}5\\,w_{max}$); **burzliwy** $Re > 3000$ ($w_{\\text{śr}} \\approx 0{,}8\\div0{,}85\\,w_{max}$) – różny **profil prędkości**.',
      '**Zwężkowe**: **kryza** lub **dysza Venturiego** + manometr różnicowy; spadek ciśnienia na przewężeniu.',
      '**Z krzywizną** – „kolano”: różnica ciśnień na łuku zewnętrznym i wewnętrznym (siła odśrodkowa); **spiętrzające** – **rurka Pitota-Prandtla** (otwór czołowy – spiętrzenie ciśnienia).',
    ],
    full:
      'Przepływ to postępujące w czasie przemieszczanie się płynów (cieczy i gazów) lub par w rurociągach, kanałach, dyszach i przewężeniach. Charakter przepływu określa liczba Reynoldsa Re = W·L/υ, gdzie W to prędkość przepływu, L – charakterystyczny wymiar geometryczny, a υ – lepkość kinematyczna. Przepływ, w którym kierunek i prędkość cząstek w danym miejscu są stałe w czasie, nazywa się uwarstwionym (laminarnym) i występuje dla Re ≤ 2320; prędkość średnia wynosi wtedy połowę maksymalnej. Gdy cząstki nie poruszają się równolegle, lecz kłębią w różnych kierunkach, przepływ jest burzliwy (turbulentny, Re > 3000), a profil prędkości jest bardziej płaski (w_śr ≈ 0,8–0,85 w_max). Przepływomierze manometryczne wykorzystują zależność spadku ciśnienia od strumienia przepływu. W przepływomierzach zwężkowych elementem spiętrzającym jest przewężenie rurociągu – kryza pomiarowa lub dysza Venturiego – połączone przewodami impulsowymi z manometrem różnicowym; są to najczęściej stosowane przepływomierze (klasa 1–2,5). W przepływomierzach z krzywizną organem pomiarowym jest zakrzywiony odcinek rurociągu („kolano”), a różnica ciśnień między łukiem zewnętrznym i wewnętrznym wynika z siły odśrodkowej. W przepływomierzach spiętrzających stosuje się rurkę Pitota-Prandtla ustawioną wlotem przeciwnie do przepływu – w otworze czołowym następuje spiętrzenie i wzrost ciśnienia, a różnica ciśnień dynamicznego i statycznego zależy od prędkości.',
    eqs: ['Re = \\frac{W\\,L}{\\upsilon}'],
  },
  {
    id: 'G3', t: 'G', src: 'slajdy',
    q: 'Przepływomierze grawimetryczne, dynamometryczne, turbinowe i termoanemometryczne.',
    pts: [
      '**Grawimetryczne**: napór płynu na element mechaniczny równoważony **siłą ciężkości** – **rotametry**, anemometry klapowe.',
      '**Dynamometryczne**: napór równoważony siłą **sprężyny** – mierzy się siłę zależną od strumienia.',
      '**Turbinowe**: prędkość obrotowa wirnika ∝ strumieniowi objętości; **skrzydełkowe** – wodomierze, dystrybutory paliwa.',
      '**Termoanemometryczne**: chłodzenie sensora zmienia jego rezystancję; **kalorymetryczne** (różnica temperatur przed i za grzejnikiem), **termoanemometryczne** (rezystancja włókna 1–100 µm), **falowe** (czas przelotu znacznika: $W_G = \\Delta l/\\Delta t$).',
      'Termoanemometr w **niezrównoważonym mostku Wheatstone’a**: **CCA** (stałoprądowy, mierzy $R = f(w)$) i **CTA** (stałotemperaturowy, mierzy prąd $I = f(w)$); charakterystyki nieliniowe.',
    ],
    full:
      'Przepływomierze grawimetryczne mają w strudze płynu element mechaniczny, na który płyn wywiera napór; element przyjmuje takie położenie, w którym napór równoważy jego ciężar – najpopularniejsze są rotametry i anemometry klapowe. W anemometrach dynamometrycznych napór równoważy siła sprężyny, więc wielkością mierzoną jest siła zależna od strumienia przepływu. Przepływomierze turbinowe wykorzystują proporcjonalność prędkości obrotowej wirnika do objętościowego natężenia przepływu; przy małych przepływach stosuje się przepływomierze skrzydełkowe (oś wirnika prostopadła do przepływu), np. wodomierze domowe i dystrybutory paliwa. Przepływomierze termoanemometryczne wykorzystują zmianę rezystancji sensora pod wpływem zmian temperatury wywołanych opływającym go strumieniem płynu: w kalorymetrycznych mierzy się różnicę temperatur po obu stronach grzejnika na rurociągu, w termoanemometrycznych – zmianę rezystancji cienkiego metalowego włókna (1–100 µm, długość 0,2–20 mm), a w falowych – czas przelotu znaczników termicznych na znanym odcinku, W_G = Δl/Δt. Włókno termoanemometru stanowi gałąź niezrównoważonego mostka Wheatstone’a pracującego w układzie stałoprądowym CCA (I = const, mierzy się rezystancję R = f(w)) lub stałotemperaturowym CTA (rezystancja i temperatura stałe, mierzy się prąd nagrzewania I = f(w), który rośnie z prędkością); obie charakterystyki są nieliniowe.',
    eqs: ['W_G = \\frac{\\Delta l}{\\Delta t}'],
  },
]

const num = (id) => parseInt(id.slice(1), 10)
export const QUESTIONS = [...BASE, ...EXTRA].map((q) => ({ ...q, short: SHORT[q.id] })).sort((a, b) => a.t.localeCompare(b.t) || num(a.id) - num(b.id))

export const qById = (id) => QUESTIONS.find((q) => q.id === id)
export const qByZr = (zr) => QUESTIONS.find((q) => q.zr === zr)
