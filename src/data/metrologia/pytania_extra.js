// Metrologia – pytania dodatkowe (węższe), wyodrębnione z tych samych slajdów.
// Format jak w pytania.js.

export const EXTRA = [
  // ---------------------------------------------------------------- A
  {
    id: 'A7', t: 'A', src: 'slajdy',
    q: 'Podaj definicje jednostek podstawowych układu SI.',
    pts: [
      '**Metr** – droga światła w próżni w czasie $1/299\\,792\\,458$ s.',
      '**Kilogram** – masa międzynarodowego wzorca (walec Pt-Ir w Sèvres).',
      '**Sekunda** – $9\\,192\\,631\\,770$ okresów promieniowania atomu cezu 133.',
      '**Amper** – prąd w dwóch równoległych, nieskończenie długich przewodach odległych o 1 m w próżni, wywołujący siłę $2\\cdot10^{-7}$ N na 1 m długości.',
      '**Kelwin** – $1/273{,}16$ temperatury termodynamicznej punktu potrójnego wody.',
      '**Kandela** – światłość źródła promieniowania $540\\cdot10^{12}$ Hz o natężeniu $1/683$ W/sr.',
      '**Mol** – liczność materii, w której jest tyle cząstek, ile atomów w 0,012 kg węgla 12.',
    ],
    full:
      'Układ SI ma siedem jednostek podstawowych. Metr to długość drogi przebytej przez światło w próżni w czasie 1/299 792 458 s. Kilogram to masa międzynarodowego wzorca – walca ze stopu platyny z irydem przechowywanego w Sèvres pod Paryżem. Sekunda to czas trwania 9 192 631 770 okresów promieniowania odpowiadającego przejściu między dwoma poziomami nadsubtelnymi stanu podstawowego atomu cezu 133. Amper to natężenie prądu stałego, który płynąc w dwóch równoległych, prostoliniowych, nieskończenie długich przewodach o znikomo małym przekroju, umieszczonych w próżni w odległości 1 m, wywołuje między nimi siłę 2·10⁻⁷ N na każdy metr długości. Kelwin to 1/273,16 temperatury termodynamicznej punktu potrójnego wody. Kandela to światłość, jaką ma w określonym kierunku źródło emitujące promieniowanie monochromatyczne o częstotliwości 540·10¹² Hz i natężeniu 1/683 W/sr. Mol to liczność materii układu zawierającego tyle cząstek, ile atomów zawartych jest w 0,012 kg izotopu węgla 12.',
    note: 'To definicje ze slajdów (sprzed 2019 r.). Od 2019 r. kilogram, amper, kelwin i mol zdefiniowano przez stałe h, e, k i N_A – można dopisać jedno zdanie.',
  },
  {
    id: 'A8', t: 'A', src: 'slajdy',
    q: 'Jednostki pochodne, przedrostki oraz jednostki spoza układu SI.',
    pts: [
      '**Pochodne** – iloczyny potęg podstawowych: $N = kg\\,m\\,s^{-2}$, $J = N\\,m$, $W = J/s = kg\\,m^2 s^{-3}$, $V = W/A$.',
      '**Przedrostki**: deka $10^1$, hekto $10^2$, kilo $10^3$, mega $10^6$, giga $10^9$ … jotta $10^{24}$; decy $10^{-1}$, centy, mili $10^{-3}$, mikro $10^{-6}$, nano, piko … jokto $10^{-24}$.',
      '**Poza SI** (dawne): kilogram-siła kG, kaloria (4,19 J), koń mechaniczny (KM = 75 kGm/s).',
      '**Anglosaskie**: funt 0,45359 kg, jard 0,9144 m, cal 0,0254 m, stopa 0,3048 m, mila 1609 m, mila morska 1852 m, hp = 745,7 W, psi.',
      'Temperatura: $°F = \\frac95 °C + 32$.',
    ],
    full:
      'Jednostki pochodne układu SI tworzy się jako iloczyny potęg jednostek podstawowych ze współczynnikiem równym jedności, np. niuton N = kg·m·s⁻², dżul J = N·m, wat W = J/s = kg·m²·s⁻³, a wolt V = W/A = kg·m²·s⁻³·A⁻¹. Wartości wielokrotnie większe lub mniejsze zapisuje się za pomocą przedrostków dziesiętnych: deka (10¹), hekto (10²), kilo (10³), mega (10⁶), giga (10⁹) aż do jotta (10²⁴) oraz decy (10⁻¹), centy (10⁻²), mili (10⁻³), mikro (10⁻⁶), nano (10⁻⁹), piko (10⁻¹²) aż do jokto (10⁻²⁴). W technice spotyka się jeszcze jednostki spoza SI, np. kilogram-siłę, kalorię (ok. 4,19 J) czy konia mechanicznego (75 kGm/s), a w krajach anglosaskich własny system: funt (0,45359 kg), jard (0,9144 m), cal (0,0254 m), stopę (0,3048 m), milę lądową (ok. 1609 m) i morską (1852 m), koń mechaniczny hp (745,7 W), psi dla ciśnienia oraz skalę Fahrenheita (°F = 9/5·°C + 32). Przy przeliczaniu takich jednostek łatwo o błąd gruby, dlatego jednolity układ SI jest podstawą porównywalności pomiarów.',
  },

  // ---------------------------------------------------------------- B
  {
    id: 'B4', t: 'B', src: 'slajdy',
    q: 'Błędy systematyczne i grube – przyczyny i sposoby eliminacji.',
    pts: [
      '**Systematyczne**: przy powtarzaniu w tych samych warunkach – **ta sama wartość i znak**.',
      'Przyczyny: przesunięcie skali (zero), stały błąd wzorca, ustalony wpływ temperatury, pominięcie rezystancji przewodów lub wewnętrznej źródła, wpływ przyrządu na obwód (metoda).',
      'Eliminacja: wyznaczenie analityczne lub doświadczalne i **poprawka** $p = -\\Delta_s$; kalibracja przyrządów; dobór metody.',
      '**Grube**: pomyłki – zła skala, pominięty mnożnik zakresu, pomylone jednostki, przesunięty przecinek, zwarcie/rozwarcie obwodu.',
      'Źródło: nieuwaga, pośpiech; wykrycie – wynik odstaje od serii; **odrzucenie** i powtórzenie pomiaru.',
    ],
    full:
      'Błędy systematyczne to takie, które przy wielokrotnym powtarzaniu pomiaru w tych samych warunkach mają stałą wartość i znak albo zmieniają się według określonego prawa. Wywołuje je np. przesunięcie skali (nieustawione zero przyrządu), stały błąd wzorca, ustalony wpływ temperatury otoczenia, pominięcie rezystancji przewodów łączeniowych lub rezystancji wewnętrznej źródła, a także sam wpływ przyrządu na mierzony obwód. Ponieważ mają stałą wartość, można je wyznaczyć analitycznie lub doświadczalnie (np. przez kalibrację przyrządu względem wzorca) i usunąć, dodając do wyniku poprawkę równą błędowi ze znakiem przeciwnym. Błędy grube to pomyłki popełnione przy wykonywaniu pomiaru lub zapisie wyniku – odczyt z niewłaściwej skali, pominięcie mnożnika zakresowego, pomylenie jednostek, przesunięcie przecinka, przypadkowe zwarcie lub rozwarcie obwodu. Ich źródłem jest nieuwaga i niestaranność; wyniki obarczone błędem grubym wyraźnie odstają od pozostałych w serii, dlatego się je odrzuca, a pomiar powtarza.',
    eqs: ['X_{popr} = X + p,\\qquad p = -\\Delta_s'],
  },

  // ---------------------------------------------------------------- C
  {
    id: 'C5', t: 'C', src: 'slajdy',
    q: 'Budowa i zasada działania ustroju magnetoelektrycznego.',
    pts: [
      'Elementy: **magnes trwały** z nabiegunnikami, **rdzeń** walcowy, **cewka ruchoma** na osi, **sprężynki** (doprowadzają prąd i dają moment zwrotny), wskazówka, łożyska, korektor zera.',
      'Wersja z **magnesem wewnętrznym**: magnes w środku, cewka obraca się w szczelinie, pierścień zamyka obwód magnetyczny.',
      'Moment napędowy $M_n = k_1 I$ (siła pola na przewody z prądem); moment zwrotny sprężynek $M_z = k_2\\alpha$.',
      'Równowaga: $\\alpha = \\frac{k_1}{k_2} I$ → **skala liniowa**.',
      'Mierzy **prąd stały** (wartość średnią); duża dokładność, mały pobór mocy; AC tylko z prostownikiem.',
    ],
    full:
      'Ustrój magnetoelektryczny składa się z magnesu trwałego z nabiegunnikami, walcowego rdzenia ferromagnetycznego i lekkiej cewki ruchomej umieszczonej w szczelinie między nabiegunnikami a rdzeniem; cewka jest osadzona na osi w łożyskach i połączona ze wskazówką. Prąd doprowadzany jest do cewki przez dwie spiralne sprężynki, które jednocześnie wytwarzają moment zwrotny; jest też korektor zera. Istnieje wersja z magnesem wewnętrznym, w której magnes znajduje się w środku, a obwód magnetyczny zamyka zewnętrzny pierścień. Gdy przez cewkę płynie prąd, pole magnesu działa na jej boki siłami tworzącymi moment napędowy proporcjonalny do prądu, M_n = k₁I. Cewka obraca się do chwili, gdy moment ten zrównoważy moment zwrotny sprężynek M_z = k₂α, stąd kąt wychylenia α = (k₁/k₂)·I – skala jest liniowa. Ustrój reaguje na wartość średnią prądu, dlatego służy do pomiarów prądu stałego (przy prądzie przemiennym potrzebny jest prostownik); ma dużą dokładność, dużą czułość i mały pobór mocy, a jest podstawą amperomierzy i woltomierzy prądu stałego.',
    eqs: ['M_n = k_1 I,\\quad M_z = k_2\\alpha \\;\\Rightarrow\\; \\alpha = \\frac{k_1}{k_2}I'],
    note: 'Rysunek z nazwami elementów jest na slajdzie; wzory momentów to dopowiedzenie.',
  },
  {
    id: 'C6', t: 'C', src: 'slajdy',
    q: 'Amperomierze elektroniczne prądu stałego i przemiennego.',
    pts: [
      '**DC**: bocznik → wzmacniacz napięcia stałego → miernik magnetoelektryczny; prąd zamieniany na spadek napięcia $U_x = R_b I_x$.',
      '**AC**: przetwornik **prąd → napięcie** ze wzmacniaczem operacyjnym; rezystor w sprzężeniu zwrotnym wyznacza zakres.',
      'Przełącznik W₂ zmienia **impedancję wejściową** (zakres).',
      'Wielozakresowe – **bocznik nastawny**: na każdym zakresie ten sam (mały) **spadek napięcia**.',
      'Zalety: mała rezystancja wejściowa, duża czułość (pomiar bardzo małych prądów), łatwy wybór zakresu.',
    ],
    full:
      'W amperomierzach elektronicznych prąd mierzony zamienia się najpierw na proporcjonalne napięcie, które następnie się wzmacnia i mierzy. Amperomierz elektroniczny prądu stałego zawiera bocznik, na którym prąd wytwarza spadek napięcia U_x = R_b·I_x, wzmacniacz napięcia stałego oraz miernik magnetoelektryczny wyskalowany w amperach. W amperomierzach prądu przemiennego stosuje się przetwornik prąd–napięcie zbudowany na wzmacniaczu operacyjnym, w którym rezystor w pętli sprzężenia zwrotnego określa współczynnik przetwarzania, a przełącznikiem zmienia się impedancję wejściową i zakres. Amperomierze wielozakresowe mają bocznik nastawny dobrany tak, że na każdym zakresie przy pełnym wychyleniu odkłada się na nim taki sam, niewielki spadek napięcia. Dzięki wzmacniaczowi amperomierze elektroniczne mogą mierzyć bardzo małe prądy, wprowadzają mały spadek napięcia do obwodu i łatwo w nich zmieniać zakres.',
    eqs: ['U_x = R_b I_x'],
  },
  {
    id: 'C7', t: 'C', src: 'slajdy',
    q: 'Stała przyrządu i błąd pomiaru amperomierzem analogowym i cyfrowym. Dlaczego mierzymy w końcowej części skali?',
    pts: [
      'Stała $C_I = \\frac{I_n}{\\alpha_{max}}$ [A/dz]; wynik $I_x = \\alpha_x C_I$.',
      'Analogowy: błąd graniczny z klasy $\\Delta I = \\pm\\frac{kl}{100}I_n$ – **stały na całym zakresie**.',
      'Błąd względny $\\delta I = \\pm kl\\frac{I_n}{I_x}$ – **rośnie, gdy $I_x$ maleje** → odczyt w ostatniej 1/3 skali, dobór zakresu.',
      'Przykład: kl. 0,5, zakres 1 A: przy 1 A $\\delta = 0{,}5\\%$, przy 0,1 A $\\delta = 5\\%$.',
      'Cyfrowy: $\\delta I = kl_\\% + \\frac{\\Delta I_d}{I_x}100\\%$, $\\Delta I_d$ – **błąd dyskretyzacji** (jednostka ostatniej cyfry); więcej cyfr = dokładniej.',
    ],
    full:
      'Stała amperomierza analogowego to wartość prądu przypadająca na jedną działkę skali, C_I = I_n/α_max, gdzie I_n to zakres, a α_max liczba działek; wynik oblicza się jako I_x = α_x·C_I. Błąd graniczny przyrządu analogowego wynika z jego klasy i odnosi się do zakresu: ΔI = ±kl·I_n/100, więc jest stały na całej skali. Błąd względny pomiaru δI = ±kl·I_n/I_x rośnie zatem odwrotnie proporcjonalnie do mierzonego prądu – dla amperomierza klasy 0,5 na zakresie 1 A wynosi 0,5% przy 1 A, ale już 5% przy 0,1 A. Dlatego zakres dobiera się tak, by wskazanie wypadało w końcowej części skali (najlepiej w ostatniej jednej trzeciej). W przyrządzie cyfrowym błąd składa się z części procentowej od klasy i błędu dyskretyzacji związanego z ostatnią cyfrą wyświetlacza: δI = kl% + ΔI_d/I_x·100%; im więcej cyfr znaczących ma wynik, tym mniejszy udział błędu dyskretyzacji.',
    eqs: ['C_I = \\frac{I_n}{\\alpha_{max}}', '\\delta I = \\pm kl\\,\\frac{I_n}{I_x}', '\\delta I = kl_{\\%} + \\frac{\\Delta I_d}{I_x}100\\%'],
  },

  // ---------------------------------------------------------------- D
  {
    id: 'D7', t: 'D', src: 'slajdy',
    q: 'Kalibratory napięcia – przeznaczenie, budowa i dokładność.',
    pts: [
      'Kalibrator – **sterowane źródło wzorcowe** (oparte na diodach Zenera) dające żądane napięcie bez ręcznego korygowania.',
      'Służy do **sprawdzania (wzorcowania) woltomierzy** i innych przyrządów.',
      'Przykład: **0÷1000 V w 4 podzakresach**, błąd podstawowy **±0,008%**.',
      'Struktura: **blok nastaw** → przetwornik **C/A** → **komparator** (z napięciem wyjściowym) → **regulator** → **wzmacniacz** wyjściowy.',
      'Stabilność długoterminowa np. **±(0,02% + 0,005%) w ciągu 12 miesięcy**.',
    ],
    full:
      'Kalibrator napięcia to sterowane, wzorcowe źródło napięcia, które na wyjściu daje dokładnie takie napięcie, jakie nastawi użytkownik, bez potrzeby ręcznego korygowania. Jego podstawą jest wzorcowe źródło napięcia z diodą Zenera i wzmacniaczem operacyjnym. Nastawioną wartość zamienia się w przetworniku cyfrowo-analogowym na napięcie odniesienia, które komparator porównuje z napięciem wyjściowym; regulator na podstawie różnicy steruje wzmacniaczem wyjściowym, utrzymując napięcie wyjściowe równe zadanemu. Przykładowy kalibrator daje napięcia od 0 do 1000 V w czterech podzakresach z błędem podstawowym ±0,008%, a jego błąd w okresie 12 miesięcy nie przekracza ok. ±(0,02% + 0,005%). Kalibratory służą przede wszystkim do sprawdzania i wzorcowania woltomierzy oraz innych przyrządów pomiarowych.',
    note: 'Schemat blokowy na slajdzie był skrótowy (BN → C/A → komparator → Reg → W); rozwinięcie nazw bloków jest moją interpretacją.',
  },
  {
    id: 'D8', t: 'D', src: 'slajdy',
    q: 'Od czego zależy wskazanie woltomierza napięcia przemiennego? Wpływ kształtu przebiegu.',
    pts: [
      'Woltomierze reagują na wartość **średnią**, **skuteczną** lub **szczytową** – zależnie od przetwornika.',
      'Skala wyskalowana w **wartości skutecznej sinusoidy**: wskazanie = $k_k \\cdot U_{\\text{śr}}$ ($k_k = 1{,}11$) lub $U_m/\\sqrt2$.',
      'Przy przebiegu **odkształconym** współczynniki kształtu są inne → **błąd** wskazania.',
      'Prawdziwą wartość skuteczną mierzą przyrządy **True RMS** (przetwornik wartości skutecznej) i **elektromagnetyczne** (moment ∝ $I^2$).',
      'Kształt opisują: $k_k = U/U_{\\text{śr}}$, $k_{od} = U_1/U$, THD.',
    ],
    full:
      'Woltomierze napięcia przemiennego mają przetworniki reagujące na wartość średnią, skuteczną lub szczytową napięcia. Woltomierze z przetwornikiem wartości średniej i szczytowej są jednak wzorcowane napięciem sinusoidalnym i wyskalowane w wartościach skutecznych: przyrząd mierzy wartość średnią (lub szczytową) i mnoży ją przez współczynnik właściwy dla sinusoidy – współczynnik kształtu k_k = 1,11 (lub 1/√2). Jeśli mierzony przebieg jest odkształcony, jego współczynnik kształtu jest inny i wskazanie jest obarczone błędem, czasem kilkudziesięcioprocentowym. Prawdziwą wartość skuteczną dowolnego przebiegu mierzą woltomierze z przetwornikiem wartości skutecznej (True RMS) oraz przyrządy elektromagnetyczne, w których moment napędowy jest proporcjonalny do kwadratu prądu. Kształt przebiegu opisuje się współczynnikiem kształtu, współczynnikiem odkształcenia i współczynnikiem zawartości harmonicznych THD.',
    eqs: ['k_k = \\frac{U}{U_{\\text{śr}}} = \\frac{\\pi}{2\\sqrt2} \\approx 1{,}11\\ \\ (\\text{sinus})'],
    note: 'Ogólna zasada (wzorcowanie w wartościach skutecznych sinusa → błąd dla odkształconych) jest na slajdzie; wartość 1,11 i True RMS to dopowiedzenie.',
  },
  {
    id: 'D9', t: 'D', src: 'slajdy',
    q: 'Woltomierz elektromagnetyczny – budowa, właściwości, zastosowanie.',
    pts: [
      'Budowa: **uzwojenie** (cewka nieruchoma), **rdzeń ruchomy** i **nieruchomy** z ferromagnetyka, **tłumik powietrzny**, korektor zera.',
      'Pole cewki magnesuje rdzenie, które się odpychają/wciągają → moment ∝ $I^2$ → mierzy **wartość skuteczną**.',
      'Działa przy **AC i DC**; skala **nieliniowa** (zagęszczona na początku).',
      'Szeregowo **rezystor z manganinu/konstantanu** (zmniejsza wpływ temperatury, określa zakres).',
      'Pobór mocy **kilka W**; zakresy **6–600 V**, wyżej przez **przekładniki napięciowe**; proste, wytrzymałe – tablice rozdzielcze.',
    ],
    full:
      'Woltomierz elektromagnetyczny ma nieruchomą cewkę (uzwojenie), wewnątrz której znajdują się dwa rdzenie ferromagnetyczne – nieruchomy i ruchomy, połączony z osią i wskazówką; ruch tłumi tłumik powietrzny, a położenie zera ustawia korektor. Prąd płynący przez cewkę magnesuje oba rdzenie jednoimiennie, więc się odpychają (lub rdzeń jest wciągany do cewki), a moment napędowy jest proporcjonalny do kwadratu prądu. Dzięki temu przyrząd mierzy wartość skuteczną, działa zarówno przy prądzie przemiennym, jak i stałym, ale ma skalę nieliniową, zagęszczoną w początkowej części. Szeregowo z cewką włącza się rezystor z manganinu lub konstantanu, który ustala zakres i zmniejsza wpływ temperatury. Woltomierze te pobierają stosunkowo dużą moc (kilka watów), buduje się je na napięcia 6–600 V, a wyższe mierzy przez przekładniki napięciowe; są proste i odporne na przeciążenia, dlatego stosuje się je m.in. w tablicach rozdzielczych.',
  },

  // ---------------------------------------------------------------- E
  {
    id: 'E8', t: 'E', src: 'slajdy',
    q: 'Energia elektryczna i rodzaje liczników energii.',
    pts: [
      'Energia $E = UIt = Pt$, ogólnie $E = \\int p\\,dt$; jednostka **kWh** ($1\\,kWh = 3{,}6\\cdot10^6\\,J$).',
      'Licznik **mierzy moc i całkuje ją w czasie**.',
      'Wg mierzonej energii: **czynnej**, **biernej**, **pozornej**.',
      'Wg przetwornika: **elektrodynamiczne**, **indukcyjne**, **elektroniczne** (hallotronowe, magnetorezystancyjne, z mnożnikiem impulsowym).',
      'Wg sieci i funkcji: jedno- i trójfazowe, bezpośrednie i przez przekładniki, jedno-/wielotaryfowe, maksymalne.',
    ],
    full:
      'Energia elektryczna to energia przekazywana odbiornikowi przez prąd elektryczny; przy stałej mocy jest iloczynem napięcia, prądu i czasu, E = U·I·t = P·t, a w ogólnym przypadku całką z mocy chwilowej po czasie. W praktyce wyraża się ją w kilowatogodzinach (1 kWh = 3,6·10⁶ J). Licznik energii musi więc zmierzyć moc i jednocześnie scałkować ją w czasie. Ze względu na rodzaj mierzonej energii rozróżnia się liczniki energii czynnej, biernej i pozornej. Ze względu na zasadę działania przetwornika – liczniki elektrodynamiczne, indukcyjne oraz elektroniczne, w tym z przetwornikami hallotronowymi, magnetorezystancyjnymi i z mnożnikiem szerokości impulsów. Liczniki dzieli się też na jednofazowe i trójfazowe, włączane bezpośrednio lub przez przekładniki, jedno- i wielotaryfowe oraz maksymalne.',
    eqs: ['E = \\int_0^t p\\,dt = P\\,t,\\qquad 1\\,\\mathrm{kWh} = 3{,}6\\cdot10^6\\,\\mathrm{J}'],
  },
  {
    id: 'E9', t: 'E', src: 'slajdy',
    q: 'Momenty działające na tarczę licznika indukcyjnego.',
    pts: [
      '**Napędowy** $M_n = kUI\\cos\\varphi = kP$ – od strumieni elektromagnesu napięciowego i prądowego przesuniętych o ~90°.',
      '**Hamujący** $M_h = k_h\\,\\omega$ – prądy wirowe w tarczy obracającej się w polu **magnesu trwałego**.',
      'Równowaga $M_n = M_h$ → **prędkość tarczy ∝ mocy**, liczba obrotów ∝ energii.',
      '**Tarcia** (łożyska, liczydło) – szkodliwy, powoduje błąd przy małych obciążeniach.',
      '**Kompensujący** – z rozdzielenia strumienia napięciowego; równoważy moment tarcia (ale nie może powodować biegu jałowego).',
    ],
    full:
      'Na tarczę licznika indukcyjnego działają cztery momenty. Moment napędowy powstaje z oddziaływania strumieni elektromagnesu napięciowego i prądowego, przesuniętych w fazie o blisko 90°, z prądami wirowymi, które indukują w aluminiowej tarczy; jest on proporcjonalny do mocy czynnej, M_n = k·U·I·cos φ. Moment hamujący wytwarza magnes trwały – w obracającej się w jego polu tarczy indukują się prądy wirowe, dające moment proporcjonalny do prędkości obrotowej. W stanie ustalonym oba momenty się równoważą, więc prędkość obrotowa tarczy jest proporcjonalna do mocy, a liczba obrotów zliczana przez liczydło – do energii. Moment tarcia w łożyskach i liczydle jest szkodliwy, bo przy małych obciążeniach powoduje, że licznik wskazuje za mało; kompensuje go moment kompensujący, uzyskany przez rozdzielenie strumienia napięciowego na dwie przesunięte składowe. Moment kompensujący nie może być za duży, bo licznik zacząłby się obracać bez obciążenia (bieg jałowy).',
    eqs: ['M_n = k\\,UI\\cos\\varphi,\\quad M_h = k_h\\,\\omega \\;\\Rightarrow\\; \\omega \\sim P'],
  },
  {
    id: 'E10', t: 'E', src: 'slajdy',
    q: 'Porównaj licznik indukcyjny z elektronicznym. Jakie dodatkowe funkcje mają liczniki elektroniczne?',
    pts: [
      'Indukcyjny: mechaniczny, tarcza + liczydło, moment ∝ P; zużycie łożysk, wrażliwy na magnesy, ograniczona klasa.',
      'Elektroniczny: **mnożnik u·i** (przetwornik mocy) + **przetwornik U/f** + **licznik impulsów**; brak części ruchomych, **lepsze właściwości metrologiczne**.',
      'Funkcje: **4 strefy czasowe** (taryfy), **moc maksymalna** i **profil mocy** (15/30/60 min), zamykanie okresu rozliczeniowego, **zegar RTC**.',
      '**Rejestracja zdarzeń**: otwarcie pokrywy, działanie silnym polem magnetycznym, zanik napięcia.',
      'Odczyt **zdalny / głowicą optyczną**; 3f elektroniczny = 3 ustroje pomiarowe.',
    ],
    full:
      'Licznik indukcyjny jest urządzeniem elektromechanicznym: moment napędowy proporcjonalny do mocy obraca aluminiową tarczę, a liczydło zlicza jej obroty. Jest prosty i trwały, ale ma części ruchome (zużywające się łożyska), jest wrażliwy na zewnętrzne pola magnetyczne, ograniczoną dokładność i mierzy tylko energię. Licznik elektroniczny wykonuje te same operacje bez części ruchomych: przetwornik mocy (mnożnik szerokości impulsów z modulatorem amplitudy) daje napięcie proporcjonalne do mocy, przetwornik napięcie–częstotliwość zamienia je na impulsy, a licznik impulsów sumuje energię. Ma on lepsze właściwości metrologiczne i dodatkowe funkcje: pomiar energii w kilku (np. czterech) strefach czasowych, rejestrację mocy maksymalnej i profilu mocy w okresach 15, 30 lub 60 minut, automatyczne zamykanie okresu rozliczeniowego, zegar czasu rzeczywistego oraz rejestrację zdarzeń, takich jak otwarcie pokrywy, działanie silnym polem magnetycznym czy zanik napięcia. Dane można odczytać głowicą optyczną lub zdalnie, a licznik trójfazowy zawiera po prostu trzy ustroje pomiarowe.',
  },
  {
    id: 'E11', t: 'E', src: 'wiedza',
    q: 'Watomierz elektrodynamiczny – budowa, zasada działania i sposób włączania.',
    pts: [
      '**Cewka prądowa** (nieruchoma, gruby drut, mało zwojów) – **szeregowo** z odbiornikiem.',
      '**Cewka napięciowa** (ruchoma, cienki drut, z **rezystorem dodatkowym**) – **równolegle** do odbiornika.',
      'Moment $M \\sim I_1 I_2\\cos\\psi$ → wychylenie $\\alpha \\sim UI\\cos\\varphi = P$; skala liniowa; AC i DC.',
      'Zaciski oznaczone **gwiazdką** (początki cewek) łączy się po stronie źródła.',
      'Uwaga: nie wolno przekroczyć **zakresu prądu ani napięcia** (nawet gdy moc mieści się w zakresie); $C_W = \\frac{U_n I_n}{\\alpha_{max}}$.',
    ],
    full:
      'Watomierz elektrodynamiczny ma dwie cewki: nieruchomą cewkę prądową, nawiniętą grubym drutem o małej liczbie zwojów, i ruchomą cewkę napięciową z cienkiego drutu, połączoną szeregowo z rezystorem dodatkowym. Cewkę prądową włącza się szeregowo z odbiornikiem, a obwód napięciowy równolegle do niego. Pole cewki prądowej oddziałuje na cewkę napięciową, a moment napędowy jest proporcjonalny do iloczynu prądów obu cewek i cosinusa kąta między nimi, czyli do U·I·cos φ – watomierz wskazuje moc czynną i działa przy prądzie stałym i przemiennym, a jego skala jest liniowa. Zaciski oznaczone gwiazdką (początki obu cewek) łączy się po stronie źródła, inaczej wskazówka wychyla się w przeciwną stronę. Moc oblicza się ze stałej C_W = U_n·I_n/α_max (przy cos φ_n = 1), a przy pracy trzeba pilnować, by nie przekroczyć ani zakresu prądowego, ani napięciowego, bo cewki mogą się przegrzać nawet wtedy, gdy wskazanie mocy mieści się w skali.',
    eqs: ['P = C_W\\,\\alpha,\\qquad C_W = \\frac{U_n I_n}{\\alpha_{max}}'],
    note: 'Watomierza nie było na zdjęciach – prawdopodobnie jest na brakującym wykładzie o mocy. Odpowiedź z ogólnej wiedzy.',
  },

  // ---------------------------------------------------------------- F
  {
    id: 'F6', t: 'F', src: 'slajdy',
    q: 'Mostki techniczne a mostki laboratoryjne.',
    pts: [
      '**Techniczne**: proste, lekkie, **przenośne**; wbudowany galwanometr i **bateria 4,5 V**.',
      'Klasa ok. **1%**, zakres **0,1 Ω – 100 kΩ**; dziś wypierane przez **multimetry cyfrowe**.',
      '**Laboratoryjne**: klasa **poniżej 0,1%**; rezystory z **manganinu** (też nikrotal, izabelin) wykonane z dokładnością **0,05–0,01%**.',
      'Wymagają warunków laboratoryjnych: ok. **20°C**, wilgotność **do 80%**, brak wstrząsów; zewnętrzny czuły galwanometr i źródło.',
    ],
    full:
      'Mostki do pomiaru rezystancji dzieli się na techniczne i laboratoryjne. Mostki techniczne są proste, lekkie i przenośne, mają wbudowany galwanometr wskazówkowy i źródło zasilania (zwykle baterię 4,5 V), dzięki czemu można nimi mierzyć w terenie. Ich dokładność jest rzędu 1%, a zakres pomiarowy obejmuje zwykle rezystancje od 0,1 Ω do 100 kΩ; obecnie są wypierane przez multimetry cyfrowe. Mostki laboratoryjne mają klasę dokładności lepszą niż 0,1%; ich rezystory wykonuje się z manganinu (także nikrotalu czy izabelinu) z dokładnością 0,05–0,01%, a jako wskaźnik równowagi stosuje się czuły galwanometr zewnętrzny. Wymagają one warunków laboratoryjnych: temperatury ok. 20°C, wilgotności do 80% i braku wstrząsów.',
  },
  {
    id: 'F7', t: 'F', src: 'slajdy',
    q: 'Mostki zrównoważone i niezrównoważone. Zastosowanie mostków niezrównoważonych.',
    pts: [
      '**Zrównoważony**: regulacja aż $I_g = 0$; wynik z warunku równowagi, **niezależny od napięcia zasilania** i wskaźnika; metoda zerowa, dokładna.',
      '**Niezrównoważony**: elementy stałe, mierzy się **prąd (napięcie) w przekątnej**, zależny od zmiany $R_x$.',
      '$I_g$ zależy od $R_x$, napięcia źródła (źródło napięciowe lub prądowe) i rezystancji galwanometru – potrzebne **stabilne zasilanie**.',
      'Zastosowanie: **wielkości nieelektryczne** – **tensometria** (naprężenia), **termometry mostkowe** (temperatura), **termoanemometry** (przepływ CCA/CTA).',
      'Zaleta: pomiar ciągły, szybki, łatwy do automatyzacji.',
    ],
    full:
      'Mostek zrównoważony pracuje metodą zerową: elementy nastawne reguluje się, aż prąd galwanometru w przekątnej spadnie do zera, a wartość mierzoną oblicza się z warunku równowagi (np. R_x = R_p·R₃/R₄). Wynik nie zależy wtedy od napięcia zasilania ani od właściwości wskaźnika, więc pomiar jest bardzo dokładny, ale wymaga ręcznej regulacji. W mostku niezrównoważonym elementy są stałe, a miarą wielkości mierzonej jest prąd lub napięcie w przekątnej, które pojawia się, gdy rezystancja czujnika odbiega od wartości równowagi. Wartość tego prądu zależy od zmiany R_x, ale też od napięcia (lub prądu) źródła i rezystancji wskaźnika, dlatego mostek trzeba zasilać ze stabilnego źródła. Mostki niezrównoważone stosuje się głównie do pomiarów wielkości nieelektrycznych przetwarzanych na zmianę rezystancji: w tensometrii (naprężenia i odkształcenia), w termometrach mostkowych (temperatura) oraz w termoanemometrach (przepływ); pozwalają na pomiar ciągły i łatwą automatyzację.',
  },

  // ---------------------------------------------------------------- G
  {
    id: 'G4', t: 'G', src: 'slajdy',
    q: 'Klasyfikacja przepływomierzy – rodzaje, klasy dokładności i zastosowanie.',
    pts: [
      '**Zwężkowe** – gazy i ciecze, kl. 1–2,5, najczęściej stosowane (**~35%**).',
      '**Turbinowe** – kl. 0,1–5 (~25%); **pływakowe (rotametry)** – kl. 1–2,5 (~15%).',
      '**Indukcyjne (elektromagnetyczne)** – tylko **ciecze przewodzące**, kl. 0,5–1,5 (~15%).',
      '**Ultradźwiękowe** – kl. 1–2,5 (~2%); **wirowe** – kl. 0,5–2,5 (~3%).',
      'Pozostałe: **laserowe dopplerowskie (LDA)**, **kalorymetryczne**, **termoanemometry** konwekcyjne i falowe.',
    ],
    full:
      'Przepływomierze klasyfikuje się według zasady działania. Najczęściej stosowane są przepływomierze zwężkowe (około 35% rynku), działające z gazami i cieczami, o klasie dokładności 1–2,5. Drugą grupą są przepływomierze turbinowe (ok. 25%) o bardzo szerokim zakresie klas, od 0,1 do 5, a kolejną pływakowe, czyli rotametry (ok. 15%, klasa 1–2,5). Przepływomierze indukcyjne (elektromagnetyczne) mierzą przepływ tylko cieczy przewodzących, za to z dobrą dokładnością (klasa 0,5–1,5) i również mają ok. 15% udziału. Mniejszy udział mają przepływomierze ultradźwiękowe (klasa 1–2,5) i wirowe (klasa 0,5–2,5), a także laserowe dopplerowskie (LDA), kalorymetryczne i termoanemometry konwekcyjne oraz falowe, stosowane głównie w badaniach i do gazów.',
  },
  {
    id: 'G5', t: 'G', src: 'slajdy',
    q: 'Termoanemometr – sensor oraz układy CCA i CTA.',
    pts: [
      'Sensor: cienkie **włókno metalowe** (1–100 µm, długość 0,2–20 mm) na **dwóch wspornikach**, nagrzewane prądem.',
      'Przepływ **chłodzi** włókno → zmienia się jego **rezystancja**; włókno jest gałęzią **niezrównoważonego mostka Wheatstone’a**.',
      '**CCA** (constant current) – **stały prąd**, mierzy się rezystancję/napięcie $R = f(w)$ – **maleje** z prędkością.',
      '**CTA** (constant temperature) – **stała temperatura i rezystancja** utrzymywana sprzężeniem zwrotnym; miarą jest **prąd** grzania $I = f(w)$ – **rośnie**.',
      'Charakterystyki **nieliniowe**; CTA szybszy (pomiar fluktuacji, turbulencji).',
    ],
    full:
      'Sensorem termoanemometru jest bardzo cienkie włókno metalowe o średnicy 1–100 µm i długości 0,2–20 mm, rozpięte na dwóch wspornikach i nagrzewane prądem elektrycznym. Opływający je strumień płynu odbiera ciepło, przez co temperatura i rezystancja włókna zależą od prędkości przepływu. Włókno stanowi jedną z gałęzi niezrównoważonego mostka Wheatstone’a. W układzie stałoprądowym CCA przez włókno płynie stały prąd, a miarą prędkości jest zmiana jego rezystancji (napięcia w przekątnej) – rezystancja maleje, gdy prędkość rośnie, bo włókno jest silniej chłodzone. W układzie stałotemperaturowym CTA wzmacniacz w pętli sprzężenia zwrotnego tak reguluje prąd zasilania mostka, by temperatura i rezystancja włókna pozostawały stałe; miarą prędkości jest wtedy prąd grzania, który rośnie z prędkością przepływu. Obie charakterystyki są nieliniowe, a układ CTA ma mniejszą bezwładność i nadaje się do pomiaru szybkich fluktuacji prędkości.',
  },
  {
    id: 'G6', t: 'G', src: 'slajdy',
    q: 'Przepływ laminarny i burzliwy – liczba Reynoldsa i profil prędkości. Dlaczego jest to ważne przy pomiarach?',
    pts: [
      '$Re = \\frac{W L}{\\upsilon}$ – stosunek sił bezwładności do sił lepkości.',
      '**Laminarny (uwarstwiony)**: $Re \\le 2320$, warstwy równoległe, kierunek i prędkość stałe w czasie; profil **paraboliczny**, $w_{\\text{śr}} = 0{,}5\\,w_{max}$.',
      '**Burzliwy (turbulentny)**: $Re > 3000$, cząstki kłębią się w różnych kierunkach; profil **spłaszczony**, $w_{\\text{śr}} \\approx 0{,}8\\div0{,}85\\,w_{max}$.',
      'Między 2320 a 3000 – **przejściowy**.',
      'Znaczenie: przepływomierze punktowe (Pitot, termoanemometr) mierzą prędkość lokalną – do obliczenia strumienia trzeba znać **profil**; zwężki wymagają odcinków prostych.',
    ],
    full:
      'Charakter przepływu płynu w rurociągu określa liczba Reynoldsa Re = W·L/υ, gdzie W to prędkość przepływu, L charakterystyczny wymiar (np. średnica rury), a υ lepkość kinematyczna płynu; wyraża ona stosunek sił bezwładności do sił lepkości. Przy Re ≤ 2320 przepływ jest laminarny (uwarstwiony): cząstki poruszają się równoległymi warstwami, a ich prędkość i kierunek w danym punkcie są stałe w czasie; profil prędkości jest paraboliczny, a prędkość średnia wynosi połowę maksymalnej. Przy Re > 3000 przepływ jest burzliwy (turbulentny): cząstki kłębią się, poruszając się w różnych kierunkach, profil prędkości jest spłaszczony i prędkość średnia wynosi ok. 0,8–0,85 prędkości maksymalnej w osi rury; pomiędzy tymi wartościami występuje przepływ przejściowy. Ma to duże znaczenie przy pomiarach, ponieważ wiele przepływomierzy (rurka Pitota, termoanemometr) mierzy prędkość tylko w jednym punkcie – aby obliczyć strumień objętości, trzeba znać profil prędkości, a współczynniki przepływomierzy zwężkowych zależą od liczby Reynoldsa.',
    eqs: ['Re = \\frac{W L}{\\upsilon}', 'w_{\\text{śr}} = 0{,}5\\,w_{max}\\ (\\text{lam.}),\\quad w_{\\text{śr}} \\approx 0{,}8\\div0{,}85\\,w_{max}\\ (\\text{burzl.})'],
  },
]
