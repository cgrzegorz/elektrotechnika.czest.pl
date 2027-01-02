// Metrologia – laboratorium: pytania kontrolne z instrukcji do ćwiczeń 1a, 1b, 2, 3, 4, 5.
// Treść pytań przepisana z instrukcji. Każde ma odpowiedź krótką i długą.
//   short: { p, li, end, eqs }  – do napisania na kartce,
//   full:  tablica akapitów, feqs – wzory, table – tabela, note – uwaga,
//   fig:   rysunek (MetrologiaLabFig.jsx), src: skąd odpowiedź, links: strony internetowe.
// Składnia tekstu: $LaTeX$, **pogrubienie**.
const r = String.raw

const L = {
  nist: ['NIST – wzorzec Josephsona 10 V', 'https://www.nist.gov/publications/10-v-programmable-josephson-voltage-standard-and-its-applications-voltage-metrology'],
  inrim: ['INRiM – programowalny wzorzec Josephsona', 'https://iris.inrim.it/retrieve/f15bc8cb-813c-43da-b4da-8b5960cb082e/IMEKO-TC4-2023-27.pdf'],
  pn: ['Politechnika Łódzka – badanie przekładnika napięciowego', 'https://imsi.p.lodz.pl/sites/i25/files/2023-12/cw1_%20v0318.pdf'],
  eti: ['ETI – granice błędów przekładników prądowych', 'https://www.etigroup.eu//images/product_db/levels/pl-PL/6156_TD.pdf'],
  prz: ['Politechnika Rzeszowska – Urządzenia elektryczne', 'https://e-learning.prz.edu.pl/pluginfile.php/129231/mod_resource/content/1/Urz%C4%85dzenia_elektryczne_2022_N_5.pdf'],
  astat: ['ASTAT – przekładniki prądowe', 'https://astat.pl/akademia-astat/przekladniki-pradowe-nn-z-otwieranym-rdzeniem/'],
  mang: ['Wikipedia – Manganin', 'https://www.wikipedia.org/wiki/Manganin'],
  wat: ['Politechnika Wrocławska – pomiary elektryczne', 'https://www.elektra.pwr.edu.pl/lecture/pomiary.pdf'],
  rms: ['Fluke – prawdziwa wartość RMS', 'https://fluke.com/pl-pl/nauka/blog/parametry-elektryczne/co-to-jest-prawdziwa-wartosc-rms'],
  dmm: ['Politechnika Śląska – multimetr cyfrowy', 'https://www.polsl.pl/re2/wp-content/uploads/sites/71/2024/10/Multimetr-cyfrowy_v3.pdf'],
}

export const LABS = [
  { id: '1a', name: 'Pomiary napięć stałych', file: 'Ćwiczenie 1a' },
  { id: '1b', name: 'Pomiary napięć przemiennych', file: 'Ćwiczenie 1b' },
  { id: '2', name: 'Pomiary prądów stałych', file: 'Ćwiczenie 2' },
  { id: '3', name: 'Pomiary mocy w układach prądu stałego', file: 'Ćwiczenie 3' },
  { id: '4', name: 'Pomiary prądów przemiennych', file: 'Ćwiczenie 4' },
  { id: '5', name: 'Pomiary mocy i energii w układach 1-fazowych', file: 'Ćwiczenie 5' },
]

// Pytania, które w instrukcjach 3 i 5 brzmią tak samo.
const MOC = {
  q: 'Co to jest moc elektryczna i jakie jej rodzaje rozróżnia się?',
  src: ['instrukcja', 'wiedza'],
  short: {
    p: r`**Moc elektryczna** to szybkość, z jaką energia elektryczna zamienia się na inną (ciepło, pracę, światło). Moc chwilowa to iloczyn napięcia i prądu. Przy prądzie przemiennym rozróżnia się:`,
    li: [
      r`**czynną** $P$ [W] – średnią za okres, zamienianą na pracę i ciepło,`,
      r`**bierną** $Q$ [var] – krążącą między źródłem a cewką lub kondensatorem,`,
      r`**pozorną** $S$ [VA] – iloczyn skutecznych wartości napięcia i prądu.`,
    ],
    end: r`Przy prądzie stałym jest tylko moc $P = UI$.`,
    eqs: [r`p = u\,i`, r`P = UI\cos\varphi`, r`Q = UI\sin\varphi`, r`S = UI = \sqrt{P^2+Q^2}`],
  },
  full: [
    r`**Moc elektryczna** określa, ile energii elektrycznej w jednostce czasu zamienia się na inną postać. W każdej chwili jest równa iloczynowi napięcia i prądu: $p = u\,i$. To **moc chwilowa**. Przy napięciu i prądzie stałym nie zmienia się w czasie, więc wystarczy jeden wzór $P = U I$.`,
    r`Przy przebiegach okresowych moc chwilowa też zmienia się okresowo. Jej wartość średnia za okres to **moc czynna** $P$, mierzona w watach. To ona wykonuje pracę i grzeje odbiornik. Dla przebiegów sinusoidalnych $P = UI\cos\varphi$, gdzie $\varphi$ to przesunięcie fazowe między napięciem a prądem. Wskazuje ją watomierz.`,
    r`**Moc bierna** $Q = UI\sin\varphi$, mierzona w warach (var), opisuje energię, którą cewki i kondensatory na przemian pobierają ze źródła i oddają. Nie wykonuje pracy użytecznej, ale obciąża przewody prądem. **Moc pozorna** $S = UI$, mierzona w woltoamperach (VA), określa, na jaki prąd i napięcie trzeba zbudować źródło, transformator i przewody.`,
    r`Te trzy moce tworzą **trójkąt mocy**: $S^2 = P^2 + Q^2$. Stosunek $P/S = \cos\varphi$ to **współczynnik mocy**. Dla samego rezystora $\varphi = 0$, więc $Q = 0$ i $P = S$.`,
  ],
  feqs: [r`P = \frac{1}{T}\int_0^T p(t)\,dt`, r`P = UI\cos\varphi\ [\mathrm{W}]`, r`Q = UI\sin\varphi\ [\mathrm{var}]`, r`S = UI\ [\mathrm{VA}]`, r`S^2 = P^2+Q^2`],
}

const BLEDY_MOCY = {
  q: 'Jakie błędy występują w procesie pomiaru mocy?',
  src: ['instrukcja', 'wiedza'],
  fig: ['tech-i', 'tech-u'],
  short: {
    li: [
      r`**Błąd metody** – przyrządy same pobierają moc, więc wynik jest zawyżony. W układzie poprawnie mierzonego prądu o moc amperomierza $P_A = I_x^2R_A$, a w układzie poprawnie mierzonego napięcia o moc woltomierza $P_V = U_x^2/R_V$. Można go usunąć poprawką.`,
      r`**Błędy przyrządów** – wynikają z klasy dokładności; w metodzie technicznej się sumują.`,
      r`**Błędy przypadkowe i odczytu** – np. paralaksa, wahania napięcia zasilania.`,
      r`**Przy prądzie przemiennym** dodatkowo błąd kątowy watomierza i przekładników.`,
    ],
    eqs: [r`\delta P_0 = \frac{R_A}{R_x}100\%`, r`\delta P_0 = \frac{R_x}{R_V}100\%`, r`\delta P = \delta U + \delta I`],
  },
  full: [
    r`**Błąd metody (systematyczny).** W metodzie technicznej mierzymy $U$ i $I$, a moc liczymy jako $P = UI$. Wynik zawiera jednak moc pobraną przez jeden z przyrządów, dlatego zawsze jest **za duży**. W układzie **poprawnie mierzonego prądu** woltomierz mierzy także spadek napięcia na amperomierzu, czyli $P = P_0 + P_A$. Błąd względny wynosi $R_A/R_x$ i jest pomijalny, gdy $R_A \ll R_x$.`,
    r`W układzie **poprawnie mierzonego napięcia** amperomierz mierzy także prąd woltomierza, czyli $P = P_0 + P_V$. Błąd względny wynosi $R_x/R_V$ i jest pomijalny, gdy $R_V \gg R_x$. Rezystancje przyrządów są znane, więc w obu układach można odjąć $P_A$ lub $P_V$ i dostać moc rzeczywistą $P_0$.`,
    r`**Błędy przyrządów (graniczne).** Wynikają z klasy dokładności. W metodzie technicznej w najgorszym przypadku się dodają: $\delta P = \delta U + \delta I$. Dla watomierza analogowego $\Delta P = \pm\frac{kl}{100}P_n$, więc błąd względny rośnie, gdy mierzymy na początku skali.`,
    r`**Przy prądzie przemiennym** dochodzą: **błąd kątowy** watomierza (indukcyjność cewki napięciowej zmienia fazę jej prądu) oraz błędy przekładników, prądowy lub napięciowy i kątowy. Są najgroźniejsze przy małym $\cos\varphi$. Watomierz też pobiera moc, więc ma błąd metody zależny od tego, czy cewka napięciowa jest włączona przed cewką prądową, czy za nią.`,
    r`Zostają jeszcze **błędy przypadkowe** (wahania napięcia, odczyt, paralaksa), które zmniejsza się przez powtarzanie pomiarów, i **błędy grube**, czyli pomyłki, np. zła stała watomierza.`,
  ],
  feqs: [r`P = P_0 + I_x^2R_A`, r`P = P_0 + \frac{U_x^2}{R_V}`, r`\delta P = \delta U + \delta I`, r`\Delta P = \pm\frac{kl}{100}P_n`],
  note: r`Instrukcja zapisuje błąd bezwzględny jako $P_0 - P = -P_A$, czyli ze znakiem minus. W wielu książkach jest odwrotnie: $\Delta = P - P_0 = +P_A$. Sens jest ten sam: **zmierzona moc jest większa od rzeczywistej**.`,
}

const STALA_W = {
  q: 'Co to jest stała watomierza?',
  src: ['slajdy', 'internet'],
  links: [L.wat],
  short: {
    p: r`**Stała watomierza** $C_W$ mówi, ile watów przypada na **jedną działkę** skali. Oblicza się ją z wybranych zakresów: napięciowego $U_n$ i prądowego $I_n$, znamionowego współczynnika mocy $\cos\varphi_n$ oraz liczby działek $\alpha_{max}$. Moc to stała razy wychylenie. **Po zmianie zakresu stałą trzeba policzyć od nowa.**`,
    eqs: [r`C_W = \frac{U_n I_n\cos\varphi_n}{\alpha_{max}}\ \left[\frac{\mathrm{W}}{\mathrm{dz}}\right]`, r`P = C_W\,\alpha`],
  },
  full: [
    r`**Stała watomierza** $C_W$ to moc odpowiadająca wychyleniu wskazówki o jedną działkę, w W/dz. Jest potrzebna, bo watomierz ma zwykle kilka zakresów prądowych i napięciowych, a tylko jedną skalę opisaną w działkach.`,
    r`Liczy się ją z **nastawionych zakresów**, a nie z wartości, które akurat płyną w obwodzie. Większość watomierzy ma $\cos\varphi_n = 1$ i wtedy ten czynnik się pomija. Watomierze do pomiaru małych mocy przy dużym przesunięciu fazy mają np. $\cos\varphi_n = 0{,}1$ i ta wartość jest podana na tarczy.`,
    r`**Przykład.** Zakresy $U_n = 200$ V i $I_n = 5$ A, skala 100 działek, $\cos\varphi_n = 1$. Stała wynosi $C_W = 200\cdot5/100 = 10$ W/dz. Przy wychyleniu 43 działek moc wynosi $P = 10\cdot43 = 430$ W.`,
  ],
  feqs: [r`C_W = \frac{U_n I_n\cos\varphi_n}{\alpha_{max}}`, r`P = C_W\,\alpha`],
  note: 'Małe wychylenie watomierza nie oznacza, że jest bezpieczny. Przy małym cos φ można przekroczyć zakres prądowy lub napięciowy i spalić cewkę, dlatego obok włącza się amperomierz i woltomierz.',
}

