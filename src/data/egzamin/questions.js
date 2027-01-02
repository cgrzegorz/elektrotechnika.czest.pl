// Pytania testowe jednokrotnego wyboru – każde oparte na konkretnym slajdzie z wykładu.
// Format wiersza: [dział, pytanie, [odpowiedzi], indeks poprawnej, wyjaśnienie, must?]
// must = true → treść z ramki „MUSISZ UMIEĆ” w module nauki.

const RAW = [
  // =========================================================================
  // OBWODY SPRZĘŻONE MAGNETYCZNIE (wykład 1–2)
  // =========================================================================
  ['osm', 'Sprzężenie magnetyczne dwóch cewek polega na tym, że:', [
    'część strumienia wytworzonego przez prąd jednej cewki przenika drugą cewkę i indukuje w niej dodatkową SEM',
    'cewki są połączone galwanicznie we wspólnym węźle',
    'obie cewki mają jednakową indukcyjność własną',
    'strumień magnetyczny jest skojarzony wyłącznie z cewką, która go wytworzyła',
  ], 0, 'Definicja z wykładu 1: część strumienia jednej cewki przenika do drugiej i – dzięki indukcyjności wzajemnej M – wywołuje w niej dodatkową siłę elektromotoryczną. Jeśli strumień każdej cewki przenika tylko jej własne zwoje, sprzężenia NIE ma.', true],
  ['osm', 'Indukcyjność wzajemną dwóch cewek wyraża wzór:', [
    '$M = k\\sqrt{L_1 L_2}$', '$M = k\\,(L_1 + L_2)$', '$M = \\dfrac{\\sqrt{L_1 L_2}}{k}$', '$M = k\\,L_1 L_2$',
  ], 0, '$M = k\\sqrt{L_1L_2}$, gdzie k – współczynnik sprzężenia. Przy k = 1 indukcyjność wzajemna jest średnią geometryczną indukcyjności własnych.', true],
  ['osm', 'Współczynnik sprzężenia k przyjmuje wartości:', [
    '$0 \\le k \\le 1$', '$-1 \\le k \\le 1$', '$k \\ge 1$', '$0 \\le k \\le 100$',
  ], 0, 'k = 0 – brak sprzężenia, k = 1 – sprzężenie idealne (pełne). Większe od 1 być nie może.', true],
  ['osm', 'Przy idealnym (pełnym) sprzężeniu cewek (k = 1) indukcyjność wzajemna jest:', [
    'średnią geometryczną indukcyjności własnych: $M=\\sqrt{L_1L_2}$',
    'średnią arytmetyczną: $M = (L_1+L_2)/2$',
    'równa zeru',
    'sumą indukcyjności własnych',
  ], 0, 'Podstawiamy k = 1 do $M=k\\sqrt{L_1L_2}$ – wychodzi średnia geometryczna. Tak jest zapisane na slajdzie.'],
  ['osm', 'Przy braku sprzężenia magnetycznego między cewkami:', [
    '$k = 0$, więc $M = 0$', '$k = 1$', '$M = \\sqrt{L_1L_2}$', '$L_1 = L_2$',
  ], 0, 'Brak sprzężenia oznacza k = 0, a więc i M = 0.'],
  ['osm', 'Od czego zależy współczynnik sprzężenia k?', [
    'od położenia i wzajemnej odległości cewek',
    'od wartości prądu w cewkach',
    'od częstotliwości napięcia zasilania',
    'od rezystancji uzwojeń',
  ], 0, 'Slajd: k zależy od położenia i odległości wzajemnej obu elementów (pokazano też wykres k w funkcji kąta między cewkami).'],
  ['osm', 'Strumień skojarzony ψ z cewką o z zwojach, przez które przechodzi ten sam strumień Φ, wynosi:', [
    '$\\psi = z\\,\\Phi$', '$\\psi = \\Phi / z$', '$\\psi = \\Phi + z$', '$\\psi = L\\,\\Phi$',
  ], 0, 'Strumień skojarzony to suma strumieni każdego zwoju; przy z jednakowych zwojach: $\\psi = z\\Phi$.'],
  ['osm', 'O wzajemnym zwrocie strumieni magnetycznych (czy się dodają, czy odejmują) decydują:', [
    'kierunek nawinięcia cewek i zwroty prądów w cewkach',
    'tylko wartości prądów',
    'tylko rezystancje uzwojeń',
    'częstotliwość i wartość skuteczna napięcia',
  ], 0, 'Slajd wymienia dokładnie dwa czynniki: kierunek nawinięcia cewek oraz zwroty prądów w cewkach.', true],
  ['osm', 'Zaciski jednoimienne dwóch cewek sprzężonych to takie zaciski, że:', [
    'przy jednakowym zwrocie prądów względem tych zacisków strumień własny i obcy w każdej cewce się sumują',
    'są połączone tym samym przewodem',
    'mają zawsze ten sam potencjał',
    'przy jednakowym zwrocie prądów strumienie się odejmują',
  ], 0, 'Definicja z wykładu. Oznacza się je jednakowymi symbolami: kropkami, gwiazdkami itp.', true],
  ['osm', 'Zaciski jednoimienne wyznacza się doświadczalnie tak, że:', [
    'do jednej cewki dołączamy źródło napięcia przez rezystor i wyłącznik, a do drugiej woltomierz; przy dodatnim wychyleniu jednoimienne są zacisk „+” źródła i zacisk „+” miernika',
    'mierzymy omomierzem rezystancję obu uzwojeń',
    'łączymy cewki szeregowo i mierzymy prąd amperomierzem',
    'mierzymy watomierzem moc pobieraną przez obie cewki',
  ], 0, 'Tak jest opisane na slajdzie „Zaciski jednoimienne – wyznaczanie”. Dodatnie wskazanie woltomierza → jednoimienne są zacisk dołączony do + źródła i zacisk dołączony do + miernika.'],
  ['osm', 'Indukcyjność zastępcza dwóch cewek połączonych szeregowo ZGODNIE wynosi:', [
    '$L_1 + L_2 + 2M$', '$L_1 + L_2 - 2M$', '$L_1 + L_2 + M$', '$\\dfrac{L_1L_2-M^2}{L_1+L_2-2M}$',
  ], 0, 'Szeregowo zgodnie strumienie się dodają: $L_{z1} = L_1+L_2+2M$.', true],
  ['osm', 'Indukcyjność zastępcza dwóch cewek połączonych szeregowo PRZECIWNIE wynosi:', [
    '$L_1 + L_2 - 2M$', '$L_1 + L_2 + 2M$', '$L_1 - L_2$', '$L_1 + L_2 - M$',
  ], 0, 'Szeregowo przeciwnie strumienie się odejmują: $L_{z2} = L_1+L_2-2M$.', true],
  ['osm', 'Mając zmierzone $L_{z1}$ (szeregowo zgodnie) i $L_{z2}$ (szeregowo przeciwnie), indukcyjność wzajemna wynosi:', [
    '$M = \\dfrac{L_{z1}-L_{z2}}{4}$', '$M = \\dfrac{L_{z1}-L_{z2}}{2}$', '$M = \\dfrac{L_{z1}+L_{z2}}{4}$', '$M = L_{z1}-L_{z2}$',
  ], 0, '$L_{z1}-L_{z2} = (L_1+L_2+2M)-(L_1+L_2-2M) = 4M$.', true],
  ['osm', 'Reaktancja wzajemna cewek sprzężonych to:', [
    '$X_M = \\omega M$', '$X_M = \\dfrac{1}{\\omega M}$', '$X_M = \\omega^2 M$', '$X_M = M/\\omega$',
  ], 0, 'Analogicznie do $X_L = \\omega L$: reaktancja wzajemna $X_M = \\omega M$.'],
  ['osm', 'Indukcyjność zastępcza dwóch cewek połączonych RÓWNOLEGLE ZGODNIE wynosi:', [
    '$\\dfrac{L_1L_2-M^2}{L_1+L_2-2M}$', '$\\dfrac{L_1L_2-M^2}{L_1+L_2+2M}$', '$\\dfrac{L_1L_2+M^2}{L_1+L_2}$', '$L_1+L_2+2M$',
  ], 0, 'Równolegle zgodnie: w mianowniku MINUS 2M (choć strumienie się dodają – łatwo pomylić!).', true],
  ['osm', 'Indukcyjność zastępcza dwóch cewek połączonych RÓWNOLEGLE PRZECIWNIE wynosi:', [
    '$\\dfrac{L_1L_2-M^2}{L_1+L_2+2M}$', '$\\dfrac{L_1L_2-M^2}{L_1+L_2-2M}$', '$L_1+L_2-2M$', '$\\dfrac{L_1L_2}{L_1+L_2}$',
  ], 0, 'Równolegle przeciwnie: w mianowniku PLUS 2M. Licznik w obu przypadkach ten sam: $L_1L_2-M^2$.', true],
  ['osm', 'Wzory na połączenie równoległe cewek sprzężonych wyprowadzono przy warunku:', [
    '$L_1L_2 > M^2$', '$L_1 = L_2$', '$M > L_1$', '$k = 1$',
  ], 0, 'Na slajdzie: „przy spełnieniu warunku $L_1L_2 > M^2$”.'],
  ['osm', 'Dla środowiska jednorodnego indukcyjności wzajemne spełniają:', [
    '$M_{12} = M_{21} = M$', '$M_{12} = -M_{21}$', '$M_{12} = 2M_{21}$', '$M_{12}M_{21} = 1$',
  ], 0, 'Slajd: dla środowiska jednorodnego $M_{12}=M_{21}=M$.'],
  ['osm', 'Magnesowanie zgodne (cewki jednoimienne) względem wspólnego węzła oznacza, że:', [
    'zaciski jednoimienne obu cewek są jednakowo usytuowane względem wspólnego węzła',
    'zaciski jednoimienne są przeciwnie usytuowane względem wspólnego węzła',
    'cewki mają równe indukcyjności',
    'prądy obu cewek wpływają do węzła',
  ], 0, 'Zgodne (jednoimienne) – jednakowo usytuowane zaciski jednoimienne; przeciwne (różnoimienne) – przeciwnie usytuowane.', true],
  ['osm', 'Eliminacja sprzężenia cewek JEDNOIMIENNYCH połączonych we wspólnym węźle daje układ zastępczy, w którym:', [
    'w gałęziach z cewkami jest $L-M$ (impedancja wzajemna ze znakiem minus), a w gałęzi wspólnej $+M$',
    'w gałęziach z cewkami jest $L+M$, a w gałęzi wspólnej $-M$',
    'w gałęziach z cewkami jest $L-M$, a w gałęzi wspólnej $-M$',
    'sprzężenia nie da się wyeliminować',
  ], 0, 'Jednoimienne: $L_1-M$, $L_2-M$ w gałęziach, $+M$ w gałęzi wspólnej. Dla różnoimiennych znaki odwrotnie.', true],
  ['osm', 'Eliminacja sprzężenia cewek RÓŻNOIMIENNYCH połączonych we wspólnym węźle daje:', [
    'w gałęziach z cewkami $L+M$, w gałęzi wspólnej $-M$',
    'w gałęziach z cewkami $L-M$, w gałęzi wspólnej $+M$',
    'w gałęziach z cewkami $L+M$, w gałęzi wspólnej $+M$',
    'w gałęziach z cewkami $L$, w gałęzi wspólnej $2M$',
  ], 0, 'Różnoimienne (sprzężenie przeciwne): plus w gałęziach z cewkami, minus w gałęzi wspólnej.', true],
  ['osm', 'Eliminacja sprzężeń magnetycznych NIE może zmienić:', [
    'prądu żadnej gałęzi obwodu ani napięć między punktami niepodlegającymi przekształceniu',
    'napięć na cewkach w przekształcanej części obwodu',
    'indukcyjności w gałęziach z cewkami',
    'schematu obwodu',
  ], 0, 'Układ zastępczy jest równoważny PRĄDOWO. Napięcia w przekształcanej części są w obu obwodach całkowicie różne.', true],
  ['osm', 'Na postać obwodu po eliminacji sprzężeń magnetycznych ma wpływ:', [
    'wyłącznie usytuowanie początków uzwojeń względem wspólnego węzła (jednoimienność lub różnoimienność)',
    'przyjęty zwrot prądów w gałęziach',
    'wartość napięcia zasilania',
    'kolejność numerowania cewek',
  ], 0, 'Slajd: przyjęty zwrot prądów nie ma żadnego wpływu – liczy się tylko położenie początków uzwojeń względem wspólnego węzła.'],
  ['osm', 'Rzeczywiste napięcia na cewkach sprzężonych (w części przekształcanej) należy wyznaczać:', [
    'z obwodu oryginalnego, uwzględniając sprzężenie magnetyczne',
    'z obwodu zastępczego bez sprzężeń',
    'zawsze jako $\\omega L I$',
    'z prawa Ohma dla gałęzi wspólnej',
  ], 0, 'Obwód bez sprzężeń jest równoważny tylko pod względem prądów – napięcia liczymy w obwodzie oryginalnym.'],
  ['osm', 'Po co eliminuje się sprzężenia magnetyczne przed analizą obwodu?', [
    'żeby móc zastosować metody oczkową, węzłową, Thevenina, Nortona – pozbywając się wpływu prądu jednej cewki na napięcie drugiej',
    'żeby zmniejszyć straty mocy w obwodzie',
    'bo sprzężenie zmienia częstotliwość',
    'żeby zwiększyć współczynnik sprzężenia',
  ], 0, 'Wykład 2: bezpośrednie stosowanie poznanych metod wymaga najpierw wyeliminowania sprzężenia.'],
  ['osm', 'Model równoważny ze źródłami sterowanymi, sprzężenie zgodne – równanie pierwszej cewki:', [
    '$U_1 = (R_1 + j\\omega L_1)I_1 + j\\omega M I_2$',
    '$U_1 = (R_1 + j\\omega L_1)I_1 - j\\omega M I_2$',
    '$U_1 = (R_1 + j\\omega L_1)I_1 + j\\omega M I_1$',
    '$U_1 = R_1 I_1 + j\\omega M I_2$',
  ], 0, 'W cewce 1 pojawia się źródło napięcia sterowane prądem DRUGIEJ cewki: $j\\omega M I_2$. Sprzężenie zgodne → plus, przeciwne → minus.'],
  ['osm', 'W połączeniu transformatorowym (wykład 1) równanie strony wtórnej z impedancją $Z_2$ ma postać:', [
    '$j\\omega M I_1 = (R_2 + j\\omega L_2 + Z_2) I_2$',
    '$j\\omega M I_2 = (R_2 + j\\omega L_2 + Z_2) I_1$',
    '$U_1 = (R_2 + j\\omega L_2) I_2$',
    '$0 = (R_2 + Z_2) I_2$',
  ], 0, 'Napięcie indukowane prądem pierwotnym $j\\omega M I_1$ „napędza” obwód wtórny: $R_2 + j\\omega L_2 + Z_2$.'],
  ['osm', 'Przy większej liczbie cewek sprzężonych należy:', [
    'oznaczyć indukcyjności wzajemne (między którymi cewkami jest sprzężenie) i oznaczyć zaciski jednoimienne różnymi symbolami dla każdej pary',
    'zawsze pominąć sprzężenia',
    'połączyć wszystkie cewki szeregowo',
    'przyjąć k = 1 dla wszystkich par',
  ], 0, 'To dwie zasady z ostatniego slajdu wykładu 2.'],

  // =========================================================================
  // OBWODY TRÓJFAZOWE (wykład 3–4)
  // =========================================================================
  ['tf', 'Obwód trójfazowy to zespół trzech obwodów, w których działają trzy napięcia źródłowe sinusoidalne:', [
    'o tej samej amplitudzie i częstotliwości, przesunięte względem siebie o 120°',
    'o różnych amplitudach, przesunięte o 90°',
    'o tej samej amplitudzie i różnych częstotliwościach',
    'o tej samej fazie i amplitudzie',
  ], 0, 'Definicja z wykładu 3: ta sama amplituda i częstotliwość, przesunięcie 120° (1/3 okresu).', true],
  ['tf', 'Przesunięcie napięć fazowych o 120° odpowiada w czasie:', [
    '1/3 okresu', '1/2 okresu', '1/4 okresu', '1/6 okresu',
  ], 0, '360° = cały okres, 120° = 1/3 okresu.'],
  ['tf', 'W układzie symetrycznym suma $e_A(t)+e_B(t)+e_C(t)$:', [
    'jest w każdej chwili równa zeru', 'wynosi $3E_m$', 'wynosi $\\sqrt3 E$', 'jest równa $e_A(t)$',
  ], 0, 'Trzy symetryczne wskazy przesunięte o 120° sumują się do zera: $E_A+E_B+E_C=0$.', true],
  ['tf', 'Jeżeli $E_A = E\\,e^{j\\alpha}$, to w układzie symetrycznym zgodnej kolejności:', [
    '$E_B = E_A e^{-j120^\\circ}$, $E_C = E_A e^{j120^\\circ}$',
    '$E_B = E_A e^{j120^\\circ}$, $E_C = E_A e^{-j120^\\circ}$',
    '$E_B = E_A e^{-j90^\\circ}$, $E_C = E_A e^{j90^\\circ}$',
    '$E_B = E_C = E_A$',
  ], 0, 'Faza B opóźnia się o 120°, faza C wyprzedza o 120° (czyli opóźnia o 240°).', true],
  ['tf', 'Na ćwiczeniach przyjmowaliśmy $E_A = 220\\,e^{j90^\\circ}$ V. Ile wynosi $E_B$?', [
    '$220\\,e^{-j30^\\circ}$ V', '$220\\,e^{j210^\\circ}$ V', '$220\\,e^{j30^\\circ}$ V', '$220\\,e^{-j120^\\circ}$ V',
  ], 0, '$90^\\circ - 120^\\circ = -30^\\circ$. Uwaga: $e^{j210^\\circ}$ to $E_C$ (= $e^{-j150^\\circ}$).', true],
  ['tf', 'Na ćwiczeniach $E_A = 220\\,e^{j90^\\circ}$ V. Ile wynosi $E_C$?', [
    '$220\\,e^{-j150^\\circ}$ V', '$220\\,e^{j150^\\circ}$ V', '$220\\,e^{-j30^\\circ}$ V', '$220\\,e^{j30^\\circ}$ V',
  ], 0, '$90^\\circ + 120^\\circ = 210^\\circ$, czyli $-150^\\circ$.'],
  ['tf', 'Którą fazę przyjmuje się zwykle jako fazę odniesienia?', ['A', 'B', 'C', 'neutralną N'], 0, 'Slajd: „Jedną z faz, zazwyczaj fazę A, przyjmujemy jako tzw. fazę odniesienia”.'],
  ['tf', 'Układ, w którym wartości maksymalne napięć następują w kolejności A–B–C, nazywamy układem:', [
    'kolejności zgodnej (prawoskrętnym)', 'kolejności przeciwnej (lewoskrętnym)', 'kolejności zerowej', 'nieskojarzonym',
  ], 0, 'Kolejność a–b–c to układ kolejności zgodnej, czyli prawoskrętny. Istnieją też układy lewoskrętne.'],
  ['tf', 'Układ trójfazowy nieskojarzony to taki, w którym:', [
    'każde uzwojenie generatora z odbiornikiem tworzy oddzielny obwód (6 przewodów); nie stosuje się go w praktyce',
    'brak przewodu neutralnego',
    'generator i odbiornik połączono w trójkąt',
    'odbiornik jest niesymetryczny',
  ], 0, 'Nieskojarzony = trzy osobne obwody, 6 przewodów. Skojarzenie zmniejsza liczbę przewodów do 4 lub 3.'],
  ['tf', 'Skojarzenie obwodów trójfazowych zmniejsza liczbę przewodów z 6 do:', ['4 lub 3', '2', '5', '1'], 0, 'Gwiazda z przewodem neutralnym – 4 przewody; gwiazda bez N lub trójkąt – 3.'],
  ['tf', 'Ile układów połączeń generatora i odbiornika wyróżniono na wykładzie?', ['5', '3', '4', '6'], 0, 'Δ–Δ, Y–Y bez N, Y–Y z N, Δ–Y, Y–Δ.'],
  ['tf', 'Obwód trójfazowy jest symetryczny, gdy:', [
    'napięcia źródłowe są symetryczne i trzy odbiorniki mają jednakowe impedancje ZESPOLONE',
    'odbiorniki mają jednakowe moduły impedancji (kąty mogą być różne)',
    'jest przewód neutralny',
    'generator jest połączony w gwiazdę',
  ], 0, 'Muszą być spełnione oba warunki, a impedancje muszą być równe jako liczby zespolone. Same równe moduły nie wystarczą!', true],
  ['tf', 'Napięcie liniowe (międzyfazowe) to napięcie:', [
    'między dwoma przewodami fazowymi', 'między przewodem fazowym a neutralnym', 'między punktami neutralnymi N i N′', 'na impedancji przewodu neutralnego',
  ], 0, 'Liniowe = międzyprzewodowe = międzyfazowe: $U_{AB}, U_{BC}, U_{CA}$.', true],
  ['tf', 'Napięcie fazowe to napięcie:', [
    'między przewodem fazowym a przewodem neutralnym', 'między dwoma przewodami fazowymi', 'między generatorem a odbiornikiem w tym samym przewodzie', 'zawsze równe napięciu liniowemu',
  ], 0, 'Oznaczamy pojedynczym indeksem: $E_A, E_B, E_C$ (generator), $U_A, U_B, U_C$ (odbiornik).', true],
  ['tf', 'Zwrot prądu liniowego (przewodowego) przyjmuje się:', [
    'od generatora do odbiornika', 'od odbiornika do generatora', 'dowolnie', 'zawsze zgodnie z napięciem liniowym',
  ], 0, 'Slajd „Pojęcia”: prąd liniowy – zwrot od generatora do odbiornika.'],
  ['tf', 'Zwrot prądu w przewodzie neutralnym przyjmuje się:', [
    'od odbiornika do generatora', 'od generatora do odbiornika', 'zawsze zgodnie z $I_A$', 'nie ma umownego zwrotu',
  ], 0, 'Odwrotnie niż prądy liniowe: od odbiornika do generatora. Oznaczenie „0” lub „N”.'],
  ['tf', 'W oznaczeniu $U_{AB}$ pierwszy indeks (A) wskazuje:', [
    'fazę, do której zwrócony jest wskaz napięcia', 'fazę, z której wychodzi wskaz', 'fazę o większym napięciu', 'numer harmonicznej',
  ], 0, 'Na wykresie topograficznym wskaz $U_{AB}$ rysujemy od punktu B do punktu A.'],
  ['tf', 'W układzie gwiazdowym zasilanym symetrycznie napięcie liniowe:', [
    '$U_{AB} = E_A - E_B = \\sqrt3\\,E_A\\,e^{j30^\\circ}$',
    '$U_{AB} = E_A + E_B = 2E_A$',
    '$U_{AB} = \\sqrt2\\,E_A\\,e^{j45^\\circ}$',
    '$U_{AB} = E_A\\,e^{-j30^\\circ}$',
  ], 0, 'Napięcie liniowe jest $\\sqrt3$ razy większe od fazowego i wyprzedza je o 30°.', true],
  ['tf', 'Napięcie fazowe sieci wynosi 230 V. Napięcie liniowe jest równe około:', ['400 V', '325 V', '460 V', '690 V'], 0, '$U = \\sqrt3 \\cdot 230 \\approx 398 \\approx 400$ V. (325 V to amplituda 230 V – pułapka z $\\sqrt2$.)', true],
  ['tf', 'W układzie Y–Y BEZ przewodu neutralnego w każdej chwili:', [
    '$i_A + i_B + i_C = 0$', '$i_A = i_B = i_C$', '$i_A + i_B + i_C = i_N$', '$u_A + u_B + u_C = 0$ zawsze, także przy odbiorniku niesymetrycznym',
  ], 0, 'Punkt N′ jest węzłem, z którego nie wychodzi przewód N – I prawo Kirchhoffa daje sumę prądów równą zeru.'],
  ['tf', 'Napięcie między punktami neutralnymi $U_0$ (układ Y–Y bez przewodu N) wyznacza się metodą:', [
    'potencjałów węzłowych: $U_0 = \\dfrac{E_A/Z_A + E_B/Z_B + E_C/Z_C}{1/Z_A + 1/Z_B + 1/Z_C}$',
    'superpozycji: $U_0 = E_A + E_B + E_C$',
    'Thevenina: $U_0 = E_A Z_A$',
    'z prawa Ohma: $U_0 = I_A Z_A$',
  ], 0, 'Z przewodem neutralnym w mianowniku dochodzi jeszcze $1/Z_0$ (admitancja przewodu neutralnego).', true],
  ['tf', 'Wzór na $U_0$ w układzie Y–Y Z PRZEWODEM NEUTRALNYM różni się od wzoru bez przewodu tym, że:', [
    'w mianowniku jest dodatkowo $1/Z_0$', 'w liczniku jest dodatkowo $E_0/Z_0$', 'nie ma mianownika', 'nie różni się',
  ], 0, 'Admitancja przewodu neutralnego dochodzi do sumy admitancji w mianowniku.'],
  ['tf', 'Przy odbiorniku symetrycznym ($Z_A=Z_B=Z_C$) napięcie $U_0$ między punktami neutralnymi:', [
    'jest równe zeru, więc napięcia fazowe odbiornika = napięcia fazowe generatora',
    'jest równe $E_A$',
    'jest równe $\\sqrt3 E$',
    'zależy od impedancji przewodu neutralnego',
  ], 0, '$U_0 = \\frac{1}{3}(E_A+E_B+E_C) = 0$.', true],
  ['tf', 'Jeżeli impedancja przewodu neutralnego $Z_N = 0$, to:', [
    '$U_0 = 0$ i napięcia fazowe odbiornika są równe napięciom fazowym źródła – nawet przy odbiorniku niesymetrycznym',
    'prąd w przewodzie neutralnym jest zawsze równy zeru',
    'prądy wszystkich faz są równe',
    'napięcia liniowe są równe fazowym',
  ], 0, 'Dlatego na ćwiczeniach zapisywaliśmy $U_N = 0$ i $U_A = E_A$ itd. Prąd $I_N$ wcale nie musi być wtedy zerem!', true],
  ['tf', 'Prąd w przewodzie neutralnym wyznaczamy z:', [
    'I prawa Kirchhoffa: $I_0 = I_A + I_B + I_C$', 'prawa Ohma: $I_0 = E_A / Z_N$', '$I_0 = \\sqrt3 I_A$', '$I_0 = I_A - I_B$',
  ], 0, 'Suma prądów fazowych wraca przewodem neutralnym.', true],
  ['tf', 'Przy odbiorniku symetrycznym prąd w przewodzie neutralnym:', [
    'jest równy zeru niezależnie od tego, czy przewód neutralny istnieje',
    'jest równy $3I_A$',
    'jest równy zeru tylko gdy $Z_N = 0$',
    'jest równy $\\sqrt3 I_A$',
  ], 0, 'Trzy jednakowe prądy przesunięte o 120° sumują się do zera.', true],
  ['tf', 'W układzie gwiazda–gwiazda prądy liniowe są:', [
    'jednocześnie prądami fazowymi', 'równe $\\sqrt3$ razy prądom fazowym', 'różnicami prądów fazowych', 'zawsze równe zeru',
  ], 0, 'W gwieździe przez przewód fazowy i fazę odbiornika płynie ten sam prąd.'],
  ['tf', 'W odbiorniku połączonym w trójkąt napięcia fazowe odbiornika są:', [
    'równe napięciom liniowym (międzyfazowym)', 'równe napięciom liniowym podzielonym przez $\\sqrt3$', 'równe zeru', 'równe napięciu $U_0$',
  ], 0, 'Każda faza trójkąta jest włączona między dwa przewody fazowe.', true],
  ['tf', 'W trójkącie prąd liniowy $I_A$ wynosi:', [
    '$I_A = I_{AB} - I_{CA}$', '$I_A = I_{AB} + I_{CA}$', '$I_A = I_{AB} - I_{BC}$', '$I_A = I_{CA} - I_{AB}$',
  ], 0, 'I prawo Kirchhoffa w węźle A: wpływa $I_A$ i $I_{CA}$, wypływa $I_{AB}$. Analogicznie $I_B = I_{BC}-I_{AB}$, $I_C = I_{CA}-I_{BC}$.', true],
  ['tf', 'W układzie trójkątowym, gdy znamy tylko prądy liniowe:', [
    'nie można wyznaczyć prądów fazowych', 'prądy fazowe są równe liniowym', 'prądy fazowe są $\\sqrt3$ razy większe', 'prądy fazowe są sumą liniowych',
  ], 0, 'Slajd: mając prądy fazowe można wyznaczyć liniowe, ale NIE odwrotnie.'],
  ['tf', 'W symetrycznym trójkącie prąd liniowy jest względem prądu fazowego:', [
    '$\\sqrt3$ razy większy', '$\\sqrt3$ razy mniejszy', 'taki sam', '3 razy większy',
  ], 0, '$|I_A| = |I_{AB} - I_{CA}| = \\sqrt3\\,|I_{AB}|$ – różnica dwóch równych wskazów przesuniętych o 120°.'],
  ['tf', 'W układzie gwiazda–trójkąt prąd $I_{AB}$ odbiornika obliczamy jako:', [
    '$I_{AB} = \\dfrac{E_A - E_B}{Z_{AB}}$', '$I_{AB} = \\dfrac{E_A}{Z_{AB}}$', '$I_{AB} = \\dfrac{E_A + E_B}{Z_{AB}}$', '$I_{AB} = I_A - I_B$',
  ], 0, 'Faza odbiornika w trójkącie dostaje napięcie międzyfazowe generatora $U_{AB} = E_A - E_B$.'],
  ['tf', 'Moc symboliczną (zespoloną) odbiornika gwiazdowego obliczamy jako:', [
    '$S = U_A I_A^* + U_B I_B^* + U_C I_C^*$', '$S = U_A I_A + U_B I_B + U_C I_C$', '$S = U_A^* I_A + U_B^* I_B + U_C^* I_C$', '$S = \\sqrt3 U I$',
  ], 0, 'Napięcie razy prąd SPRZĘŻONY. Potem $P = \\mathrm{Re}\\,S$, $Q = \\mathrm{Im}\\,S$.', true],
  ['tf', 'Która moc NIE spełnia zasady bilansu (nie jest addytywna)?', [
    'pozorna S', 'czynna P', 'bierna Q', 'symboliczna (zespolona) S',
  ], 0, 'Moce czynna, bierna i symboliczna są zachowawcze. Moc pozorna nie – wartości skutecznych nie można po prostu dodawać.', true],
  ['tf', 'Moc czynna symetrycznego odbiornika trójfazowego (U, I – wielkości liniowe):', [
    '$P = \\sqrt3\\,U I\\cos\\varphi$', '$P = 3\\,U I\\cos\\varphi$', '$P = U I\\cos\\varphi$', '$P = \\sqrt3\\,U I\\sin\\varphi$',
  ], 0, '$P = 3U_fI\\cos\\varphi = 3\\frac{U}{\\sqrt3}I\\cos\\varphi = \\sqrt3 UI\\cos\\varphi$.', true],
  ['tf', 'W symetrycznym układzie trójfazowym obliczenia wystarczy wykonać:', [
    'dla fazy A – w fazach B i C wielkości są przesunięte o −120° i +120°',
    'dla wszystkich trzech faz osobno',
    'tylko dla przewodu neutralnego',
    'dla napięć liniowych, a prądy są zawsze równe zeru',
  ], 0, 'To skraca obliczenia – zapisane na slajdzie o wykresach gwiazda–trójkąt.'],
  ['tf', 'Na wykresie topograficznym układu Y–Y prąd obliczony z I prawa Kirchhoffa (np. $I_N$) zaznaczamy:', [
    'jako ostatni, sumując wskazy pozostałych prądów', 'jako pierwszy', 'tylko gdy jest równy zeru', 'nigdy się go nie rysuje',
  ], 0, 'Kolejność: gwiazda napięć generatora i $U_N$, napięcia fazowe i liniowe, prądy z prawa Ohma, na końcu prąd z prawa Kirchhoffa.'],
  ['tf', 'Napięcia fazowe odbiornika w układzie Y–Y bez przewodu N wynoszą:', [
    '$U_A = E_A - U_0$ (analogicznie B, C)', '$U_A = E_A + U_0$', '$U_A = E_A$ zawsze', '$U_A = U_{AB}/\\sqrt3$ zawsze',
  ], 0, 'Potencjał punktu N′ jest przesunięty o $U_0$, więc napięcie na fazie odbiornika to $E_A - U_0$.'],

  // =========================================================================
  // POMIARY MOCY (wykład 5)
  // =========================================================================
  ['pom', 'Do pomiaru mocy czynnej w SYMETRYCZNYM układzie gwiazdowym z przewodem neutralnym wystarczy:', [
    'jeden watomierz, a $P = 3P_1$', 'dwa watomierze, a $P = P_1 + P_2$', 'trzy watomierze', 'jeden watomierz, a $P = \\sqrt3 P_1$',
  ], 0, 'W układzie symetrycznym moc każdej fazy jest taka sama – mierzymy jedną i mnożymy przez 3.', true],
  ['pom', 'Moc czynną w NIESYMETRYCZNYM układzie czteroprzewodowym mierzy się:', [
    'trzema watomierzami: $P = P_1 + P_2 + P_3$', 'jednym watomierzem: $P = 3P_1$', 'dwoma watomierzami w układzie Arona', 'jednym waromierzem',
  ], 0, 'Każdy watomierz mierzy moc jednej fazy, a moce faz są różne.', true],
  ['pom', 'Układ Arona (dwa watomierze) stosuje się do pomiaru mocy czynnej w układach:', [
    'trójprzewodowych – gwiazdowych lub trójkątowych, symetrycznych lub niesymetrycznych',
    'tylko czteroprzewodowych',
    'tylko symetrycznych z przewodem neutralnym',
    'tylko jednofazowych',
  ], 0, 'Działa dzięki $I_A + I_B + I_C = 0$, a to zachodzi w układzie trójprzewodowym.', true],
  ['pom', 'W układzie Arona moc czynna odbiornika jest równa:', [
    '$P = P_1 + P_2$ (suma algebraiczna wskazań)', '$P = 3P_1$', '$P = \\sqrt3(P_1+P_2)$', '$P = |P_1| + |P_2|$',
  ], 0, 'Suma ALGEBRAICZNA – jedno wskazanie może być ujemne.', true],
  ['pom', 'Wzór układu Arona wynika z faktu, że w układzie trójprzewodowym:', [
    '$I_A + I_B + I_C = 0$', '$U_A + U_B + U_C = 0$ zawsze', '$I_A = I_B = I_C$', '$P_1 = P_2$',
  ], 0, 'Podstawiamy $I_C^* = -(I_A^* + I_B^*)$ do $S = U_AI_A^* + U_BI_B^* + U_CI_C^*$ i dostajemy $S = U_{AC}I_A^* + U_{BC}I_B^*$.'],
  ['pom', 'W układzie Arona watomierz 1 jest załączony na prąd $I_A$ i napięcie:', [
    '$U_{AC}$', '$U_{AB}$', '$U_A$', '$U_{BC}$',
  ], 0, 'W1: $I_A$ i $U_{AC}$; W2: $I_B$ i $U_{BC}$ – oba napięcia „względem fazy C”, w której nie ma watomierza. (W tekście slajdu raz napisano $U_{CA}$, ale z wyprowadzenia $S = U_{AC}I_A^* + U_{BC}I_B^*$ wynika $U_{AC}$.)'],
  ['pom', 'Dla odbiornika symetrycznego w układzie Arona wskazania obu watomierzy są równe, gdy:', [
    '$\\varphi = 0$ (odbiornik rezystancyjny)', '$\\varphi = 60^\\circ$', '$\\varphi = 90^\\circ$', 'zawsze',
  ], 0, '$P_1 = UI\\cos(30^\\circ-\\varphi)$, $P_2 = UI\\cos(30^\\circ+\\varphi)$ – równe tylko dla $\\varphi = 0$.'],
  ['pom', 'Dla odbiornika symetrycznego oba wskazania watomierzy w układzie Arona są dodatnie, gdy:', [
    '$-60^\\circ < \\varphi < 60^\\circ$', '$-90^\\circ < \\varphi < 90^\\circ$', '$-30^\\circ < \\varphi < 30^\\circ$', 'tylko dla $\\varphi = 0$',
  ], 0, 'Dla $|\\varphi| > 60^\\circ$ wskazania mają różne znaki.', true],
  ['pom', 'Przy $\\varphi = \\pm 90^\\circ$ (odbiornik czysto bierny) w układzie Arona:', [
    'wskazania są równe co do modułu, ale mają przeciwne znaki, więc $P = 0$',
    'oba wskazania są równe zeru',
    'oba wskazania są dodatnie i równe',
    'jeden watomierz pokazuje $\\sqrt3 UI$',
  ], 0, 'Slajd: przy $\\varphi = \\pm 90^\\circ$ $P = P_1 + P_2 = 0$, bo wskazania się znoszą.'],
  ['pom', 'Dla odbiornika symetrycznego suma wskazań w układzie Arona:', [
    '$UI\\cos(30^\\circ-\\varphi) + UI\\cos(30^\\circ+\\varphi) = \\sqrt3\\,UI\\cos\\varphi$',
    '$2UI\\cos\\varphi$',
    '$3UI\\cos\\varphi$',
    '$UI\\cos 30^\\circ$',
  ], 0, 'Z wykresu wskazowego: kąty między napięciami i prądami to $30^\\circ\\mp\\varphi$.'],
  ['pom', 'Watomierz pracujący jako waromierz w układzie symetrycznym ma cewkę prądową w fazie A, a napięciową na:', [
    '$U_{BC}$, a moc bierna całego układu $Q = \\sqrt3\\,Q_1$', '$U_A$, a $Q = 3Q_1$', '$U_{AB}$, a $Q = Q_1$', '$U_{CA}$, a $Q = 3Q_1$',
  ], 0, '$U_{BC}$ jest przesunięte o 90° względem $E_A$, więc watomierz mierzy $|U||I|\\sin\\varphi$. Całość: $Q = \\sqrt3 Q_1 = \\sqrt3 UI\\sin\\varphi$.', true],
  ['pom', 'Moc pozorna symetrycznego odbiornika trójfazowego:', [
    '$S = \\sqrt3\\,U I$ (U – napięcie międzyfazowe, I – prąd fazowy/liniowy)', '$S = 3UI$', '$S = UI$', '$S = \\sqrt3\\,U I\\cos\\varphi$',
  ], 0, 'Wystarczy zmierzyć napięcie międzyfazowe i prąd, a ich iloczyn pomnożyć przez $\\sqrt3$.'],
  ['pom', '„Sztuczne zero” do pomiaru mocy jednym watomierzem tworzą:', [
    'trzy rezystory o jednakowej rezystancji połączone w gwiazdę', 'trzy kondensatory w trójkąt', 'dwa watomierze w układzie Arona', 'przewód neutralny o zerowej impedancji',
  ], 0, 'Stosuje się je przy symetrycznym odbiorniku z niedostępnym punktem neutralnym (gwiazda lub trójkąt). $P = 3P_1$.', true],
  ['pom', 'W symetrycznym układzie trójprzewodowym z dostępnym punktem neutralnym N′ odbiornika moc czynna:', [
    '$P = 3P_1$ (jeden watomierz)', '$P = P_1 + P_2 + P_3$', '$P = \\sqrt3 P_1$', 'nie da się jej zmierzyć',
  ], 0, 'Jeden watomierz na napięcie fazowe (do N′) i prąd fazy, wynik razy 3.'],
  ['pom', 'Moc bierną w niesymetrycznym układzie czteroprzewodowym mierzy się trzema waromierzami. Suma ich wskazań $Q_{123}$ jest równa:', [
    '$\\sqrt3\\,Q$ (więc $Q = Q_{123}/\\sqrt3$)', '$Q$', '$3Q$', '$Q/\\sqrt3$',
  ], 0, 'Każdy waromierz dostaje napięcie międzyfazowe, czyli $\\sqrt3$ razy większe od fazowego.'],

  // =========================================================================
  // SKŁADOWE SYMETRYCZNE (wykład 6–7)
  // =========================================================================
  ['ss', 'Istota metody składowych symetrycznych:', [
    'niesymetryczny układ trójfazowy zastępujemy sumą trzech układów symetrycznych i stosujemy zasadę superpozycji',
    'zastępujemy odbiornik trójkątem',
    'rozkładamy przebieg na szereg Fouriera',
    'eliminujemy sprzężenia magnetyczne',
  ], 0, 'Dla każdego układu symetrycznego obliczenia są proste, a wyniki sumujemy (superpozycja).', true],
  ['ss', 'Asymetrie napięć i prądów w układach trójfazowych mogą wynikać z:', [
    'niesymetrycznych obciążeń, zwarć, przerw, doziemień', 'tylko z niesymetrii generatora', 'tylko z obecności przewodu neutralnego', 'wyłącznie z wyższych harmonicznych',
  ], 0, 'Generatory są budowane symetrycznie – asymetria bierze się z obciążeń i awarii.'],
  ['ss', 'Niesymetryczny układ trójfazowy rozkładamy na układy kolejności:', [
    'zerowej, zgodnej i przeciwnej', 'zgodnej i przeciwnej', 'parzystej i nieparzystej', 'fazowej i liniowej',
  ], 0, 'Indeksy: 0 – zerowa, 1 – zgodna, 2 – przeciwna.', true],
  ['ss', 'Układ kolejności zerowej to:', [
    'trzy równe wskazy o tym samym kierunku i zwrocie (w fazie)', 'trzy równe wskazy przesunięte o 120°, prawoskrętne', 'trzy równe wskazy przesunięte o 120°, lewoskrętne', 'trzy wskazy o sumie zero',
  ], 0, '$U_{A0} = U_{B0} = U_{C0}$ – wszystkie jednakowe.', true],
  ['ss', 'Układ kolejności zgodnej (indeks 1) to:', [
    'trzy równe wskazy przesunięte o 120°, prawoskrętna kolejność faz', 'trzy równe wskazy przesunięte o 120°, lewoskrętna kolejność faz', 'trzy wskazy w fazie', 'trzy wskazy przesunięte o 90°',
  ], 0, '$U_{B1} = a^2U_{A1}$, $U_{C1} = aU_{A1}$.', true],
  ['ss', 'Układ kolejności przeciwnej (indeks 2) to:', [
    'trzy równe wskazy przesunięte o 120°, lewoskrętna kolejność faz', 'trzy równe wskazy przesunięte o 120°, prawoskrętna kolejność', 'trzy wskazy w fazie', 'układ, którego suma nie jest zerem',
  ], 0, '$U_{B2} = aU_{A2}$, $U_{C2} = a^2U_{A2}$ – odwrotnie niż w zgodnej.', true],
  ['ss', 'Operator obrotu $a$ to:', [
    '$a = e^{j120^\\circ} = -0{,}5 + j\\frac{\\sqrt3}{2}$', '$a = e^{j90^\\circ} = j$', '$a = e^{j120^\\circ} = 0{,}5 + j\\frac{\\sqrt3}{2}$', '$a = e^{-j120^\\circ} = -0{,}5 + j\\frac{\\sqrt3}{2}$',
  ], 0, '$\\cos120^\\circ = -0{,}5$, $\\sin120^\\circ = \\frac{\\sqrt3}{2}$.', true],
  ['ss', 'Ile wynosi $1 + a + a^2$?', ['0', '1', '3', '$j\\sqrt3$'], 0, 'Trzy wskazy jednostkowe przesunięte o 120° sumują się do zera. To podstawa wyprowadzeń wzorów na składowe.', true],
  ['ss', 'Ile wynosi $a^3$?', ['1', '0', '$-1$', '$a$'], 0, '$a^3 = e^{j360^\\circ} = 1$.'],
  ['ss', 'Ile wynosi $a - a^2$?', ['$j\\sqrt3$', '$-j\\sqrt3$', '$0$', '$1$'], 0, '$(-0{,}5 + j\\frac{\\sqrt3}{2}) - (-0{,}5 - j\\frac{\\sqrt3}{2}) = j\\sqrt3$.'],
  ['ss', 'Ile wynosi $a^2$?', [
    '$e^{j240^\\circ} = -0{,}5 - j\\frac{\\sqrt3}{2}$', '$e^{j240^\\circ} = 0{,}5 - j\\frac{\\sqrt3}{2}$', '$-1$', '$e^{j60^\\circ}$',
  ], 0, '$a^2 = e^{j240^\\circ} = e^{-j120^\\circ}$.'],
  ['ss', 'Składowa zerowa napięć niesymetrycznych:', [
    '$U_0 = \\frac13(U_A + U_B + U_C)$', '$U_0 = \\frac13(U_A + aU_B + a^2U_C)$', '$U_0 = U_A + U_B + U_C$', '$U_0 = \\frac13(U_A + a^2U_B + aU_C)$',
  ], 0, 'Dodajemy trzy równania stronami – składowe zgodna i przeciwna znikają, bo $1+a+a^2=0$.', true],
  ['ss', 'Składowa zgodna napięć niesymetrycznych:', [
    '$U_1 = \\frac13(U_A + aU_B + a^2U_C)$', '$U_1 = \\frac13(U_A + a^2U_B + aU_C)$', '$U_1 = \\frac13(U_A + U_B + U_C)$', '$U_1 = U_A - U_0$',
  ], 0, 'Zgodna: $a$ przy $U_B$, $a^2$ przy $U_C$. Przeciwna – odwrotnie.', true],
  ['ss', 'Składowa przeciwna napięć niesymetrycznych:', [
    '$U_2 = \\frac13(U_A + a^2U_B + aU_C)$', '$U_2 = \\frac13(U_A + aU_B + a^2U_C)$', '$U_2 = \\frac13(U_A - U_B - U_C)$', '$U_2 = \\frac13(U_A + U_B + U_C)$',
  ], 0, 'Przeciwna: $a^2$ przy $U_B$, $a$ przy $U_C$.', true],
  ['ss', 'Napięcia liniowe (międzyfazowe) w układach gwiazdowych i trójkątowych:', [
    'nie mają składowej kolejności zerowej', 'mają tylko składową zerową', 'nie mają składowej zgodnej', 'mają zawsze równe składowe zgodną i przeciwną',
  ], 0, '$U_{AB} + U_{BC} + U_{CA} = 0$ zawsze, więc ich składowa zerowa = 0.', true],
  ['ss', 'Prądy liniowe w układzie gwiazdowym BEZ przewodu neutralnego:', [
    'nie zawierają składowej kolejności zerowej', 'zawierają tylko składową zerową', 'nie zawierają składowej przeciwnej', 'są zawsze symetryczne',
  ], 0, '$I_A + I_B + I_C = 0$, więc $I_0 = 0$. Składowa zerowa potrzebuje drogi powrotnej – przewodu neutralnego.', true],
  ['ss', 'Współczynnik asymetrii to:', [
    'stosunek składowej przeciwnej do składowej zgodnej: $\\varepsilon = \\frac{U_2}{U_1}\\cdot 100\\%$',
    'stosunek składowej zgodnej do przeciwnej',
    'stosunek składowej zerowej do zgodnej',
    'stosunek napięcia liniowego do fazowego',
  ], 0, 'Analogicznie dla prądów: $\\varepsilon_I = I_2/I_1\\cdot100\\%$.', true],
  ['ss', 'Współczynnik asymetrii w układach trójfazowych nie powinien przekraczać:', ['5%', '1%', '10%', '50%'], 0, 'Wartość podana na wykładzie 7: 5%.', true],
  ['ss', 'Im bardziej niesymetryczny jest układ napięć liniowych, tym:', [
    'większa jest składowa kolejności przeciwnej', 'większa jest składowa zerowa', 'mniejsza jest składowa przeciwna', 'mniejszy współczynnik asymetrii',
  ], 0, 'Układ idealnie symetryczny ma tylko składową zgodną.'],
  ['ss', 'Impedancja dla składowej zerowej odbiornika gwiazdowego symetrycznego z przewodem neutralnym $Z_N$:', [
    '$Z_0 = Z + 3Z_N$', '$Z_0 = Z + Z_N$', '$Z_0 = 3Z + Z_N$', '$Z_0 = Z$',
  ], 0, 'W przewodzie N płynie $3I_0$, więc spadek na nim to $3I_0Z_N$: $U_0 = (Z + 3Z_N)I_0$.', true],
  ['ss', 'Przy składowej zerowej prądów w przewodzie neutralnym płynie prąd:', [
    '$I_N = 3I_0$', '$I_N = I_0$', '$I_N = 0$', '$I_N = \\sqrt3 I_0$',
  ], 0, 'Wszystkie trzy prądy fazowe są równe $I_0$ i w fazie – sumują się w przewodzie neutralnym.', true],
  ['ss', 'Moc symboliczna układu niesymetrycznego wyrażona przez składowe symetryczne:', [
    '$S = 3(U_0I_0^* + U_1I_1^* + U_2I_2^*)$', '$S = U_0I_0^* + U_1I_1^* + U_2I_2^*$', '$S = 3U_1I_1^*$', '$S = \\sqrt3(U_0I_0 + U_1I_1 + U_2I_2)$',
  ], 0, 'Moc = potrojona suma mocy składowych zerowej, zgodnej i przeciwnej. Nie ma „mieszanych” iloczynów.'],
  ['ss', 'Składowe symetryczne można wyznaczać metodami:', [
    'analitycznymi, graficznymi i pomiarowymi', 'tylko analitycznymi', 'tylko pomiarowymi', 'tylko metodą Fouriera',
  ], 0, 'Wykład 6: trzy grupy metod.'],
  ['ss', 'Filtrem składowej zerowej prądu w sieci czteroprzewodowej jest najprościej:', [
    'amperomierz włączony w przewód neutralny', 'woltomierz między fazami', 'watomierz w układzie Arona', 'układ trzech rezystorów w gwiazdę',
  ], 0, 'W przewodzie neutralnym płynie $3I_0$ – amperomierz wskazuje wielkość proporcjonalną do składowej zerowej.'],
  ['ss', 'W instalacjach TRÓJprzewodowych rolę filtrów składowej zerowej prądu spełniają:', [
    'układ Holmgreena i układ Ferrantiego', 'układ Arona', 'sztuczne zero', 'wzór Parsevala',
  ], 0, 'Nazwy podane na slajdzie o filtrach składowej zerowej.'],
  ['ss', 'Filtr składowej zerowej napięcia buduje się tak, że:', [
    'uzwojenie pierwotne jest w gwiazdę z uziemionym punktem neutralnym, a wtórne w otwarty trójkąt z woltomierzem',
    'uzwojenia są w trójkąt–trójkąt',
    'stosuje się dwa watomierze',
    'łączy się trzy kondensatory szeregowo',
  ], 0, 'Otwarty trójkąt sumuje napięcia trzech faz – zostaje tylko $3U_0$.'],
  ['ss', 'W graficznej konstrukcji 1 składową zerową obrazuje odcinek od początku układu do:', [
    'środka ciężkości trójkąta ABC', 'wierzchołka A', 'środka odcinka BC', 'punktu przecięcia wysokości trójkąta',
  ], 0, 'Środek ciężkości leży na przecięciu środkowych – to średnia z trzech wskazów, czyli $U_0$.'],
  ['ss', 'Do czego stosuje się filtry składowych symetrycznych?', [
    'do oceny stanu linii przesyłowej i zabezpieczeń – sygnalizują zakłócenia lub wyłączają urządzenia wrażliwe na składowe zerowe/przeciwne',
    'do pomiaru częstotliwości',
    'do eliminacji sprzężeń magnetycznych',
    'do kompensacji mocy biernej',
  ], 0, 'Slajd: filtry dołącza się do układów pomiarowych lub przekaźników.'],

  // =========================================================================
  // PRZEBIEGI ODKSZTAŁCONE (wykład 11–12)
  // =========================================================================
  ['odk', 'Przebieg odkształcony to przebieg:', [
    'okresowy, ale niesinusoidalny', 'nieokresowy', 'sinusoidalny o zmiennej amplitudzie', 'stały w czasie',
  ], 0, 'W praktyce przebiegi okresowe w mniejszym lub większym stopniu odbiegają od sinusoidy.', true],
  ['odk', 'Analiza obwodów z przebiegami odkształconymi polega na:', [
    'rozkładzie przebiegu w szereg Fouriera i analizie obwodu dla każdej harmonicznej osobno (superpozycja)',
    'zastosowaniu metody składowych symetrycznych',
    'dodaniu wskazów wszystkich harmonicznych na jednym wykresie',
    'zastąpieniu cewek kondensatorami',
  ], 0, 'Dla każdej harmonicznej – metoda symboliczna, potem sumujemy przebiegi czasowe.', true],
  ['odk', 'Źródło napięcia odkształconego można zastąpić:', [
    'szeregowym połączeniem źródeł napięć sinusoidalnych o częstotliwościach $k f$ (i źródła stałego)', 'równoległym połączeniem źródeł prądowych', 'jednym źródłem o wartości skutecznej przebiegu', 'źródłem prądu stałego',
  ], 0, 'Elektryczna interpretacja szeregu Fouriera z wykładu 12.'],
  ['odk', 'Funkcję okresową można rozwinąć w szereg Fouriera, gdy spełnia warunki:', [
    'Dirichleta', 'Parsevala', 'Budeanu', 'Fryzego',
  ], 0, 'Funkcja przedziałami monotoniczna i ciągła z wyjątkiem skończonej liczby nieciągłości pierwszego rodzaju.'],
  ['odk', 'Składnik $A_0$ szeregu Fouriera to:', [
    'składowa stała, czyli wartość średnia funkcji', 'amplituda pierwszej harmonicznej', 'wartość skuteczna przebiegu', 'faza początkowa',
  ], 0, 'Całki z wykładu nie liczymy – wystarczy wiedzieć, że $A_0$ = wartość średnia.', true],
  ['odk', 'Wyższymi harmonicznymi nazywamy harmoniczne rzędu:', ['$k \\ge 2$', '$k \\ge 1$', '$k \\ge 3$', 'tylko nieparzyste'], 0, 'Pierwsza harmoniczna (k = 1) to podstawowa, wyższe – od k = 2.', true],
  ['odk', 'Harmoniczne parzyste to:', ['k = 2, 4, 6, …', 'k = 1, 3, 5, …', 'k = 3, 6, 9, …', 'k = 1, 4, 7, …'], 0, 'Parzyste – k parzyste, nieparzyste – k = 1, 3, 5, …'],
  ['odk', 'Dlaczego w obliczeniach uwzględnia się tylko kilka harmonicznych?', [
    'bo szereg Fouriera jest szybko zbieżny', 'bo wyższe harmoniczne nie istnieją', 'bo całki są za trudne', 'bo tak każe norma',
  ], 0, 'Kolejne harmoniczne mają coraz mniejsze amplitudy – kilka pierwszych daje zadowalające przybliżenie.'],
  ['odk', 'Wartość skuteczna przebiegu odkształconego:', [
    '$U = \\sqrt{U_0^2 + U_1^2 + U_2^2 + \\dots}$', '$U = U_0 + U_1 + U_2 + \\dots$', '$U = \\sqrt{U_0 + U_1 + U_2 + \\dots}$', '$U = \\frac{U_{1m}}{\\sqrt2}$',
  ], 0, 'Pierwiastek z sumy KWADRATÓW wartości skutecznych harmonicznych i kwadratu składowej stałej.', true],
  ['odk', 'Wartość skuteczna przebiegu odkształconego zależy od faz początkowych harmonicznych?', [
    'Nie – fazy nie mają wpływu na wartość skuteczną (choć zmieniają kształt przebiegu)',
    'Tak – przy przeciwnych fazach wartość skuteczna maleje',
    'Tak – sumuje się wskazy',
    'Zależy tylko od fazy pierwszej harmonicznej',
  ], 0, 'Przykład z wykładu: $u_1 + u_3$ i $u_1 - u_3$ mają inny kształt, ale tę samą wartość skuteczną $\\sqrt{U_1^2+U_3^2}$.', true],
  ['odk', 'Wzór $F^2 = A_0^2 + \\sum F_k^2$ nazywamy:', ['wzorem Parsevala', 'wzorem Fryzego', 'warunkiem Dirichleta', 'wzorem Budeanu'], 0, 'Z niego wynika wzór na wartość skuteczną przebiegu odkształconego.'],
  ['odk', 'Moc czynna przy przebiegach odkształconych:', [
    '$P = U_0I_0 + \\sum_k U_kI_k\\cos\\varphi_k$', '$P = UI\\cos\\varphi$ dla wartości skutecznych całych przebiegów', '$P = U_0I_0$', '$P = \\sum U_kI_k$',
  ], 0, 'Suma mocy czynnych każdej harmonicznej (plus składowej stałej).', true],
  ['odk', 'Iloczyny harmonicznych napięcia i prądu RÓŻNYCH rzędów:', [
    'nie wytwarzają mocy czynnej', 'dają moc czynną równą $U_kI_n$', 'dają moc bierną Budeanu', 'podwajają moc czynną',
  ], 0, 'Moc czynna jest przenoszona tylko przez harmoniczne napięcia i prądu TEGO SAMEGO rzędu.', true],
  ['odk', 'W obwodach z przebiegami odkształconymi moc pozorna spełnia:', [
    '$S^2 > P^2 + Q^2$', '$S^2 = P^2 + Q^2$', '$S^2 < P^2 + Q^2$', '$S = P + Q$',
  ], 0, 'Dlatego wprowadzono moc odkształcenia D.', true],
  ['odk', 'Moc odkształcenia D zdefiniował:', ['Budeanu', 'Fourier', 'Aron', 'Kirchhoff'], 0, '$D = \\sqrt{S^2 - (P^2 + Q_B^2)}$, gdzie $Q_B$ – moc bierna Budeanu.'],
  ['odk', 'Równanie Fryzego ma postać:', ['$S^2 = P^2 + Q_F^2$', '$S^2 = P^2 + Q^2 + D^2$ z $D=0$', '$S = P + Q_F$', '$P = S\\cos\\varphi$'], 0, 'Fryze rozłożył prąd na składową czynną i bierną (ortogonalne).'],
  ['odk', 'Reaktancja indukcyjna dla k-tej harmonicznej:', [
    '$X_{Lk} = k\\,X_{L1}$', '$X_{Lk} = X_{L1}/k$', '$X_{Lk} = X_{L1}$', '$X_{Lk} = k^2 X_{L1}$',
  ], 0, '$X_L = \\omega L$ rośnie z częstotliwością: $X_{Lk} = k\\omega_1 L$.', true],
  ['odk', 'Reaktancja pojemnościowa dla k-tej harmonicznej:', [
    '$X_{Ck} = X_{C1}/k$', '$X_{Ck} = k\\,X_{C1}$', '$X_{Ck} = X_{C1}$', '$X_{Ck} = X_{C1}/k^2$',
  ], 0, '$X_C = \\frac{1}{\\omega C}$ maleje z częstotliwością.', true],
  ['odk', 'Rezystancję rezystorów przy kolejnych harmonicznych przyjmujemy:', [
    'stałą, równą rezystancji dla prądu stałego', 'k razy większą', 'k razy mniejszą', 'równą zeru dla wyższych harmonicznych',
  ], 0, 'Slajd: zakłada się, że rezystancja jest stała.'],
  ['odk', 'Dla składowej stałej (DC):', [
    'kondensator stanowi przerwę, a cewka zwarcie', 'kondensator stanowi zwarcie, a cewka przerwę', 'oba elementy są przerwą', 'oba elementy są zwarciem',
  ], 0, 'Dla $\\omega = 0$: $X_L = 0$ (zwarcie), $X_C \\to \\infty$ (przerwa).', true],
  ['odk', 'W szeregowym obwodzie RLC zasilanym napięciem odkształconym ze składową stałą prąd składowej stałej:', [
    'nie płynie, bo kondensator stanowi przerwę', 'wynosi $U_0/R$', 'wynosi $U_0/(R+X_L)$', 'jest największy ze wszystkich składowych',
  ], 0, 'Kondensator w szeregu blokuje DC.'],
  ['odk', 'Rezonans szeregowy (napięć) dla danej harmonicznej oznacza, że ta gałąź:', [
    'stanowi zwarcie (dla tej harmonicznej)', 'stanowi przerwę', 'ma impedancję $2R$', 'nie przewodzi składowej stałej',
  ], 0, 'Szeregowo $X_L = X_C$ → reaktancje się znoszą → zwarcie (zostaje ewentualnie R).', true],
  ['odk', 'Rezonans równoległy (prądów) L‖C dla danej harmonicznej oznacza, że to połączenie:', [
    'stanowi przerwę – prąd tej harmonicznej w gałęzi głównej nie płynie', 'stanowi zwarcie', 'ma impedancję równą R', 'podwaja prąd',
  ], 0, 'Na wykładzie: „rezonans szeregowy – zwarcie, rezonans równoległy – przerwa”. W przykładzie dla 1. harmonicznej $I^{(1)} = 0$.', true],
  ['odk', 'Czy prąd wypadkowy można obliczyć, dodając wskazy prądów różnych harmonicznych?', [
    'Nie – wskazy różnych częstotliwości obracają się z różnymi prędkościami; sumujemy przebiegi czasowe',
    'Tak, zawsze',
    'Tak, ale tylko dla harmonicznych nieparzystych',
    'Tak, jeśli są w fazie',
  ], 0, 'Metodę symboliczną stosujemy dla każdej harmonicznej OSOBNO. Wynik: $i(t) = I_0 + i_1(t) + i_3(t) + \\dots$', true],
  ['odk', 'W liniowym obwodzie R, L, C, M zasilanym napięciem odkształconym w odpowiedzi:', [
    'nie mogą pojawić się harmoniczne, których nie było w wymuszeniu', 'pojawiają się zawsze nowe harmoniczne', 'występuje tylko pierwsza harmoniczna', 'znika składowa stała',
  ], 0, 'Obwód liniowy nie tworzy nowych częstotliwości – może najwyżej jakąś „wyciąć” (np. rezonansem).'],
  ['odk', 'Współczynnik amplitudy $k_a$ to:', [
    '$k_a = \\dfrac{U_m}{U}$ – wartość maksymalna / wartość skuteczna', '$k_a = \\dfrac{U}{U_{śr}}$', '$k_a = \\dfrac{U_1}{U}$', '$k_a = \\dfrac{U}{U_m}$',
  ], 0, 'Dla sinusoidy $k_a = \\sqrt2 \\approx 1{,}41$.', true],
  ['odk', 'Współczynnik kształtu $k_k$ to:', [
    '$k_k = \\dfrac{U}{U_{śr}}$ – wartość skuteczna / wartość średnia z dodatniej połówki', '$k_k = \\dfrac{U_m}{U}$', '$k_k = \\dfrac{U_1}{U}$', '$k_k = \\dfrac{U_{śr}}{U}$',
  ], 0, 'Dla sinusoidy $k_k = \\frac{\\pi}{2\\sqrt2} \\approx 1{,}11$.', true],
  ['odk', 'Współczynnik zniekształcenia $k_z$ to:', [
    '$k_z = \\dfrac{U_1}{U}$ – wartość skuteczna 1. harmonicznej / wartość skuteczna całego przebiegu', '$k_z = \\dfrac{U_m}{U}$', '$k_z = \\dfrac{U}{U_{śr}}$', '$k_z = \\dfrac{U}{U_1}$',
  ], 0, 'Dla czystej sinusoidy $k_z = 1$; im bardziej odkształcony przebieg, tym mniejszy $k_z$.', true],
  ['odk', 'Dla czystej sinusoidy współczynnik zniekształcenia $k_z$ wynosi:', ['1', '0', '$\\sqrt2$', '1,11'], 0, 'Cała wartość skuteczna pochodzi od 1. harmonicznej: $U_1 = U$.'],
  ['odk', 'Amplituda k-tej harmonicznej po zamianie $A_k\\cos + B_k\\sin$ na jeden sinus to:', [
    '$C_k = \\sqrt{A_k^2 + B_k^2}$', '$C_k = A_k + B_k$', '$C_k = A_k B_k$', '$C_k = \\sqrt{A_k + B_k}$',
  ], 0, '$A_k\\cos k\\omega t + B_k\\sin k\\omega t = C_k\\sin(k\\omega t + \\varphi_k)$.'],
  ['odk', 'Celem analizy harmonicznej jest:', [
    'wyznaczenie widma przebiegu, czyli współczynników szeregu Fouriera', 'wyznaczenie składowych symetrycznych', 'pomiar mocy biernej', 'eliminacja sprzężeń',
  ], 0, 'Widmo = zestaw amplitud (i faz) kolejnych harmonicznych.'],
  ['odk', 'Amperomierz w obwodzie z prądem $i(t) = 4 + 5\\sqrt2\\sin(3\\omega t + 45^\\circ)$ A wskaże (przykład z wykładu):', [
    '6,4 A', '9 A', '11,07 A', '5 A',
  ], 0, '$\\sqrt{4^2 + 5^2} = \\sqrt{41} \\approx 6{,}4$ A. Uwaga: 5 to już wartość skuteczna 3. harmonicznej ($5\\sqrt2$ to amplituda).', true],
  ['odk', 'W przykładzie z wykładu $u = 120 + 50\\sqrt2\\sin\\omega t + 300\\sin3\\omega t$ V. Woltomierz wskaże:', [
    '$\\sqrt{120^2 + 50^2 + 0{,}5\\cdot300^2} \\approx 248{,}8$ V', '$120 + 50 + 300 = 470$ V', '$\\sqrt{120^2+50^2+300^2} \\approx 328$ V', '$120 + 50 + 212 = 382$ V',
  ], 0, '300 to AMPLITUDA, więc wartość skuteczna $300/\\sqrt2$, a jej kwadrat to $0{,}5\\cdot300^2$.', true],
  ['odk', 'Dla k-tej harmonicznej impedancja szeregowego RLC wynosi:', [
    '$Z_k = R + j\\left(k\\omega L - \\dfrac{1}{k\\omega C}\\right)$', '$Z_k = R + j(\\omega L - \\frac{1}{\\omega C})$', '$Z_k = kR + j(k\\omega L - \\frac{k}{\\omega C})$', '$Z_k = R + jk(\\omega L + \\omega C)$',
  ], 0, 'R bez zmian, $X_L$ razy k, $X_C$ przez k.', true],
  ['odk', 'Przy obliczaniu każdej harmonicznej z osobna można korzystać z wykresów wskazowych?', [
    'Tak – dla jednej harmonicznej obowiązuje zwykła metoda symboliczna', 'Nie, nigdy', 'Tylko dla składowej stałej', 'Tylko dla harmonicznych parzystych',
  ], 0, 'Nie wolno tylko dodawać wskazów RÓŻNYCH harmonicznych.'],

  // =========================================================================
  // TRÓJFAZOWE Z HARMONICZNYMI (powtórzenie)
  // =========================================================================
  ['tfh', 'Harmoniczne rzędu k = 3, 6, 9, … (wielokrotności 3) w symetrycznym układzie trójfazowym tworzą układ kolejności:', [
    'zerowej', 'zgodnej', 'przeciwnej', 'mieszanej',
  ], 0, '$k\\cdot120^\\circ$ to wielokrotność 360° – wszystkie trzy fazy są w fazie: $e_{Ak} = e_{Bk} = e_{Ck}$.', true],
  ['tfh', 'Harmoniczne rzędu k = 1, 4, 7, … (k = 3n+1) tworzą układ kolejności:', ['zgodnej', 'przeciwnej', 'zerowej', 'żadnej'], 0, 'Faza B opóźnia się o 120°, faza C wyprzedza – jak w podstawowej.', true],
  ['tfh', 'Harmoniczne rzędu k = 2, 5, 8, … (k = 3n−1) tworzą układ kolejności:', ['przeciwnej', 'zgodnej', 'zerowej', 'żadnej'], 0, 'Faza B wyprzedza, a C opóźnia się o 120° – odwrotnie niż w podstawowej.', true],
  ['tfh', 'Piąta harmoniczna w układzie trójfazowym tworzy układ kolejności:', ['przeciwnej', 'zgodnej', 'zerowej', 'parzystej'], 0, '5 = 3·2 − 1 → przeciwna.'],
  ['tfh', 'Siódma harmoniczna w układzie trójfazowym tworzy układ kolejności:', ['zgodnej', 'przeciwnej', 'zerowej', 'nieparzystej'], 0, '7 = 3·2 + 1 → zgodna.'],
  ['tfh', 'Dziewiąta harmoniczna w układzie trójfazowym tworzy układ kolejności:', ['zerowej', 'zgodnej', 'przeciwnej', 'żadnej'], 0, '9 jest wielokrotnością 3 → zerowa.'],
  ['tfh', 'Generator połączony w TRÓJKĄT, którego napięcia zawierają harmoniczne krotności 3:', [
    'ma w uzwojeniach prąd wyrównawczy – płynie nawet bez odbiornika i nagrzewa uzwojenia',
    'nie ma żadnych prądów bez odbiornika',
    'ma w napięciach liniowych wzmocnione trzecie harmoniczne',
    'musi mieć przewód neutralny',
  ], 0, 'Harmoniczne 3n sumują się w zamkniętym trójkącie (są w fazie) i wymuszają prąd $I_w$ krążący w uzwojeniach.', true],
  ['tfh', 'W układzie trójkątowym napięcia liniowe (= fazowe generatora):', [
    'nie zawierają harmonicznych krotności 3', 'zawierają tylko harmoniczne krotności 3', 'zawierają wszystkie harmoniczne', 'są czysto sinusoidalne zawsze',
  ], 0, 'Spadek napięcia od prądu wyrównawczego znosi napięcia źródłowe harmonicznych 3n.'],
  ['tfh', 'W układzie trójkątowym prądy LINIOWE:', [
    'nie zawierają harmonicznych krotności 3 (znoszą się w różnicy prądów fazowych)', 'zawierają tylko harmoniczne krotności 3', 'są równe prądom fazowym', 'nie zawierają pierwszej harmonicznej',
  ], 0, '$I_A = I_{AB} - I_{CA}$ – harmoniczne 3n są w obu prądach fazowych jednakowe, więc w różnicy znikają.'],
  ['tfh', 'W układzie gwiazdowym (z przewodem neutralnym lub bez) napięcia liniowe:', [
    'nie zawierają harmonicznych krotności 3', 'zawierają podwojone harmoniczne krotności 3', 'zawierają tylko harmoniczne krotności 3', 'zawierają wszystkie harmoniczne',
  ], 0, '$U_{AB3} = E_{A3} - E_{B3} = 0$, bo $E_{A3} = E_{B3}$.', true],
  ['tfh', 'W układzie gwiazdowym BEZ przewodu neutralnego prądy liniowe:', [
    'nie zawierają harmonicznych krotności 3', 'zawierają tylko harmoniczne krotności 3', 'zawierają wszystkie harmoniczne', 'są równe zeru',
  ], 0, 'Suma prądów musi być zerem, a trzy jednakowe prądy 3n nie mogą się sumować do zera – więc ich nie ma.', true],
  ['tfh', 'W gwieździe bez przewodu neutralnego harmoniczne krotności 3 z napięć fazowych generatora pojawiają się:', [
    'w napięciu między punktami neutralnymi generatora i odbiornika', 'w prądach liniowych', 'w napięciach liniowych', 'w napięciach fazowych odbiornika',
  ], 0, 'Nie mają drogi dla prądu, więc „odkładają się” całe między N i N′.'],
  ['tfh', 'W układzie gwiazdowym Z przewodem neutralnym prądy liniowe:', [
    'zawierają wszystkie harmoniczne', 'nie zawierają harmonicznych krotności 3', 'zawierają tylko harmoniczne krotności 3', 'nie zawierają 1. harmonicznej',
  ], 0, 'Przewód neutralny daje drogę powrotną prądom harmonicznych 3n.', true],
  ['tfh', 'W układzie gwiazdowym z przewodem neutralnym (odbiornik symetryczny) prąd w przewodzie neutralnym zawiera:', [
    'tylko harmoniczne krotności 3', 'wszystkie harmoniczne', 'tylko pierwszą harmoniczną', 'żadnych harmonicznych',
  ], 0, 'Pozostałe harmoniczne tworzą układy zgodne lub przeciwne i w sumie dają zero.', true],
  ['tfh', 'Wartość skuteczna 3. harmonicznej prądu w każdej fazie wynosi $I_3$. W przewodzie neutralnym płynie 3. harmoniczna o wartości:', [
    '$3I_3$', '$I_3$', '$\\sqrt3 I_3$', '0',
  ], 0, 'Trzy jednakowe prądy w fazie sumują się arytmetycznie.', true],
]

export const QUESTIONS = RAW.map(([t, q, opts, a, why, must], i) => ({
  id: `${t}-${String(i + 1).padStart(3, '0')}`,
  t,
  q,
  opts,
  a,
  why,
  must: !!must,
}))
