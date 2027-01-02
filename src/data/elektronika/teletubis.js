// Tryb Idioty – elektronika wytłumaczona najprościej, jak się da, na przykładzie wody.
// Klucz = id rozdziału z diodyTranzystory.js / laboratorium.js. Bloki rysuje ten sam renderer co teorię (Block),
// a { water: '…' } to interaktywny rysunek z components/elektronika/Water.jsx.
// Liczby i warunki muszą się zgadzać z właściwą teorią – upraszczamy słowa, nie fizykę.

const r = String.raw

/** Słowniczek wspólny dla wszystkich rozdziałów. */
export const DICT = {
  table: {
    head: ['W elektronice', 'W wodzie', 'Po ludzku'],
    rows: [
      ['**napięcie** U (V)', 'różnica ciśnień', 'jak mocno woda jest pchana'],
      ['**prąd** I (A)', 'przepływ', 'ile wody leci w ciągu sekundy'],
      ['**rezystor** R (Ω)', 'wąska rurka', 'przeszkadza wodzie płynąć'],
      ['**zasilacz, bateria**', 'pompa', 'pcha wodę w kółko'],
      ['**masa** (0 V)', 'poziom morza', 'od niego mierzymy wszystkie wysokości'],
      ['**kondensator**', 'zbiornik', 'napełnia się i oddaje wodę'],
    ],
  },
}

const DIODA = [
  { h: 'Dioda to klapka w rurze' },
  { p: 'Wyobraź sobie rurę, a w niej klapkę na sprężynce. Woda pchnie klapkę z dobrej strony – klapka się otwiera i woda leci. Pchnie z drugiej – klapka się zatrzaskuje. **Dioda puszcza prąd tylko w jedną stronę.** To cała filozofia.' },
  { water: 'diode' },
  { list: [
    '**Anoda (A)** – wejście, tędy prąd wpływa. **Katoda (K)** – wyjście. Trójkąt w symbolu to strzałka: „tędy płyń”.',
    '**0,7 V** – tyle trzeba pchnąć, żeby sprężynka puściła. Tyle ciśnienia klapka zabiera dla siebie, a reszta idzie dalej.',
    '**Przebicie** – jak pchniesz od złej strony naprawdę mocno, klapka nie wytrzyma i woda poleci pod prąd. Zwykłą diodę to może zniszczyć.',
  ] },
]

