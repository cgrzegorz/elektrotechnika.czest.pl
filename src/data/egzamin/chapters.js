// Moduł nauki do egzaminu z wykładu. Bloki:
//   { h } nagłówek · { p } akapit · { eq, note } wzór · { list } lista · { table: {head, rows} }
//   { must } żółta ramka „MUSISZ UMIEĆ” · { trap } pułapka · { skip } „tego nie liczysz”
//   { recipe: [[krok, opis], …] } przepis na mini-zadanie w 1 minutę

export const CHAPTERS = [
  // ---------------------------------------------------------------------------
  {
    id: 'osm1', t: 'osm', short: 'Sprzężenie M', lecture: 'Wykład 1',
    title: 'Sprzężenie magnetyczne – podstawy',
    intro: 'Dwie cewki blisko siebie „czują” nawzajem swój strumień. Opisuje to indukcyjność wzajemna M.',
    blocks: [
      { must: '**Sprzężenie magnetyczne** – część strumienia wytworzonego przez prąd jednej cewki przenika drugą cewkę i (dzięki indukcyjności wzajemnej M) indukuje w niej dodatkową SEM.' },
      { h: 'Strumienie' },
      { list: [
        '$\\Phi$ – strumień własny, $\\psi$ – strumień skojarzony: $\\psi = z\\,\\Phi$ (z – liczba zwojów).',
        'Strumień całkowity cewki to suma strumienia własnego i obcego (zgodne kierunki) albo ich różnica (przeciwne): $\\Psi_1 = \\Psi_{11} \\pm \\Psi_{12}$.',
        '$L_1 = \\Psi_{11}/I_1$ – indukcyjność własna, $M_{12} = \\Psi_{12}/I_2$ – wzajemna. W ośrodku jednorodnym $M_{12} = M_{21} = M$.',
      ] },
      { h: 'Współczynnik sprzężenia' },
      { eq: 'M = k\\sqrt{L_1L_2}, \\qquad 0 \\le k \\le 1', note: 'k zależy od położenia i odległości cewek' },
      { must: '$M = k\\sqrt{L_1L_2}$, $0 \\le k \\le 1$. **k = 1** – sprzężenie idealne, M = średnia GEOMETRYCZNA $\\sqrt{L_1L_2}$. **k = 0** – brak sprzężenia.' },
      { h: 'Zaciski jednoimienne' },
      { p: 'O tym, czy strumienie się dodają, czy odejmują, decydują **kierunek nawinięcia cewek** i **zwroty prądów**. Żeby nie rysować nawinięć, oznaczamy zaciski jednoimienne (kropki, gwiazdki).' },
      { must: '**Zaciski jednoimienne** – przy jednakowym zwrocie prądów względem tych zacisków strumień własny i obcy w każdej cewce się SUMUJĄ. Dodają się → magnesowanie **zgodne**, odejmują → **niezgodne**.' },
      { p: '**Jak je wyznaczyć pomiarem:** do jednej cewki źródło napięcia przez rezystor i wyłącznik, do drugiej woltomierz. Przy załączeniu dodatnie wychylenie → jednoimienne są zacisk „+” źródła i zacisk „+” woltomierza.' },
      { eq: 'X_M = \\omega M', note: 'reaktancja wzajemna (analogicznie do $X_L = \\omega L$)' },
      { recipe: [
        ['Dane L₁, L₂, k → M', '$M = k\\sqrt{L_1L_2}$ – najpierw pierwiastek z iloczynu, potem razy k.'],
        ['Dane L₁, L₂, M → k', '$k = M/\\sqrt{L_1L_2}$; wynik musi wyjść między 0 a 1!'],
        ['Reaktancja wzajemna', '$X_M = \\omega M$ – pamiętaj, mH × 10⁻³ = H.'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'osm2', t: 'osm', short: 'Połączenia cewek', lecture: 'Wykład 1',
    title: 'Połączenia cewek sprzężonych: szeregowe, równoległe, transformatorowe',
    intro: 'Cztery wzory na indukcyjność zastępczą to klasyka pytań testowych. Zwróć uwagę na znaki przy 2M.',
    blocks: [
      { h: 'Szeregowo' },
      { table: { head: ['Połączenie', 'Indukcyjność zastępcza', 'Równanie symboliczne'], rows: [
        ['szeregowe **zgodne**', '$L_{z1} = L_1 + L_2 + 2M$', '$U = (R_1+R_2)I + j\\omega(L_1+L_2+2M)I$'],
        ['szeregowe **przeciwne**', '$L_{z2} = L_1 + L_2 - 2M$', '$U = (R_1+R_2)I + j\\omega(L_1+L_2-2M)I$'],
      ] } },
      { must: 'Szeregowo: zgodnie $L_1+L_2+2M$, przeciwnie $L_1+L_2-2M$. Z dwóch pomiarów: $M = \\dfrac{L_{z1}-L_{z2}}{4}$.' },
      { h: 'Równolegle (przy warunku $L_1L_2 > M^2$)' },
      { table: { head: ['Połączenie', 'Indukcyjność zastępcza'], rows: [
        ['równoległe **zgodne**', '$\\dfrac{L_1L_2 - M^2}{L_1 + L_2 - 2M}$'],
        ['równoległe **przeciwne**', '$\\dfrac{L_1L_2 - M^2}{L_1 + L_2 + 2M}$'],
      ] } },
      { must: 'Równolegle: licznik zawsze $L_1L_2 - M^2$. W mianowniku przy ZGODNYM jest **MINUS** 2M, przy PRZECIWNYM **PLUS** 2M – odwrotnie niż przy szeregowym!' },
      { trap: 'Najczęstszy błąd: wpisanie „+2M” w mianownik połączenia równoległego zgodnego, bo „zgodne = plus”. Dla szeregowego tak, dla równoległego – odwrotnie.' },
      { h: 'Połączenie transformatorowe (transformator powietrzny)' },
      { p: 'Uzwojenie pierwotne zasilane napięciem $U_1$, do wtórnego dołączona impedancja $Z_2$ (dla zacisków jak na rysunku z wykładu – sprzężenie z minusem):' },
      { eq: 'U_1 = (R_1 + j\\omega L_1)I_1 - j\\omega M I_2' },
      { eq: 'j\\omega M I_1 = (R_2 + j\\omega L_2 + Z_2)I_2' },
      { recipe: [
        ['Szeregowo', 'Rozpoznaj zgodne/przeciwne → dodaj albo odejmij 2M. To 10 sekund.'],
        ['Z dwóch pomiarów', 'Odejmij $L_{z1} - L_{z2}$ i podziel przez **4** (nie przez 2!).'],
        ['Równolegle', 'Licznik $L_1L_2 - M^2$; mianownik $L_1+L_2 \\mp 2M$ (zgodne: minus).'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'osm3', t: 'osm', short: 'Eliminacja sprzężeń', lecture: 'Wykład 2',
    title: 'Eliminacja sprzężeń – układy zastępcze',
    intro: 'Żeby użyć metody oczkowej, węzłowej czy Thevenina, trzeba najpierw „rozpiąć” sprzężenie. Robi się to układem zastępczym.',
    blocks: [
      { p: 'Bezpośrednie stosowanie metod (węzłowej, oczkowej, Thevenina, Nortona) wymaga najpierw **wyeliminowania sprzężenia** – pozbycia się wpływu prądu jednej cewki na napięcie drugiej.' },
      { h: 'Modele ze źródłami sterowanymi' },
      { p: 'Każdą cewkę zastępujemy jej indukcyjnością własną i źródłem napięcia sterowanym prądem DRUGIEJ cewki:' },
      { eq: 'U_1 = (R_1 + j\\omega L_1)I_1 \\pm j\\omega M I_2, \\qquad U_2 = (R_2 + j\\omega L_2)I_2 \\pm j\\omega M I_1', note: '„+” – sprzężenie zgodne, „−” – przeciwne' },
      { h: 'Cewki połączone we wspólnym węźle' },
      { must: '**Magnesowanie zgodne (jednoimienne)** – zaciski jednoimienne jednakowo usytuowane względem wspólnego węzła. **Przeciwne (różnoimienne)** – przeciwnie usytuowane.' },
      { table: { head: ['Cewki względem węzła', 'Gałęzie z cewkami', 'Gałąź wspólna'], rows: [
        ['jednoimienne (zgodne)', '$L_1 - M$, $L_2 - M$', '$+M$'],
        ['różnoimienne (przeciwne)', '$L_1 + M$, $L_2 + M$', '$-M$'],
      ] } },
      { must: 'Jednoimienne: w gałęziach z cewkami **−M**, w gałęzi wspólnej **+M**. Różnoimienne: odwrotnie (**+M** w gałęziach, **−M** we wspólnej).' },
      { h: 'Trzy zasady (często w testach!)' },
      { list: [
        'Eliminacja **nie zmienia prądu żadnej gałęzi** ani napięć między punktami niepodlegającymi przekształceniu.',
        '**Zwrot prądów nie ma wpływu** na postać obwodu bez sprzężeń – liczy się tylko położenie początków uzwojeń względem wspólnego węzła.',
        'Obwody są równoważne **tylko prądowo**. Napięcia na elementach przekształcanych liczymy z obwodu ORYGINALNEGO.',
      ] },
      { p: 'Przy większej liczbie cewek: oznacz, między którymi jest sprzężenie (M₁₂, M₁₃…), i oznacz zaciski jednoimienne każdej pary innym symbolem.' },
      { recipe: [
        ['Spójrz na kropki', 'Obie kropki „od strony węzła” albo obie „od zewnątrz” → jednoimienne. Jedna tu, druga tam → różnoimienne.'],
        ['Wpisz reaktancje', 'Jednoimienne: $X_{L1}-X_M$, $X_{L2}-X_M$, wspólna $+X_M$. Różnoimienne – znaki odwrotne.'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'tf1', t: 'tf', short: 'Trójfazowe – pojęcia', lecture: 'Wykład 3',
    title: 'Obwody trójfazowe – definicje i pojęcia',
    intro: 'Dużo pytań testowych to po prostu definicje z tego wykładu. Warto je znać słowo w słowo.',
    blocks: [
      { must: '**Obwód trójfazowy** – zespół trzech obwodów, w których działają trzy napięcia źródłowe sinusoidalne o **tej samej amplitudzie i częstotliwości**, przesunięte o **120°** (1/3 okresu).' },
      { eq: 'E_A = E\\,e^{j\\alpha},\\quad E_B = E_A\\,e^{-j120^\\circ},\\quad E_C = E_A\\,e^{j120^\\circ},\\qquad E_A + E_B + E_C = 0' },
      { p: 'Fazą odniesienia jest zwykle faza A. **Na ćwiczeniach: $E_A = 220\\,e^{j90^\\circ}$**, więc $E_B = 220\\,e^{-j30^\\circ}$, $E_C = 220\\,e^{-j150^\\circ}$ (= $e^{j210^\\circ}$).' },
      { p: 'Kolejność A–B–C (zgodnie z ruchem wskazówek zegara na wykresie czasowym) to **układ kolejności zgodnej = prawoskrętny**. Są też lewoskrętne.' },
      { h: 'Rodzaje układów' },
      { list: [
        '**Nieskojarzony** – każde uzwojenie z odbiornikiem to osobny obwód (6 przewodów), w praktyce nie stosowany.',
        '**Skojarzony** – zmniejsza liczbę przewodów z 6 do **4 lub 3**. Sposoby: gwiazda, trójkąt (po stronie generatora i odbiornika).',
        '**5 układów połączeń**: Δ–Δ, Y–Y bez N, Y–Y z N, Δ–Y, Y–Δ.',
      ] },
      { must: '**Obwód symetryczny** = symetryczne napięcia źródłowe **i** trzy odbiorniki o jednakowych impedancjach **zespolonych**. Jeśli choć jeden warunek nie jest spełniony – niesymetryczny.' },
      { h: 'Pojęcia' },
      { table: { head: ['Pojęcie', 'Definicja', 'Oznaczenie'], rows: [
        ['napięcie liniowe (międzyfazowe)', 'między dwoma przewodami fazowymi; pierwszy indeks = faza, do której zwrócony jest wskaz', '$U_{AB}, U_{BC}, U_{CA}$'],
        ['napięcie fazowe', 'między przewodem fazowym a neutralnym', '$E_A$ (generator), $U_A$ (odbiornik)'],
        ['prąd liniowy (przewodowy)', 'w przewodzie fazowym, zwrot **od generatora do odbiornika**', '$I_A, I_B, I_C$'],
        ['prąd neutralny', 'w przewodzie neutralnym, zwrot **od odbiornika do generatora**', '$I_0$ lub $I_N$'],
        ['prąd fazowy', 'w fazie generatora lub odbiornika', '$I_A$ lub $I_{AB}$'],
        ['punkt neutralny', 'wspólny punkt końców faz w gwieździe', '0 lub N'],
        ['faza obwodu', 'generator + przewód fazowy + odbiornik', '–'],
      ] } },
      { trap: 'Zwrot prądu neutralnego jest ODWROTNY niż prądów liniowych (od odbiornika do generatora). To lubiane pytanie.' },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'tf2', t: 'tf', short: 'Analiza Y i Δ', lecture: 'Wykład 4',
    title: 'Analiza układów gwiazda–gwiazda, trójkąt, moce',
    intro: 'Tu są wzory, z których robiliście zadania na ćwiczeniach. Na egzaminie dostaniesz tylko ich fragment – np. jeden prąd albo jedno napięcie.',
    blocks: [
      { h: 'Gwiazda – napięcia' },
      { eq: 'U_{AB} = E_A - E_B = \\sqrt3\\,E_A\\,e^{j30^\\circ},\\quad U_{BC} = \\sqrt3\\,E_A\\,e^{-j90^\\circ},\\quad U_{CA} = \\sqrt3\\,E_A\\,e^{j150^\\circ}' },
      { must: 'W gwieździe $|U| = \\sqrt3\\,|U_f|$ (230 V → 400 V), a napięcie liniowe wyprzedza fazowe o 30°. Prądy liniowe = prądy fazowe.' },
      { h: 'Gwiazda – napięcie między punktami neutralnymi' },
      { eq: 'U_0 = \\dfrac{\\frac{E_A}{Z_A} + \\frac{E_B}{Z_B} + \\frac{E_C}{Z_C}}{\\frac{1}{Z_A} + \\frac{1}{Z_B} + \\frac{1}{Z_C} \\;[+\\frac{1}{Z_0}]}', note: 'metoda potencjałów węzłowych; $1/Z_0$ – tylko gdy jest przewód neutralny' },
      { eq: 'U_A = E_A - U_0,\\qquad I_A = \\dfrac{U_A}{Z_A},\\qquad I_0 = I_A + I_B + I_C' },
      { must: '**Odbiornik symetryczny** → $U_0 = 0$ i $I_0 = 0$ (niezależnie od tego, czy jest przewód N). **$Z_N = 0$** → $U_0 = 0$, więc $U_A = E_A$ nawet przy odbiorniku niesymetrycznym – tak liczyliście na ćwiczeniach.' },
      { p: 'Bez przewodu neutralnego: $I_A + I_B + I_C = 0$ (I prawo Kirchhoffa w N′).' },
      { h: 'Trójkąt' },
      { eq: 'I_{AB} = \\dfrac{U_{AB}}{Z_{AB}},\\qquad I_A = I_{AB} - I_{CA},\\quad I_B = I_{BC} - I_{AB},\\quad I_C = I_{CA} - I_{BC}' },
      { must: 'W trójkącie faza odbiornika dostaje **napięcie liniowe**. Prądy liniowe z I prawa Kirchhoffa: $I_A = I_{AB} - I_{CA}$. W układzie symetrycznym $I_{liniowy} = \\sqrt3\\,I_{fazowy}$. Z prądów liniowych **nie da się** wyznaczyć fazowych.' },
      { p: 'Gwiazda–trójkąt: $I_{AB} = \\dfrac{E_A - E_B}{Z_{AB}}$. W układzie symetrycznym wystarczy liczyć fazę A – B i C są przesunięte o −120° i +120°.' },
      { h: 'Moce' },
      { eq: 'S = U_AI_A^* + U_BI_B^* + U_CI_C^* = P + jQ,\\qquad P = \\sqrt3\\,UI\\cos\\varphi\\ \\text{(symetryczny)}' },
      { must: 'Moc zespolona: napięcie × prąd **sprzężony**. Moce czynna, bierna i zespolona **bilansują się**, moc **pozorna – nie**.' },
      { h: 'Wykres topograficzny' },
      { p: 'Kolejność: gwiazda napięć generatora i $U_N$ → napięcia fazowe (wskaz $U_A$ od N do A) i liniowe (wskaz $U_{AB}$ **od B do A**) → prądy z prawa Ohma → na końcu prąd z prawa Kirchhoffa (suma wskazów).' },
      { recipe: [
        ['Prąd jednej fazy (wskaz)', '$I = E/Z$: moduły DZIEL, kąty ODEJMUJ. Np. $\\frac{220e^{-j30^\\circ}}{5e^{j90^\\circ}} = 44e^{-j120^\\circ}$ – dokładnie jak na ćwiczeniach.'],
        ['Gwiazda symetryczna', '$U_f = U/\\sqrt3$, $|Z| = \\sqrt{R^2+X^2}$, $I = U_f/|Z|$.'],
        ['Trójkąt symetryczny', '$I_f = U/|Z|$ (napięcie liniowe!), $I = \\sqrt3 I_f$.'],
        ['Moc', '$P = \\sqrt3\\,UI\\cos\\varphi$ (U, I – liniowe).'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'pom', t: 'pom', short: 'Pomiary mocy', lecture: 'Wykład 5',
    title: 'Pomiary mocy w układach trójfazowych',
    intro: 'Pytanie „ile watomierzy i jaki wzór” pojawia się prawie zawsze. Zapamiętaj tabelkę.',
    blocks: [
      { table: { head: ['Układ', 'Przyrządy', 'Wynik'], rows: [
        ['4-przewodowy **symetryczny**', '1 watomierz', '$P = 3P_1 = \\sqrt3\\,UI\\cos\\varphi$'],
        ['4-przewodowy **niesymetryczny**', '3 watomierze', '$P = P_1 + P_2 + P_3$'],
        ['3-przewodowy symetryczny, dostępny N′', '1 watomierz', '$P = 3P_1$'],
        ['3-przewodowy symetryczny, niedostępny odbiornik', '1 watomierz + **sztuczne zero**', '$P = 3P_1$'],
        ['3-przewodowy, **dowolny** (Y lub Δ, sym. lub niesym.)', '2 watomierze – **układ Arona**', '$P = P_1 + P_2$'],
      ] } },
      { must: '**Układ Arona**: 2 watomierze, układ **trójprzewodowy** (gwiazda lub trójkąt, symetryczny lub nie). W1: $I_A$ i $U_{AC}$, W2: $I_B$ i $U_{BC}$. $P = P_1 + P_2$ – suma **algebraiczna**.' },
      { p: 'Dlaczego działa: w układzie trójprzewodowym $I_A + I_B + I_C = 0$, więc $I_C^* = -(I_A^* + I_B^*)$ i $S = U_{AC}I_A^* + U_{BC}I_B^*$.' },
      { h: 'Arona przy odbiorniku symetrycznym' },
      { eq: 'P_1 = UI\\cos(30^\\circ - \\varphi),\\qquad P_2 = UI\\cos(30^\\circ + \\varphi),\\qquad P_1 + P_2 = \\sqrt3\\,UI\\cos\\varphi' },
      { must: 'Wskazania równe tylko dla $\\varphi = 0$. Oba dodatnie dla $-60^\\circ < \\varphi < 60^\\circ$. Dla $|\\varphi| > 60^\\circ$ – **różne znaki**. Dla $\\varphi = \\pm90^\\circ$ – równe co do modułu, przeciwne znaki, **P = 0**.' },
      { h: 'Moc bierna i pozorna' },
      { p: 'Watomierz jako waromierz (układ symetryczny): cewka prądowa w fazie A, napięciowa na $U_{BC}$. Kąt między nimi to $90^\\circ - \\varphi$, więc mierzy $UI\\sin\\varphi$.' },
      { eq: 'Q = \\sqrt3\\,Q_1 = \\sqrt3\\,UI\\sin\\varphi,\\qquad S = \\sqrt3\\,UI' },
      { p: 'Niesymetryczny 4-przewodowy: 3 waromierze, suma wskazań $Q_{123} = \\sqrt3\\,Q$.' },
      { must: '**Sztuczne zero** = trzy rezystory o **jednakowej** rezystancji połączone w gwiazdę. Do odbiornika symetrycznego z niedostępnym punktem neutralnym (Y lub Δ). $P = 3P_1$.' },
      { recipe: [
        ['Arona', 'Dodaj wskazania ZE ZNAKAMI: 1200 + (−300) = 900 W.'],
        ['Jeden watomierz', 'Razy 3 (nie razy √3!).'],
        ['Waromierz na $U_{BC}$', 'Razy √3 (nie razy 3!).'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'ss', t: 'ss', short: 'Składowe symetryczne', lecture: 'Wykład 6–7',
    title: 'Metoda składowych symetrycznych',
    intro: 'Niesymetryczny układ = suma trzech symetrycznych. Najważniejsze: operator a, trzy wzory i własności.',
    blocks: [
      { must: 'Każdy niesymetryczny układ trójfazowy rozkładamy na trzy układy symetryczne: **zerowy (0)**, **zgodny (1)**, **przeciwny (2)** i stosujemy **superpozycję**. Asymetrie biorą się z obciążeń, zwarć, przerw, doziemień.' },
      { table: { head: ['Układ', 'Wygląd', 'Fazy B i C'], rows: [
        ['zerowej kolejności (0)', 'trzy równe wskazy, ten sam kierunek i zwrot', '$U_{B0} = U_{C0} = U_{A0}$'],
        ['zgodnej kolejności (1)', 'równe, co 120°, **prawoskrętny**', '$U_{B1} = a^2U_{A1}$, $U_{C1} = aU_{A1}$'],
        ['przeciwnej kolejności (2)', 'równe, co 120°, **lewoskrętny**', '$U_{B2} = aU_{A2}$, $U_{C2} = a^2U_{A2}$'],
      ] } },
      { h: 'Operator obrotu' },
      { eq: 'a = e^{j120^\\circ} = -\\tfrac12 + j\\tfrac{\\sqrt3}{2},\\quad a^2 = e^{j240^\\circ} = -\\tfrac12 - j\\tfrac{\\sqrt3}{2},\\quad a^3 = 1' },
      { must: '$1 + a + a^2 = 0$, $a^3 = 1$, $a - a^2 = j\\sqrt3$. Na tych tożsamościach opierają się wszystkie wyprowadzenia.' },
      { h: 'Wzory na składowe' },
      { eq: 'U_0 = \\tfrac13(U_A + U_B + U_C)' },
      { eq: 'U_1 = \\tfrac13(U_A + a\\,U_B + a^2U_C)' },
      { eq: 'U_2 = \\tfrac13(U_A + a^2U_B + a\\,U_C)' },
      { must: 'Zapamiętaj: zgodna – „**a przy B**”, przeciwna – „**a² przy B**”. Zerowa – zwykła średnia. Te same wzory stosuje się do prądów.' },
      { h: 'Własności' },
      { list: [
        'Napięcia **liniowe** (Y i Δ) **nie mają składowej zerowej** – bo $U_{AB}+U_{BC}+U_{CA} = 0$.',
        'Prądy liniowe w gwieździe **bez przewodu N** nie mają składowej zerowej.',
        'Im bardziej niesymetryczny układ napięć liniowych, tym większa składowa przeciwna.',
        '**Współczynnik asymetrii** $\\varepsilon = \\frac{U_2}{U_1}\\cdot100\\%$ – nie powinien przekraczać **5%**.',
        'Moc: $S = 3(U_0I_0^* + U_1I_1^* + U_2I_2^*)$.',
        'Impedancje: $Z_1 = U_1/I_1$, $Z_2 = U_2/I_2$, dla zerowej $Z_0 = Z + 3Z_N$, bo w przewodzie N płynie $I_N = 3I_0$.',
      ] },
      { must: '$\\varepsilon = U_2/U_1 \\cdot 100\\% \\le 5\\%$. $Z_0 = Z + 3Z_N$. $I_N = 3I_0$.' },
      { h: 'Metody wyznaczania' },
      { list: [
        '**Analityczne** – wzory powyżej.',
        '**Graficzne** – konstrukcja 1: środek ciężkości trójkąta ABC → odcinek OD to składowa zerowa; trójkąty równoboczne na boku BC → MA = 3×zgodna, NA = 3×przeciwna. Konstrukcja 2 – dla wieloboku zamkniętego (napięcia liniowe), gdzie zerowa = 0.',
        '**Pomiarowe** – filtry składowych. Filtr zerowej prądu: amperomierz w przewodzie N (sieć 4-przewodowa); w 3-przewodowej – **układ Holmgreena i Ferrantiego**. Filtr zerowej napięcia: pierwotne w gwiazdę z uziemionym N, wtórne w **otwarty trójkąt** z woltomierzem.',
      ] },
      { recipe: [
        ['Napięcie tylko w fazie A', '$U_B = U_C = 0$ → wszystkie trzy składowe = $U_A/3$.'],
        ['Trzy jednakowe wskazy', 'Same składowe zerowe: $U_0 = U$, $U_1 = U_2 = 0$.'],
        ['Symetryczny + „nadwyżka”', 'Część symetryczna sumuje się do zera – składowa zerowa to nadwyżka/3.'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'odk1', t: 'odk', short: 'Odkształcone – teoria', lecture: 'Wykład 11',
    title: 'Przebiegi odkształcone: szereg Fouriera, wartość skuteczna, moc',
    intro: 'Teoria do testu: pojęcia, wzór na wartość skuteczną, moc czynna i moce Budeanu/Fryzego.',
    blocks: [
      { must: '**Przebieg odkształcony** = okresowy, ale **niesinusoidalny**. Rozkładamy go w **szereg Fouriera** i analizujemy każdą harmoniczną jak zwykły obwód sinusoidalny.' },
      { eq: 'f(t) = A_0 + \\sum_{k=1}^{\\infty} C_k\\sin(k\\omega t + \\varphi_k),\\qquad C_k = \\sqrt{A_k^2 + B_k^2}' },
      { skip: 'Na slajdach są całki na $A_0$, $A_k$, $B_k$ i wyprowadzenie wzoru Parsevala. **Tego nie liczycie.** Wystarczy wiedzieć: $A_0$ = składowa stała = **wartość średnia**, $C_k$ – amplituda k-tej harmonicznej.' },
      { list: [
        'Szereg istnieje, gdy funkcja spełnia **warunki Dirichleta** (przedziałami monotoniczna, skończona liczba nieciągłości I rodzaju).',
        '**Wyższe harmoniczne**: $k \\ge 2$. Parzyste: 2, 4, 6…; nieparzyste: 1, 3, 5…',
        'Szereg jest **szybko zbieżny** – w praktyce bierze się kilka harmonicznych.',
        'Cel analizy harmonicznej – **widmo** przebiegu (współczynniki szeregu).',
      ] },
      { h: 'Wartość skuteczna' },
      { eq: 'U = \\sqrt{U_0^2 + U_1^2 + U_2^2 + U_3^2 + \\dots}', note: '$U_k$ – wartości SKUTECZNE harmonicznych (amplituda/√2)' },
      { must: 'Wartość skuteczna = **pierwiastek z sumy kwadratów** wartości skutecznych harmonicznych i kwadratu składowej stałej (**wzór Parsevala**). **Fazy harmonicznych nie mają wpływu** na wartość skuteczną (choć zmieniają kształt).' },
      { trap: 'Jeśli w zapisie jest $300\\sin3\\omega t$, to 300 jest AMPLITUDĄ – wartość skuteczna to $300/\\sqrt2 \\approx 212$. Jeśli jest $50\\sqrt2\\sin\\omega t$, wartość skuteczna to po prostu 50.' },
      { h: 'Moc' },
      { eq: 'P = U_0I_0 + \\sum_k U_kI_k\\cos\\varphi_k' },
      { must: 'Moc czynna przenoszona jest tylko przez harmoniczne napięcia i prądu **tego samego rzędu**. Iloczyny różnych harmonicznych **nie dają mocy czynnej**.' },
      { list: [
        'Przy przebiegach odkształconych $S^2 > P^2 + Q^2$.',
        '**Budeanu**: moc odkształcenia $D = \\sqrt{S^2 - (P^2 + Q_B^2)}$.',
        '**Fryze**: $S^2 = P^2 + Q_F^2$ (prąd rozłożony na składową czynną i bierną).',
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'odk2', t: 'odk', short: 'Harmoniczne – obliczenia', lecture: 'Wykład 12',
    title: 'Obwody z harmonicznymi – jak liczyć (i przykład z wykładu)',
    intro: 'To jest to, co robiliście na ćwiczeniach. Na egzaminie będzie fragment: jedna reaktancja, jeden prąd, wskazanie miernika.',
    blocks: [
      { must: 'Analiza opiera się na **superpozycji**: źródło odkształcone = szeregowo połączone źródła sinusoidalne o częstotliwościach $kf$. Dla każdej harmonicznej – metoda symboliczna, na końcu sumujemy **przebiegi czasowe**.' },
      { h: 'Reaktancje dla k-tej harmonicznej' },
      { eq: 'X_{Lk} = k\\,X_{L1},\\qquad X_{Ck} = \\dfrac{X_{C1}}{k},\\qquad R = \\text{const}' },
      { eq: 'Z_k = R + j\\left(k\\omega L - \\dfrac{1}{k\\omega C}\\right)' },
      { must: '$X_L$ **rośnie** k razy, $X_C$ **maleje** k razy, R bez zmian. Dla DC: **kondensator = przerwa**, **cewka = zwarcie**.' },
      { must: '**Rezonans szeregowy** (napięć) – gałąź jest **zwarciem**. **Rezonans równoległy** (prądów) – połączenie jest **przerwą** (prąd tej harmonicznej nie płynie).' },
      { list: [
        'Wskazy różnych harmonicznych obracają się z różną prędkością – **nie wolno ich dodawać**. Dla jednej harmonicznej wykres wskazowy można rysować.',
        'W obwodzie liniowym w odpowiedzi **nie pojawiają się harmoniczne**, których nie było w wymuszeniu.',
        'W szeregowym RLC prąd składowej stałej nie płynie (kondensator).',
      ] },
      { h: 'Przykład z wykładu (to samo zadanie co H2 z ćwiczeń)' },
      { p: '$u = 120 + 50\\sqrt2\\sin(\\omega t) + 300\\sin3\\omega t$ V; $R = 30\\ \\Omega$, $X_{L1} = 5\\ \\Omega$ w szeregu, równolegle $X_C = 120\\ \\Omega$ i $X_{L2} = 120\\ \\Omega$.' },
      { list: [
        '**DC**: cewki – zwarcie, kondensator – przerwa → $I^{(0)} = 120/30 = 4$ A.',
        '**1. harmoniczna**: $X_C = X_{L2} = 120$ → rezonans równoległy → przerwa → $I^{(1)} = 0$.',
        '**3. harmoniczna**: $X_{L1} = 15$, $X_{L2} = 360$, $X_C = 40$; $Z = 30 + j15 + \\frac{j360\\cdot(-j40)}{j320} = 30 - j30$; $I^{(3)} = \\frac{150\\sqrt2}{30\\sqrt2\\,e^{-j45^\\circ}} = 5\\,e^{j45^\\circ}$ A.',
        '$i(t) = 4 + 5\\sqrt2\\sin(3\\omega t + 45^\\circ)$ A.',
        'Amperomierz: $\\sqrt{4^2 + 0 + 5^2} = 6{,}4$ A. Woltomierz: $\\sqrt{120^2 + 50^2 + 0{,}5\\cdot300^2} = 248{,}8$ V.',
      ] },
      { h: 'Współczynniki kształtu przebiegu' },
      { table: { head: ['Współczynnik', 'Wzór', 'Sinusoida'], rows: [
        ['amplitudy $k_a$', '$U_m / U$', '$\\sqrt2 \\approx 1{,}41$'],
        ['kształtu $k_k$', '$U / U_{śr}$ (śr. z dodatniej połówki)', '$\\approx 1{,}11$'],
        ['zniekształcenia $k_z$', '$U_1 / U$', '$1$'],
      ] } },
      { must: '$k_a = U_m/U$, $k_k = U/U_{śr}$, $k_z = U_1/U$.' },
      { recipe: [
        ['Reaktancja k-tej harm.', '$X_L$ razy k, $X_C$ przez k.'],
        ['Rezonans dla której harm.?', '$k^2 = X_{C1}/X_{L1}$.'],
        ['Prąd k-tej harm.', '$I_k = U_k/|Z_k|$, $U_k$ – wartość SKUTECZNA.'],
        ['Miernik', 'Pierwiastek z sumy kwadratów wartości skutecznych (DC też!).'],
      ] },
    ],
  },
  // ---------------------------------------------------------------------------
  {
    id: 'tfh', t: 'tfh', short: 'Trójfazowe + harmoniczne', lecture: 'Powtórzenie',
    title: 'Układy trójfazowe z przebiegami odkształconymi',
    intro: 'Ten temat jest tylko w prezentacji „Powtórzenie” (slajdy 155–167). Krótki, ale łatwo z niego zrobić pytania testowe.',
    blocks: [
      { p: 'Dla k-tej harmonicznej: $e_{Ak} = E_{mk}\\sin k\\omega t$, $e_{Bk} = E_{mk}\\sin(k\\omega t - k\\cdot120^\\circ)$, $e_{Ck} = E_{mk}\\sin(k\\omega t + k\\cdot120^\\circ)$.' },
      { table: { head: ['Rząd k', 'Przykłady', 'Układ kolejności'], rows: [
        ['$k = 3n$', '3, 6, 9, 12…', '**zerowej** (wszystkie fazy w fazie)'],
        ['$k = 3n + 1$', '1, 4, 7, 10, 13…', '**zgodnej**'],
        ['$k = 3n - 1$', '2, 5, 8, 11…', '**przeciwnej**'],
      ] } },
      { must: 'Harmoniczne **3, 6, 9…** → kolejność **zerowa**; **1, 4, 7…** → **zgodna**; **2, 5, 8…** → **przeciwna**.' },
      { h: 'Co gdzie jest' },
      { table: { head: ['Układ', 'Napięcia liniowe', 'Prądy liniowe', 'Uwagi'], rows: [
        ['trójkąt (generator)', 'bez 3n', 'bez 3n', '**prąd wyrównawczy** w uzwojeniach – płynie nawet bez odbiornika, grzeje; prądy fazowe generatora mają wszystkie harmoniczne'],
        ['gwiazda bez N', 'bez 3n', 'bez 3n', 'napięcia fazowe odbiornika bez 3n; 3n pojawiają się w **napięciu między N i N′**'],
        ['gwiazda z N', 'bez 3n', '**wszystkie**', 'prąd w przewodzie N zawiera **tylko 3n**: $I_N = 3I_{(3)}$'],
      ] } },
      { must: 'Napięcia **liniowe** nigdy nie zawierają harmonicznych krotności 3 ($U_{AB3} = E_{A3} - E_{B3} = 0$). Przewód neutralny przenosi **tylko** harmoniczne 3n, i to potrojone.' },
      { recipe: [
        ['Która kolejność?', 'Podziel k przez 3: reszta 0 → zerowa, 1 → zgodna, 2 → przeciwna.'],
        ['Napięcie liniowe', '$U = \\sqrt3\\sqrt{E_1^2 + E_5^2 + E_7^2 + \\dots}$ – pomijasz $E_3, E_9$.'],
        ['Prąd w N', '$I_N = 3 \\cdot I_{(3)}$ (z wyższymi 3n: $3\\sqrt{I_3^2 + I_9^2}$).'],
      ] },
    ],
  },
]

export const chapterById = (id) => CHAPTERS.find((c) => c.id === id)