const Q = [
  // ------------------------------------------------------------------ 1a
  {
    id: '1a.1',
    q: 'Elektroniczne źródła napięcia stałego.',
    src: ['slajdy', 'wiedza'],
    short: {
      p: r`To układy, które dają **stałe, stabilne napięcie** niezależnie od zmian sieci, obciążenia i temperatury. Należą do nich:`,
      li: [
        r`**zasilacze stabilizowane** – transformator, prostownik, filtr i stabilizator (ciągły lub impulsowy),`,
        r`**źródła wzorcowe z diodą Zenera**, także ze wzmacniaczem operacyjnym,`,
        r`**kalibratory** – bardzo dokładne, nastawiane cyfrowo, do sprawdzania mierników.`,
      ],
      end: r`Jakość opisuje współczynnik stabilizacji $S$: im mniejszy, tym lepiej.`,
      eqs: [r`S = \frac{\Delta U_{wy}}{\Delta U_{we}}\cdot\frac{U_{we}}{U_{wy}}`],
    },
    full: [
      r`Elektroniczne źródło napięcia stałego ma dawać napięcie, które nie zależy od wahań sieci, prądu obciążenia ani temperatury. Zwykły **zasilacz stabilizowany** składa się z transformatora, prostownika (najczęściej mostka Graetza), filtru z kondensatorem i stabilizatora. W stabilizatorze ciągłym tranzystor na bieżąco „zabiera” nadmiar napięcia, a w impulsowym szybko się włącza i wyłącza, dzięki czemu sprawność jest większa, ale zakłócenia też.`,
      r`**Źródło z diodą Zenera** wykorzystuje to, że w zakresie przebicia napięcie na diodzie prawie nie zależy od prądu. Według slajdów współczynnik stabilizacji takiego źródła wynosi $S = 0{,}005\div0{,}0005$. Po dodaniu **wzmacniacza operacyjnego** dioda pracuje przy stałym prądzie i nie jest obciążana, a $S$ spada do ok. $10^{-5}$. Napięcie wyjściowe ustala się wtedy rezystorami: $U_{wy} = \frac{R_2+R_3}{R_2}U_Z$.`,
      r`**Kalibratory** to źródła najdokładniejsze, przeznaczone do wzorcowania mierników. Zawierają źródło odniesienia, przetwornik C/A, komparator, regulator i wzmacniacz. Na slajdach podano zakres 0÷1000 V w czterech podzakresach i błąd rzędu ±0,008%.`,
      r`Ważne parametry każdego źródła to: zakres napięcia, maksymalny prąd, współczynnik stabilizacji, rezystancja wyjściowa (powinna być bliska zeru), tętnienia oraz wpływ temperatury i czasu.`,
    ],
    feqs: [r`S = \frac{\Delta U_{wy}}{\Delta U_{we}}\cdot\frac{U_{we}}{U_{wy}}`, r`U_{wy} = \frac{R_2+R_3}{R_2}\,U_Z`],
  },
  {
    id: '1a.2',
    q: 'Zjawisko Josephsona jako podstawa budowy źródeł wzorcowych SEM.',
    src: ['slajdy', 'internet'],
    links: [L.nist, L.inrim],
    short: {
      p: r`**Złącze Josephsona** to dwa nadprzewodniki rozdzielone bardzo cienką warstwą dielektryka (1–2 nm), schłodzone ciekłym helem. Gdy napromieniuje się je **mikrofalami o częstotliwości** $f$, na charakterystyce prądowo-napięciowej pojawiają się **schodki** o ściśle określonym napięciu. Zależy ono tylko od częstotliwości i stałych fizycznych $h$ i $e$, a częstotliwość mierzy się bardzo dokładnie. Jedno złącze daje ułamki miliwolta, więc łączy się ich **tysiące szeregowo**.`,
      eqs: [r`U_n = n\,\frac{h}{2e}\,f`, r`K_J = \frac{2e}{h} \approx 483\,597{,}8\ \mathrm{GHz/V}`],
    },
    full: [
      r`**Budowa.** Złącze tworzą dwa nadprzewodniki rozdzielone warstwą dielektryka o grubości 1–2 nm. Pracuje w temperaturze ciekłego helu (ok. 4 K). Pary elektronów przechodzą przez barierę dzięki zjawisku tunelowemu, nawet bez napięcia na złączu.`,
      r`**Zjawisko.** Gdy na złączu jest napięcie stałe $U$, płynie przez nie prąd przemienny o częstotliwości $f = \frac{2e}{h}U$. Działa to też odwrotnie: po napromieniowaniu złącza mikrofalami o częstotliwości $f$ na charakterystyce powstają **schodki napięcia** (schodki Shapiro) o wartościach $U_n = n\frac{h}{2e}f$, gdzie $n$ jest liczbą całkowitą.`,
      r`**Dlaczego to świetny wzorzec?** Napięcie nie zależy od materiału, wymiarów ani starzenia się złącza, a jedynie od częstotliwości i stałych fizycznych. Od 2019 r. $e$ i $h$ mają w układzie SI wartości dokładne, więc dokładna jest też stała Josephsona $K_J$. Częstotliwość odnosi się do zegara atomowego.`,
      r`**Praktyka.** Przy $f = 70$ GHz jeden schodek to tylko ok. 0,145 mV. Dlatego buduje się układy scalone z wieloma złączami w szeregu, np. 69 632 złącza dają ok. 10 V. Takimi wzorcami dysponują krajowe instytuty metrologiczne i sprawdzają nimi inne wzorce, np. ze źródłami Zenera.`,
    ],
    feqs: [r`f = \frac{2e}{h}\,U`, r`U_n = n\,\frac{h}{2e}\,f`, r`K_J = 483\,597{,}8484\ldots\ \mathrm{GHz/V}`],
    note: 'Na slajdzie jest mowa o złączu w słabym polu magnetycznym (ok. 1 mT) i prądzie przemiennym o częstotliwości zależnej od napięcia. Mikrofale, schodki i wartość stałej to uzupełnienie z internetu.',
  },
  {
    id: '1a.3',
    q: 'Ustrój magnetoelektryczny jako podstawa budowy mierników napięcia stałego.',
    src: ['slajdy', 'wiedza'],
    fig: ['rd'],
    short: {
      p: r`W polu **magnesu trwałego** znajduje się lekka **cewka ruchoma** połączona ze wskazówką. Prąd płynący przez cewkę wytwarza moment napędowy proporcjonalny do prądu, a **sprężynki** wytwarzają moment zwrotny. Wychylenie jest proporcjonalne do prądu, więc **skala jest równomierna**. Ustrój mierzy **wartość średnią**, dlatego nadaje się do prądu stałego. Woltomierz powstaje przez dołączenie **szeregowego rezystora dodatkowego** $R_d$.`,
      eqs: [r`\alpha = \frac{k_1}{k_2}\,I`, r`U = I\,(R_V + R_d)`],
    },
    full: [
      r`**Budowa.** Między nabiegunnikami magnesu trwałego a walcowym rdzeniem jest wąska szczelina z równomiernym polem. Obraca się w niej lekka cewka ruchoma na osi, połączona ze wskazówką. Prąd doprowadzają do niej dwie spiralne sprężynki, które wytwarzają też moment zwrotny. Zero ustawia się korektorem.`,
      r`**Działanie.** Na boki cewki z prądem działa siła w polu magnesu, co daje moment napędowy $M_n = k_1 I$. Cewka obraca się, aż zrównoważy go moment zwrotny sprężynek $M_z = k_2\alpha$. Stąd $\alpha = \frac{k_1}{k_2}I$: wychylenie jest proporcjonalne do prądu, a skala równomierna. Kierunek wychylenia zależy od kierunku prądu, dlatego ważna jest biegunowość (+ i −).`,
      r`**Jako woltomierz.** Ustrój reaguje na prąd, a ten według prawa Ohma jest proporcjonalny do napięcia: $I = U/(R_V + R_d)$. Skalę można więc opisać w woltach. Rezystor dodatkowy ogranicza prąd i ustala zakres, a wykonany z manganinu zmniejsza też wpływ temperatury na miedzianą cewkę.`,
      r`**Zalety:** duża dokładność i czułość, mały pobór mocy, równomierna skala, mały wpływ obcych pól. **Wady:** tylko prąd stały (do przemiennego potrzebny jest prostownik) i mała odporność na przeciążenia, bo sprężynki i cewka są delikatne.`,
    ],
    feqs: [r`M_n = k_1 I`, r`M_z = k_2\,\alpha`, r`M_n = M_z \Rightarrow \alpha = \frac{k_1}{k_2}I`],
  },
  {
    id: '1a.4',
    q: 'Elektroniczne woltomierze napięcia stałego – analogowe i cyfrowe.',
    src: ['slajdy'],
    short: {
      p: r`**Analogowy** składa się z dzielnika napięcia, wzmacniacza i miernika magnetoelektrycznego. Wzmacniacz daje dużą rezystancję wejściową i pozwala mierzyć bardzo małe napięcia. Odmiany to woltomierze **z przetwarzaniem** (mały dryft zera) i **elektrometryczne** ($10^{12}\div10^{15}\ \Omega$). **Cyfrowy** składa się z układu wejściowego, **przetwornika A/C**, dekodera, wyświetlacza i układu sterującego. Jest dokładniejszy, nie ma błędu paralaksy, sam dobiera zakres i znak, a wynik może przesłać do komputera.`,
      eqs: [r`\delta U = kl_{\%} + \frac{\Delta U_d}{U_x}\,100\%\ \ \text{(cyfrowy)}`],
    },
    full: [
      r`Elektroniczne woltomierze napięcia stałego mierzą od ok. 1 µV do kilku kV. Mają dużą rezystancję wejściową, więc prawie nie obciążają obwodu. Używa się ich także jako czułych wskaźników zera, np. w mostkach.`,
      r`**Woltomierz analogowy bezpośredni:** dzielnik napięcia (wybór zakresu) → wzmacniacz napięcia stałego → miernik magnetoelektryczny wyskalowany w woltach. Jego słabością jest dryft zera wzmacniacza.`,
      r`**Woltomierz z przetwarzaniem** omija ten problem. Napięcie stałe zamienia się na przemienne (modulator), wzmacnia wzmacniaczem prądu przemiennego, a potem prostuje prostownikiem fazoczułym i uśrednia. Dzięki małemu dryftowi najniższy podzakres to 0÷1 µV. **Woltomierze elektrometryczne** mają rezystancję wejściową $10^{12}\div10^{15}\ \Omega$ i służą do pomiarów w obwodach o bardzo dużej rezystancji.`,
      r`**Woltomierz cyfrowy:** układ wejściowy (dzielnik, zakresy, biegunowość) → przetwornik analogowo-cyfrowy → dekoder → wyświetlacz, a całością kieruje układ sterujący. Jego zalety to duża dokładność, brak paralaksy, automatyczny zakres i znak oraz współpraca z drukarką i komputerem. Błąd ma dwie części: zależną od klasy i **błąd dyskretyzacji** (niepewność ostatniej cyfry), dlatego warto wybierać zakres dający jak najwięcej cyfr.`,
    ],
    feqs: [r`\Delta U = \pm\frac{kl}{100}U_n\ \ \text{(analogowy)}`, r`\delta U = kl_{\%} + \frac{\Delta U_d}{U_x}\,100\%\ \ \text{(cyfrowy)}`],
  },
  {
    id: '1a.5',
    q: 'Z jakich materiałów wykonywane są oporniki (rezystory) dodatkowe do woltomierzy?',
    src: ['slajdy', 'internet'],
    links: [L.mang],
    short: {
      p: r`Głównie z **manganinu** (stop miedzi, manganu i niklu), a także z **konstantanu** (miedź i nikiel). Materiały te mają **bardzo mały temperaturowy współczynnik rezystancji**, dużą rezystywność i są stabilne w czasie, więc nagrzewanie nie zmienia zakresu woltomierza. Do prądu stałego lepszy jest **manganin**, bo konstantan w styku z miedzią wytwarza dużą siłę termoelektryczną.`,
    },
    full: [
      r`Rezystor dodatkowy decyduje o zakresie i dokładności woltomierza, więc jego rezystancja nie może się zmieniać pod wpływem temperatury i czasu. Materiał powinien mieć: **mały temperaturowy współczynnik rezystancji**, **dużą rezystywność** (wtedy drut jest krótszy), **stabilność w czasie** i **małą siłę termoelektryczną względem miedzi**.`,
      r`Najlepiej spełnia te warunki **manganin** (ok. 84% Cu, 12% Mn, 4% Ni). **Konstantan** (ok. 55% Cu, 45% Ni) także ma mały współczynnik temperaturowy, ale względem miedzi daje ok. 40 µV/K. Przy prądzie stałym wprowadza to dodatkowy błąd, a przy przemiennym nie ma znaczenia. Slajdy podają manganin i konstantan jako materiał rezystora w woltomierzu elektromagnetycznym.`,
      r`Rezystor z takiego stopu ma jeszcze jedną zaletę. Miedziana cewka miernika zwiększa rezystancję o ok. 0,4% na każdy kelwin, a stabilny rezystor włączony szeregowo „rozcieńcza” tę zmianę i woltomierz mniej reaguje na temperaturę.`,
      r`Rezystory drutowe nawija się często **bifilarnie** (drutem złożonym na pół), żeby miały małą indukcyjność, co jest ważne przy prądzie przemiennym. W nowszych przyrządach stosuje się też precyzyjne rezystory warstwowe metalizowane.`,
    ],
    table: {
      head: ['Materiał', 'Skład', 'Temperaturowy współczynnik rezystancji', 'Siła termoelektryczna względem Cu'],
      rows: [
        ['Manganin', 'Cu, Mn, Ni', 'rzędu 10⁻⁵ 1/K', 'mała (ok. 1 µV/K)'],
        ['Konstantan', 'Cu, Ni', 'rzędu 10⁻⁵ 1/K', 'duża (ok. 40 µV/K)'],
        ['Miedź (dla porównania)', 'Cu', 'ok. 4·10⁻³ 1/K', '–'],
      ],
    },
  },
  {
    id: '1a.6',
    q: 'Rozszerzanie zakresu pomiarowego woltomierzy.',
    src: ['instrukcja', 'slajdy'],
    fig: ['rd'],
    short: {
      p: r`Zakres woltomierza rozszerza się, włączając **szeregowo rezystor dodatkowy** $R_d$. Przejmuje on nadmiar napięcia, a prąd miernika zostaje taki jak na zakresie podstawowym. Krotność $n$ to stosunek nowego zakresu do starego. Stała woltomierza rośnie $n$ razy. Przy napięciu przemiennym wysokie napięcia mierzy się przez **przekładnik napięciowy**.`,
      eqs: [r`n = \frac{U}{U_{Vn}}`, r`R_d = R_V(n-1)`, r`C_{Vp} = n\,C_{Vn}`],
    },
    full: [
      r`Ustrój woltomierza ma rezystancję $R_V$ i pełne wychylenie przy napięciu $U_{Vn}$. Żeby zmierzyć większe napięcie $U$, włącza się z nim **szeregowo rezystor dodatkowy** $R_d$. Przez oba elementy płynie ten sam prąd, więc napięcie dzieli się proporcjonalnie do rezystancji.`,
      r`**Skąd wzór?** Przy pełnym wychyleniu $\frac{U}{R_V+R_d} = \frac{U_{Vn}}{R_V}$. Po wprowadzeniu krotności $n = U/U_{Vn}$ otrzymujemy $R_V + R_d = nR_V$, czyli $R_d = R_V(n-1)$.`,
      r`Skala się nie zmienia, więc odczyt trzeba mnożyć przez nową stałą: $C_{Vp} = \frac{U}{\alpha_n} = n\,C_{Vn}$. Przy dużej krotności ($n \ge 100$) instrukcja pozwala uprościć wzór do $R_d \approx R_V n$. Błąd tego przybliżenia to ok. $\frac1n\cdot100\%$, czyli najwyżej 1%.`,
      r`**Przykład z ćwiczenia** (rozszerzenie z 1,5 V na 4,5 V): $n = 4{,}5/1{,}5 = 3$, więc $R_d = 2R_V$. Jeśli woltomierz ma $R_V = 1$ kΩ, potrzeba $R_d = 2$ kΩ, a każde wskazanie mnoży się przez 3.`,
      r`Dokładność zależy od miernika i od rezystora $R_d$. Dla wysokich napięć **przemiennych** stosuje się przekładniki napięciowe, które dodatkowo oddzielają miernik od wysokiego napięcia.`,
    ],
    feqs: [r`n = \frac{U}{U_{Vn}}`, r`R_d = R_V(n-1)`, r`C_{Vp} = \frac{U}{\alpha_n} = n\,C_{Vn}`, r`n \ge 100:\ R_d \approx R_V\,n`],
  },
  // ------------------------------------------------------------------ 1b
  {
    id: '1b.1',
    q: 'Napisz wzory i podaj definicję: wartości średniej, wartości skutecznej i wartości maksymalnej napięcia przemiennego.',
    src: ['slajdy', 'wiedza'],
    short: {
      li: [
        r`**Wartość maksymalna** (amplituda) $U_m$ – największa wartość chwilowa napięcia w okresie.`,
        r`**Wartość średnia** $U_{\text{śr}}$ – średnia arytmetyczna napięcia; dla sinusoidy liczona za **pół okresu**, bo za cały okres wynosi zero.`,
        r`**Wartość skuteczna** $U$ – takie napięcie stałe, które na tym samym rezystorze wydzieli w ciągu okresu **tyle samo ciepła**.`,
      ],
      eqs: [
        r`u(t) = U_m\sin\omega t`,
        r`U_{\text{śr}} = \frac{2}{T}\int_0^{T/2}u\,dt = \frac{2}{\pi}U_m \approx 0{,}637\,U_m`,
        r`U = \sqrt{\frac1T\int_0^T u^2\,dt} = \frac{U_m}{\sqrt2} \approx 0{,}707\,U_m`,
      ],
    },
    full: [
      r`**Wartość maksymalna (amplituda, szczytowa)** $U_m$ to największa wartość chwilowa, jaką napięcie osiąga w ciągu okresu. Decyduje o tym, jakie napięcie musi wytrzymać izolacja.`,
      r`**Wartość średnia** to średnia arytmetyczna wartości chwilowych. Średnia sinusoidy za cały okres wynosi zero, bo połówka dodatnia i ujemna się znoszą. Dlatego liczy się ją **za pół okresu** (czyli dla napięcia wyprostowanego dwupołówkowo). Na tę wartość reagują mierniki magnetoelektryczne z prostownikiem.`,
      r`**Wartość skuteczna (RMS)** to wartość takiego napięcia stałego, które na tej samej rezystancji i w tym samym czasie wydzieli tyle samo ciepła co napięcie przemienne. To średnia kwadratowa, stąd kwadrat i pierwiastek we wzorze. Gdy mówimy „230 V w gniazdku”, podajemy wartość skuteczną. Amplituda wynosi wtedy $\sqrt2\cdot230 \approx 325$ V, a wartość średnia ok. 207 V.`,
      r`Kształt przebiegu opisują: **współczynnik kształtu** $k_k = U/U_{\text{śr}}$ (dla sinusoidy 1,11) i **współczynnik szczytu** $k_s = U_m/U$ (dla sinusoidy 1,41). Wzory z $\pi$ i $\sqrt2$ działają **tylko dla sinusoidy**; dla innych przebiegów trzeba liczyć z definicji.`,
    ],
    feqs: [
      r`U_{\text{śr}} = \frac{2}{T}\int_0^{T/2}u\,dt = \frac{2}{\pi}U_m`,
      r`U = \sqrt{\frac1T\int_0^T u^2\,dt} = \frac{U_m}{\sqrt2}`,
      r`k_k = \frac{U}{U_{\text{śr}}} = 1{,}11`,
      r`k_s = \frac{U_m}{U} = \sqrt2`,
    ],
  },
  {
    id: '1b.2',
    q: 'Opisz ogólnie zasadę działania woltomierza cyfrowego.',
    src: ['slajdy', 'internet'],
    links: [L.rms],
    short: {
      p: r`Woltomierz cyfrowy **zamienia napięcie na liczbę**. Napięcie trafia do **układu wejściowego** (dzielnik, wybór zakresu i znaku), potem do **przetwornika A/C**, który zamienia je na kod cyfrowy, a **dekoder** steruje **wyświetlaczem**. Całością kieruje układ sterujący. Przy napięciu przemiennym przed przetwornikiem A/C jest jeszcze **przetwornik AC/DC**. Najczęściej stosuje się A/C z **podwójnym całkowaniem**: porównuje on czas całkowania napięcia mierzonego i wzorcowego.`,
      eqs: [r`U_x = U_w\,\frac{t_2}{t_1}`, r`\delta U = kl_{\%} + \frac{\Delta U_d}{U_x}\,100\%`],
    },
    full: [
      r`Droga sygnału wygląda tak: **układ wejściowy → przetwornik A/C → dekoder → wyświetlacz**, a układ sterujący zeruje przyrząd i przełącza zakresy. Układ wejściowy dopasowuje napięcie do zakresu przetwornika i zapewnia dużą rezystancję wejściową, zwykle ok. 10 MΩ.`,
      r`**Przetwornik z podwójnym całkowaniem** pracuje w dwóch krokach. Najpierw przez stały czas $t_1$ całkuje napięcie mierzone $U_x$, więc napięcie na kondensatorze rośnie tym bardziej, im większe jest $U_x$. Potem dołącza się napięcie wzorcowe $U_w$ o przeciwnym znaku i mierzy czas $t_2$ powrotu do zera, zliczając impulsy zegara. Liczba impulsów jest proporcjonalna do $U_x$. Metoda jest dokładna i dobrze tłumi zakłócenia 50 Hz, jeśli $t_1$ jest wielokrotnością 20 ms.`,
      r`**Napięcie przemienne** trzeba wcześniej zamienić na stałe. Tańsze przyrządy mierzą wartość średnią wyprostowaną i mnożą ją przez 1,11, więc dobrze pokazują tylko sinusoidę. Przyrządy **True RMS** wyznaczają prawdziwą wartość skuteczną także dla przebiegów odkształconych.`,
      r`Zalety: duża dokładność, brak paralaksy, automatyczny wybór zakresu i znaku, możliwość zapisu i przesłania wyników. Błąd składa się z części zależnej od klasy i z błędu dyskretyzacji.`,
    ],
    feqs: [r`U_x\,t_1 = U_w\,t_2 \Rightarrow U_x = U_w\frac{t_2}{t_1}`, r`\delta U = kl_{\%} + \frac{\Delta U_d}{U_x}\,100\%`],
  },
  {
    id: '1b.3',
    q: 'Przekładnik napięciowy, budowa, zasada działania, zastosowania.',
    src: ['internet', 'slajdy', 'wiedza'],
    links: [L.pn],
    fig: ['pn'],
    short: {
      p: r`To **transformator pomiarowy** obniżający wysokie napięcie do wartości wygodnej dla mierników, zwykle **100 V**. Ma rdzeń ferromagnetyczny i dwa odizolowane uzwojenia: pierwotne o **wielu** zwojach włącza się **równolegle** do mierzonego napięcia, a do wtórnego o **małej** liczbie zwojów dołącza się woltomierz. Pracuje w stanie bliskim **jałowego**. Służy do pomiaru wysokich napięć, zasilania liczników, watomierzy i zabezpieczeń oraz **oddziela obsługę od wysokiego napięcia**. Strony wtórnej **nie wolno zwierać**.`,
      eqs: [r`\frac{U_1}{U_2} \approx \frac{z_1}{z_2}`, r`k_{Un} = \frac{U_{1n}}{U_{2n}}`, r`U_1 \approx k_{Un}U_2`],
    },
    full: [
      r`**Budowa.** Na rdzeniu z blach transformatorowych są dwa uzwojenia, dobrze odizolowane od siebie. Pierwotne ma wiele zwojów cienkiego drutu i dołącza się je **równolegle** do mierzonego napięcia. Wtórne ma mało zwojów i zasila woltomierz oraz cewki napięciowe watomierzy i liczników. Znamionowe napięcie wtórne to zwykle 100 V. Jeden zacisk wtórny uziemia się dla bezpieczeństwa, na wypadek przebicia izolacji.`,
      r`**Zasada działania.** Napięcie pierwotne wytwarza w rdzeniu zmienny strumień, który indukuje napięcie w uzwojeniu wtórnym. Woltomierze mają dużą rezystancję, prąd wtórny jest mały i przekładnik pracuje prawie w **stanie jałowym**. Spadki napięć na uzwojeniach są wtedy małe, więc $U_1/U_2 \approx z_1/z_2$. Napięcie pierwotne oblicza się, mnożąc wskazanie przez przekładnię znamionową.`,
      r`**Przykład.** Przekładnik 6000 V / 100 V ma $k_{Un} = 60$. Gdy woltomierz pokazuje 98 V, napięcie pierwotne wynosi ok. $60\cdot98 = 5880$ V.`,
      r`**Zastosowania:** pomiar wysokich napięć w energetyce, zasilanie obwodów napięciowych watomierzy, liczników i przekaźników zabezpieczeniowych, oddzielenie przyrządów i ludzi od wysokiego napięcia oraz umieszczenie mierników z dala od obwodu.`,
      r`**Bezpieczeństwo.** Zwarcie strony wtórnej powoduje bardzo duży prąd i spalenie uzwojeń, dlatego obwód zabezpiecza się bezpiecznikami. To odwrotnie niż w przekładniku prądowym, którego strony wtórnej nie wolno **rozwierać**.`,
    ],
    feqs: [r`\frac{U_1}{U_2} \approx \frac{z_1}{z_2}`, r`k_{Un} = \frac{U_{1n}}{U_{2n}}`, r`U_1 \approx k_{Un}\,U_2`],
  },
  {
    id: '1b.4',
    q: 'Interpretacja i znaczenie w metrologii błędów względnego i bezwzględnego.',
    src: ['slajdy'],
    short: {
      p: r`**Błąd bezwzględny** $\Delta X$ to różnica między wynikiem a wartością rzeczywistą (poprawną), wyrażona **w jednostkach wielkości mierzonej**. Mówi, o ile wynik może się różnić, i służy do zapisu wyniku $X \pm \Delta X$. **Błąd względny** $\delta$ to błąd bezwzględny podzielony przez wartość wielkości, podawany **w procentach**. Pokazuje jakość pomiaru i pozwala **porównywać** różne pomiary. Ten sam błąd 1 V to 0,5% przy 200 V, ale aż 20% przy 5 V.`,
      eqs: [r`\Delta X = X - X_r`, r`\delta = \frac{\Delta X}{X_r}\cdot100\%`],
    },
    full: [
      r`**Błąd bezwzględny** $\Delta X = X - X_r$ to różnica między wynikiem $X$ a wartością rzeczywistą $X_r$. Ma jednostkę i znak: plus oznacza wynik zawyżony, minus zaniżony. Wartości rzeczywistej nigdy nie znamy dokładnie, dlatego w praktyce zastępuje ją **wartość poprawna**, wskazana przez dokładniejszy przyrząd. W ćwiczeniu jest nią wskazanie woltomierza cyfrowego.`,
      r`**Znaczenie błędu bezwzględnego.** Po zmianie znaku daje **poprawkę**, którą można dodać do wyniku. Błąd graniczny określa przedział, w którym leży wartość rzeczywista, np. $U = (200 \pm 1)$ V. Dla miernika analogowego oblicza się go z klasy i jest jednakowy na całej skali.`,
      r`**Błąd względny** to stosunek błędu bezwzględnego do wartości wielkości. Nie ma jednostki i podaje się go w procentach, więc można nim porównać dokładność pomiarów różnych wielkości, np. napięcia i prądu. Używa się go też przy pomiarach pośrednich, np. $\delta P = \delta U + \delta I$.`,
      r`**Przykład ze slajdów.** Dla (200 ± 1) V błąd względny wynosi 0,5%, a dla (5 ± 1) V aż 20%, choć błąd bezwzględny jest ten sam. Stąd praktyczna zasada: zakres miernika analogowego dobiera się tak, by wskazówka była w końcowej części skali.`,
    ],
    feqs: [r`\Delta X = X - X_r`, r`\delta = \frac{\Delta X}{X_r}\,100\%`, r`\Delta X_{gr} = \pm\frac{kl}{100}X_n`, r`\delta_{gr} = \pm kl\,\frac{X_n}{X}`],
  },
  {
    id: '1b.5',
    q: 'Błędy przekładników napięciowych.',
    src: ['internet', 'wiedza'],
    links: [L.pn],
    short: {
      p: r`Przekładnik napięciowy ma dwa błędy:`,
      li: [
        r`**napięciowy** (przekładni) – procentowa różnica między napięciem obliczonym z przekładni znamionowej $k_{Un}U_2$ a rzeczywistym $U_1$,`,
        r`**kątowy** – przesunięcie fazy między napięciem pierwotnym a odwróconym napięciem wtórnym, w minutach.`,
      ],
      end: r`Powodują je **prąd jałowy** i **spadki napięć na uzwojeniach**, więc rosną z obciążeniem. Błąd kątowy jest ważny przy pomiarze **mocy i energii**. Dopuszczalne wartości określa klasa: 0,1; 0,2; 0,5; 1; 3.`,
      eqs: [r`\delta U = \frac{k_{Un}U_2 - U_1}{U_1}\cdot100\%`, r`\delta_U = \varphi_2 - \varphi_1`],
    },
    full: [
      r`**Błąd napięciowy** powstaje dlatego, że przekładnia rzeczywista różni się od znamionowej. Mierzymy $U_2$, mnożymy przez $k_{Un}$ i dostajemy wartość trochę inną niż prawdziwe $U_1$. W przekładniku bez korekcji błąd jest ujemny (wynik zaniżony). Producent zmniejsza go, odejmując kilka zwojów uzwojenia pierwotnego.`,
      r`**Błąd kątowy** to kąt między wskazem napięcia pierwotnego a odwróconym o 180° wskazem napięcia wtórnego, podawany w minutach lub centyradianach. Jest dodatni, gdy odwrócone napięcie wtórne wyprzedza pierwotne. Dla samego woltomierza nie ma znaczenia. Liczy się przy watomierzach i licznikach, bo zmienia mierzony kąt $\varphi$, zwłaszcza przy małym $\cos\varphi$.`,
      r`**Przyczyny.** Prąd magnesujący i straty w rdzeniu (błąd jałowy) oraz spadki napięć na rezystancji i reaktancji uzwojeń od prądu obciążenia (błąd obciążeniowy). Całkowity błąd jest sumą obu. Zależy więc od napięcia, liczby dołączonych przyrządów i ich współczynnika mocy.`,
      r`**Jak je zmniejszyć?** Nie przekraczać mocy znamionowej przekładnika, pracować przy napięciu bliskim znamionowemu i wybrać odpowiednią klasę. Przekładniki zabezpieczeniowe mają osobne klasy 3P i 6P.`,
    ],
    feqs: [r`\delta U = \frac{k_{Un}U_2 - U_1}{U_1}\cdot100\%`, r`\delta_U = \varphi_2 - \varphi_1`],
    table: {
      head: ['Klasa (PN-EN 61869-3)', 'Błąd napięciowy ±', 'Błąd kątowy ±'],
      rows: [['0,1', '0,1%', '5′'], ['0,2', '0,2%', '10′'], ['0,5', '0,5%', '20′'], ['1', '1%', '40′'], ['3', '3%', 'nie określa się']],
    },
  },
  // ------------------------------------------------------------------ 2
  {
    id: '2.1',
    q: 'Przeprowadzić analizę wpływu zmiany zakresu amperomierza na wartość prądu w obwodzie i spadki napięć.',
    src: ['instrukcja', 'wiedza'],
    fig: ['amp'],
    short: {
      p: r`Amperomierz ma rezystancję $R_A$ i włączony szeregowo **zmniejsza prąd** w obwodzie. **Większy zakres oznacza mniejszy bocznik, czyli mniejszą** $R_A$: spadek napięcia na amperomierzu maleje, a prąd i napięcie na odbiorniku rosną i zbliżają się do wartości bez miernika. **Mniejszy zakres** działa odwrotnie. Zbyt duży zakres pogarsza jednak **dokładność odczytu**, więc wybiera się najmniejszy zakres większy od mierzonego prądu i sprawdza, czy $R_A \ll R$.`,
      eqs: [r`I = \frac{U}{R + R_A}`, r`U_A = I R_A`, r`U_R = U - U_A`, r`\delta_m = -\frac{R_A}{R+R_A}\,100\%`],
    },
    full: [
      r`**Bez amperomierza** w obwodzie płynie prąd $I_0 = U/R$. **Z amperomierzem** rezystancja rośnie o $R_A$, więc $I = \frac{U}{R+R_A}$ jest mniejszy od $I_0$. Część napięcia, $U_A = IR_A$, odkłada się na mierniku, a na odbiorniku zostaje $U_R = U - U_A$.`,
      r`**Co robi zmiana zakresu?** Zakres zmienia się bocznikiem $R_b = \frac{R_A'}{n-1}$, gdzie $R_A'$ to rezystancja samego ustroju. Im większy zakres (większe $n$), tym mniejszy bocznik i tym mniejsza rezystancja zastępcza, równa $R_A'/n$. Przy pełnym wychyleniu spadek napięcia na mierniku jest na każdym zakresie taki sam.`,
      r`**Przykład.** $U = 2$ V, $R = 10\ \Omega$, więc bez miernika płynie 200 mA. Porównaj dwa zakresy w tabeli. Po zmianie zakresu z 200 mA na 2 A prąd wzrósł ze 181,8 mA do 198,0 mA, **mimo że w obwodzie nic innego nie zmieniono**.`,
      r`**Druga strona medalu.** Na zakresie 2 A miernik klasy 1 ma błąd graniczny ±20 mA, czyli przy 198 mA aż ok. ±10%. Na zakresie 200 mA jest to ±2 mA, czyli ok. ±1,1%, ale błąd metody wynosi −9,1%. Trzeba więc znaleźć kompromis: dobrać zakres do prądu, a znany błąd metody usunąć poprawką $I_0 = I\frac{R+R_A}{R}$. Wpływ miernika jest największy w obwodach o **małej rezystancji i małym napięciu**.`,
    ],
    feqs: [r`I = \frac{U}{R+R_A}`, r`U_R = U\,\frac{R}{R+R_A}`, r`\delta_m = \frac{I-I_0}{I_0}100\% = -\frac{R_A}{R+R_A}100\%`],
    table: {
      head: ['Wielkość', 'Zakres 200 mA ($R_A = 1\\ \\Omega$)', 'Zakres 2 A ($R_A = 0{,}1\\ \\Omega$)'],
      rows: [
        ['Prąd $I$', '181,8 mA', '198,0 mA'],
        ['Spadek na amperomierzu $U_A$', '0,182 V', '0,020 V'],
        ['Napięcie na odbiorniku $U_R$', '1,818 V', '1,980 V'],
        ['Błąd metody', '−9,1%', '−1,0%'],
        ['Błąd z klasy 1', '±1,1%', '±10,1%'],
      ],
    },
    note: 'Wartości w przykładzie są wymyślone, żeby pokazać zależność. Rezystancję swojego miernika odczytaj z jego tarczy lub instrukcji.',
  },
  {
    id: '2.2',
    calc: true,
    q: 'Jakie są wartości błędów: bezwzględnego i względnego pomiaru prądu miernikiem o klasie dokładności 0,5 i zakresie 600 mA, jeżeli wskazał on 450 mA?',
    src: ['obliczenia'],
    short: {
      p: r`Błąd bezwzględny liczy się z **zakresu**, a względny ze **wskazania**. Wynik: **±3 mA** oraz **±0,67%**, czyli $I = (450 \pm 3)$ mA.`,
      eqs: [r`\Delta I = \pm\frac{kl}{100}I_n = \pm\frac{0{,}5}{100}\cdot600 = \pm3\ \mathrm{mA}`, r`\delta I = \pm\frac{\Delta I}{I_x}100\% = \pm\frac{3}{450}100\% \approx \pm0{,}67\%`],
    },
    full: [
      r`**Krok 1. Błąd bezwzględny.** Klasa 0,5 oznacza, że błąd nie przekracza 0,5% **zakresu**, niezależnie od tego, co miernik wskazuje: $\Delta I = \pm0{,}005\cdot600 = \pm3$ mA.`,
      r`**Krok 2. Błąd względny.** Odnosimy go do wartości zmierzonej: $\delta I = \pm\frac{3}{450}\cdot100\% \approx \pm0{,}67\%$.`,
      r`**Wynik:** $I = (450 \pm 3)$ mA, czyli prąd leży między 447 a 453 mA.`,
      r`**Wniosek.** Błąd względny (0,67%) jest większy od klasy (0,5%), bo wskazówka nie doszła do końca skali. Byłby równy klasie tylko przy 600 mA.`,
    ],
    feqs: [r`\Delta I = \pm\frac{kl}{100}I_n`, r`\delta I = \pm kl\,\frac{I_n}{I_x} = \pm0{,}5\cdot\frac{600}{450} \approx \pm0{,}67\%`],
  },
  {
    id: '2.3',
    calc: true,
    q: 'Dobrać boczniki wymienne do miernika magnetoelektrycznego o prądzie znamionowym I_n = 10 mA i rezystancji wewnętrznej R_A = 1 Ω tak, by miernik miał pełne odchylenie dla prądów: 10, 20, 50 i 100 A.',
    src: ['instrukcja', 'obliczenia'],
    fig: ['rb'],
    short: {
      p: r`Bocznik włącza się **równolegle** do miernika. Liczymy krotność $n$, a potem $R_b$. Wyniki: 10 A → **1,001 mΩ**, 20 A → **0,500 mΩ**, 50 A → **0,200 mΩ**, 100 A → **0,100 mΩ**.`,
      eqs: [r`n = \frac{I_{we}}{I_n}`, r`R_b = \frac{R_A}{n-1}`, r`\text{10 A: } n = \frac{10}{0{,}01} = 1000,\ R_b = \frac{1}{999} \approx 1{,}001\ \mathrm{m\Omega}`],
    },
    full: [
      r`Miernik ma pełne wychylenie przy 10 mA, więc reszta prądu musi popłynąć przez bocznik. Napięcie na mierniku i boczniku jest takie samo (połączenie równoległe): $I_nR_A = (I_{we} - I_n)R_b$. Stąd $R_b = \frac{R_A}{n-1}$, gdzie $n = I_{we}/I_n$.`,
      r`**Przykład dla 10 A:** $n = \frac{10}{0{,}01} = 1000$, więc $R_b = \frac{1}{1000-1} = 0{,}001001\ \Omega \approx 1{,}001$ mΩ. Pozostałe wyniki są w tabeli.`,
      r`**Sprawdzenie.** Przy pełnym wychyleniu na mierniku jest $0{,}01\cdot1 = 10$ mV. Bocznik 1,001 mΩ przy 10 mV przewodzi $0{,}01/0{,}001001 = 9{,}99$ A, a razem z 10 mA miernika daje to 10 A. Zgadza się.`,
      r`Rezystancje są bardzo małe, porównywalne z rezystancją przewodów i styków. Dlatego prawdziwe boczniki mają **osobne zaciski prądowe i napięciowe** i robi się je z manganinu. Trzeba też sprawdzić moc wydzielaną w boczniku, tu od 0,1 W do 1 W.`,
    ],
    feqs: [r`I_nR_A = (I_{we}-I_n)R_b`, r`R_b = \frac{R_A}{n-1}`, r`P_b = U_b I_b \approx 10\ \mathrm{mV}\cdot I_{we}`],
    table: {
      head: ['Zakres $I_{we}$', 'Krotność $n$', 'Bocznik $R_b = 1/(n-1)$', 'Moc w boczniku'],
      rows: [
        ['10 A', '1000', '1/999 Ω ≈ 1,0010 mΩ', '0,1 W'],
        ['20 A', '2000', '1/1999 Ω ≈ 0,5003 mΩ', '0,2 W'],
        ['50 A', '5000', '1/4999 Ω ≈ 0,2000 mΩ', '0,5 W'],
        ['100 A', '10 000', '1/9999 Ω ≈ 0,1000 mΩ', '1 W'],
      ],
    },
    note: 'Nie pomyl: bocznik włącza się równolegle i rozszerza zakres amperomierza, a rezystor dodatkowy szeregowo i rozszerza zakres woltomierza.',
  },
  {
    id: '2.4',
    calc: true,
    q: 'Jak duże wartości mogą osiągać błędy względne pomiaru prądu amperomierzem klasy 1 o zakresie 2 A przy pomiarze prądów: 0,1; 1 i 2 A?',
    src: ['obliczenia'],
    short: {
      p: r`Błąd bezwzględny jest na całej skali taki sam: **±0,02 A**. Błąd względny wynosi: dla 0,1 A **±20%**, dla 1 A **±2%**, dla 2 A **±1%**. Im bliżej końca skali, tym dokładniejszy pomiar.`,
      eqs: [r`\Delta I = \pm\frac{1}{100}\cdot2 = \pm0{,}02\ \mathrm{A}`, r`\delta I = \pm\frac{\Delta I}{I_x}100\%`],
    },
    full: [
      r`**Krok 1. Błąd bezwzględny** zależy tylko od klasy i zakresu, więc dla każdego z trzech prądów jest jednakowy: $\Delta I = \pm\frac{1}{100}\cdot2 = \pm0{,}02$ A.`,
      r`**Krok 2. Błąd względny** liczymy osobno dla każdego prądu. Wyniki są w tabeli.`,
      r`**Wniosek.** Przy pomiarze 0,1 A na zakresie 2 A wynik może się różnić nawet o jedną piątą, choć miernik jest sprawny i ma klasę 1. Dlatego zakres dobiera się tak, by wskazówka była w **ostatniej jednej trzeciej skali**. Prąd 0,1 A lepiej zmierzyć np. na zakresie 0,1 A lub 0,2 A.`,
    ],
    feqs: [r`\delta I = \pm kl\,\frac{I_n}{I_x}`],
    table: {
      head: ['Prąd $I_x$', 'Błąd bezwzględny', 'Błąd względny'],
      rows: [
        ['0,1 A', '±0,02 A', '0,02/0,1 · 100% = **±20%**'],
        ['1 A', '±0,02 A', '0,02/1 · 100% = **±2%**'],
        ['2 A', '±0,02 A', '0,02/2 · 100% = **±1%**'],
      ],
    },
  },
  {
    id: '2.5',
    calc: true,
    q: 'Pięciodekadowy rezystor wzorcowy nastawiono na wartość rezystancji R_w = 1568,3 Ω = 1·10³ + 5·10² + 6·10¹ + 8·10⁰ + 3·10⁻¹. Dopuszczalne błędy rezystora wynoszą: dla trzech najwyższych dekad ±0,1%, dla dekady 10⁰ ±0,2%, a dla dekady 10⁻¹ ±1%. Wyliczyć dopuszczalne błędy bezwzględne.',
    src: ['obliczenia'],
    short: {
      p: r`Błąd każdej dekady to jej nastawa razy jej błąd procentowy: **±1 Ω; ±0,5 Ω; ±0,06 Ω; ±0,016 Ω; ±0,003 Ω**. Błąd całego rezystora to ich suma: **±1,579 Ω ≈ ±1,6 Ω**, czyli ok. **±0,1%**. Zapis: $R_w = (1568{,}3 \pm 1{,}6)\ \Omega$.`,
      eqs: [r`\Delta R_i = \pm\frac{\delta_i}{100}R_i`, r`\Delta R_w = \pm\sum\Delta R_i = \pm1{,}579\ \Omega`, r`\delta R_w = \frac{1{,}579}{1568{,}3}100\% \approx 0{,}1\%`],
    },
    full: [
      r`Dekady są połączone szeregowo, więc ich rezystancje się dodają. W najgorszym przypadku wszystkie błędy mają ten sam znak i też się dodają.`,
      r`**Krok 1.** Dla każdej dekady mnożymy nastawioną wartość przez jej błąd dopuszczalny (tabela).`,
      r`**Krok 2.** Sumujemy: $1 + 0{,}5 + 0{,}06 + 0{,}016 + 0{,}003 = 1{,}579\ \Omega$.`,
      r`**Krok 3.** Błąd względny całości: $\frac{1{,}579}{1568{,}3}\cdot100\% \approx 0{,}1\%$.`,
      r`**Wniosek.** O dokładności decydują **najwyższe dekady**. Dekada 0,1 Ω ma największy błąd procentowy (1%), a wnosi tylko 0,003 Ω. Niedokładność tysięcy (1 Ω) jest większa niż cała wartość ostatniej dekady (0,3 Ω).`,
    ],
    feqs: [r`\Delta R_i = \pm\frac{\delta_i}{100}R_i`, r`R_w = (1568{,}3 \pm 1{,}6)\ \Omega`],
    table: {
      head: ['Dekada', 'Nastawa', 'Błąd dopuszczalny', 'Błąd bezwzględny'],
      rows: [
        ['10³', '1000 Ω', '±0,1%', '±1 Ω'],
        ['10²', '500 Ω', '±0,1%', '±0,5 Ω'],
        ['10¹', '60 Ω', '±0,1%', '±0,06 Ω'],
        ['10⁰', '8 Ω', '±0,2%', '±0,016 Ω'],
        ['10⁻¹', '0,3 Ω', '±1%', '±0,003 Ω'],
        ['**Razem**', '**1568,3 Ω**', '**±0,1%**', '**±1,579 Ω**'],
      ],
    },
  },
  // ------------------------------------------------------------------ 3
  { id: '3.1', ...MOC },
  { id: '3.2', ...BLEDY_MOCY },
  { id: '3.3', ...STALA_W },
  {
    id: '3.4',
    q: 'Jakie są kryteria doboru układu połączeń mierników przy pomiarach pośrednich mocy?',
    src: ['instrukcja'],
    fig: ['tech-i', 'tech-u'],
    short: {
      p: r`Układ wybiera się tak, by **błąd metody był jak najmniejszy**. Rezystancję odbiornika $R_x$ porównuje się z rezystancją graniczną $R_{gr}$:`,
      li: [
        r`$R_x > R_{gr}$ (duża) → układ **poprawnie mierzonego prądu**,`,
        r`$R_x < R_{gr}$ (mała) → układ **poprawnie mierzonego napięcia**.`,
      ],
      end: r`Gdy $R_x = R_{gr}$, oba układy dają taki sam błąd.`,
      eqs: [r`R_{gr} = \sqrt{R_A R_V}`],
    },
    full: [
      r`W metodzie technicznej zawsze któryś przyrząd zafałszowuje wynik. W układzie **poprawnie mierzonego prądu** błąd względny wynosi $R_A/R_x$, więc jest mały, gdy odbiornik ma **dużą** rezystancję. W układzie **poprawnie mierzonego napięcia** wynosi $R_x/R_V$, więc jest mały, gdy odbiornik ma **małą** rezystancję.`,
      r`**Skąd rezystancja graniczna?** To taka $R_x$, przy której oba błędy są równe: $\frac{R_A}{R_x} = \frac{R_x}{R_V}$. Stąd $R_x^2 = R_AR_V$, czyli $R_{gr} = \sqrt{R_AR_V}$.`,
      r`**Przykład.** $R_A = 0{,}1\ \Omega$, $R_V = 10$ kΩ, więc $R_{gr} = \sqrt{0{,}1\cdot10\,000} \approx 31{,}6\ \Omega$. Dla odbiornika 200 Ω wybieramy układ poprawnie mierzonego prądu: błąd wyniesie $0{,}1/200 = 0{,}05\%$. W drugim układzie byłoby to $200/10\,000 = 2\%$.`,
      r`Oprócz tego zakresy przyrządów dobiera się tak, by wskazania były w końcowej części skali. Jeśli znamy $R_A$ i $R_V$, błąd metody można usunąć, odejmując moc pobraną przez przyrząd.`,
    ],
    feqs: [r`\frac{R_A}{R_x} = \frac{R_x}{R_V} \Rightarrow R_{gr} = \sqrt{R_AR_V}`],
    note: 'Jak zapamiętać: duża rezystancja odbiornika – amperomierz tuż przy nim (poprawny prąd). Mała rezystancja – woltomierz tuż przy nim (poprawne napięcie).',
  },
  // ------------------------------------------------------------------ 4
  {
    id: '4.1',
    q: 'Budowa i zasada działania miernika elektromagnetycznego.',
    src: ['slajdy', 'wiedza'],
    short: {
      p: r`Miernik ma **nieruchomą cewkę** i dwa **rdzenie z miękkiego materiału ferromagnetycznego**: nieruchomy i ruchomy, połączony ze wskazówką, a także sprężynę zwrotną i tłumik powietrzny. Prąd w cewce magnesuje oba rdzenie **jednakowo**, więc się **odpychają**. Moment napędowy zależy od **kwadratu prądu**, dlatego miernik działa przy prądzie stałym i przemiennym i mierzy **wartość skuteczną**. Skala jest nierównomierna. Jest prosty i odporny na przeciążenia, ale pobiera dość dużą moc.`,
      eqs: [r`M_n = \frac12\,I^2\,\frac{dL}{d\alpha}`, r`\alpha \sim I^2`],
    },
    full: [
      r`**Budowa.** Mierzony prąd płynie przez **nieruchomą cewkę**. W jej wnętrzu są dwa rdzenie z miękkiego ferromagnetyka: jeden umocowany na stałe, drugi na osi razem ze wskazówką. Moment zwrotny daje sprężyna, drgania tłumi tłumik powietrzny, a zero ustawia się korektorem. Do części ruchomej **nie doprowadza się prądu**, stąd duża odporność.`,
      r`**Działanie.** Prąd w cewce wytwarza pole, które magnesuje oba rdzenie tak samo, więc odpychają się i wskazówka się wychyla. Gdy prąd zmieni kierunek, zmienią się bieguny obu rdzeni naraz i nadal będą się odpychać. Dlatego kierunek wychylenia nie zależy od kierunku prądu. W starszej odmianie (jednordzeniowej) rdzeń jest wciągany do cewki.`,
      r`Moment napędowy jest proporcjonalny do kwadratu prądu, więc przy prądzie przemiennym miernik reaguje na średnią z $i^2$, czyli na **wartość skuteczną**. Skala jest zagęszczona na początku. Kształtem rdzeni można ją częściowo wyrównać.`,
      r`**Zalety:** prosta budowa, niska cena, odporność na przeciążenia, pomiar wartości skutecznej. **Wady:** pobór mocy rzędu kilku watów, wpływ obcych pól magnetycznych, histerezy i częstotliwości. Stosuje się go głównie przy 50 Hz, np. w tablicach rozdzielczych. **Amperomierz** ma cewkę z kilku zwojów grubego drutu, a **woltomierz** z wielu zwojów cienkiego drutu i szeregowy rezystor.`,
    ],
    feqs: [r`M_n = \frac12\,I^2\,\frac{dL}{d\alpha}`, r`M_z = k_z\alpha`, r`\alpha = \frac{1}{2k_z}\,I^2\,\frac{dL}{d\alpha}`],
  },
  {
    id: '4.2',
    q: 'Opisz ogólnie zasadę działania amperomierza cyfrowego.',
    src: ['slajdy', 'internet'],
    links: [L.dmm, L.rms],
    short: {
      p: r`Amperomierz cyfrowy to **woltomierz cyfrowy mierzący spadek napięcia na boczniku**. Mierzony prąd płynie przez rezystor o znanej, małej rezystancji $R_b$ i daje napięcie $U_b = IR_b$. Jest ono wzmacniane, przy prądzie przemiennym zamieniane na wartość skuteczną (**przetwornik AC/DC**), potem trafia do **przetwornika A/C**, a wynik w amperach pokazuje **wyświetlacz**. Zakres zmienia się, przełączając boczniki.`,
      eqs: [r`I = \frac{U_b}{R_b}`, r`\delta I = kl_{\%} + \frac{\Delta I_d}{I_x}\,100\%`],
    },
    full: [
      r`Przetwornik A/C mierzy napięcie, więc prąd trzeba najpierw na nie zamienić. Droga sygnału: **bocznik → wzmacniacz → (przetwornik AC/DC) → przetwornik A/C → dekoder → wyświetlacz**, a całością kieruje układ sterujący.`,
      r`**Zamiana prądu na napięcie.** Prąd płynie przez precyzyjny bocznik $R_b$ i daje spadek $U_b = IR_b$. Inny sposób to układ ze wzmacniaczem operacyjnym (przetwornik prąd–napięcie), dobry dla małych prądów, bo prawie nie wnosi rezystancji. Duże prądy przemienne mierzy się przez przekładnik lub cęgi.`,
      r`**Prąd przemienny.** Napięcie z bocznika zamienia się na stałe, proporcjonalne do wartości skutecznej. Proste mierniki reagują na wartość średnią i są poprawne tylko dla sinusoidy. Mierniki **True RMS** mierzą prawidłowo także prądy odkształcone, np. zasilaczy impulsowych.`,
      r`**Błąd** składa się z części zależnej od klasy i z błędu dyskretyzacji $\Delta I_d$ (ostatnia cyfra). Amperomierz włącza się **szeregowo**, a jego bocznik powoduje niewielki spadek napięcia. Podłączenie równolegle do źródła oznacza zwarcie i przepalenie bezpiecznika.`,
    ],
    feqs: [r`U_b = I\,R_b`, r`\delta I = kl_{\%} + \frac{\Delta I_d}{I_x}\,100\%`],
  },
  {
    id: '4.3',
    q: 'Opisz ogólnie zasadę działania ustroju elektrodynamicznego.',
    src: ['slajdy', 'wiedza'],
    short: {
      p: r`Ustrój ma **dwie cewki: nieruchomą i ruchomą**, połączoną ze wskazówką. Gdy w obu płynie prąd, ich pola magnetyczne oddziałują na siebie i cewka ruchoma się obraca. Moment napędowy zależy od **iloczynu prądów i cosinusa kąta między nimi**, a równoważy go sprężyna. Działa przy prądzie stałym i przemiennym. Najważniejsze zastosowanie to **watomierz**: cewka nieruchoma jest prądowa, a ruchoma napięciowa, więc wychylenie jest proporcjonalne do mocy czynnej.`,
      eqs: [r`\alpha = k\,I_1I_2\cos\beta`, r`\text{watomierz: } \alpha = k'\,UI\cos\varphi = k'P`],
    },
    full: [
      r`**Budowa.** Nieruchoma cewka (zwykle z dwóch części) wytwarza pole magnetyczne. W jej wnętrzu obraca się lekka cewka ruchoma na osi ze wskazówką. Prąd doprowadzają do niej sprężynki, które dają też moment zwrotny. Klasyczny ustrój nie ma żelaza, dlatego jest dokładny (klasy 0,1–0,5). Odmiana z rdzeniem to ustrój **ferrodynamiczny**: ma większy moment, ale mniejszą dokładność.`,
      r`**Działanie.** Na cewkę ruchomą z prądem $I_2$ działa pole cewki nieruchomej z prądem $I_1$. Przy prądzie stałym moment jest proporcjonalny do $I_1I_2$, a przy przemiennym do $I_1I_2\cos\beta$, gdzie $\beta$ to kąt fazowy między prądami. Gdy oba prądy jednocześnie zmienią kierunek, moment się nie zmieni, więc ustrój działa też przy prądzie przemiennym.`,
      r`**Jako amperomierz lub woltomierz** ma cewki połączone razem, więc wychylenie zależy od kwadratu prądu i przyrząd mierzy wartość skuteczną. Skala jest wtedy nierównomierna.`,
      r`**Jako watomierz** ma cewkę nieruchomą włączoną szeregowo z odbiornikiem ($I_1 = I$), a ruchomą z rezystorem dodatkowym równolegle ($I_2 \sim U$). Wychylenie jest proporcjonalne do $UI\cos\varphi$, czyli do mocy czynnej, a skala jest równomierna.`,
      r`**Zalety:** duża dokładność, praca przy DC i AC. **Wady:** słabe własne pole i wrażliwość na obce pola (stosuje się ekrany), duży pobór mocy, mała odporność na przeciążenia, wysoka cena.`,
    ],
    feqs: [r`M_n = I_1I_2\cos\beta\,\frac{dM_{12}}{d\alpha}`, r`\alpha = k'\,UI\cos\varphi`],
  },
  {
    id: '4.4',
    q: 'Przekładnik prądowy, budowa, zasada działania, zastosowania.',
    src: ['slajdy', 'wiedza'],
    fig: ['pp'],
    short: {
      p: r`To **transformator pomiarowy** zmniejszający duży prąd do wartości wygodnej dla mierników, zwykle **5 A lub 1 A**. Na rdzeniu ma uzwojenie pierwotne (P1, P2) o **małej** liczbie zwojów, włączone **szeregowo** w obwód, i wtórne (S1, S2) o **wielu** zwojach, do którego dołącza się amperomierz. Pracuje w stanie bliskim **zwarcia**, więc $I_1z_1 \approx I_2z_2$. Służy do pomiaru dużych prądów, zasilania liczników, watomierzy i zabezpieczeń oraz do **oddzielenia mierników od wysokiego napięcia**.`,
      eqs: [r`I_1z_1 \approx I_2z_2`, r`k_{In} = \frac{I_{1n}}{I_{2n}}`, r`I_1 \approx k_{In}I_2`],
    },
    full: [
      r`**Budowa.** Na rdzeniu z dobrego materiału magnetycznego są dwa uzwojenia. **Pierwotne** (zaciski P1, P2; dawniej K, L) ma kilka zwojów grubego przewodu, a często jest nim po prostu szyna lub kabel przechodzący przez otwór rdzenia. Włącza się je **szeregowo** z odbiornikiem. **Wtórne** (S1, S2; dawniej k, l) ma wiele zwojów i zasila amperomierz oraz cewki prądowe watomierzy i liczników. Jeden zacisk wtórny się uziemia.`,
      r`**Zasada działania.** Prąd pierwotny wytwarza strumień, który indukuje prąd w uzwojeniu wtórnym. Amperomierz ma bardzo małą rezystancję, więc przekładnik pracuje prawie **w zwarciu**. Strumień w rdzeniu i prąd magnesujący są wtedy małe, a przepływy się równoważą: $I_1z_1 \approx I_2z_2$. O prądzie pierwotnym decyduje odbiornik, a nie przekładnik.`,
      r`**Przykład.** Przekładnik 100 A / 5 A ma $k_{In} = 20$. Gdy amperomierz pokazuje 3,2 A, w obwodzie płynie $20\cdot3{,}2 = 64$ A.`,
      r`**Zastosowania:** pomiar dużych prądów, pomiary w obwodach wysokiego napięcia (izolacja galwaniczna), zasilanie liczników, watomierzy i przekaźników zabezpieczeniowych, umieszczenie mierników z dala od obwodu, mierniki cęgowe.`,
      r`**Uwaga:** obwodu wtórnego nie wolno rozwierać podczas pracy i nie stosuje się w nim bezpieczników. Przed odłączeniem miernika zaciski S1 i S2 trzeba zewrzeć.`,
    ],
    feqs: [r`I_1z_1 \approx I_2z_2`, r`k_{In} = \frac{I_{1n}}{I_{2n}}`, r`I_1 \approx k_{In}\,I_2`],
  },
  {
    id: '4.5',
    q: 'Błędy pomiarowe przekładników prądowych.',
    src: ['slajdy', 'internet'],
    links: [L.eti],
    short: {
      li: [
        r`**Błąd prądowy** (przekładni) – procentowa różnica między prądem obliczonym $k_{In}I_2$ a rzeczywistym $I_1$.`,
        r`**Błąd kątowy** – przesunięcie fazy prądu wtórnego względem pierwotnego, w minutach; ważny przy pomiarze **mocy i energii**.`,
      ],
      end: r`Przyczyną obu jest **prąd magnesujący** rdzenia. Błędy rosną przy **małym prądzie** (dużo poniżej znamionowego) i przy **zbyt dużym obciążeniu** strony wtórnej. Dopuszczalne wartości określa klasa: 0,1; 0,2; 0,5; 1; 3; 5.`,
      eqs: [r`\Delta I = k_{In}I_2 - I_1`, r`\delta I = \frac{k_{In}I_2 - I_1}{I_1}\,100\%`],
    },
    full: [
      r`W idealnym przekładniku $I_1z_1 = I_2z_2$. W rzeczywistym część prądu pierwotnego zużywa się na namagnesowanie rdzenia i pokrycie strat. Ten **prąd magnesujący** sprawia, że prąd wtórny ma trochę inną wartość i fazę, niż wynika z przekładni.`,
      r`**Błąd prądowy** opisuje różnicę wartości: $\delta I = \frac{k_{In}I_2 - I_1}{I_1}100\%$. Bez korekcji jest ujemny, czyli wynik jest zaniżony. Producent zmniejsza go, odwijając kilka zwojów wtórnych.`,
      r`**Błąd kątowy** to przesunięcie fazowe między prądem pierwotnym a odwróconym wtórnym. Amperomierz na niego nie reaguje, ale watomierz i licznik tak, bo mierzą $\cos\varphi$. Norma podaje też **błąd całkowity**, obejmujący wartość, fazę i odkształcenie prądu.`,
      r`**Od czego zależą błędy?** Od prądu pierwotnego: przy małym prądzie udział prądu magnesującego jest większy, dlatego granice w tabeli są szersze przy 5% niż przy 100% $I_n$. Od obciążenia strony wtórnej: im więcej przyrządów i dłuższe przewody, tym większy błąd. Przy bardzo dużych prądach rdzeń się nasyca i błąd gwałtownie rośnie.`,
      r`**Jak je zmniejszyć?** Dobrać prąd znamionowy bliski mierzonemu, nie przekraczać mocy znamionowej i wybrać odpowiednią klasę (do rozliczeń np. 0,2s lub 0,5s, dokładniejsze przy małych prądach).`,
    ],
    feqs: [r`\delta I = \frac{k_{In}I_2 - I_1}{I_1}\cdot100\%`, r`\delta_i = \varphi_2 - \varphi_1`],
    table: {
      head: ['Klasa', 'Błąd prądowy przy 5% / 20% / 100–120% $I_n$', 'Błąd kątowy przy 100–120% $I_n$'],
      rows: [
        ['0,1', '±0,4 / 0,2 / 0,1%', '±5′'],
        ['0,2', '±0,75 / 0,35 / 0,2%', '±10′'],
        ['0,5', '±1,5 / 0,75 / 0,5%', '±30′'],
        ['1', '±3 / 1,5 / 1%', '±60′'],
      ],
    },
  },
  {
    id: '4.6',
    q: 'Dlaczego nie wolno rozwierać obwodu wtórnego przekładnika prądowego, gdy w obwodzie pierwotnym płynie prąd?',
    src: ['wiedza'],
    fig: ['pp'],
    short: {
      p: r`Po rozwarciu prąd wtórny spada do zera i **przestaje rozmagnesowywać rdzeń**, a prąd pierwotny płynie dalej, bo narzuca go odbiornik. Cały staje się więc **prądem magnesującym**. Skutki:`,
      li: [
        r`na zaciskach wtórnych powstaje **bardzo wysokie napięcie** (nawet kilka kV) – grozi porażeniem i przebiciem izolacji,`,
        r`rdzeń się **nasyca i przegrzewa** – przekładnik może się spalić,`,
        r`rdzeń zostaje **namagnesowany**, przez co rosną późniejsze błędy.`,
      ],
      end: r`Dlatego przed odłączeniem amperomierza **zwiera się zaciski S1 i S2**.`,
      eqs: [r`I_2 = 0 \Rightarrow I_1z_1 = I_\mu z_1`],
    },
    full: [
      r`**Normalna praca.** Przepływy uzwojeń prawie się znoszą, a na magnesowanie rdzenia zostaje tylko niewielka różnica: $\underline{I}_1z_1 + \underline{I}_2z_2 = \underline{I}_\mu z_1$. Strumień jest mały i napięcie wtórne też, zwykle najwyżej kilka woltów.`,
      r`**Po rozwarciu** $I_2 = 0$ i nic nie równoważy przepływu pierwotnego. W zwykłym transformatorze prąd pierwotny by wtedy zmalał, ale tutaj **nie może, bo o jego wartości decyduje odbiornik** włączony szeregowo. Cały prąd $I_1$ magnesuje więc rdzeń, a strumień rośnie wielokrotnie, aż do nasycenia.`,
      r`**Przepięcie.** Strumień ma wtedy kształt zbliżony do prostokątnego i przy każdym przejściu przez zero zmienia się bardzo szybko. Napięcie indukowane jest proporcjonalne do szybkości zmian strumienia i do dużej liczby zwojów wtórnych, więc powstają wąskie impulsy, które mogą sięgać kilku kilowoltów. To zagrożenie dla życia i dla izolacji.`,
      r`**Przegrzanie.** Duża indukcja oznacza duże straty na histerezę i prądy wirowe. Rdzeń mocno się nagrzewa i może uszkodzić izolację. Pozostaje też magnetyzm szczątkowy, który zwiększa błędy i wymaga rozmagnesowania przekładnika.`,
      r`**Zasady:** najpierw zewrzeć S1–S2, potem odłączyć miernik; nie montować bezpieczników w obwodzie wtórnym; uziemić jeden zacisk wtórny; nieużywane uzwojenie wtórne trzymać zwarte.`,
    ],
    feqs: [r`\underline{I}_1z_1 + \underline{I}_2z_2 = \underline{I}_\mu z_1`, r`u_2 = z_2\,\frac{d\Phi}{dt}`],
    note: 'Nie pomyl: przekładnika PRĄDOWEGO nie wolno ROZWIERAĆ, a NAPIĘCIOWEGO nie wolno ZWIERAĆ.',
  },
  {
    id: '4.7',
    q: 'Co to jest liczba przetężeniowa?',
    src: ['internet'],
    links: [L.prz, L.astat],
    short: {
      p: r`**Liczba przetężeniowa** to krotność znamionowego prądu pierwotnego, przy której błąd przekładnika prądowego osiąga **10%** z powodu nasycenia rdzenia. Przekładniki **pomiarowe** powinny mieć ją **małą** (np. 5), bo nasycenie chroni mierniki przy zwarciu. Przekładniki **zabezpieczeniowe** powinny mieć ją **dużą** (np. 10–30), żeby przekaźnik poprawnie „widział” prąd zwarciowy.`,
      eqs: [r`n = \frac{I_{1\,(\delta = 10\%)}}{I_{1n}}`],
    },
    full: [
      r`Gdy prąd pierwotny rośnie ponad wartość znamionową, rdzeń w końcu się nasyca. Prąd wtórny przestaje rosnąć proporcjonalnie, a błąd szybko się zwiększa. **Liczba przetężeniowa** mówi, ile razy można przekroczyć prąd znamionowy, zanim błąd dojdzie do 10%.`,
      r`**Przykład.** Przekładnik 100 A / 5 A o liczbie przetężeniowej 5 osiąga błąd 10% przy 500 A. Nawet jeśli podczas zwarcia popłynie 5000 A, prąd wtórny nie wzrośnie pięćdziesiąt razy, bo ograniczy go nasycenie.`,
      r`**Przekładniki pomiarowe** mają małą liczbę przetężeniową, oznaczaną dziś jako współczynnik bezpieczeństwa przyrządu **FS**, np. FS5 lub FS10. Chroni to amperomierze i liczniki przed prądem zwarciowym.`,
      r`**Przekładniki zabezpieczeniowe** mają dużą, oznaczaną dziś jako graniczny współczynnik dokładności **ALF**: 5, 10, 15, 20 lub 30. Zapis **5P20** oznacza: błąd całkowity do 5%, przekładnik do zabezpieczeń (P), zachowuje dokładność do 20-krotnego prądu znamionowego.`,
      r`Liczba przetężeniowa zależy od **obciążenia strony wtórnej**: gdy jest ono mniejsze od znamionowego, rdzeń nasyca się później i rzeczywista liczba przetężeniowa rośnie. To ważne, bo niedociążony przekładnik pomiarowy gorzej chroni mierniki.`,
    ],
    feqs: [r`n = \frac{I_{1\,(\delta = 10\%)}}{I_{1n}}`],
    note: '„Liczba przetężeniowa” to starsza nazwa. W aktualnej normie PN-EN 61869-2 odpowiadają jej FS (pomiary) i ALF (zabezpieczenia).',
  },
  // ------------------------------------------------------------------ 5
  { id: '5.1', ...MOC },
  {
    id: '5.2',
    q: 'Co to jest energia elektryczna?',
    src: ['instrukcja', 'slajdy'],
    short: {
      p: r`**Energia elektryczna** to energia, którą prąd przekazuje odbiornikowi i która zamienia się w nim na ciepło, pracę mechaniczną lub światło. Jest równa **całce mocy po czasie**, a przy stałej mocy iloczynowi mocy i czasu. Jednostką jest dżul, a w praktyce **kilowatogodzina**. Mierzy się ją **licznikiem energii**.`,
      eqs: [r`A = \int_0^t p\,dt`, r`A = P\,t = UI\,t\cos\varphi`, r`1\ \mathrm{kWh} = 3{,}6\cdot10^6\ \mathrm{J}`],
    },
    full: [
      r`**Energia elektryczna** to zdolność prądu do wykonania pracy. Moc mówi, jak szybko energia jest pobierana, a energia mówi, ile jej pobrano łącznie. Dlatego energia jest **całką mocy po czasie**. Gdy moc jest stała, wystarczy pomnożyć: $A = Pt$.`,
      r`W układzie SI jednostką jest **dżul** (1 J = 1 W·s). To bardzo mało, więc w rozliczeniach używa się **kilowatogodziny**: $1\ \mathrm{kWh} = 1000\ \mathrm{W}\cdot3600\ \mathrm{s} = 3{,}6\cdot10^6$ J.`,
      r`**Przykład.** Czajnik o mocy 2 kW pracujący 6 minut (0,1 h) zużywa $2\cdot0{,}1 = 0{,}2$ kWh.`,
      r`Podobnie jak moc, energię dzieli się na **czynną** (kWh, zamieniana na pracę i ciepło), **bierną** (kvarh) i **pozorną** (kVAh). Licznik mierzy moc i całkuje ją w czasie. Są liczniki indukcyjne (z obracającą się tarczą) i elektroniczne.`,
    ],
    feqs: [r`A = \int_0^t p(t)\,dt`, r`A = P\,t`, r`1\ \mathrm{kWh} = 3{,}6\cdot10^6\ \mathrm{J}`],
  },
  { id: '5.3', ...BLEDY_MOCY },
  { id: '5.4', ...STALA_W },
  {
    id: '5.5',
    q: 'Co to jest stała licznika, od czego zależy i jak ją wyznaczyć?',
    src: ['instrukcja', 'wiedza'],
    short: {
      p: r`**Stała licznika** $C_n$ to liczba obrotów tarczy przypadająca na **1 kWh** [obr/kWh]. **Zależy od budowy licznika** (elektromagnesy, magnes hamujący, tarcza, przekładnia liczydła), a nie od obciążenia. **Wyznacza się ją** tak: przy stałej mocy $P$, zmierzonej watomierzem, mierzy się stoperem czas $t_p$, w którym tarcza wykona $n$ obrotów (w ćwiczeniu 30), i podstawia do wzoru. Porównanie z wartością z tabliczki daje błąd licznika.`,
      eqs: [r`C_p = \frac{3600\cdot10^3\,n}{P\,t_p}\ \left[\frac{\mathrm{obr}}{\mathrm{kWh}}\right]`, r`\delta A_L = \frac{C_p - C_n}{C_n}\,100\%`],
    },
    full: [
      r`**Co to jest.** Stała licznika $C_n$ mówi, ile obrotów wykona tarcza, gdy przez licznik przepłynie 1 kWh energii. Podaje się ją na tabliczce znamionowej, np. 375 obr/kWh. W licznikach elektronicznych jej odpowiednikiem jest liczba impulsów na kWh. Energię oblicza się jako $A = n/C_n$.`,
      r`**Od czego zależy.** Od konstrukcji: momentu napędowego (liczba zwojów i budowa elektromagnesów), siły i położenia **magnesu hamującego** oraz właściwości tarczy. Liczydło ma przekładnię dobraną do tej stałej. W dobrym liczniku nie zależy od obciążenia, choć przy bardzo małym prądzie wpływ ma tarcie, a przy dużym przeciążeniu dodatkowe hamowanie. Reguluje się ją położeniem magnesu hamującego.`,
      r`**Jak wyznaczyć.** Obciążamy licznik stałą mocą, mierzymy ją watomierzem i stoperem mierzymy czas $t_p$ dla $n$ obrotów. We wzorze $P$ jest w watach, a $t_p$ w sekundach, stąd współczynnik $3600\cdot10^3$ (tyle dżuli ma 1 kWh).`,
      r`**Przykład.** $P = 1000$ W, $n = 30$ obrotów, $t_p = 290$ s. Wtedy $C_p = \frac{3{,}6\cdot10^6\cdot30}{1000\cdot290} \approx 372{,}4$ obr/kWh. Dla $C_n = 375$ obr/kWh błąd wynosi $\frac{372{,}4-375}{375}100\% \approx -0{,}7\%$: licznik wskazuje trochę za mało.`,
      r`Błąd można też policzyć z czasów. Czas znamionowy $t_n$ to czas, w jakim idealny licznik wykonałby $n$ obrotów. Tu $t_n = 288$ s, więc $\delta A_L = \frac{288-290}{290}100\% \approx -0{,}7\%$, czyli tyle samo.`,
    ],
    feqs: [r`C_p = \frac{3600\cdot10^3\,n}{P\,t_p}`, r`t_n = \frac{3600\cdot10^3\,n}{P\,C_n}`, r`\delta A_L = \frac{C_p-C_n}{C_n}100\% = \frac{t_n-t_p}{t_p}100\%`],
  },
  {
    id: '5.6',
    q: 'Jakie momenty występują w liczniku indukcyjnym?',
    src: ['slajdy'],
    short: {
      li: [
        r`**Napędowy** – od strumieni elektromagnesu napięciowego i prądowego oraz prądów wirowych w tarczy; proporcjonalny do **mocy czynnej**.`,
        r`**Hamujący** – od magnesu trwałego; proporcjonalny do **prędkości obrotowej** tarczy.`,
        r`**Tarcia** – szkodliwy, od łożysk i liczydła.`,
        r`**Kompensujący** – dodatkowy, równoważy moment tarcia.`,
      ],
      end: r`W stanie ustalonym moment napędowy równa się hamującemu, więc prędkość tarczy jest proporcjonalna do mocy, a **liczba obrotów do energii**.`,
      eqs: [r`M_n = k\,UI\cos\varphi = kP`, r`M_h = k_h\,\omega`, r`M_n = M_h \Rightarrow \omega \sim P`],
    },
    full: [
      r`**Moment napędowy** $M_n$. Elektromagnes napięciowy i prądowy wytwarzają dwa strumienie przesunięte w fazie (przy $\cos\varphi = 1$ o ok. 90°). Indukują one w aluminiowej tarczy prądy wirowe. Strumienie działają na te prądy i powstaje moment proporcjonalny do mocy czynnej: $M_n = k\,UI\cos\varphi$.`,
      r`**Moment hamujący** $M_h$. Bez niego tarcza stale by przyspieszała. Gdy obraca się w polu **magnesu trwałego**, powstają w niej prądy wirowe, które ją hamują (reguła Lenza). Moment rośnie wprost proporcjonalnie do prędkości: $M_h = k_h\omega$.`,
      r`**Równowaga.** Prędkość ustala się, gdy $M_n = M_h$. Stąd $\omega = \frac{k}{k_h}P$, czyli prędkość jest proporcjonalna do mocy. Liczydło zlicza obroty, a więc sumuje moc w czasie, czyli mierzy energię.`,
      r`**Moment tarcia** $M_t$ powstaje w łożyskach i liczydle. Jest szkodliwy, bo przy małym obciążeniu licznik obracałby się za wolno i zaniżał wynik. Równoważy go **moment kompensujący** $M_k$, uzyskany przez rozdzielenie strumienia napięciowego na dwie przesunięte w fazie składowe.`,
      r`Moment kompensujący nie może być za duży, bo tarcza obracałaby się bez obciążenia. To **bieg jałowy**, którego sprawdza się osobno podczas badania licznika.`,
    ],
    feqs: [r`M_n = k\,UI\cos\varphi = kP`, r`M_h = k_h\,\omega`, r`\omega = \frac{k}{k_h}\,P`, r`M_k \approx M_t`],
  },
]

export const LAB_QUESTIONS = Q.map((q) => {
  const [lab, n] = q.id.split('.')
  return { ...q, lab, n: Number(n) }
})
export const labQ = (id) => LAB_QUESTIONS.find((q) => q.id === id)
// To samo pytanie w dwóch instrukcjach (3 i 5) – do fiszek liczymy je raz.
export const UNIQUE_IDS = LAB_QUESTIONS.filter((q, i, a) => a.findIndex((x) => x.q === q.q) === i).map((q) => q.id)
export const twinOf = (q) => LAB_QUESTIONS.find((x) => x.q === q.q && x.id !== q.id)