export const TELE = {
  dioda: {
    gnome: 'Dioda to **klapka w rurze**. W jedną stronę puszcza, w drugą nie. Jeśli to rozumiesz, to rozumiesz połowę rozdziału. Serio!',
    blocks: [
      ...DIODA,
      { h: 'Jak to policzyć? Trzy ruchy' },
      { flow: [
        ['Czy klapka się otworzy?', 'Bateria pcha w dobrą stronę i ma więcej niż 0,7 V? Tak → otwarta. Nie → prąd = 0 i koniec zadania.'],
        ['Oddaj klapce jej 0,7 V', 'Bateria 5 V: klapka bierze 0,7 V, dla rezystora zostaje 5 − 0,7 = 4,3 V.'],
        ['Podziel przez rezystor', 'I = 4,3 V / 2 kΩ = 2,15 mA. Gotowe!'],
      ] },
      { h: 'Prostownik: fale i klapka' },
      { p: 'Prąd z gniazdka to woda, która chlupie raz w prawo, raz w lewo. Wstaw klapkę: chlup w prawo przechodzi, chlup w lewo odbija się od klapki. Na wyjściu woda płynie już **tylko w jedną stronę**, choć skokami.' },
      { zal: 'Przewodząca dioda zabiera **0,7 V**. Dioda wstawiona odwrotnie: **prąd 0**.' },
      { trap: 'Gdzie woda kłamie: prawdziwa dioda nie otwiera się „pstryk” przy 0,7 V. Prąd rośnie stopniowo, ale bardzo szybko (wykładniczo – to mówi równanie Shockleya). 0,7 V to wygodne uproszczenie.' },
      { ask: ['Bateria 0,5 V pcha diodę w dobrą stronę. Ile płynie?', 'Praktycznie nic. 0,5 V to za mało, żeby pokonać sprężynkę (0,7 V).'] },
    ],
  },
  'dioda-specjalne': {
    gnome: 'Dioda Zenera to **dziurka przelewowa w umywalce**, a fotodioda to **młynek, który kręci się od światła**. Zaraz zobaczysz!',
    blocks: [
      { h: 'Dioda Zenera to przelew w umywalce' },
      { p: 'Masz w umywalce dziurkę u góry? Możesz lać i lać, a woda nie podniesie się wyżej, bo nadmiar ucieka dziurką. Zener robi to samo z napięciem: **wyżej niż V_Z nie puści**, a nadmiar prądu przepuszcza przez siebie.' },
      { water: 'zener' },
      { list: [
        'Zenera montuje się **odwrotnie** niż zwykłą diodę – on właśnie lubi pracować „pod prąd”.',
        'Potrzebny jest **rezystor**, czyli wąska rurka na dopływie. Bez niego woda wali pełną rurą i Zener się spali.',
        'Musi się choć trochę przelewać ($I_{Z\\,min}$). Gdy nic się nie przelewa, poziomu nikt nie pilnuje.',
      ] },
      { h: 'Trzy humory Zenera' },
      { table: { head: ['Co się dzieje', 'W wodzie', 'Napięcie'], rows: [
        ['przewodzenie', 'zwykła otwarta klapka', '0,7 V'],
        ['zatkanie', 'woda jeszcze nie sięga przelewu', 'prąd = 0'],
        ['przebicie (tu pracuje)', 'woda leci przelewem', 'trzyma $V_Z$'],
      ] } },
      { h: 'Jak to policzyć?' },
      { flow: [
        ['Ile wlewa rurka', 'I = (E − V_Z) / R'],
        ['Ile wypija odbiornik', 'I_L = V_Z / R_L'],
        ['Reszta idzie przelewem', 'I_Z = I − I_L. Wyszło ujemne? Wody brakuje i Zener nie stabilizuje.'],
      ] },
      { h: 'Fotodioda to młynek na światło' },
      { p: 'Świecisz – młynek się kręci i sam pompuje wodę. **Więcej światła = więcej prądu.** Można tym mierzyć światło (fotodetektor) albo zasilać urządzenia (**panel słoneczny**).' },
      { zal: 'Zener pracuje **w kierunku zaporowym** i trzyma stałe napięcie $V_Z$. Zawsze z rezystorem.' },
      { trap: 'Gdzie woda kłamie: poziom w prawdziwym Zenerze minimalnie rośnie, gdy przelewa się więcej. Odpowiada za to mała rezystancja dynamiczna $r_z$.' },
      { ask: ['Zener ma 5,1 V, a zasilanie skacze między 9 a 12 V. Co jest na wyjściu?', 'Cały czas około 5,1 V (o ile odbiornik nie wypija wszystkiego). Przy 12 V po prostu więcej idzie przelewem.'] },
    ],
  },
  malosygnal: {
    gnome: 'Mały sygnał to **drobne fale na dużej rzece**. Najpierw patrzysz na rzekę, potem na fale. Nigdy na raz!',
    blocks: [
      { h: 'Rzeka i fale' },
      { p: 'Rzeka płynie spokojnie i równo – to **prąd stały (DC)**. Ktoś wrzuca kamyk i po wierzchu idą małe fale – to **sygnał zmienny (AC)**. Fale są malutkie, więc nie zmieniają rzeki.' },
      { table: { head: ['W elektronice', 'W wodzie'], rows: [
        ['punkt pracy (Q)', 'jak szybko i wysoko płynie spokojna rzeka'],
        ['mały sygnał', 'fale na wierzchu'],
        ['rezystancja dynamiczna $r_d$', 'jak trudno rozkołysać wodę w tym miejscu'],
      ] } },
      { h: 'Dlaczego r_d maleje, gdy prąd rośnie?' },
      { p: 'Klapka ledwo uchylona jest oporna – trudno przez nią przepchnąć falę. Klapka szeroko otwarta przepuszcza falę łatwo. Dlatego: **duży prąd stały = małe r_d**.' },
      { eq: r`r_d = \frac{U_T}{I_D} \qquad \text{np.}\quad \frac{26\ \mathrm{mV}}{1\ \mathrm{mA}} = 26\ \Omega`, note: 'Wzór dla współczynnika emisji n = 1. Ogólnie na górze jest n·U_T.' },
      { h: 'Przepis: dwa osobne zadania' },
      { flow: [
        ['Zadanie 1: sama rzeka', 'Wyrzuć fale (źródła zmienne na zero). Policz zwykły prąd diody, z 0,7 V.'],
        ['Policz r_d', 'Podstaw ten prąd do wzoru na $r_d$.'],
        ['Zadanie 2: same fale', 'Wyrzuć rzekę: baterie stają się zwykłym drutem. W miejsce diody wstaw rezystorek $r_d$ i policz dzielnik.'],
        ['Złóż razem', 'Rzeka + fale = pełna odpowiedź.'],
      ] },
      { zal: 'Najpierw **DC** (rzeka), potem **AC** (fale). W analizie AC stałe źródło napięcia to **zwarcie**, a stałe źródło prądu to **przerwa**.' },
      { trap: 'Gdzie to przestaje działać: gdy fala jest wielka jak tsunami. Wtedy zmienia całą rzekę i metoda małego sygnału daje złe wyniki.' },
      { ask: ['Prąd diody wzrósł z 1 mA do 2 mA. Co z r_d?', 'Spadło o połowę: z 26 Ω na 13 Ω. Klapka jest bardziej otwarta.'] },
    ],
  },
  bjt: {
    gnome: 'Tranzystor to **kran**. Kręcisz lekko kurkiem, a leci dużo wody. Koniec tajemnicy!',
    blocks: [
      { h: 'Tranzystor bipolarny to kran sterowany wodą' },
      { p: 'Jest gruba rura z wodą i jest kurek. Tyle że tego kurka nie kręcisz ręką, tylko **cienkim strumyczkiem wody**. Strumyczek leci – kran się otwiera. Mały strumyczek steruje wielką rzeką i to jest całe wzmacnianie.' },
      { water: 'bjt' },
      { table: { head: ['Nóżka', 'W wodzie', 'Co robi'], rows: [
        ['**B – baza**', 'kurek', 'tu wpuszczasz mały strumyczek'],
        ['**C – kolektor**', 'wlot grubej rury', 'tu wpływa dużo wody'],
        ['**E – emiter**', 'wylot', 'tu wypływa wszystko razem'],
      ] } },
      { h: 'β, czyli jak czuły jest kurek' },
      { p: 'β = 100 znaczy: na każdą 1 kroplę w bazie leci 100 kropel przez kolektor. Wylot dostaje jedno i drugie, czyli 101 kropel.' },
      { eq: r`I_C = \beta I_B \qquad I_E = I_C + I_B`, note: 'Pierwszy wzór działa tylko w stanie aktywnym, drugi zawsze.' },
      { h: 'npn i pnp' },
      { p: 'To dwa lustrzane krany. W **npn** prąd wpływa do bazy i to otwiera kran. W **pnp** prąd z bazy wypływa. Strzałka w symbolu jest zawsze przy emiterze i pokazuje, dokąd płynie prąd.' },
      { zal: 'Bipolarnym steruje **prąd bazy**. Żeby ruszył, między B i E musi być ok. **0,7 V** – to ta sama klapka co w diodzie.' },
      { trap: 'Gdzie woda kłamie: kran nie robi wody z niczego! Tranzystor też nie tworzy energii, tylko dawkuje tę z zasilacza.' },
      { ask: ['β = 200, do bazy płynie 10 µA, kran pracuje normalnie. Ile płynie kolektorem?', '200 · 10 µA = 2000 µA = 2 mA.'] },
    ],
  },
  'bjt-stany': {
    gnome: 'Najważniejszy rozdział! A to tylko pytanie: **kran zakręcony, przykręcony czy odkręcony na maksa?** Pobaw się suwakiem, aż to poczujesz.',
    blocks: [
      { water: 'bjt' },
      { h: 'Cztery stany kranu' },
      { table: { head: ['Stan', 'Kran', 'Złącza (BE, BC)', 'Do czego'], rows: [
        ['**odcięcia**', 'zakręcony, nic nie leci', '− −', 'wyłącznik: OFF'],
        ['**aktywny**', 'uchylony – leci tyle, na ile pozwala kurek', '+ −', 'wzmacniacz'],
        ['**nasycenia**', 'odkręcony na maksa – kurek już nic nie zmienia', '+ +', 'wyłącznik: ON'],
        ['**inwersyjny**', 'kran zamontowany tyłem na przód', '− +', 'prawie do niczego'],
      ] } },
      { p: '**Plus** = klapka (złącze) otwarta, **minus** = klapka zamknięta. Tranzystor ma dwie klapki: BE i BC. Dwie klapki po dwa położenia dają cztery stany – dlatego jest ich akurat cztery.' },
      { h: 'Nasycenie jak pod prysznicem' },
      { p: 'Kręcisz kurkiem, leci coraz więcej. W pewnym momencie kran jest otwarty na oścież, a Ty kręcisz dalej – i nic. Więcej nie poleci, bo **rura (rezystor R_C) więcej nie przepuści**. To jest nasycenie.' },
      { h: 'Jak ustalić stan? Cztery kroki' },
      { flow: [
        ['Czy kurek w ogóle drgnął?', 'Na wejściu mniej niż 0,7 V → **odcięcie**. Koniec.'],
        ['Ile CHCE polecieć?', 'Policz $I_B = \\dfrac{V_{we} - 0{,}7}{R_B}$ i pomnóż przez β.'],
        ['Ile rura MOŻE przepuścić?', '$I_{C\\,sat} = \\dfrac{V_{CC}}{R_C}$'],
        ['Porównaj', 'Chce **mniej**, niż rura może → **aktywny**. Chce **tyle samo lub więcej** → **nasycenie**, leci tylko tyle, ile może rura.'],
      ] },
      { zal: 'Wykuj: aktywny **+ −**, odcięcie **− −**, nasycenie **+ +**, inwersyjny **− +**. Najpierw BE, potem BC.' },
      { trap: 'W nasyceniu **nie wolno** używać $I_C = \\beta I_B$. Kurek „chce” więcej, niż rura daje, więc ten wzór kłamie.' },
      { ask: ['Kurek chce 8 mA, a rura przepuści najwyżej 5 mA. Jaki stan i jaki prąd?', 'Nasycenie, płynie 5 mA, a napięcie $V_{CE}$ jest prawie zerowe.'] },
    ],
  },
  'bjt-zastosowania': {
    gnome: 'Jeden kran, trzy zawody: **wyłącznik, dozownik i megafon**.',
    blocks: [
      { h: '1. Klucz, czyli wyłącznik' },
      { p: 'Kran albo **zakręcony** (odcięcie), albo **odkręcony na maksa** (nasycenie). Nic pomiędzy. Tak malutki układ włącza silnik albo żarówkę. Żeby mieć pewność, że jest na maksa, kręcimy kurkiem mocniej, niż trzeba.' },
      { h: '2. Źródło prądowe, czyli dozownik' },
      { p: 'Ustawiasz kurek i go nie ruszasz. Leci **zawsze tyle samo**, nawet gdy ktoś dołoży na końcu dłuższy wąż (oczywiście bez przesady – kran nie może wejść w nasycenie).' },
      { h: '3. Wzmacniacz, czyli megafon' },
      { p: 'Kran ustawiasz **w połowie**. Teraz lekko poruszasz kurkiem w tę i z powrotem, a duży strumień buja się tak samo, tylko dużo mocniej. Szept wchodzi, krzyk wychodzi.' },
      { p: 'Dlaczego w połowie? Bo musi być miejsce na ruch w obie strony. Z zakręconego kranu bardziej nie zakręcisz, z otwartego na maksa bardziej nie otworzysz – sygnał zostanie obcięty.' },
      { h: 'Skąd ten minus we wzmocnieniu?' },
      { p: 'Kurek w górę → płynie więcej → na rurce R_C ginie więcej ciśnienia → na wyjściu zostaje **mniej**. Wejście w górę, wyjście w dół. Minus znaczy „do góry nogami”, a nie „mniej”.' },
      { h: 'Literki z modelu hybryd π' },
      { list: [
        '**g_m** – jak mocno rzeka reaguje na ruch kurka. $g_m = I_C / U_T$: im więcej już leci, tym mocniej reaguje.',
        '**r_π** – jak ciężko poruszyć kurkiem. $r_\\pi = \\beta / g_m$.',
      ] },
      { zal: 'Klucz = **odcięcie i nasycenie**. Wzmacniacz i źródło prądowe = **stan aktywny**. Układ WE **odwraca** sygnał.' },
      { trap: 'Gdzie woda kłamie: g_m i r_π dotyczą tylko drobnych ruchów kurka (małych sygnałów), a nie kręcenia od zera do końca.' },
      { ask: ['Chcesz włączać i wyłączać lampkę. W jakich stanach ma pracować tranzystor?', 'W odcięciu (zgaszona) i w nasyceniu (świeci). Stanu aktywnego unikamy, bo tranzystor się wtedy grzeje.'] },
    ],
  },
  mos: {
    gnome: 'MOSFET to **śluza na pilota**: naciskasz, śluza się podnosi, a Ty nie tracisz ani kropli. Sterujesz naciskiem, czyli **napięciem**!',
    blocks: [
      { h: 'MOS to śluza, a nie kran na strumyczek' },
      { p: 'W bipolarnym trzeba było lać strumyczek do bazy. W MOS-ie wystarczy **nacisnąć**: bramka jest za szybką (tlenkiem), więc nic przez nią nie przecieka. Mocniej naciskasz – śluza idzie wyżej.' },
      { water: 'mos' },
      { table: { head: ['Nóżka', 'W wodzie'], rows: [
        ['**G – bramka**', 'przycisk podnoszący śluzę, $I_G = 0$'],
        ['**D – dren**', 'strona, z której w nMOS napływa prąd'],
        ['**S – źródło**', 'strona, którą w nMOS prąd wypływa'],
        ['**V_TH – próg**', 'jak mocno trzeba nacisnąć, żeby śluza w ogóle drgnęła'],
      ] } },
      { h: 'Trzy zakresy' },
      { list: [
        '**Odcięcie** – naciskasz za słabo ($V_{GS} < V_{TH}$). Śluza zamknięta, sucho.',
        '**Triodowy** – śluza wysoko, a różnica poziomów mała ($V_{DS} < V_{GS} - V_{TH}$). Działa jak **zwykła rura**: większa różnica poziomów, więcej wody.',
        '**Nasycenie** – za śluzą jest już **wodospad** ($V_{DS} \\ge V_{GS} - V_{TH}$). Możesz pogłębić przepaść, a przez krawędź i tak przelatuje tyle samo. Ilość zależy tylko od podniesienia śluzy.',
      ] },
      { h: 'Jak ustalić zakres?' },
      { flow: [
        ['Czy śluza drgnęła?', '$V_{GS} < V_{TH}$ → odcięcie.'],
        ['O ile się podniosła?', 'Policz $V_{GS} - V_{TH}$.'],
        ['Czy jest wodospad?', '$V_{DS}$ większe lub równe → nasycenie. Mniejsze → triodowy.'],
      ] },
      { h: 'Wzbogacany i zubażany' },
      { p: '**Wzbogacany** – śluza normalnie zamknięta, trzeba ją podnieść. **Zubażany** – normalnie otwarta, trzeba ją docisnąć, żeby zamknąć.' },
      { zal: 'MOS steruje się **napięciem**, a prąd bramki to **0**.' },
      { trap: 'Najwredniejszy haczyk: **nasycenie w MOS to nie to samo co w BJT!** W BJT nasycenie = kran na maksa (klucz). W MOS nasycenie = wodospad (wzmacniacz). Kluczem jest MOS w zakresie triodowym.' },
      { ask: ['V_TH = 1 V, V_GS = 3 V, V_DS = 5 V. Jaki zakres?', 'Śluza podniesiona o 3 − 1 = 2 V. Przepaść 5 V jest większa niż 2 V, więc mamy wodospad: nasycenie.'] },
    ],
  },
  'mos-klucz': {
    gnome: 'MOS jako klucz: śluza **na dole albo na samej górze**. A mały sygnał to leciutkie drżenie przycisku.',
    blocks: [
      { water: 'mos' },
      { h: 'Klucz: na dole albo na górze' },
      { list: [
        '**Wyłączony**: brak nacisku, śluza na dole, woda stoi. Całe ciśnienie zostaje na tranzystorze.',
        '**Włączony**: mocny nacisk, śluza wysoko. Zostaje malutki opór $R_{DS}$ – jak bardzo szeroka rura.',
      ] },
      { eq: r`R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})} = \frac{1}{2\cdot 10\ \mathrm{mA/V^2}\cdot(5-1)\ \mathrm{V}} = 12{,}5\ \Omega`, note: 'Przykład z wykładu. Mocniejszy nacisk → mniejszy opór.' },
      { p: 'Dalej jest już zwykły dzielnik: wąska rurka 1 kΩ i szeroka rura 12,5 Ω. Prawie całe 10 V zostaje na wąskiej rurce, a na tranzystorze tylko ok. **123 mV**. Klucz jest porządnie włączony!' },
      { h: 'Mały sygnał: drżenie przycisku' },
      { list: [
        '**g_m** – ile dodatkowej wody poleci, gdy naciśniesz odrobinkę mocniej. $g_m = 2K(V_{GS} - V_{TH})$.',
        '**g_ds** – mały „przeciek”: wodospad w prawdziwym życiu trochę jednak zależy od głębokości przepaści. $g_{ds} = \\lambda I_D$, najlepiej jak najmniej.',
      ] },
      { zal: 'Klucz włączony = zakres **triodowy**, mały $R_{DS}$. Wzmacniacz = zakres **nasycenia**.' },
      { trap: 'Wzór na $R_{DS}$ działa tylko przy malutkim $V_{DS}$. Policz na końcu $V_{DS}$ i sprawdź, czy naprawdę wyszło małe.' },
      { ask: ['Klucz się grzeje, bo ma za duży opór. Co zrobić z napięciem bramki?', 'Zwiększyć (w dopuszczalnych granicach). Śluza pójdzie wyżej i opór zmaleje.'] },
    ],
  },
  'wzm-op': {
    gnome: 'Wzmacniacz operacyjny to **nerwowy strażnik dwóch wiader**. Widzi różnicę o włos i od razu odkręca pompę na maksa!',
    blocks: [
      { h: 'Strażnik dwóch wiader' },
      { p: 'Stoją dwa wiadra: **(+)** i **(−)**. Strażnik patrzy tylko, gdzie jest wyżej. W (+) wyżej → pompuje wyjście w górę. W (−) wyżej → ciągnie w dół. Jest strasznie nerwowy: reaguje na różnicę cieńszą niż włos.' },
      { water: 'opamp' },
      { eq: r`V_{wy} = A\,(V_+ - V_-)`, note: 'A – wzmocnienie, np. 100 000. Tak bardzo przesadza strażnik.' },
      { list: [
        '**Nasycenie**: pompa ma swój sufit. Przy zasilaniu ±15 V nie da 1000 V, zatrzyma się w okolicach ±15 V.',
        '**Wejścia nie piją wody**: strażnik tylko patrzy, więc prąd wejściowy ≈ 0 (ogromna rezystancja wejściowa).',
        '**Wyjście jest mocne**: poda wodę bez marudzenia (mała rezystancja wyjściowa).',
        '**V_os (offset)**: strażnik ma lekkiego zeza i widzi różnicę, choć wiadra są równe.',
      ] },
      { h: 'CMRR, czyli nie daj się nabrać przypływowi' },
      { p: 'Przychodzi przypływ i **oba wiadra** idą w górę tak samo. Dobry strażnik wzrusza ramionami, bo różnicy nie ma. CMRR mówi, jak dobrze ignoruje takie przypływy (czyli zakłócenia). **Im większy, tym lepiej.**' },
      { table: { head: ['Cecha', 'Strażnik idealny', 'Strażnik prawdziwy'], rows: [
        ['wzmocnienie', 'nieskończone', 'ogromne, np. 100 000'],
        ['prąd wejściowy', 'zero', 'prawie zero'],
        ['rezystancja wyjściowa', 'zero', 'mała'],
        ['offset', 'zero', 'mały, ale jest'],
        ['CMRR', 'nieskończony', 'duży'],
      ] } },
      { zal: 'Wzmacnia **różnicę** wejść, a to, co wspólne, ignoruje. Wyjście nigdy nie przekroczy zasilania.' },
      { trap: 'Gdzie woda kłamie: prawdziwy strażnik potrzebuje chwili na reakcję. Przy szybkich sygnałach nie nadąża.' },
      { ask: ['Bez sprzężenia: na (+) jest 1,01 V, na (−) jest 1,00 V, zasilanie ±15 V. Co na wyjściu?', 'Około +15 V. Różnica 0,01 V razy 100 000 to 1000 V, więc wyjście uderza w sufit.'] },
    ],
  },
  'lab-dioda': {
    gnome: 'Dioda to **klapka w rurze**, a pomiar to sprawdzanie, **jak mocno pchamy i ile leci**. Tyle robi się na tych labach!',
    blocks: [
      ...DIODA,
      { h: 'Skąd się bierze wykres?' },
      { p: 'Pchasz coraz mocniej i zapisujesz, ile leci. Do ok. 0,7 V prawie nic, a potem **ściana w górę**. W drugą stronę zero, zero, zero… aż do przebicia.' },
      { h: 'Dwa mierniki' },
      { list: [
        '**Amperomierz = wodomierz.** Woda musi przez niego przelecieć, więc wpinasz go **w rurę** (szeregowo).',
        '**Woltomierz = manometr.** Porównuje ciśnienie w dwóch miejscach, więc przykładasz go **z boku** (równolegle).',
      ] },
      { h: 'Gdzie wpiąć woltomierz?' },
      { p: 'Każdy miernik trochę oszukuje: woltomierz popija odrobinkę wody, a amperomierz zjada odrobinkę ciśnienia. Wybierasz układ, w którym oszustwo jest mniej ważne:' },
      { table: { head: ['Dioda', 'Co płynie', 'Woltomierz'], rows: [
        ['**przewodzi**', 'dużo wody – łyczek woltomierza nie szkodzi', '**bezpośrednio na diodzie**'],
        ['**zaporowo**', 'kropelki – łyczek zepsułby pomiar!', '**przed amperomierzem**, amperomierz przy samej diodzie'],
      ] } },
      { h: 'Rezystancja statyczna i dynamiczna' },
      { list: [
        '**Statyczna** $U/I$ – całe pchanie podzielone przez cały przepływ, w jednym punkcie.',
        '**Dynamiczna** $\\Delta U/\\Delta I$ – pchnę **odrobinkę** mocniej, o ile **więcej** poleci? To nachylenie wykresu.',
      ] },
      { zal: 'Amperomierz **szeregowo**, woltomierz **równolegle**. I zawsze **rezystor** w obwodzie, żeby otwarta klapka nie puściła powodzi, która spali diodę.' },
      { trap: 'Gdzie woda kłamie: prawdziwa dioda otwiera się stopniowo, choć bardzo szybko. A 0,7 V dotyczy krzemu; inne diody mają inny próg, np. LED zwykle ok. 2–3 V.' },
      { ask: ['Dlaczego w kierunku zaporowym woltomierz nie może być wprost na diodzie?', 'Przez diodę płyną tylko kropelki. Woltomierz bierze porównywalnie dużo, więc amperomierz pokazałby głównie jego prąd, a nie prąd diody.'] },
    ],
  },
  'lab-bjt': {
    gnome: 'Tranzystor to **kran**. Na labach kręcisz kurkiem i zapisujesz, ile leci. Pobaw się!',
    blocks: [
      { water: 'bjt' },
      { p: '**Baza** to kurek (mały strumyczek), **kolektor** to wlot grubej rury, a **emiter** to wylot. Na 1 kroplę w bazie leci β kropel kolektorem: $I_C = \\beta I_B$.' },
      { h: 'Stany pracy' },
      { table: { head: ['Stan', 'Kran', 'Złącza (BE, BC)'], rows: [
        ['**odcięcia**', 'zakręcony', '− −'],
        ['**aktywny**', 'uchylony, słucha kurka', '+ −'],
        ['**nasycenia**', 'na maksa, więcej się nie da', '+ +'],
        ['**inwersyjny**', 'zamontowany tyłem na przód', '− +'],
      ] } },
      { h: 'Trzy wykresy po ludzku' },
      { list: [
        '**Wejściowa** $I_B = f(U_{BE})$ – to po prostu klapka z diody, rusza przy ok. 0,7 V.',
        '**Przejściowa** $I_C = f(I_B)$ – kręcę kurkiem, patrzę na rzekę. Prosta kreska, a jej stromość to β.',
        '**Wyjściowa** $I_C = f(U_{CE})$ – kurek stoi, a zmieniam ciśnienie w rurze. Najpierw szybko rośnie (nasycenie), potem robi się **płasko** (aktywny): o przepływie decyduje już tylko kurek.',
      ] },
      { h: 'Jak to zmierzyć?' },
      { flow: [
        ['Dwa zasilacze', 'Jeden do kurka (baza), drugi do grubej rury (kolektor).'],
        ['Dwa amperomierze', 'Jeden na strumyczek $I_B$ (µA), drugi na rzekę $I_C$ (mA).'],
        ['Dwa woltomierze', '$U_{BE}$ i $U_{CE}$ – przykładane z boku.'],
        ['Jedno trzymaj, drugie zmieniaj', 'Np. ustaw $I_B$ na stałe, zmieniaj $U_{CE}$ i zapisuj $I_C$. Potem inne $I_B$ i od nowa.'],
      ] },
      { h: 'WE, WC, WB' },
      { p: '„Wspólny” to ta nóżka, która należy i do wejścia, i do wyjścia. **WE** – megafon, wzmacnia i odwraca. **WC** – powtarza napięcie (wzmocnienie ok. 1), ale daje dużo prądu. **WB** – wzmacnia napięcie, ale prądu nie.' },
      { zal: 'Bipolarnym steruje **prąd bazy**. Klucz = odcięcie i nasycenie, wzmacniacz = stan aktywny.' },
      { trap: 'Zawsze daj **rezystor w bazie**. Między B i E jest klapka: jak się otworzy, bez rezystora poleci powódź i tranzystor się spali.' },
      { ask: ['Na wykresie wyjściowym jest płaski odcinek. Jaki to stan i dlaczego płaski?', 'Aktywny. O przepływie decyduje kurek ($I_B$), więc zmiana ciśnienia $U_{CE}$ prawie nic nie daje.'] },
    ],
  },
  'lab-mos': {
    gnome: 'MOS to **śluza na przycisk**. Naciskasz (napięcie), ale nic nie wlewasz (prąd bramki = 0).',
    blocks: [
      { water: 'mos' },
      { h: 'Zakresy pracy' },
      { list: [
        '**Odcięcie**: za słaby nacisk ($U_{GS} < U_{TH}$), śluza zamknięta.',
        '**Liniowy (triodowy)**: śluza wysoko, mała różnica poziomów. Zachowuje się jak zwykła rura, czyli rezystor. Tu pracuje **klucz**.',
        '**Nasycenie**: wodospad. Głębsza przepaść nic nie zmienia, liczy się tylko śluza. Tu pracuje **wzmacniacz**.',
      ] },
      { h: 'Dwa wykresy po ludzku' },
      { list: [
        '**Przejściowa** $I_D = f(U_{GS})$ – naciskam coraz mocniej. Do progu $U_{TH}$ sucho, a potem leci coraz szybciej (parabola).',
        '**Wyjściowa** $I_D = f(U_{DS})$ – trzymam nacisk, powiększam różnicę poziomów. Najpierw rośnie (rura), potem płasko (wodospad).',
      ] },
      { h: 'Jak to zmierzyć?' },
      { p: 'Tak jak bipolarny: dwa zasilacze, jedno trzymasz, drugie zmieniasz. Różnica: **w bramce nie ma czego mierzyć amperomierzem**, bo nic nie płynie. Wystarczy woltomierz na $U_{GS}$.' },
      { h: 'Kran kontra śluza' },
      { table: { head: ['', 'BJT – kran', 'MOS – śluza'], rows: [
        ['czym sterujesz', 'strumyczkiem (prąd $I_B$)', 'naciskiem (napięcie $U_{GS}$)'],
        ['czy sterowanie „pije”', 'tak, trochę', 'nie, $I_G \\approx 0$'],
        ['klucz włączony', 'nasycenie', 'zakres liniowy (triodowy)'],
        ['wzmacniacz', 'stan aktywny', 'nasycenie'],
      ] } },
      { zal: 'Sterowanie **napięciem**, $I_G \\approx 0$, próg $U_{TH}$.' },
      { trap: 'Słowo „nasycenie” znaczy co innego w BJT (na maksa) i w MOS (wodospad). Prowadzący to uwielbiają. Uważaj też na elektrostatykę: iskra z palca potrafi przebić cienki tlenek bramki.' },
      { ask: ['Dlaczego MOS jest wygodny do sterowania z mikrokontrolera?', 'Bo na bramkę wystarczy podać napięcie, a prądu w spoczynku prawie nie pobiera. Trzeba tylko, żeby to napięcie dobrze przekraczało próg.'] },
    ],
  },
  'lab-diff': {
    gnome: 'Wzmacniacz różnicowy to **huśtawka wodna**: jest jedna porcja wody i dwa koryta. Kto mocniej ciągnie, ten dostaje więcej.',
    blocks: [
      { h: 'Jedna rzeka, dwa koryta' },
      { p: 'Źródło prądowe $I_{EE}$ daje **zawsze tyle samo wody**. Ta woda dzieli się na dwa jednakowe krany, T_1 i T_2. Odkręcasz mocniej jeden – dostaje więcej, ale **drugiemu dokładnie tyle samo ubywa**.' },
      { water: 'diff' },
      { h: 'Zrób dwa eksperymenty' },
      { flow: [
        ['Rusz jednym suwakiem', 'Woda ucieka na jedną stronę. To **sygnał różnicowy** – układ reaguje mocno.'],
        ['Ustaw oba suwaki tak samo', 'Nieważne, czy oba nisko, czy oba wysoko: podział jest pół na pół. To **sygnał wspólny** – układ go ignoruje.'],
      ] },
      { h: 'Po co to komu?' },
      { p: 'Zakłócenia z sieci trafiają na oba przewody jednakowo, jak przypływ podnoszący oba wiadra. Różnica się nie zmienia, więc zakłócenie znika, a zostaje to, co ważne, np. sygnał serca w EKG.' },
      { h: 'Literki' },
      { list: [
        '**K_r** – jak mocno reaguje na różnicę. Ma być **duże**.',
        '**K_s** – jak mocno reaguje na to, co wspólne. Ma być **bliskie zera**.',
        '**CMRR** $= |K_r / K_s|$ – ile razy bardziej obchodzi go różnica niż zakłócenie. Im więcej, tym lepiej.',
        '**R_E** – jak uparcie źródło pilnuje stałej porcji wody. Im większe, tym lepszy CMRR.',
      ] },
      { p: 'Dlaczego jedno wyjście jest odwrócone? Więcej wody w koryto 1 → większa strata ciśnienia na jego rurce R_C → napięcie $U_{C1}$ **spada**. W korycie 2 ubywa wody, więc $U_{C2}$ **rośnie**. Zawsze przeciwnie, jak na huśtawce.' },
      { zal: '**Różnicę wzmacnia, wspólne tłumi.** Suma prądów zawsze równa $I_{EE}$, w spoczynku po połowie.' },
      { trap: 'Przy różnicy ok. 100 mV prawie cała woda jest już po jednej stronie i układ przestaje wzmacniać. Liniowo działa tylko dla małych różnic.' },
      { ask: ['Oba wejścia wzrosły o 1 V. Co się dzieje na wyjściu?', 'Prawie nic. Różnica dalej wynosi zero, a podział wody to nadal pół na pół.'] },
    ],
  },
  'lab-oa': {
    gnome: 'Wzmacniacz operacyjny to **nerwowy strażnik dwóch wiader**. Ujemne sprzężenie to smycz, dzięki której robi coś pożytecznego.',
    blocks: [
      { water: 'opamp' },
      { p: 'Strażnik patrzy na wiadra **(+)** i **(−)**. W (+) wyżej → wyjście w górę, w (−) wyżej → w dół. Sam z siebie przesadza i od razu wali w sufit, czyli w napięcie zasilania.' },
      { h: 'Ujemne sprzężenie: jak ustawianie prysznica' },
      { p: 'Za zimno – dokręcasz ciepłej, za gorąco – odkręcasz mniej, i tak aż jest **w sam raz**. Gdy podłączysz wyjście z powrotem do wiadra (−), strażnik sam poprawia wyjście tak długo, aż oba wiadra się zrównają.' },
      { h: 'Dwie złote zasady' },
      { list: [
        '**Wiadra są równe**: $U_+ = U_-$ (strażnik tak długo pompował, aż wyrównał).',
        '**Wiadra nie piją**: do wejść nie wpływa żaden prąd.',
      ] },
      { p: 'Pierwsza działa tylko z ujemnym sprzężeniem i dopóki wyjście nie uderzyło w sufit.' },
      { h: 'Układy, które trzeba znać' },
      { table: { head: ['Układ', 'Po ludzku', 'Wzór'], rows: [
        ['**wtórnik**', 'papuga: powtarza to samo, ale mocnym głosem', '$U_{wy} = U_{we}$'],
        ['**odwracający**', 'huśtawka z podparciem w środku: jeden koniec w górę, drugi w dół', '$U_{wy} = -\\dfrac{R_2}{R_1}U_{we}$'],
        ['**nieodwracający**', 'wędka: ruszasz lekko ręką, koniec leci daleko w tę samą stronę', '$U_{wy} = \\left(1 + \\dfrac{R_2}{R_1}\\right)U_{we}$'],
        ['**sumator**', 'kilka rurek wpada do jednego wiadra', 'odwrócona suma wejść (z wagami)'],
        ['**odejmujący**', 'mierzy, o ile jedno wiadro jest wyżej od drugiego', 'różnica wejść razy $\\dfrac{R_2}{R_1}$ (przy dobranych rezystorach)'],
        ['**integrator**', 'wanna: lejesz równo, a poziom ciągle się zmienia', 'zbiera wejście w czasie (z minusem)'],
        ['**różniczkujący**', 'nie obchodzi go poziom, tylko jak szybko się zmienia', 'reaguje na zmiany (z minusem)'],
        ['**komparator**', 'strażnik bez smyczy: krzyczy tylko „wyżej!” albo „niżej!”', '± sufit'],
      ] } },
      { p: 'W tabeli $R_2$ to rezystor sprzężenia (od wyjścia do wejścia „−”), a $R_1$ to ten drugi. Dźwignia działa tak: im większy $R_2$ względem $R_1$, tym większe wzmocnienie.' },
      { h: 'GBW i SR' },
      { list: [
        '**GBW** – strażnik ma ograniczone siły: albo wzmacnia mocno i wolno, albo słabo i szybko. Wzmocnienie razy pasmo daje stałą liczbę.',
        '**SR** – jak szybko umie kręcić zaworem (V/µs). Za szybki sygnał wychodzi zniekształcony: sinus robi się trójkątny.',
      ] },
      { zal: 'Odwracający: $-\\dfrac{R_2}{R_1}$. Nieodwracający: $1 + \\dfrac{R_2}{R_1}$. Wtórnik: $1$. Te trzy na pamięć!' },
      { trap: 'Zawsze sprawdź sufit. Wzór dał 25 V, a zasilanie to ±15 V? Na wyjściu będzie najwyżej ok. 15 V.' },
      { ask: ['Po co wtórnik, skoro nic nie wzmacnia?', 'Nie pije ze źródła, a sam daje dużo prądu. Papuga powtarza cichy głos tak, że słychać go w całej sali.'] },
    ],
  },
  'lab-stab': {
    gnome: 'Stabilizator to **spłuczka w toalecie**. Pływak pilnuje poziomu wody, a Ty nawet o nim nie myślisz!',
    blocks: [
      { h: 'Pływak w spłuczce' },
      { p: 'Poziom spada → pływak opada → zawór się otwiera → woda dolatuje. Poziom dobry → zawór przymyka. **Stabilizator robi to samo z napięciem**, tylko tysiące razy szybciej.' },
      { water: 'stab' },
      { h: 'Droga wody z gniazdka' },
      { flow: [
        ['Transformator', 'reduktor ciśnienia: z 230 V robi mało'],
        ['Prostownik', 'klapki: woda płynie już tylko w jedną stronę'],
        ['Kondensator', 'zbiornik: wygładza chlupanie'],
        ['Stabilizator', 'pływak: poziom równy jak stół'],
      ] },
      { h: 'Trzy stabilizatory, od głupiego do mądrego' },
      { list: [
        '**Zener + rezystor** – dziurka przelewowa. Prosty, ale marnuje wodę i nadaje się tylko do małych prądów.',
        '**Zener + tranzystor** – przelew pilnuje już tylko kurka, a rzekę puszcza duży kran. Kurek zabiera 0,7 V, więc $U_{wy} = U_Z - 0{,}7$ V.',
        '**Kompensacyjny** – prawdziwy pływak: mierzy wyjście, porównuje ze wzorcem $U_{ref}$ i poprawia kran. Najlepszy z tej trójki.',
      ] },
      { h: 'Parametry po ludzku' },
      { table: { head: ['Parametr', 'Pytanie', 'Ma być'], rows: [
        ['$S_U = \\Delta U_{we}/\\Delta U_{wy}$', 'wejście szaleje – ile razy słabiej drgnie wyjście?', 'duży'],
        ['$R_{wy} = |\\Delta U_{wy}/\\Delta I_{wy}|$', 'ktoś odkręca kran – jak bardzo siada poziom?', 'mała'],
        ['napięcie zapasu', 'o ile wyżej musi stać woda na wejściu?', 'małe'],
        ['$P_{str} = (U_{we} - U_{wy})I_{wy}$', 'ile energii zamienia się w ciepło?', 'mała'],
      ] } },
      { h: 'Nazwy scalaków' },
      { p: '**7805** – plus 5 V, **7812** – plus 12 V, **7905** – minus 5 V. Dwie ostatnie cyfry to napięcie. **LM317** ma pokrętło: sam ustawiasz napięcie dwoma rezystorami.' },
      { zal: 'Wejście musi być **wyższe** od wyjścia (dla 78xx o ok. 2 V). Pływak nie podniesie wody wyżej, niż stoi w rurze.' },
      { trap: 'Nadmiar napięcia nie znika, tylko zamienia się w **ciepło**. Dlatego stabilizator liniowy często potrzebuje radiatora. W niektórych instrukcjach współczynnik stabilizacji jest odwrotnością naszego $S_U$, więc zawsze zapisz wzór.' },
      { ask: ['7812 dostaje na wejściu 10 V. Czy da 12 V?', 'Nie. Da ok. 8 V, bo sam potrzebuje ok. 2 V zapasu. Stabilizacja zaczyna się od ok. 14 V.'] },
    ],
  },
}

