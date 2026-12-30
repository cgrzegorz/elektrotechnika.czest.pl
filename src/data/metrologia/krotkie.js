// Metrologia – krótkie odpowiedzi „na egzamin”, pełnymi zdaniami, gotowe do napisania na kartce.
// Klucz = id pytania z pytania.js / pytania_extra.js. Składnia tekstu jak tam ($LaTeX$, **pogrubienie**).
//   p   – tekst ciągły (przy pytaniach o rodzaje/metody: zdanie wstępu),
//   li  – lista, tylko tam, gdzie odpowiedź jest wyliczeniem (klasyfikacje, metody),
//   end – zdanie po liście,
//   eqs – wzory w osobnych liniach (LaTeX).

export const SHORT = {
  // ---------------------------------------------------------------- A
  A1: {
    p: '**Metrologia** to nauka o pomiarach: jednostkach miar, wzorcach, metodach pomiarowych i ocenie dokładności. Od pomiarów zależy **jakość produktów** w przemyśle i uczciwość rozliczeń w handlu. Są one podstawą **diagnostyki medycznej**, bezpieczeństwa i **ochrony środowiska**, a w nauce pozwalają **weryfikować prawa fizyki**. Aby wyniki z różnych miejsc dało się porównać, pomiary muszą być **wiarygodne, dokładne i jednolite** w kraju i na świecie, co zapewnia układ SI.',
  },
  A2: {
    p: '**Obserwacja** to odbieranie sygnałów ze źródła zjawiska; jej wynik jest subiektywny, niejednoznaczny i jakościowy. **Pomiar** to obserwacja uzupełniona o **pamięć wzorca i porównanie**, dlatego jego wynikiem jest liczba. W procesie pomiarowym źródło wytwarza wielkość, układ przejmuje jej sygnał A i **porównuje go z zapamiętanym wzorcem B**. Wynik C zostaje zapamiętany i przekazany odbiorcy.',
    eqs: ['\\frac{A}{B} = C'],
  },
  A3: {
    li: [
      '**Wielkość** to cecha zjawiska lub ciała, którą można określić jakościowo i ilościowo.',
      '**Wielkość mierzona** to wielkość, którą poddajemy pomiarowi.',
      '**Jednostka miary** to umownie przyjęta wartość wielkości, służąca do porównań.',
      '**Wartość wielkości** mówi, ile razy jest ona większa od jednostki.',
      '**Wzorzec** to fizyczna realizacja jednostki miary.',
    ],
    end: 'Dobry wzorzec jest **niezmienny w czasie, łatwy do odtworzenia i stosowania** oraz dostatecznie **dokładny**.',
    eqs: ['X = \\{X\\}\\cdot[X]'],
  },
  A4: {
    p: 'SI to międzynarodowy układ jednostek przyjęty w **1960 r.** Ma **7 jednostek podstawowych**: metr (długość), kilogram (masa), sekunda (czas), amper (prąd), kelwin (temperatura), kandela (światłość) i mol (liczność materii). Jednostki uzupełniające to radian i steradian. Jednostki **pochodne** są iloczynami potęg podstawowych ze współczynnikiem 1, dlatego układ nazywamy **spójnym**. Krotności tworzy się **przedrostkami**, np. kilo ($10^3$), mega ($10^6$), mili ($10^{-3}$), mikro ($10^{-6}$).',
    eqs: ['\\mathrm{N = kg\\cdot m/s^2,\\quad J = N\\cdot m,\\quad W = J/s,\\quad V = W/A}'],
  },
  A5: {
    p: 'Koncepcja polega na **ograniczeniu liczby wzorców** dzięki prawom fizyki, które wiążą wielkości ze sobą. Wybiera się kilka **wzajemnie niezależnych wielkości podstawowych** (A, B, C…), a wszystkie pozostałe, czyli pochodne, wyraża się przez nie. Układ jest **spójny**, gdy współczynnik $k_s = 1$. Przykładem jest układ SI.',
    eqs: ['X = k_s\\,A^a B^b C^c\\dots'],
  },
  A6: {
    p: 'Proces pomiarowy ma trzy zadania:',
    li: [
      '**wyznaczenie wartości** znanej wielkości, np. w handlu i technice,',
      '**śledzenie zmian** wartości, np. w automatyce i sterowaniu,',
      '**identyfikacja** wielkości i zjawisk, czyli poznanie naukowe.',
    ],
    end: 'Dobry pomiar jest **wiarygodny, dokładny i jednolity** w skali krajowej i międzynarodowej, dzięki czemu wyniki można porównywać.',
  },
  A7: {
    li: [
      '**Metr** to droga światła w próżni w czasie 1/299 792 458 s.',
      '**Kilogram** to masa wzorca platynowo-irydowego z Sèvres.',
      '**Sekunda** to 9 192 631 770 okresów promieniowania atomu cezu 133.',
      '**Amper** to prąd, który w dwóch równoległych, nieskończenie długich przewodach odległych o 1 m w próżni wywołuje siłę $2\\cdot10^{-7}$ N na każdy metr.',
      '**Kelwin** to 1/273,16 temperatury punktu potrójnego wody.',
      '**Kandela** to światłość źródła o częstotliwości $540\\cdot10^{12}$ Hz i natężeniu 1/683 W/sr.',
      '**Mol** to tyle cząstek, ile jest atomów w 0,012 kg węgla 12.',
    ],
    end: 'Są to definicje z wykładu; od 2019 r. kilogram, amper, kelwin i mol określa się przez stałe fizyczne.',
  },
  A8: {
    li: [
      '**Jednostki pochodne** są iloczynami potęg jednostek podstawowych, np. niuton, dżul, wat i wolt.',
      '**Przedrostki** oznaczają krotności: kilo $10^3$, mega $10^6$, giga $10^9$, mili $10^{-3}$, mikro $10^{-6}$, nano $10^{-9}$, piko $10^{-12}$.',
      '**Spoza SI** używa się jeszcze kalorii (4,19 J) i konia mechanicznego (75 kGm/s).',
      '**Jednostki anglosaskie** to np. cal (0,0254 m), stopa (0,3048 m), funt (0,4536 kg) i mila (1609 m).',
    ],
    eqs: ['\\mathrm{N = kg\\cdot m/s^2,\\quad J = N\\cdot m,\\quad W = J/s,\\quad V = W/A}', '{}^\\circ\\mathrm{F} = \\tfrac95\\,{}^\\circ\\mathrm{C} + 32'],
  },

  // ---------------------------------------------------------------- B
  B1: {
    p: 'Ze względu na zapis błąd może być **bezwzględny** (w jednostkach wielkości mierzonej) lub **względny** (w procentach). Ze względu na charakter błędy dzielimy na:',
    li: [
      '**Systematyczne** – przy powtarzaniu pomiaru są stałe. Wynikają np. z przesuniętego zera lub błędu wzorca; usuwa się je **poprawką**.',
      '**Przypadkowe** – zmieniają się z pomiaru na pomiar pod wpływem wielu drobnych czynników. Szacuje się je **statystycznie**.',
      '**Grube** – są pomyłkami z nieuwagi, np. odczytem ze złej skali. Taki wynik się **odrzuca**.',
    ],
    eqs: ['\\Delta X = X - X_r', '\\delta = \\frac{\\Delta X}{X}\\cdot100\\%'],
  },
  B2: {
    p: '**Błąd bezwzględny** to różnica między wynikiem a wartością rzeczywistą, wyrażona w jednostkach wielkości mierzonej. **Błąd względny** to jego stosunek do wyniku; podany w procentach lepiej pokazuje dokładność. **Błąd graniczny** $\\varepsilon_{xg}$ wyznacza przedział, w którym z dużym prawdopodobieństwem (poziomem ufności, np. 95%) leży wartość rzeczywista. Wynik zapisuje się razem z niepewnością zaokrągloną do 2 cyfr znaczących, np. **200 ± 1 V** albo **200 V ± 0,5%**.',
    eqs: ['\\Delta X = X - X_r', '\\delta = \\frac{\\Delta X}{X}\\cdot100\\%', 'X_r = X \\pm \\varepsilon_{xg}'],
  },
  B3: {
    p: 'Błędy przypadkowe powodują **rozrzut** wyników serii wokół wartości rzeczywistej. Aby go pokazać, zakres wyników dzieli się na równe przedziały i rysuje częstość wyników w każdym z nich, czyli **histogram**. Gdy liczba pomiarów rośnie, a przedziały maleją, histogram przechodzi w krzywą ciągłą, zwykle **rozkład Gaussa**. Jest to symetryczna krzywa dzwonowa o dwóch parametrach: wartości oczekiwanej $\\bar x$ i odchyleniu standardowym $\\sigma$. W przedziale $\\bar x \\pm \\sigma$ leży **68,2%** wyników, a najlepszym oszacowaniem $\\bar x$ jest **średnia arytmetyczna**.',
    eqs: ['p(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(x-\\bar x)^2}{2\\sigma^2}}'],
  },
  B4: {
    li: [
      '**Błędy systematyczne** mają stałą wartość i znak przy powtarzaniu pomiaru. Powodują je przesunięte zero, błąd wzorca, temperatura, pominięta rezystancja przewodów lub wpływ przyrządu na obwód. Usuwa się je przez kalibrację, dobór metody i dodanie **poprawki** $p$.',
      '**Błędy grube** to pomyłki z nieuwagi: zła skala, pominięty mnożnik, pomylona jednostka lub przecinek. Taki wynik wyraźnie odstaje od serii, więc się go **odrzuca**, a pomiar powtarza.',
    ],
    eqs: ['X_{popr} = X + p,\\qquad p = -\\Delta_s'],
  },

  // ---------------------------------------------------------------- C
  C1: {
    li: [
      '**Metoda bezpośrednia** polega na włączeniu amperomierza **szeregowo** w obwód. Powinien on mieć jak najmniejszą rezystancję. Prąd to wskazanie pomnożone przez stałą $C_I$, a błąd zależy od klasy, więc mierzy się blisko końca skali.',
      '**Metoda pośrednia** polega na pomiarze woltomierzem spadku napięcia na **rezystorze wzorcowym** $R_w$ włączonym w obwód i obliczeniu prądu z prawa Ohma. Błąd jest sumą błędów rezystora i pomiaru napięcia.',
    ],
    end: 'Duże prądy przemienne mierzy się przez **przekładnik prądowy**.',
    eqs: ['I_x = \\alpha_x C_I,\\quad C_I = \\frac{I_n}{\\alpha_{max}},\\quad \\Delta I = \\pm\\frac{kl}{100}I_n', 'I = \\frac{\\Delta U_w}{R_w},\\quad \\delta I = \\delta R_w + \\delta U'],
  },
  C2: {
    p: 'Zakres amperomierza rozszerza się następującymi sposobami:',
    li: [
      '**Bocznik** to rezystor włączony **równolegle** do amperomierza, który przejmuje większość prądu. Stała przyrządu rośnie wtedy $n$ razy.',
      '**Bocznik Ayrtona** to szereg rezystorów z odczepami, stosowany w amperomierzach wielozakresowych.',
      '**Przekładnik prądowy** stosuje się przy prądzie przemiennym; wnosi on błąd prądowy i kątowy.',
      'W amperomierzu **elektronicznym** przełącza się bocznik, a spadek napięcia na nim wzmacnia wzmacniacz.',
    ],
    eqs: ['R_b = \\frac{R_A}{n-1},\\quad n = \\frac{I_{we}}{I_A},\\quad C_r = n\\,C_A', 'I_1 = \\frac{z_2}{z_1}I_2'],
  },
  C3: {
    p: 'Przekładnik prądowy to **transformator**, którego uzwojenie pierwotne (P1, P2) włącza się szeregowo w obwód, a do wtórnego (S1, S2) dołącza amperomierz. Służy do **zmniejszania dużych prądów**, **izolowania** mierników od wysokiego napięcia i umieszczania ich w bezpiecznym miejscu. Pracuje w stanie **bliskim zwarcia**, a jego obwodu wtórnego nie wolno rozwierać. Ma dwa błędy: **prądowy** oraz **kątowy**, czyli przesunięcie fazy prądu wtórnego względem pierwotnego.',
    eqs: ['z_1I_1 \\approx z_2I_2,\\quad k_{In} = \\frac{I_{1n}}{I_{2n}}', '\\delta I = \\frac{k_{In}I_2 - I_1}{I_1}\\cdot100\\%'],
  },
  C4: {
    p: 'Przebieg okresowy opisują następujące parametry:',
    li: [
      '**Wartość chwilowa** to wartość prądu w danej chwili, $i = f(t)$.',
      '**Wartość średnia** to średnia z przebiegu; dla sinusoidy, liczona z półokresu, wynosi $0{,}637\\,I_m$.',
      '**Wartość skuteczna** to średnia kwadratowa; dla sinusoidy wynosi $I_m/\\sqrt2 \\approx 0{,}71\\,I_m$.',
      '**Współczynniki** kształtu $k_k$, odkształcenia $k_{od}$ i zniekształceń THD opisują kształt przebiegu.',
    ],
    end: 'Są one ważne, bo mierniki wyskalowane dla sinusoidy wskazują z błędem przy przebiegach odkształconych.',
    eqs: ['I_{\\text{śr}} = \\frac1T\\int_0^T i\\,dt,\\quad I = \\sqrt{\\frac1T\\int_0^T i^2\\,dt}', 'k_k = \\frac{I}{I_{\\text{śr}}},\\quad k_{od} = \\frac{I_1}{I},\\quad THD = \\frac{\\sqrt{I_2^2+I_3^2+\\dots}}{I_1}'],
  },
  C5: {
    p: 'Ustrój składa się z **magnesu trwałego** z nabiegunnikami, rdzenia i **cewki ruchomej** osadzonej na osi ze wskazówką i sprężynkami. Gdy przez cewkę płynie prąd, pole magnesu wytwarza moment napędowy proporcjonalny do prądu, a sprężynki dają moment zwrotny proporcjonalny do wychylenia. W równowadze wychylenie jest proporcjonalne do prądu, więc **skala jest liniowa**. Ustrój mierzy **prąd stały**, a przemienny tylko z prostownikiem. Jest dokładny, czuły i pobiera mało mocy.',
    eqs: ['M_n = k_1I,\\quad M_z = k_2\\alpha \\;\\Rightarrow\\; \\alpha = \\frac{k_1}{k_2}I'],
  },
  C6: {
    p: 'W amperomierzu elektronicznym prąd **zamienia się na napięcie**, które się wzmacnia i mierzy. W przyrządzie **prądu stałego** prąd płynie przez bocznik, a spadek napięcia na nim trafia przez wzmacniacz do miernika magnetoelektrycznego. W przyrządzie **prądu przemiennego** stosuje się przetwornik prąd–napięcie ze wzmacniaczem operacyjnym, a zakres ustala rezystor w sprzężeniu zwrotnym. Zakresy przełącza się **bocznikiem nastawnym**. Zaletą jest pomiar bardzo małych prądów i mały wpływ na obwód.',
    eqs: ['U_x = R_bI_x'],
  },
  C7: {
    p: '**Stała przyrządu** to prąd przypadający na jedną działkę. W mierniku **analogowym** błąd bezwzględny wynika z klasy i zakresu, więc jest stały na całej skali. Błąd względny rośnie więc, gdy mierzony prąd maleje: dla klasy 0,5 i zakresu 1 A wynosi 0,5% przy 1 A, ale 5% przy 0,1 A. Dlatego mierzy się **w końcowej części skali**. W mierniku **cyfrowym** do błędu klasy dochodzi **błąd dyskretyzacji** $\\Delta I_d$, czyli błąd ostatniej cyfry.',
    eqs: ['C_I = \\frac{I_n}{\\alpha_{max}},\\quad I_x = \\alpha_xC_I', '\\Delta I = \\pm\\frac{kl}{100}I_n,\\quad \\delta I = \\pm kl\\,\\frac{I_n}{I_x}\\ [\\%]', '\\delta I = kl_\\% + \\frac{\\Delta I_d}{I_x}\\cdot100\\%\\ \\text{(cyfrowy)}'],
  },

  // ---------------------------------------------------------------- D
  D1: {
    p: 'Woltomierz cyfrowy zamienia mierzone napięcie na **liczbę** i ją wyświetla. Napięcie przechodzi przez **układ wejściowy** (dzielnik, wybór zakresu) do **przetwornika A/C**, a wynik przez **dekoder** trafia na **wyświetlacz**; całością kieruje **układ sterujący**. Najczęściej stosuje się przetwornik z **podwójnym całkowaniem**: napięcie całkuje się przez stały czas, a potem mierzy czas rozładowania napięciem wzorcowym. Zalety to duża dokładność, brak błędu paralaksy, automatyczny wybór zakresu i współpraca z komputerem.',
    eqs: ['\\delta U = kl_\\% + \\frac{\\Delta U_d}{U_x}\\cdot100\\%'],
  },
  D2: {
    p: 'Mierzą napięcia od **1 µV do kilku kV** i służą też jako wskaźniki zera. Wyróżnia się woltomierze:',
    li: [
      '**Analogowe bezpośrednie** – składają się z dzielnika, wzmacniacza napięcia stałego i miernika magnetoelektrycznego.',
      '**Analogowe z przetwarzaniem** – zamieniają napięcie stałe na przemienne, wzmacniają je i prostują. Mają mały dryft zera, więc mierzą nawet w zakresie 0÷1 µV.',
      '**Elektrometryczne** – mają bardzo dużą rezystancję wejściową, $10^{12}$–$10^{15}\\ \\Omega$.',
      '**Cyfrowe** – składają się z układu wejściowego, przetwornika A/C, dekodera, wyświetlacza i układu sterującego. Są dokładne, nie mają błędu paralaksy i same dobierają zakres.',
    ],
  },
  D3: {
    p: 'Zakres woltomierza rozszerza się **rezystorem dodatkowym** $R_d$ włączonym **szeregowo**, na którym odkłada się nadmiar napięcia. Jeśli zakres ma wzrosnąć $m$ razy, rezystor musi mieć rezystancję $m-1$ razy większą od rezystancji woltomierza $R_V$, a stała przyrządu też rośnie $m$ razy. W woltomierzach **elektronicznych** zakres zmienia się **dzielnikiem napięcia** na wejściu. Napięcia przemienne powyżej 600 V mierzy się przez **przekładnik napięciowy**.',
    eqs: ['R_d = R_V(m-1)', 'C_{Vp} = m\\,C_{Vn}'],
  },
  D4: {
    p: 'Wzorcami napięcia są **ogniwo Westona**, źródła z **diodami Zenera** i najdokładniejsze **złącze Josephsona**. Źródło z diodą Zenera składa się z transformatora, prostownika, filtru i stopni stabilizacji złożonych z rezystora i diody. Napięcie na diodzie Zenera **prawie nie zależy od prądu**, więc wahania sieci nie zmieniają napięcia wyjściowego. Jakość opisuje **współczynnik stabilizacji** $S$, zwykle 0,005÷0,0005, a w układzie ze wzmacniaczem operacyjnym ok. $10^{-5}$.',
    eqs: ['S = \\frac{\\Delta U_{wy}}{\\Delta U_{we}}\\cdot\\frac{U_{we}}{U_{wy}}', 'U_{wy} = \\frac{R_2+R_3}{R_2}\\,U_z\\ \\text{(ze wzm. operacyjnym)}'],
  },
  D5: {
    p: 'Złącze Josephsona to **dwa nadprzewodniki** rozdzielone warstwą dielektryka o grubości 1–2 nm, pracujące w temperaturze **ciekłego helu**; płynie przez nie prąd tunelowy. Złącze spolaryzowane napięciem stałym w słabym polu magnetycznym przewodzi też prąd przemienny o **częstotliwości zależnej tylko od napięcia** i stałych fizycznych. Na charakterystyce prądowo-napięciowej widać wtedy **schodki**. Częstotliwość mierzy się bardzo dokładnie, więc jest to **bezwzględny wzorzec napięcia** o najwyższej dokładności.',
    eqs: ['f = \\frac{2e}{h}\\,U'],
  },
  D6: {
    li: [
      '**Woltomierze elektroniczne prostownikowe** mają przetwornik wartości **średniej** lub **skutecznej** (dla małych częstotliwości) albo **szczytowej** (szerokopasmowe). Zawierają prostownik bez wzmacniacza, ze wzmacniaczem napięcia stałego lub ze wzmacniaczem napięcia przemiennego. Skaluje się je w wartościach skutecznych sinusoidy, więc przy przebiegach **odkształconych wskazują z błędem**.',
      '**Woltomierze elektromagnetyczne** mają nieruchomą cewkę, której pole porusza rdzeń ferromagnetyczny. Działają przy prądzie stałym i przemiennym, mierzą napięcia 6–600 V i pobierają kilka watów. Wyższe napięcia mierzy się przez przekładnik.',
    ],
  },
  D7: {
    p: 'Kalibrator to **sterowane źródło wzorcowe**, oparte na diodzie Zenera, które daje dokładnie nastawione napięcie. Służy do **sprawdzania i wzorcowania woltomierzy**. Nastawioną wartość **przetwornik C/A** zamienia na napięcie, a **komparator** porównuje je z napięciem wyjściowym. Różnica steruje **regulatorem** i wzmacniaczem wyjściowym, aż oba napięcia się zrównają. Przykładowy kalibrator ma zakres 0÷1000 V w czterech podzakresach i błąd **±0,008%**.',
  },
  D8: {
    p: 'Wskazanie zależy od rodzaju **przetwornika**, który reaguje na wartość średnią, skuteczną lub szczytową, oraz od **kształtu przebiegu**. Skalę wykonuje się w wartościach skutecznych **sinusoidy**: miernik mnoży wartość średnią przez 1,11 albo szczytową przez $1/\\sqrt2$. Przebieg odkształcony ma inne współczynniki, więc wskazanie jest **błędne**. Prawdziwą wartość skuteczną mierzą przyrządy **True RMS** i **elektromagnetyczne**.',
    eqs: ['k_k = \\frac{U}{U_{\\text{śr}}} \\approx 1{,}11\\ \\text{(sinusoida)}'],
  },
  D9: {
    p: 'Woltomierz ma **nieruchomą cewkę**, a w niej dwa rdzenie ferromagnetyczne: nieruchomy i **ruchomy**, połączony ze wskazówką, oraz tłumik powietrzny. Prąd cewki magnesuje oba rdzenie jednakowo, więc się **odpychają**. Moment jest proporcjonalny do kwadratu prądu, dlatego przyrząd mierzy **wartość skuteczną** przy prądzie stałym i przemiennym, ale ma **skalę nieliniową**. Pobiera kilka watów, jest prosty i odporny na przeciążenia. Stosuje się go w tablicach rozdzielczych na 6–600 V, a wyżej z przekładnikiem.',
    eqs: ['M_n \\sim I^2'],
  },

  // ---------------------------------------------------------------- E
  E1: {
    p: 'Moc prądu stałego mierzy się dwiema metodami. **Metoda pośrednia (techniczna)** polega na pomiarze napięcia i prądu w jednym z dwóch układów:',
    li: [
      '**Układ poprawnie mierzonego napięcia** – woltomierz jest bezpośrednio na odbiorniku, a amperomierz mierzy też prąd woltomierza. Wynik jest za duży o $U^2/R_V$; układ stosuje się dla **małych** rezystancji.',
      '**Układ poprawnie mierzonego prądu** – amperomierz jest w szeregu z odbiornikiem, a woltomierz mierzy też spadek napięcia na amperomierzu. Wynik jest za duży o $I^2R_A$; układ stosuje się dla **dużych** rezystancji.',
    ],
    end: '**Metoda bezpośrednia** polega na użyciu **watomierza**, którego cewkę prądową włącza się szeregowo, a napięciową równolegle.',
    eqs: ['P = UI,\\quad \\delta P = \\delta U + \\delta I,\\quad R_{gr} = \\sqrt{R_AR_V}', 'P = C_W\\alpha,\\quad \\Delta P = \\pm\\frac{kl}{100}U_nI_n\\ \\text{(watomierz)}'],
  },
  E2: {
    p: 'Metoda zależy od liczby przewodów i symetrii obciążenia:',
    li: [
      '**Sieć 4-przewodowa, dowolne obciążenie** – stosuje się **trzy watomierze** włączone na napięcia fazowe i sumuje ich wskazania.',
      '**Obciążenie symetryczne** – wystarczy **jeden watomierz**, a wynik mnoży się przez 3. Bez przewodu N tworzy się sztuczny punkt zerowy.',
      '**Sieć 3-przewodowa, dowolne obciążenie** – stosuje się **układ Arona**, czyli dwa watomierze z prądami $I_1$ i $I_2$ oraz napięciami międzyfazowymi $U_{13}$ i $U_{23}$.',
    ],
    end: 'W układzie Arona przy symetrii i $\\varphi > 60^\\circ$ jedno wskazanie jest ujemne i trzeba je odjąć (U to napięcie międzyfazowe, I prąd przewodowy).',
    eqs: ['P = P_1+P_2+P_3', 'P = 3P_1', 'P = P_1+P_2,\\quad P_{1,2} = UI\\cos(30^\\circ\\mp\\varphi)\\ \\text{(Aron)}'],
  },
  E3: {
    p: 'Moc bierną mierzy się watomierzem, którego cewkę napięciową zasila napięcie **przesunięte o 90°**. W układzie trójfazowym takie napięcie jest gotowe, bo napięcie międzyfazowe $U_{23}$ jest prostopadłe do fazowego $U_1$. Stosuje się:',
    li: [
      '**jeden watomierz** z prądem $I_1$ i napięciem $U_{23}$ – przy obciążeniu symetrycznym,',
      '**trzy watomierze**, każdy na napięciu dwóch pozostałych faz – przy obciążeniu niesymetrycznym,',
      '**układ Arona** – przy obciążeniu symetrycznym, z różnicy wskazań.',
    ],
    eqs: ['UI\\cos(90^\\circ-\\varphi) = UI\\sin\\varphi = Q', 'Q = \\sqrt3\\,P_W\\ \\text{(jeden)}', 'Q = \\frac{P_1+P_2+P_3}{\\sqrt3}\\ \\text{(trzy)}', 'Q = \\sqrt3\\,(P_1-P_2)\\ \\text{(Aron)}'],
  },
  E4: {
    p: 'Licznik składa się z **elektromagnesu napięciowego i prądowego**, aluminiowej **tarczy**, **magnesu trwałego** i liczydła. Strumienie elektromagnesów, przesunięte o ok. 90°, indukują w tarczy prądy wirowe i dają **moment napędowy proporcjonalny do mocy czynnej**. Magnes trwały hamuje tarczę proporcjonalnie do jej prędkości. Dlatego **prędkość tarczy jest proporcjonalna do mocy, a liczba obrotów do energii**. **Stała licznika** $C_n$ to liczba obrotów przypadająca na 1 kWh.',
    eqs: ['M_n = kUI\\cos\\varphi = kP', 'E = \\frac{n}{C_n},\\quad C_n = \\frac{3{,}6\\cdot10^6\\,n}{P\\,t}'],
  },
  E5: {
    li: [
      '**Liczniki trójfazowe** mają trzy organy napędowe w sieci 4-przewodowej, a dwa w 3-przewodowej, podobnie jak przy pomiarze mocy trzema lub dwoma watomierzami. Przy wysokim napięciu włącza się je przez przekładniki.',
      '**Liczniki wielotaryfowe** zapisują energię dzienną i nocną na osobnych liczydłach. Tańsza noc pomaga wyrównać obciążenie elektrowni.',
      '**Liczniki energii biernej** mają napięcie przesunięte o 90°, więc moment napędowy zależy od $UI\\sin\\varphi$.',
      '**Liczniki maksymalne** mierzą dodatkowo największą średnią moc, zwykle z 15 minut.',
    ],
  },
  E6: {
    p: 'Licznik elektroniczny wykonuje dwie operacje: **mnoży napięcie przez prąd**, co daje moc, i **całkuje moc w czasie**, co daje energię. W przetworniku mocy szerokość impulsów zależy od napięcia, a ich amplituda od prądu, więc **wartość średnia jest proporcjonalna do mocy**. Po filtracji przetwornik **napięcie–częstotliwość** zamienia ją na impulsy, a **licznik impulsów** je zlicza; ich liczba odpowiada energii. Licznik obsługuje też strefy czasowe, zapisuje moc maksymalną i profil mocy oraz rejestruje zdarzenia, np. otwarcie pokrywy.',
  },
  E7: {
    p: 'Badanie licznika ma trzy etapy:',
    li: [
      '**Oględziny** – sprawdza się obudowę, połączenia i plomby.',
      '**Badania wstępne** – licznik musi ruszyć przy prądzie do $0{,}5\\%\\,I_n$, a na biegu jałowym (bez prądu, przy $110\\%\\,U_n$) może dać najwyżej jeden impuls.',
      '**Badania ostateczne** – sprawdza się stałą licznika i dokładność przy $20\\%\\,I_N$, $100\\%\\,I_N$ i $I_{max}$; dla klasy 1 błąd nie może przekroczyć ±1%.',
    ],
    end: 'Stosuje się **metodę mocy i czasu**: mierzy się moc watomierzem i czas $t_p$ trwania $n$ impulsów, a obliczoną stałą $C_p$ porównuje ze znamionową.',
    eqs: ['C_p = \\frac{3600\\cdot10^3\\,n}{P\\,t_p}'],
  },
  E8: {
    p: '**Energia elektryczna** to całka z mocy po czasie, a przy stałej mocy iloczyn mocy i czasu. Licznik musi więc mierzyć moc i całkować ją w czasie. Liczniki dzieli się:',
    li: [
      'według **rodzaju energii** – na liczniki energii czynnej, biernej i pozornej,',
      'według **zasady działania** – na indukcyjne, elektrodynamiczne i elektroniczne,',
      'według **sieci i funkcji** – na jedno- i trójfazowe, jedno- i wielotaryfowe oraz maksymalne.',
    ],
    eqs: ['E = \\int p\\,dt = UIt = Pt,\\quad 1\\,\\mathrm{kWh} = 3{,}6\\cdot10^6\\,\\mathrm{J}'],
  },
  E9: {
    p: 'Na tarczę działają cztery momenty:',
    li: [
      '**Moment napędowy** pochodzi od strumieni cewki napięciowej i prądowej i jest proporcjonalny do mocy czynnej.',
      '**Moment hamujący** pochodzi od prądów wirowych w polu magnesu trwałego i jest proporcjonalny do prędkości tarczy.',
      '**Moment tarcia** jest szkodliwy, bo zaniża wskazania przy małym obciążeniu.',
      '**Moment kompensujący** równoważy tarcie; zbyt duży powoduje bieg jałowy.',
    ],
    end: 'Z równowagi momentu napędowego i hamującego wynika, że **prędkość tarczy jest proporcjonalna do mocy**.',
    eqs: ['M_n = kUI\\cos\\varphi = kP,\\quad M_h = k_h\\omega'],
  },
  E10: {
    p: 'W **liczniku indukcyjnym** moment proporcjonalny do mocy obraca tarczę, a liczydło zlicza jej obroty. Jest on prosty i trwały, ale ma części ruchome, mniejszą dokładność i jest wrażliwy na pole magnetyczne. **Licznik elektroniczny** mnoży napięcie przez prąd, zamienia wynik na impulsy i je zlicza; nie ma części ruchomych i jest **dokładniejszy**. Dodatkowo obsługuje **strefy czasowe**, zapisuje **moc maksymalną i profil mocy**, ma zegar, **rejestruje zdarzenia** (np. otwarcie pokrywy, zanik napięcia) i umożliwia odczyt zdalny.',
  },
  E11: {
    p: 'Watomierz ma nieruchomą **cewkę prądową** z grubego drutu i ruchomą **cewkę napięciową** z cienkiego drutu, połączoną z rezystorem dodatkowym. Oddziaływanie prądów obu cewek daje moment proporcjonalny do $UI\\cos\\varphi$, czyli do **mocy czynnej**; skala jest liniowa, a przyrząd działa przy prądzie stałym i przemiennym. Cewkę prądową włącza się **szeregowo**, a napięciową **równolegle**, zaciskami z gwiazdką od strony źródła. Nie wolno przekroczyć **zakresu prądu ani napięcia**, nawet gdy moc mieści się w skali.',
    eqs: ['P = C_W\\alpha,\\quad C_W = \\frac{U_nI_n}{\\alpha_{max}}'],
  },

  // ---------------------------------------------------------------- F
  F1: {
    p: 'Mostek Wheatstone’a ma **cztery ramiona**: rezystor mierzony $R_x$, porównawczy $R_p$ oraz nastawne $R_3$ i $R_4$. W jedną przekątną włącza się **źródło**, a w drugą **galwanometr**. Rezystory reguluje się, aż prąd galwanometru spadnie do zera; wtedy $R_x$ oblicza się z **warunku równowagi**, a wynik nie zależy od napięcia zasilania. Mostek służy do pomiaru rezystancji **powyżej 1 Ω**, a niezrównoważony także do pomiaru temperatury i naprężeń.',
    eqs: ['R_xR_4 = R_pR_3 \\;\\Rightarrow\\; R_x = R_p\\frac{R_3}{R_4}'],
  },
  F2: {
    p: 'Mostek Thomsona stosuje się do rezystancji **mniejszych od 1 Ω**. W mostku Wheatstone’a do tak małej rezystancji dodają się **rezystancje przewodów i styków**, co daje duży błąd. Mostek Thomsona go eliminuje, bo ma **sześć ramion**, z dodatkową parą rezystorów $R_3^\\prime$ i $R_4^\\prime$ sprzężonych z $R_3$ i $R_4$. Ponadto $R_x$ i $R_p$ mają **osobne zaciski prądowe i napięciowe**.',
    eqs: ['R_x = R_p\\frac{R_3}{R_4},\\quad \\text{gdy } \\frac{R_3^\\prime}{R_4^\\prime} = \\frac{R_3}{R_4}'],
  },
  F3: {
    li: [
      '**Mostek Kirchhoffa** ma zamiast $R_3$ i $R_4$ **drut ślizgowy**, a równowagę ustawia się suwakiem. Ma dokładność ok. 2% i służy np. do pomiaru przesunięć.',
      '**Układ Mance’a** służy do pomiaru **rezystancji wewnętrznej ogniwa**, które umieszcza się w ramieniu mostka.',
      '**Układ Kelvina** służy do pomiaru **rezystancji wewnętrznej galwanometru**, który sam jest ramieniem mostka. Rezystory reguluje się, aż jego wychylenie jest takie samo przy zwartym i rozwartym wyłączniku w przekątnej.',
    ],
    eqs: ['R_x = R_p\\frac{l_3}{l_4}\\ \\text{(Kirchhoff)}', 'R_w = \\frac{R_3}{R_4}R_p\\ \\text{(Mance)}', 'R_g = \\frac{R_3}{R_4}R_p\\ \\text{(Kelvin)}'],
  },
  F4: {
    p: 'Mostki te mierzą indukcyjność, pojemność i straty elementów. Zasila się je napięciem sinusoidalnym, a równowaga wymaga spełnienia **dwóch warunków**, dla modułu i fazy.',
    li: [
      '**Mostek Maxwella** mierzy indukcyjność przez porównanie z **wzorcową indukcyjnością** $L_w$.',
      '**Mostek Maxwella-Wiena** mierzy indukcyjność przez porównanie z **pojemnością** $C_4$.',
      '**Mostek Wiena** mierzy **pojemność i kąt stratności** kondensatora przez porównanie z pojemnością wzorcową $C_w$.',
    ],
    eqs: ['L_x = \\frac{R_3}{R_4}L_w,\\quad R_x = \\frac{R_3}{R_4}R_w\\ \\text{(Maxwell)}', 'L_x = R_wR_3C_4,\\quad R_x = \\frac{R_3}{R_4}R_w\\ \\text{(Maxwell-Wien)}', 'C_x = \\frac{R_4}{R_3}C_w,\\quad R_x = \\frac{R_3}{R_4}(R_{wc}+R_2)\\ \\text{(Wien)}'],
  },
  F5: {
    li: [
      'W **mostkach prądu stałego** błędy wynikają z niedokładności rezystorów, za małej czułości, rezystancji przewodów i styków, zmian temperatury, sił termoelektrycznych i upływności izolacji.',
      'W **mostkach prądu zmiennego** dokładność jest zwykle mniejsza. Błędy wynikają z niedokładności elementów, zmian ich wartości z częstotliwością i za małej czułości. Dochodzą też **sprzężenia**: rezystancyjne (upływność izolacji), indukcyjne (pola elektromagnetyczne) i pojemnościowe (pojemności pasożytnicze).',
    ],
  },
  F6: {
    li: [
      '**Mostki techniczne** są proste i przenośne, mają wbudowany galwanometr i baterię 4,5 V. Ich dokładność wynosi ok. **1%**, a zakres od 0,1 Ω do 100 kΩ. Dziś wypierają je multimetry cyfrowe.',
      '**Mostki laboratoryjne** mają dokładność lepszą niż **0,1%**, bo zawierają rezystory z manganinu wykonane z dokładnością 0,05–0,01% i czuły galwanometr. Wymagają temperatury ok. 20°C, wilgotności do 80% i braku wstrząsów.',
    ],
  },
  F7: {
    li: [
      '**Mostek zrównoważony** reguluje się, aż prąd w przekątnej spadnie do zera, a wynik oblicza się z warunku równowagi. Nie zależy on od napięcia zasilania, więc pomiar jest dokładny, ale wolny.',
      '**Mostek niezrównoważony** ma stałe elementy, a mierzy się prąd lub napięcie w przekątnej, zależne od zmiany $R_x$. Wymaga stabilnego zasilania, ale umożliwia pomiar ciągły.',
    ],
    end: 'Mostki niezrównoważone stosuje się do pomiaru **wielkości nieelektrycznych**: naprężeń (tensometry), temperatury (termometry) i przepływu (termoanemometry).',
  },

  // ---------------------------------------------------------------- G
  G1: {
    p: 'Stosuje się dwa rodzaje przetworników metalowych:',
    li: [
      '**Termorezystory** wykorzystują wzrost rezystancji metalu z temperaturą. Najczęstszy jest platynowy **Pt100**, który ma 100 Ω w 0°C. Jego rezystancję mierzy się mostkiem niezrównoważonym albo źródłem prądowym i woltomierzem. Prąd musi być mały, by czujnik się nie nagrzewał, a wpływ przewodów usuwa połączenie 3- lub 4-przewodowe.',
      '**Termopary** to dwa różne metale połączone spoiną. Dzięki **zjawisku Seebecka** powstaje w nich napięcie proporcjonalne do różnicy temperatur spoiny pomiarowej $T_1$ i spoiny odniesienia $T_0$, którą trzeba utrzymywać stałą lub kompensować. Mierzą do ok. 1600°C.',
    ],
    eqs: ['R_t = R_0(1+\\alpha t)', 'E = k\\,(T_1-T_0)'],
  },
  G2: {
    p: 'Rodzaj przepływu określa **liczba Reynoldsa**. Przepływ **laminarny** ($Re \\le 2320$) ma równoległe warstwy, a w **burzliwym** ($Re > 3000$) cząstki się kłębią. Przepływomierze manometryczne mierzą **różnicę ciśnień** zależną od przepływu:',
    li: [
      '**Zwężkowe** mają w rurociągu kryzę lub dyszę Venturiego i są najczęściej stosowane.',
      '**Z krzywizną** wykorzystują kolano, w którym siła odśrodkowa daje różnicę ciśnień między łukiem zewnętrznym i wewnętrznym.',
      '**Spiętrzające** wykorzystują rurkę Pitota-Prandtla, w której porównuje się ciśnienie spiętrzenia z ciśnieniem statycznym.',
    ],
    eqs: ['Re = \\frac{W L}{\\upsilon}\\quad \\text{(prędkość} \\cdot \\text{wymiar / lepkość)}'],
  },
  G3: {
    li: [
      '**Grawimetryczne** – napór płynu równoważy **ciężar** elementu, np. pływaka w rotametrze.',
      '**Dynamometryczne** – napór płynu równoważy siła **sprężyny**.',
      '**Turbinowe** – prędkość obrotowa wirnika jest proporcjonalna do strumienia objętości. Odmianę skrzydełkową stosuje się w wodomierzach i dystrybutorach paliwa.',
      '**Termoanemometryczne** – przepływ chłodzi nagrzane włókno i zmienia jego **rezystancję**, którą mierzy się mostkiem. Układ CCA pracuje przy stałym prądzie, a CTA przy stałej temperaturze włókna.',
    ],
  },
  G4: {
    p: 'Przepływomierze dzieli się według zasady działania:',
    li: [
      '**Zwężkowe** służą do gazów i cieczy, mają klasę 1–2,5 i są najpopularniejsze (ok. 35%).',
      '**Turbinowe** mają klasę 0,1–5 (ok. 25%).',
      '**Pływakowe**, czyli rotametry, mają klasę 1–2,5 (ok. 15%).',
      '**Indukcyjne** działają tylko z cieczami przewodzącymi i mają klasę 0,5–1,5 (ok. 15%).',
      '**Ultradźwiękowe** mają klasę 1–2,5, a **wirowe** 0,5–2,5.',
    ],
    end: 'Rzadziej stosuje się przepływomierze laserowe (LDA), kalorymetryczne i termoanemometry.',
  },
  G5: {
    p: 'Sensorem jest cienkie **włókno metalowe** (1–100 µm) rozpięte na dwóch wspornikach i nagrzewane prądem. Przepływ je chłodzi, więc jego **rezystancja zależy od prędkości**; włókno jest gałęzią niezrównoważonego mostka Wheatstone’a. W układzie **CCA** prąd jest stały, a mierzy się rezystancję, która **maleje** z prędkością. W układzie **CTA** sprzężenie zwrotne utrzymuje stałą temperaturę włókna, a mierzy się prąd grzania, który **rośnie** z prędkością. Obie charakterystyki są nieliniowe, a układ CTA jest szybszy.',
    eqs: ['\\text{CCA: } R = f(w),\\ I = const', '\\text{CTA: } I = f(w),\\ R = const'],
  },
  G6: {
    p: 'Rodzaj przepływu określa liczba Reynoldsa, zależna od prędkości $W$, wymiaru $L$ i lepkości kinematycznej $\\upsilon$. W przepływie **laminarnym** ($Re \\le 2320$) płyn porusza się równoległymi warstwami, a profil prędkości jest **paraboliczny**. W **burzliwym** ($Re > 3000$) cząstki się kłębią, a profil jest **spłaszczony**. Jest to ważne, bo rurka Pitota czy termoanemometr mierzą prędkość **w jednym punkcie**, więc do obliczenia strumienia trzeba znać profil prędkości.',
    eqs: ['Re = \\frac{W L}{\\upsilon}', 'w_{\\text{śr}} = 0{,}5\\,w_{max}\\ \\text{(laminarny)}', 'w_{\\text{śr}} \\approx 0{,}8\\div0{,}85\\,w_{max}\\ \\text{(burzliwy)}'],
  },
}