// Krótkie przypominajki przy pytaniach i zadaniach (klucz: temat małymi literami albo id zadania).
const KLAPKA = 'Dioda = klapka w rurze. Dobra strona i ponad 0,7 V: puszcza i zabiera 0,7 V. Zła strona: prąd 0.'
const FALE = 'Najpierw spokojna rzeka (DC), potem same fale (AC). Im większy prąd stały, tym mniejsze r_d.'
const KRAN = 'BJT = kran. Policz, ile kurek **chce** puścić ($\\beta I_B$) i ile rura **może** ($V_{CC}/R_C$). Leci mniejsza z tych liczb: chce mniej → aktywny, chce tyle samo lub więcej → nasycenie.'
const SLUZA = 'MOS = śluza na przycisk. Poniżej progu sucho. Powyżej porównaj $V_{DS}$ z $V_{GS} - V_{TH}$: większe lub równe = wodospad (nasycenie), mniejsze = zwykła rura (triodowy).'
const WIADRA = 'Wzmacniacz operacyjny = strażnik dwóch wiader. Liczy się tylko różnica poziomów, a wyjście ma sufit: zasilanie. Z ujemnym sprzężeniem oba wiadra się wyrównują.'
const KORYTA = 'Jedna porcja wody ($I_{EE}$) na dwa koryta. Równe wejścia = po połowie. Różnicę wzmacnia, wspólne ignoruje.'
const PLYWAK = 'Stabilizator = pływak w spłuczce. Wejście musi być wyższe od wyjścia, a nadmiar zamienia się w ciepło: $(U_{we} - U_{wy})I$.'
const PRZELEW = 'Zener = dziurka przelewowa. Policz, ile wlewa rurka, odejmij to, co wypija odbiornik. Reszta idzie przelewem.'

const SHORT = {
  dioda: KLAPKA,
  'mały sygnał': FALE,
  tranzystory: 'BJT = kran na strumyczek (sterowany **prądem** bazy). MOS = śluza na przycisk (sterowana **napięciem** bramki, prąd bramki 0).',
  bjt: KRAN,
  'tranzystor bipolarny': KRAN,
  mos: SLUZA,
  'tranzystor mos': SLUZA,
  'wzm. operacyjny': WIADRA,
  'wzmacniacz operacyjny': WIADRA,
  'wzm. różnicowy': KORYTA,
  'wzmacniacz różnicowy': KORYTA,
  stabilizator: PLYWAK,
  'dioda zenera': PRZELEW,
  d7: PRZELEW,
  ls1: PRZELEW,
  t1: 'Na 1 kroplę w bazie leci β kropel kolektorem, a emiterem wypływa wszystko razem: $I_E = I_C + I_B$.',
  lb1: 'Na 1 kroplę w bazie leci β kropel kolektorem, a emiterem wypływa wszystko razem: $I_E = I_C + I_B$.',
  t9: 'Drobne ruchy kurka: $g_m$ mówi, jak mocno reaguje rzeka, a $r_\\pi$ – jak ciężko poruszyć kurkiem.',
  t10: 'Megafon: kran ustawiony w połowie i drobne ruchy kurka. Wyjście jest odwrócone, stąd minus.',
  m6: 'Drobne drżenie przycisku śluzy: $g_m$ mówi, ile dodatkowej wody poleci, a $g_{ds}$ to mały przeciek.',
}
export const shortFor = (x) => SHORT[x.id] ?? SHORT[x.topic?.toLowerCase()]
