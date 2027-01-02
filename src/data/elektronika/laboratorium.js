// Podstawy elektroniki › Laboratorium – kolokwium zaliczeniowe.
// Zakres od prowadzącego laboratorium: „Podstawy Elektroniki zakres materiału do kolokwium zaliczeniowe 1
// niestacjonarne” (Materialy_wzorcowe/). Plik zawiera tylko listę 6 tematów – treść opracowana na podstawie
// typowych instrukcji laboratoryjnych i notacji z wykładu (K w I_D = K(U_GS − U_TH)², U_T = 26 mV).
// Wyniki zadań liczone są tutaj – kroki rozwiązania używają tych samych liczb.
//
// Znaczniki w tekstach (komponent Rich): $…$ – wzór LaTeX, U_we – symbol z indeksem, **…** – pogrubienie.

import { fmt } from './diodyTranzystory.js'
import { LAB_EXTRA } from '../testy/elektronika.js'

export { fmt }
const r = String.raw
/** Liczba do wzorów LaTeX ({,} zamiast przecinka). */
const t = (x, sig) => fmt(x, sig).replace('−', '-').replace(',', '{,}')
const UT = 0.026

// ---------------------------------------------------------------------------
// Zakres materiału – dokładnie 6 punktów z pliku od prowadzącego.
// ---------------------------------------------------------------------------
export const EXAM = [
  { t: '**Dioda półprzewodnikowa** – charakterystyki diody, schematy do wyznaczania charakterystyk, zastosowania.', ch: 'lab-dioda' },
  { t: '**Tranzystor bipolarny** – charakterystyki tranzystora, schematy do wyznaczania charakterystyk, zastosowania, stany pracy.', ch: 'lab-bjt' },
  { t: '**Tranzystor MOS** – charakterystyki tranzystora, schematy do wyznaczania charakterystyk, zastosowania, stany pracy.', ch: 'lab-mos' },
  { t: '**Wzmacniacz różnicowy** – podstawowe parametry i wzory, zastosowania, budowa wzmacniacza różnicowego na tranzystorach bipolarnych, zachowanie sygnałów wejściowych i wyjściowych.', ch: 'lab-diff' },
  { t: '**Wzmacniacz operacyjny** – konfiguracje wzmacniaczy operacyjnych, schematy, zastosowania, parametry, wzory na wzmocnienie poszczególnych układów.', ch: 'lab-oa' },
  { t: '**Stabilizator napięcia (ciągły)** – podstawowe parametry i wzory określające działanie stabilizatorów napięcia.', ch: 'lab-stab' },
]

// ---------------------------------------------------------------------------
// Liczby do przykładów i zadań
// ---------------------------------------------------------------------------
// wzmacniacz różnicowy
const DA = { Iee: 1e-3, Rc: 10e3, Re: 50e3, Ucc: 12 }
DA.Ic = DA.Iee / 2
DA.gm = DA.Ic / UT
DA.Uc = DA.Ucc - DA.Rc * DA.Ic
DA.Krs = DA.gm * DA.Rc
DA.Krn = DA.Krs / 2
DA.Ks = DA.Rc / (2 * DA.Re)
DA.cmrr = DA.Krn / DA.Ks
DA.cmrrDb = 20 * Math.log10(DA.cmrr)
// zadanie BJT – stan pracy
const B1 = { Ucc: 10, Rc: 1e3, Rb: 47e3, Uwe: 5, beta: 100 }
B1.Ib = (B1.Uwe - 0.7) / B1.Rb
B1.Ic = B1.beta * B1.Ib
B1.Icsat = B1.Ucc / B1.Rc
B1.Uce = B1.Ucc - B1.Ic * B1.Rc
const B2 = { Ucc: 5, Rc: 470, Rb: 10e3, Uwe: 5, beta: 120 }
B2.Ib = (B2.Uwe - 0.7) / B2.Rb
B2.Icsat = B2.Ucc / B2.Rc
// stabilizator Zenera
const Z = { Uwemin: 10, Uwemax: 12, Uz: 5.6, Izmin: 5e-3, ILmax: 20e-3 }
Z.R = (Z.Uwemin - Z.Uz) / (Z.Izmin + Z.ILmax)
Z.Izmax = (Z.Uwemax - Z.Uz) / Z.R
Z.Pz = Z.Uz * Z.Izmax
// LM317
const LM = { R1: 240, Uwy: 9, Uwe: 15, I: 0.5 }
LM.R2 = LM.R1 * (LM.Uwy / 1.25 - 1)
LM.P = (LM.Uwe - LM.Uwy) * LM.I
LM.eta = (LM.Uwy / LM.Uwe) * 100
// stabilizator z tranzystorem
const ST = { Uz: 6.2, IL: 0.2, beta: 50 }
ST.Uwy = ST.Uz - 0.7
ST.Ib = ST.IL / (ST.beta + 1)
// wzmacniacz operacyjny – pasmo
const GB = { gbw: 1e6, R1: 1e3, R2: 100e3, sr: 0.5e6, Um: 10 }
GB.K = 1 + GB.R2 / GB.R1
GB.fg = GB.gbw / GB.K
GB.fmax = GB.sr / (2 * Math.PI * GB.Um)

// ---------------------------------------------------------------------------
// TEORIA
// ---------------------------------------------------------------------------
export const THEORY = [
  {
    id: 'lab-dioda',
    title: 'Dioda półprzewodnikowa – charakterystyki i pomiary',
    short: 'Dioda',
    gnome: 'Na laboratorium nie wystarczy znać wzór Shockleya – trzeba umieć **narysować układ, którym mierzy się charakterystykę**, i wyjaśnić, dlaczego woltomierz stoi akurat tam. Na wykładzie napięcia oznaczano V, na labach zwykle U – to to samo.',
    blocks: [
      { h: 'Budowa i symbol' },
      { p: 'Dioda to **złącze p–n**: obszar p to **anoda (A)**, obszar n to **katoda (K)**. Przewodzi, gdy anoda ma wyższy potencjał niż katoda (polaryzacja w kierunku przewodzenia). W kierunku zaporowym płynie tylko znikomy prąd wsteczny.' },
      { symbols: ['diode', 'zener', 'photo'] },
      { h: 'Charakterystyka prądowo-napięciowa I = f(U)' },
      { plot: 'diode-iv' },
      {
        list: [
          r`**Kierunek przewodzenia**: do ok. 0,5 V prąd jest pomijalny, potem rośnie wykładniczo. Dla krzemu przyjmujemy $U_F \approx 0{,}7$ V („kolano”).`,
          r`**Kierunek zaporowy**: płynie maleńki prąd wsteczny $I_R$ (nA–μA), prawie niezależny od napięcia.`,
          r`**Przebicie**: po przekroczeniu napięcia przebicia prąd gwałtownie rośnie. Zwykła dioda może się wtedy zniszczyć, a dioda Zenera właśnie tak pracuje – ma własny opis i wykres niżej.`,
        ],
      },
      { eq: r`I = I_S\left[\exp\!\left(\frac{U}{n\,U_T}\right) - 1\right], \qquad U_T = \frac{kT}{q} \approx 26\ \mathrm{mV}`, note: 'Równanie Shockleya: I_S – prąd nasycenia (wsteczny), n = 1…2 – współczynnik emisji.' },
      { h: 'Podstawowe parametry diody' },
      {
        table: {
          head: ['Parametr', 'Znaczenie', 'Typowo'],
          rows: [
            ['U_F', 'napięcie przewodzenia', 'Si 0,6–0,7 V; Ge 0,2–0,3 V; Schottky 0,2–0,4 V; LED 1,6–3,5 V'],
            ['I_F max', 'maks. prąd przewodzenia (średni)', '1N4148: 0,2 A; 1N4007: 1 A'],
            ['U_RRM', 'maks. powtarzalne napięcie wsteczne', '1N4007: 1000 V'],
            ['I_R', 'prąd wsteczny', 'nA – μA, rośnie z temperaturą'],
            ['U_Z', 'napięcie Zenera (dioda Zenera)', '2,4–200 V'],
            ['P_max', 'dopuszczalna moc strat', '0,5 W, 1,3 W…'],
            ['t_rr', 'czas wyłączania (odzyskiwania zdolności zaworowej)', 'ns – μs'],
          ],
        },
      },
      { h: 'Rezystancja statyczna i dynamiczna' },
      { eq: r`R_{st} = \frac{U}{I} \qquad\qquad r_d = \frac{\Delta U}{\Delta I} \approx \frac{n\,U_T}{I}`, note: 'Statyczna – stosunek napięcia do prądu w punkcie. Dynamiczna (różniczkowa) – odwrotność nachylenia charakterystyki; z pomiarów liczymy ją z dwóch bliskich punktów.' },
      { p: 'Temperatura: przy stałym prądzie napięcie przewodzenia **maleje o ok. 2 mV/K**, a prąd wsteczny **podwaja się co ok. 10 K**.' },
      { h: 'Dioda Zenera' },
      { p: 'Dioda Zenera to dioda zbudowana tak, żeby mogła **bezpiecznie pracować w przebiciu**. Zwykła dioda ma w kierunku zaporowym tylko blokować prąd, a jej napięcie przebicia jest duże (np. 1000 V) i przebicie może ją zniszczyć. W diodzie Zenera przebicie następuje przy małym, dokładnie znanym napięciu **U_Z** (np. 5,6 V).' },
      { plot: 'zener-iv-lab' },
      {
        list: [
          '**Kierunek przewodzenia** (prawa strona): tak samo jak zwykła dioda, ok. 0,7 V.',
          '**Kierunek zaporowy, napięcie mniejsze od U_Z**: dioda jest zatkana i prąd prawie nie płynie.',
          '**Przebicie** (lewa strona, prawie pionowa linia): prąd może się bardzo zmieniać, a napięcie pozostaje prawie równe U_Z. Dlatego dioda **stabilizuje napięcie**.',
        ],
      },
      {
        table: {
          head: ['Napięcie na diodzie', 'Stan', 'W obliczeniach zastępujemy'],
          rows: [
            [r`$U_{AK} \ge 0{,}7$ V`, 'przewodzenie', 'źródłem 0,7 V (plus na anodzie)'],
            [r`$-U_Z < U_{AK} < 0{,}7$ V`, 'zatkanie', 'przerwą, prąd 0'],
            [r`$U_{KA} = U_Z$`, '**przebicie (stabilizacja)**', r`źródłem $U_Z$ (plus na **katodzie**)`],
          ],
        },
      },
      { h: 'Jak podłączyć diodę Zenera' },
      { p: 'Włącza się ją **odwrotnie niż zwykłą diodę**: katoda do plusa, anoda do minusa. Odbiornik podłącza się równolegle do diody, a przed nią musi być **rezystor szeregowy R**, na którym odkłada się nadmiar napięcia.' },
      { schem: { type: 'zener', p: { E: 'U_we', R: 'R', RL: 'R_L' } } },
      { eq: r`I = \frac{U_{we} - U_Z}{R}, \qquad I_L = \frac{U_Z}{R_L}, \qquad I_Z = I - I_L`, note: 'Przykład: U_we = 12 V, U_Z = 5,6 V, R = 320 Ω, I_L = 10 mA. Przez R płynie 20 mA, więc na diodę zostaje 10 mA.' },
      {
        list: [
          r`**$I_{Z\,min}$** – najmniejszy prąd, przy którym dioda jeszcze stabilizuje (zwykle kilka mA).`,
          r`**$I_{Z\,max} = P_{max}/U_Z$** – największy dopuszczalny prąd. Powyżej niego dioda się przegrzewa. Np. 0,5 W i 5,6 V to ok. 89 mA.`,
          r`**$r_z = \Delta U_Z/\Delta I_Z$** – rezystancja dynamiczna w przebiciu. Im mniejsza, tym lepsza stabilizacja.`,
        ],
      },
      { trap: 'Najgorszy przypadek dla diody to **odłączony odbiornik**: wtedy cały prąd z rezystora R płynie przez nią. Za duże obciążenie też szkodzi, ale inaczej: dioda dostaje mniej niż I_Z min i przestaje stabilizować.' },
      { zal: 'Dioda Zenera pracuje **w kierunku zaporowym, w zakresie przebicia**, i zawsze z **rezystorem szeregowym**. Dobór tego rezystora jest w rozdziale o stabilizatorze.' },
      { h: 'Schematy do wyznaczania charakterystyki' },
      { p: '**Kierunek przewodzenia.** Zasilacz regulowany E_reg, rezystor ograniczający R (chroni diodę przed zbyt dużym prądem), **miliamperomierz szeregowo**, **woltomierz bezpośrednio na diodzie**. To **układ poprawnie mierzonego napięcia**: przewodząca dioda ma małą rezystancję, więc prąd pobierany przez woltomierz (MΩ) jest pomijalny w porównaniu z prądem diody.' },
      { schem: { type: 'lab-diode', p: {} } },
      { p: '**Kierunek zaporowy.** Diodę odwracamy, zamiast mA dajemy **mikroamperomierz**, a woltomierz przenosimy **przed amperomierz**. To **układ poprawnie mierzonego prądu**: prąd wsteczny jest tak mały (nA–μA), że prąd woltomierza (np. 10 V / 10 MΩ = 1 μA) byłby z nim porównywalny i zafałszowałby wynik. Za to spadek napięcia na μA jest pomijalny wobec kilku–kilkudziesięciu woltów na diodzie.' },
      { schem: { type: 'lab-diode', p: { rev: true } } },
      { zal: 'Zasada wyboru: **mała rezystancja badanego elementu → woltomierz bezpośrednio na elemencie** (poprawnie mierzone napięcie); **duża rezystancja → amperomierz bezpośrednio przy elemencie**, woltomierz przed nim (poprawnie mierzony prąd).' },
      {
        flow: [
          ['Montaż', 'Zasilacz ustawiony na 0 V i z ograniczeniem prądu. Amperomierz zawsze szeregowo, woltomierz zawsze równolegle.'],
          ['Kierunek przewodzenia', 'Zwiększaj E, notuj pary (U, I). W okolicy kolana (0,5–0,8 V) zbieraj punkty gęściej. Nie przekraczaj I_F max.'],
          ['Kierunek zaporowy', 'Odwróć diodę, zmień układ mierników, notuj (U, I) do bezpiecznego napięcia (dla Zenera – aż do przebicia, z ograniczeniem prądu).'],
          ['Wykres', 'Narysuj I = f(U) w obu ćwiartkach. Skale osi są różne: mA i dziesiąte części wolta dla przewodzenia, μA i wolty dla zaporowego.'],
        ],
      },
      { p: 'Charakterystykę można też obejrzeć „na żywo” na **oscyloskopie w trybie X–Y**: generator sinusoidy zasila diodę przez mały rezystor pomiarowy; napięcie diody idzie na kanał X, a napięcie z rezystora (proporcjonalne do prądu) na kanał Y.' },
      { h: 'Zastosowania' },
      {
        list: [
          '**Prostowniki** – zamiana prądu przemiennego na jednokierunkowy (jednopołówkowy, dwupołówkowy, mostek Graetza) w zasilaczach.',
          '**Stabilizacja napięcia** – dioda Zenera (stabilizator parametryczny), źródła napięcia odniesienia.',
          '**Ograniczniki (obcinacze) i zabezpieczenia** – przed odwrotną polaryzacją zasilania, przed przepięciami (transil), wejścia układów scalonych.',
          '**Dioda gasząca (zwrotna)** – równolegle do cewki przekaźnika/silnika, tłumi przepięcie przy wyłączaniu.',
          '**Detektory i mieszacze** – demodulacja AM, układy w.cz.',
          '**Optoelektronika** – LED (sygnalizacja, oświetlenie), fotodioda (czujnik światła, ogniwo słoneczne), transoptory.',
          '**Warikap** – pojemność sterowana napięciem (strojenie obwodów rezonansowych). **Schottky** – szybkie przełączanie, przetwornice.',
        ],
      },
      { h: 'Prostownik jednopołówkowy' },
      { p: 'Jedna dioda w szereg z odbiornikiem. Dodatnia połówka sinusoidy przechodzi (pomniejszona o 0,7 V), ujemna jest **wycinana** – przez pół okresu na wyjściu nie ma nic.' },
      { schem: { type: 'rectifier', p: { E: 'U_we', R: 'R' } } },
      { plot: 'rectifier' },
      { eq: r`U_m = \sqrt{2}\,U_{sk}, \qquad U_{wy\,max} = U_m - 0{,}7\ \mathrm{V}`, note: 'Na transformatorze podaje się wartość skuteczną U_sk, a maksimum na wyjściu liczymy od amplitudy (szczytu) U_m.' },
      { h: 'Mostek Graetza (prostownik dwupołówkowy)' },
      { p: 'Cztery diody połączone tak, że ujemna połówka nie przepada, tylko zostaje **odwrócona**. Do zacisków **A** i **B** podłączamy napięcie przemienne, a z wyjścia bierzemy napięcie, które ma plus **zawsze po tej samej stronie**.' },
      { schem: { type: 'graetz', p: {} } },
      { p: 'Jak to zapamiętać: mostek rysuje się jako **romb**: na górze i na dole wchodzi napięcie przemienne, z prawej jest plus, a z lewej minus. Wszystkie diody „patrzą” w stronę plusa. **D₁ i D₂** doprowadzają prąd do plusa, a **D₃ i D₄** odbierają go z minusa. (Łuk na rysunku oznacza, że przewody się krzyżują, ale nie są połączone).' },
      { p: '**Połówka dodatnia** – plus jest na A. Prąd płynie: A → D₁ → R → D₄ → B. Diody D₂ i D₃ są spolaryzowane zaporowo.' },
      { schem: { type: 'graetz', p: { half: 1 } } },
      { p: '**Połówka ujemna** – plus jest na B. Prąd płynie: B → D₂ → R → D₃ → A. Teraz nie przewodzą D₁ i D₄.' },
      { schem: { type: 'graetz', p: { half: 2 } } },
      { p: 'Porównaj oba rysunki: źródło zmieniło biegunowość, ale przez R prąd **w obu przypadkach płynie z góry na dół**. Dlatego na wyjściu są same dodatnie „górki”, i to dwa razy częściej niż w prostowniku jednopołówkowym.' },
      { plot: 'graetz' },
      { eq: r`U_{wy\,max} = U_m - 2\cdot 0{,}7\ \mathrm{V} = \sqrt{2}\,U_{sk} - 1{,}4\ \mathrm{V}`, note: 'W każdej połówce prąd przechodzi przez dwie diody po kolei – stąd 2 · 0,7 V.' },
      { trap: 'Diody są cztery, ale **naraz przewodzą dwie**. Nie odejmuj więc ani 0,7 V, ani 4 · 0,7 V, tylko 1,4 V. I nie zapomnij o √2, gdy podana jest wartość skuteczna.' },
      {
        ex: {
          title: r`Transformator $U_{sk} = 9$ V, diody krzemowe – ile wynosi $U_{wy\,max}$?`,
          lines: [
            { s: 'Najpierw z wartości skutecznej robimy amplitudę:' },
            { eq: r`U_m = \sqrt{2}\cdot 9 = 12{,}73\ \mathrm{V}` },
            { s: 'Prostownik jednopołówkowy – jedna dioda na drodze prądu:' },
            { eq: r`U_{wy\,max} = 12{,}73 - 0{,}7 = 12{,}03\ \mathrm{V}` },
            { s: 'Mostek Graetza – dwie diody na drodze prądu:' },
            { eq: r`U_{wy\,max} = 12{,}73 - 1{,}4 = 11{,}33\ \mathrm{V}` },
          ],
        },
      },
      {
        table: {
          head: ['Cecha', 'Jednopołówkowy', 'Mostek Graetza'],
          rows: [
            ['Liczba diod', '1', '4 (naraz przewodzą 2)'],
            ['Ujemna połówka', 'wycięta', 'odwrócona i wykorzystana'],
            ['Maksimum na wyjściu', '$U_m - 0{,}7$ V', '$U_m - 1{,}4$ V'],
            ['Częstotliwość tętnień (sieć 50 Hz)', '50 Hz', '100 Hz – łatwiej wygładzić kondensatorem'],
          ],
        },
      },
    ],
  },
  {
    id: 'lab-bjt',
    title: 'Tranzystor bipolarny – charakterystyki, pomiary, stany pracy',
    short: 'Tranzystor bipolarny',
    gnome: 'Tranzystor bipolarny steruje się **prądem bazy**: mały I_B, duży I_C = βI_B. Na kolokwium najczęściej: narysuj układ do pomiaru charakterystyk w układzie WE, narysuj rodzinę charakterystyk wyjściowych i zaznacz na niej stany pracy.',
    blocks: [
      { h: 'Budowa i podstawowe zależności' },
      { symbols: ['npn', 'pnp'] },
      { p: 'Trzy warstwy (n–p–n lub p–n–p), trzy końcówki: **B – baza, C – kolektor, E – emiter**. Dwa złącza: baza–emiter (BE) i baza–kolektor (BC). Strzałka na emiterze: npn – na zewnątrz, pnp – do środka.' },
      { eq: r`I_E = I_C + I_B, \qquad I_C = \beta\, I_B, \qquad \alpha = \frac{I_C}{I_E} = \frac{\beta}{\beta + 1}`, note: 'β (h21E) – wzmocnienie prądowe, typowo 50–500. α – typowo 0,98–0,998.' },
      { h: 'Charakterystyki statyczne (układ WE – wspólny emiter)' },
      {
        table: {
          head: ['Charakterystyka', 'Zależność', 'Parametr stały', 'Wygląd'],
          rows: [
            ['wejściowa', 'I_B = f(U_BE)', 'U_CE = const', 'jak dioda, kolano ≈ 0,6–0,7 V'],
            ['przejściowa (prądowa)', 'I_C = f(I_B)', 'U_CE = const', 'prawie prosta, nachylenie β'],
            ['wyjściowa', 'I_C = f(U_CE)', 'I_B = const (rodzina)', 'płaskie „półki” w stanie aktywnym'],
            ['zwrotna', 'U_BE = f(U_CE)', 'I_B = const', 'prawie poziome – słaby wpływ wyjścia na wejście'],
          ],
        },
      },
      { plot: 'bjt-in' },
      { plot: 'bjt-ic-ib' },
      { plot: 'bjt-out' },
      { p: 'Na charakterystykach wyjściowych zaznacza się też **obszar bezpiecznej pracy**: maks. prąd I_C max, maks. napięcie U_CE0 i **hiperbolę mocy maksymalnej** $P_{max} = U_{CE}\\cdot I_C$ – punkt pracy musi leżeć pod nią.' },
      { h: 'Schemat do wyznaczania charakterystyk (WE)' },
      { schem: { type: 'lab-tr', p: {} } },
      {
        list: [
          '**Obwód wejściowy**: zasilacz E_B z rezystorem (potencjometrem) R_B ustala prąd bazy; **mikroamperomierz** mierzy I_B, woltomierz – U_BE.',
          '**Obwód wyjściowy**: zasilacz E_C ustala napięcie U_CE; **miliamperomierz** mierzy I_C, woltomierz – U_CE.',
          '**Charakterystyka wyjściowa**: ustaw I_B (np. 20 μA) i trzymaj stały, zmieniaj U_CE od 0 V, notuj I_C. Powtórz dla kilku wartości I_B → rodzina krzywych.',
          '**Charakterystyka wejściowa**: ustaw U_CE (np. 5 V), zmieniaj E_B, notuj pary (U_BE, I_B).',
          '**Przejściowa**: przy stałym U_CE zmieniaj I_B i notuj I_C; z nachylenia β = ΔI_C / ΔI_B.',
        ],
      },
      { trap: 'Dla tranzystora **pnp** odwracamy bieguny obu zasilaczy i mierników. Pilnuj ograniczeń: nie przekraczaj I_C max ani mocy P_max (tranzystor się grzeje i charakterystyki „pływają”).' },
      { h: 'Stany pracy' },
      {
        table: {
          head: ['Stan', 'Złącze BE', 'Złącze BC', 'Właściwości', 'Zastosowanie'],
          rows: [
            ['**aktywny (normalny)**', 'przewodzenie', 'zaporowo', '$I_C = \\beta I_B$, $U_{CE} > U_{CE\\,sat}$', 'wzmacniacz'],
            ['**nasycenia**', 'przewodzenie', 'przewodzenie', '$U_{CE} \\approx 0{,}1\\div0{,}3$ V, $I_C < \\beta I_B$', 'klucz zamknięty (ON)'],
            ['**odcięcia (zatkania)**', 'zaporowo', 'zaporowo', '$I_C \\approx 0$, $U_{CE} \\approx U_{CC}$', 'klucz otwarty (OFF)'],
            ['**aktywny inwersyjny**', 'zaporowo', 'przewodzenie', 'C i E zamienione rolami, małe β', 'rzadko (wejścia TTL)'],
          ],
        },
      },
      {
        flow: [
          ['Prąd bazy', 'Jeśli $U_{we} < 0{,}7$ V → **odcięcie**. W przeciwnym razie $I_B = (U_{we} - 0{,}7)/R_B$.'],
          ['Prąd nasycenia', '$I_{C\\,sat} \\approx U_{CC}/R_C$ – największy prąd, jaki obwód kolektora w ogóle przepuści.'],
          ['Porównanie', '$\\beta I_B < I_{C\\,sat}$ → **aktywny**, $I_C = \\beta I_B$, $U_{CE} = U_{CC} - I_C R_C$. W przeciwnym razie → **nasycenie**, $I_C \\approx I_{C\\,sat}$.'],
        ],
      },
      { h: 'Układy pracy' },
      {
        table: {
          head: ['Układ', 'K_u', 'K_i', 'R_we', 'R_wy', 'Faza'],
          rows: [
            ['**WE** – wspólny emiter', 'duże', 'duże (β)', 'średnia', 'duża', 'odwraca (180°)'],
            ['**WB** – wspólna baza', 'duże', '≈ 1 (α)', 'mała', 'duża', 'zgodna'],
            ['**WC** – wspólny kolektor (wtórnik)', '≈ 1', 'duże (β + 1)', 'duża', 'mała', 'zgodna'],
          ],
        },
      },
      { h: 'Zastosowania' },
      {
        list: [
          '**Wzmacniacze** małej i wielkiej częstotliwości, wzmacniacze mocy (WE – napięcie, WC – bufor/wtórnik, WB – w.cz.).',
          '**Klucze (łączniki)** – sterowanie przekaźnikiem, diodą LED, silnikiem z wyjścia mikrokontrolera (praca: odcięcie ↔ nasycenie).',
          '**Źródła prądowe i lustra prądowe**, **wzmacniacz różnicowy** (stopień wejściowy wzmacniaczy operacyjnych).',
          '**Element regulacyjny stabilizatora**, generatory, układy cyfrowe (TTL), czujniki temperatury (U_BE zależy od T).',
        ],
      },
    ],
  },
  {
    id: 'lab-mos',
    title: 'Tranzystor MOS – charakterystyki, pomiary, stany pracy',
    short: 'Tranzystor MOS',
    gnome: 'MOSFET steruje się **napięciem bramki** – przez izolowaną bramkę prąd praktycznie nie płynie. Uważaj na słowo „nasycenie”: w MOS-ie to zakres, w którym tranzystor **wzmacnia** (prąd prawie nie zależy od U_DS), a nie klucz włączony!',
    blocks: [
      { h: 'Budowa i rodzaje' },
      { symbols: ['nmos', 'pmos', 'nmosd'] },
      {
        list: [
          'Końcówki: **G – bramka, D – dren, S – źródło** (i podłoże B, zwykle zwarte ze źródłem).',
          'Bramka jest odizolowana warstwą SiO₂ → $I_G \\approx 0$ (pA), ogromna rezystancja wejściowa (> 10¹² Ω).',
          '**Wzbogacany** (normalnie wyłączony): kanał powstaje dopiero dla $U_{GS} > U_{TH}$ (dla kanału n $U_{TH} > 0$).',
          '**Zubażany** (normalnie włączony): kanał istnieje już przy $U_{GS} = 0$; zamyka go napięcie ujemne.',
          'Kanał **n** – nośniki to elektrony (szybszy, częściej spotykany); kanał **p** – dziury, napięcia i prądy z przeciwnym znakiem.',
        ],
      },
      { h: 'Charakterystyki' },
      { p: '**Przejściowa** (przenoszenia) $I_D = f(U_{GS})$ przy $U_{DS} = \\mathrm{const}$ – parabola zaczynająca się od napięcia progowego U_TH:' },
      { plot: 'mos-transfer' },
      { p: '**Wyjściowa** $I_D = f(U_{DS})$ przy $U_{GS} = \\mathrm{const}$ – rodzina krzywych. Linia przerywana $U_{DS} = U_{GS} - U_{TH}$ oddziela zakres liniowy (triodowy) od nasycenia:' },
      { plot: 'mos-out' },
      { h: 'Stany (zakresy) pracy – MOS z kanałem n, wzbogacany' },
      {
        table: {
          head: ['Zakres', 'Warunek', 'Prąd drenu', 'Zastosowanie'],
          rows: [
            ['**odcięcia**', '$U_{GS} < U_{TH}$', '$I_D = 0$', 'klucz otwarty (OFF)'],
            ['**liniowy (triodowy, nienasycenia)**', '$U_{GS} > U_{TH}$, $U_{DS} < U_{GS} - U_{TH}$', '$I_D = 2K\\left[(U_{GS}-U_{TH})U_{DS} - \\tfrac12 U_{DS}^2\\right]$', 'klucz zamknięty, rezystor sterowany napięciem'],
            ['**nasycenia (pentodowy, aktywny)**', '$U_{GS} > U_{TH}$, $U_{DS} \\ge U_{GS} - U_{TH}$', '$I_D = K(U_{GS}-U_{TH})^2$', 'wzmacniacz, źródło prądowe'],
          ],
        },
      },
      { eq: r`R_{DS} \approx \frac{1}{2K\,(U_{GS} - U_{TH})} \quad \text{(zakres liniowy, małe } U_{DS}\text{)}`, note: 'Im większe U_GS, tym mniejsza rezystancja kanału – w katalogach to R_DS(on), np. 0,05 Ω dla tranzystorów mocy.' },
      { trap: 'Notacja: na wykładzie $I_D = K(U_{GS}-U_{TH})^2$. W niektórych instrukcjach pisze się $I_D = \\frac{K}{2}(U_{GS}-U_{TH})^2$ albo $\\frac{\\beta}{2}(\\dots)^2$ – sprawdź, który wzór podaje prowadzący, i licz konsekwentnie.' },
      { h: 'Schemat do wyznaczania charakterystyk (WS – wspólne źródło)' },
      { schem: { type: 'lab-tr', p: { mos: true } } },
      {
        list: [
          'W obwodzie bramki **nie ma amperomierza** – prąd bramki jest praktycznie zerowy. Mierzymy tylko U_GS. Rezystor R_G chroni bramkę.',
          '**Przejściowa**: ustaw stałe U_DS (np. 5 V, żeby tranzystor był w nasyceniu), zwiększaj U_GS od 0, notuj I_D. Napięcie progowe U_TH odczytujemy, gdy prąd zaczyna płynąć (np. I_D = 0,25 mA wg katalogu) albo z prostej $\\sqrt{I_D} = f(U_{GS})$, która przecina oś w U_TH.',
          '**Wyjściowa**: ustaw kilka wartości U_GS i dla każdej zmieniaj U_DS od 0, notując I_D.',
        ],
      },
      { trap: '**Ładunki elektrostatyczne (ESD)** niszczą cienką warstwę tlenku bramki. Nie dotykaj wyprowadzeń, nie zostawiaj bramki „wiszącej” (zawsze przez rezystor do masy/źródła), przy montażu – opaska uziemiająca.' },
      { h: 'Parametry' },
      {
        list: [
          '**U_TH** (U_GS(th)) – napięcie progowe, typowo 1–4 V.',
          r`**Transkonduktancja** $g_m = \dfrac{\Delta I_D}{\Delta U_{GS}} = 2K(U_{GS} - U_{TH}) = 2\sqrt{K I_D}$ – „wzmocnienie” tranzystora.`,
          '**R_DS(on)** – rezystancja włączonego klucza; **λ** – modulacja długości kanału (lekkie nachylenie „półek”, $r_{ds} = 1/\\lambda I_D$).',
          'Wartości graniczne: U_DS max, I_D max, U_GS max (zwykle ±20 V), P_max; pojemności wejściowe (C_iss) – ważne przy szybkim przełączaniu.',
        ],
      },
      {
        ex: {
          title: 'Wyznaczanie U_TH i K z dwóch pomiarów w nasyceniu',
          lines: [
            { s: 'Pomiar: $U_{GS1} = 3$ V → $I_{D1} = 0{,}5$ mA, $U_{GS2} = 5$ V → $I_{D2} = 4{,}5$ mA. Dzielimy równania stronami:' },
            { eq: r`\sqrt{\frac{I_{D2}}{I_{D1}}} = \frac{U_{GS2} - U_{TH}}{U_{GS1} - U_{TH}} \;\Rightarrow\; 3 = \frac{5 - U_{TH}}{3 - U_{TH}} \;\Rightarrow\; U_{TH} = 2\ \mathrm{V}` },
            { eq: r`K = \frac{I_{D1}}{(U_{GS1} - U_{TH})^2} = \frac{0{,}5\ \mathrm{mA}}{1\ \mathrm{V^2}} = 0{,}5\ \mathrm{mA/V^2}` },
          ],
        },
      },
      { h: 'Zastosowania' },
      {
        list: [
          '**Klucze mocy** – przetwornice impulsowe, sterowanie silnikami (PWM), LED, grzałkami; zabezpieczenie przed odwrotną polaryzacją.',
          '**Układy cyfrowe CMOS** – inwerter z pary nMOS + pMOS, bramki, mikroprocesory; **pamięci** (Flash, DRAM).',
          '**Wzmacniacze** o bardzo dużej rezystancji wejściowej, stopnie wejściowe wzmacniaczy operacyjnych.',
          '**Źródła prądowe**, **rezystory sterowane napięciem**, **klucze analogowe** (multipleksery, układy próbkująco-pamiętające).',
        ],
      },
      { h: 'BJT a MOS – porównanie' },
      {
        table: {
          head: ['Cecha', 'Bipolarny (BJT)', 'MOS'],
          rows: [
            ['sterowanie', 'prądem bazy', 'napięciem bramki'],
            ['rezystancja wejściowa', 'mała (kΩ)', 'ogromna (> 10¹² Ω)'],
            ['zależność wyjściowa', 'I_C = βI_B (liniowa)', 'I_D = K(U_GS − U_TH)² (kwadratowa)'],
            ['„nasycenie” oznacza', 'klucz włączony, U_CE ≈ 0', 'zakres wzmacniania, I_D ≈ const'],
            ['klucz włączony', 'U_CE sat ≈ 0,2 V', 'rezystancja R_DS(on)'],
            ['wrażliwość', 'temperatura', 'ładunki elektrostatyczne (ESD)'],
          ],
        },
      },
    ],
  },
  {
    id: 'lab-diff',
    title: 'Wzmacniacz różnicowy',
    short: 'Wzm. różnicowy',
    gnome: 'Wzmacniacz różnicowy to „waga” z dwóch identycznych tranzystorów. Jeśli oba wejścia drgną **tak samo** (np. zakłócenie z sieci) – nic się nie dzieje. Jeśli **różnie** – wyjście reaguje mocno. To serce każdego wzmacniacza operacyjnego.',
    blocks: [
      { h: 'Idea: sygnał różnicowy i sumacyjny (wspólny)' },
      { eq: r`U_d = U_1 - U_2 \qquad\qquad U_s = \frac{U_1 + U_2}{2}`, note: 'U_d – napięcie różnicowe (użyteczne), U_s – napięcie sumacyjne, wspólne (common mode, zwykle zakłócenie).' },
      { eq: r`U_{wy} = K_r\,U_d + K_s\,U_s`, note: 'Dobry wzmacniacz: K_r (różnicowe) bardzo duże, K_s (sumacyjne) bliskie zeru.' },
      { h: 'Budowa na tranzystorach bipolarnych' },
      { schem: { type: 'diff-amp', p: {} } },
      {
        list: [
          'Dwa **jednakowe tranzystory** T_1 i T_2 (najlepiej w jednej strukturze scalonej – ta sama temperatura i parametry).',
          'Dwa **jednakowe rezystory kolektorowe** R_C – na nich powstają napięcia wyjściowe U_C1 i U_C2.',
          '**Połączone emitery** zasilane wspólnym **źródłem prądowym I_EE** (w prostszej wersji – dużym rezystorem R_E do −U_EE).',
          'Zwykle **zasilanie symetryczne** ±U, żeby wejścia mogły pracować przy potencjale 0 V.',
          'Wyjście **symetryczne** (różnicowe) – między kolektorami: U_wy = U_C2 − U_C1; wyjście **niesymetryczne** – z jednego kolektora względem masy.',
        ],
      },
      { h: 'Spoczynek (oba wejścia równe)' },
      { eq: r`I_{C1} = I_{C2} = \frac{I_{EE}}{2}, \qquad U_{C1} = U_{C2} = U_{CC} - R_C\frac{I_{EE}}{2}, \qquad U_{wy\,sym} = 0` },
      { h: 'Zachowanie sygnałów' },
      {
        list: [
          r`**Sygnał różnicowy**: gdy $U_1$ rośnie, a $U_2$ maleje, prąd $I_{C1}$ rośnie, a $I_{C2}$ maleje **o tyle samo** – suma zawsze równa $I_{EE}$. Potencjał emiterów się nie zmienia (dla sygnału różnicowego to „masa”).`,
          r`Napięcia **U_C1 i U_C2 zmieniają się w przeciwfazie**: $U_{C1}$ spada (wyjście odwracające względem $U_1$), $U_{C2}$ rośnie (wyjście nieodwracające względem $U_1$). Na wyjściu symetrycznym amplituda jest **dwa razy większa** niż na jednym kolektorze.`,
          r`**Sygnał wspólny**: gdy oba wejścia rosną jednakowo, źródło prądowe nie pozwala zmienić sumy prądów, a symetria – ich podziału. Prądy prawie się nie zmieniają → **wyjście prawie nie reaguje** (tłumienie sygnału wspólnego).`,
          r`**Duży sygnał**: dla $|U_d| \gtrsim 4U_T \approx 100$ mV cały prąd $I_{EE}$ płynie przez jeden tranzystor, drugi jest odcięty – wyjście się ogranicza. Liniowo pracuje tylko dla $|U_d|$ rzędu kilkudziesięciu mV (szerzej, gdy w emiterach są rezystory).`,
        ],
      },
      { plot: 'diff-transfer' },
      { h: 'Podstawowe parametry i wzory' },
      {
        table: {
          head: ['Wielkość', 'Wzór', 'Uwagi'],
          rows: [
            ['transkonduktancja', '$g_m = \\dfrac{I_C}{U_T} = \\dfrac{I_{EE}}{2U_T}$', 'U_T ≈ 26 mV'],
            ['wzmocnienie różnicowe, wyjście symetryczne', '$K_r = g_m R_C$', 'między kolektorami'],
            ['wzmocnienie różnicowe, wyjście niesymetryczne', '$K_r = \\dfrac{g_m R_C}{2}$', 'z jednego kolektora'],
            ['wzmocnienie sumacyjne (wspólne), wyj. niesym.', '$K_s \\approx \\dfrac{R_C}{2R_E}$', 'R_E – rezystancja źródła prądowego; wyj. sym.: idealnie 0'],
            ['współczynnik tłumienia sygnału wspólnego', '$\\mathrm{CMRR} = \\left|\\dfrac{K_r}{K_s}\\right| \\approx g_m R_E$', 'im większy, tym lepiej'],
            ['CMRR w decybelach', '$\\mathrm{CMRR_{dB}} = 20\\log\\left|\\dfrac{K_r}{K_s}\\right|$', 'typowo 60–120 dB'],
            ['rezystancja wejściowa różnicowa', '$R_{we\\,r} = 2r_\\pi = \\dfrac{2\\beta}{g_m}$', ''],
          ],
        },
      },
      { p: 'Dlatego emitery zasila się **źródłem prądowym**: ma ono bardzo dużą rezystancję wewnętrzną R_E, więc K_s jest bardzo małe, a CMRR bardzo duży. Inne parametry: **napięcie niezrównoważenia (offset)** – różnica napięć wejściowych potrzebna, by U_wy = 0 (wynika z niedopasowania tranzystorów), **prąd polaryzacji wejść**, **dryft temperaturowy**.' },
      {
        ex: {
          title: `Przykład: $I_{EE} = 1$ mA, $R_C = 10$ kΩ, $R_E = 50$ kΩ, $U_{CC} = 12$ V`,
          schem: { type: 'diff-amp', p: { ee: 'I_EE = 1 mA' } },
          lines: [
            { eq: r`I_C = 0{,}5\ \mathrm{mA}, \quad U_C = 12 - 10\ \mathrm{k\Omega}\cdot 0{,}5\ \mathrm{mA} = ${t(DA.Uc)}\ \mathrm{V}` },
            { eq: r`g_m = \frac{0{,}5\ \mathrm{mA}}{26\ \mathrm{mV}} = ${t(DA.gm * 1000)}\ \mathrm{mS}, \quad K_{r\,sym} = g_m R_C = ${t(DA.Krs)}, \quad K_{r\,niesym} = ${t(DA.Krn)}` },
            { eq: r`K_s = \frac{R_C}{2R_E} = ${t(DA.Ks)}, \quad \mathrm{CMRR} = \frac{${t(DA.Krn)}}{${t(DA.Ks)}} = ${t(DA.cmrr)} \;\rightarrow\; ${t(DA.cmrrDb)}\ \mathrm{dB}` },
          ],
        },
      },
      { h: 'Zastosowania' },
      {
        list: [
          '**Stopień wejściowy wzmacniaczy operacyjnych** i komparatorów – stąd wejścia (+) i (−).',
          '**Wzmacniacze pomiarowe** – sygnały z mostków, termopar, czujników, EKG – gdy użyteczna jest mała różnica na tle dużego zakłócenia wspólnego.',
          '**Wzmacniacze prądu stałego** – symetria kompensuje dryft temperaturowy (zmiany U_BE w obu tranzystorach się znoszą).',
          '**Transmisja różnicowa** (RS-485, LVDS, USB), układy **ECL**, mieszacze i układy mnożące (komórka Gilberta), wzmacniacze w.cz. z regulacją wzmocnienia.',
        ],
      },
    ],
  },
  {
    id: 'lab-oa',
    title: 'Wzmacniacz operacyjny – konfiguracje i wzory',
    short: 'Wzm. operacyjny',
    gnome: 'Ze wzmacniaczem operacyjnym w układzie z ujemnym sprzężeniem zwrotnym liczy się bardzo łatwo – wystarczą **dwie złote zasady**. Na kolokwium trzeba umieć narysować każdy układ i podać wzór na wzmocnienie.',
    blocks: [
      { h: 'Symbol i zasada działania' },
      { opamp: 'symbol' },
      { eq: r`U_{wy} = A\,(U_+ - U_-) = A\,U_d`, note: 'A – wzmocnienie z otwartą pętlą (bez sprzężenia), 10⁵–10⁶. Wyjście nie przekroczy napięć zasilania (nasycenie).' },
      { h: 'Parametry: idealny i rzeczywisty' },
      {
        table: {
          head: ['Parametr', 'Idealny', 'Rzeczywisty (μA741 / TL081)'],
          rows: [
            ['wzmocnienie z otwartą pętlą A_u0', '∞', '≈ 2·10⁵ (106 dB)'],
            ['rezystancja wejściowa R_we', '∞', '2 MΩ / 10¹² Ω (wejście JFET)'],
            ['rezystancja wyjściowa R_wy', '0', '≈ 75 Ω'],
            ['pole wzmocnienia (GBW)', '∞', '1 MHz / 3 MHz'],
            ['szybkość narastania SR', '∞', '0,5 V/μs / 13 V/μs'],
            ['CMRR', '∞', '90 dB / 86 dB'],
            ['napięcie niezrównoważenia U_os', '0', '1–5 mV'],
            ['prąd polaryzacji wejść I_B', '0', '80 nA / 30 pA'],
            ['zakres napięcia wyjściowego', '±U_zas', '≈ ±(U_zas − 1…2 V); „rail-to-rail” – prawie do zasilań'],
          ],
        },
      },
      { p: 'Inne: **PSRR** – tłumienie zmian napięcia zasilania, **prąd wyjściowy** (zwykle ograniczony do ~20 mA), **szumy**.' },
      { h: 'Dwie złote zasady (ujemne sprzężenie zwrotne)' },
      {
        list: [
          r`**1. Zwarcie wirtualne**: $U_+ = U_-$. Przy ogromnym A wystarczy mikroskopijne $U_d$, więc wzmacniacz tak ustawia wyjście, by napięcia wejść były równe. Gdy (+) jest na masie, (−) to **masa pozorna**.`,
          r`**2. Do wejść nie wpływa prąd**: $I_+ = I_- = 0$ (ogromna R_we). Cały prąd z rezystora wejściowego płynie przez element sprzężenia zwrotnego.`,
        ],
      },
      { h: 'Konfiguracje' },
      { p: '**Wzmacniacz odwracający** – sygnał na wejście (−) przez R_1, sprzężenie R_2, wejście (+) na masie:' },
      { schem: { type: 'oa', p: { k: 'inv' } } },
      { eq: r`K_u = \frac{U_{wy}}{U_{we}} = -\frac{R_2}{R_1}, \qquad R_{we} = R_1`, note: 'Wyprowadzenie: U_− = 0 (masa pozorna) → I = U_we/R_1 płynie przez R_2 → U_wy = −I·R_2. Minus = odwrócenie fazy o 180°.' },
      { p: '**Wzmacniacz nieodwracający** – sygnał na wejście (+), dzielnik R_2/R_1 z wyjścia na (−):' },
      { schem: { type: 'oa', p: { k: 'noninv' } } },
      { eq: r`K_u = 1 + \frac{R_2}{R_1}, \qquad R_{we} \approx \infty`, note: 'Wzmocnienie zawsze ≥ 1, faza zgodna. $U_- = U_{we}$, więc U_we = U_wy · R_1/(R_1 + R_2).' },
      { p: '**Wtórnik napięciowy (bufor)** – wyjście zwarte z (−):' },
      { schem: { type: 'oa', p: { k: 'follower' } } },
      { eq: r`K_u = 1, \qquad R_{we} \approx \infty,\ R_{wy} \approx 0`, note: 'Nie wzmacnia napięcia, ale oddziela źródło o dużej rezystancji od obciążenia (dopasowanie impedancji).' },
      { p: '**Sumator (odwracający)** – kilka wejść do masy pozornej:' },
      { schem: { type: 'oa', p: { k: 'sum' } } },
      { eq: r`U_{wy} = -R_f\left(\frac{U_1}{R_1} + \frac{U_2}{R_2} + \dots\right) \;\xrightarrow{R_1 = R_2 = R_f}\; U_{wy} = -(U_1 + U_2 + \dots)` },
      { p: '**Wzmacniacz odejmujący (różnicowy)**:' },
      { schem: { type: 'oa', p: { k: 'diff' } } },
      { eq: r`U_{wy} = \frac{R_2}{R_1}\,(U_2 - U_1) \qquad \text{dla } R_3 = R_1,\ R_4 = R_2`, note: 'Wzmacnia różnicę, tłumi składową wspólną – podstawa wzmacniacza pomiarowego (instrumentalnego, z trzech WO).' },
      { p: '**Integrator (układ całkujący)** – w sprzężeniu kondensator C:' },
      { schem: { type: 'oa', p: { k: 'int' } } },
      { eq: r`U_{wy}(t) = -\frac{1}{RC}\int U_{we}\,dt \;\xrightarrow{U_{we} = \mathrm{const}}\; U_{wy}(t) = -\frac{U_{we}}{RC}\,t`, note: 'Prostokąt na wejściu → trójkąt na wyjściu. W praktyce równolegle do C daje się duży rezystor (ogranicza dryft od U_os).' },
      { p: '**Układ różniczkujący** – na wejściu kondensator, w sprzężeniu R:' },
      { schem: { type: 'oa', p: { k: 'der' } } },
      { eq: r`U_{wy}(t) = -RC\,\frac{dU_{we}}{dt}`, note: 'Trójkąt na wejściu → prostokąt na wyjściu. Wzmacnia szumy w.cz., dlatego dodaje się mały rezystor szeregowo z C.' },
      {
        table: {
          head: ['Układ', 'Wzmocnienie / wyjście', 'Zastosowanie'],
          rows: [
            ['odwracający', '$-R_2/R_1$', 'wzmacnianie z odwróceniem fazy, przetwornik I/U ($U_{wy} = -R\\,I$)'],
            ['nieodwracający', '$1 + R_2/R_1$', 'wzmacnianie sygnałów z czujników, duża R_we'],
            ['wtórnik', '1', 'bufor, separacja stopni'],
            ['sumator', '$-R_f\\sum U_i/R_i$', 'mikser audio, przetworniki C/A'],
            ['odejmujący', '$\\frac{R_2}{R_1}(U_2 - U_1)$', 'pomiar różnicy, mostki, wzmacniacz pomiarowy'],
            ['integrator', '$-\\frac{1}{RC}\\int U_{we}dt$', 'generatory trójkąta, filtry, przetworniki A/C'],
            ['różniczkujący', '$-RC\\,dU_{we}/dt$', 'wykrywanie zboczy, regulatory PID'],
            ['komparator (bez sprzężenia)', '$\\pm U_{sat}$', 'porównanie napięć; z dodatnim sprzężeniem – przerzutnik Schmitta (histereza)'],
          ],
        },
      },
      { p: 'Inne zastosowania: **filtry aktywne**, **generatory** (np. z mostkiem Wiena), **prostowniki precyzyjne** (bez progu 0,7 V), wzmacniacze logarytmiczne, źródła prądowe.' },
      { h: 'Pasmo i szybkość narastania' },
      { plot: 'oa-gbw' },
      { eq: r`f_g \approx \frac{GBW}{K}, \qquad f_{max} = \frac{SR}{2\pi\,U_m}`, note: 'GBW – pole wzmocnienia (iloczyn wzmocnienia i pasma). Większe wzmocnienie = węższe pasmo. SR ogranicza amplitudę U_m dużych sygnałów sinusoidalnych o częstotliwości f.' },
      { h: 'Pomiar na laboratorium' },
      {
        list: [
          'Generator na wejście, oscyloskop: CH1 – wejście, CH2 – wyjście. $K_u = U_{wy\\,pp}/U_{we\\,pp}$, faza – z porównania przebiegów (odwracający: przeciwfaza).',
          'Zwiększając amplitudę, aż wyjście zacznie się „obcinać”, wyznaczamy **zakres liniowy** (nasycenie przy ±U_zas).',
          'Zmieniając częstotliwość, wyznaczamy **charakterystykę częstotliwościową** i pasmo (spadek o 3 dB). Prostokąt na wejściu → nachylenie zboczy wyjścia to **SR**.',
        ],
      },
    ],
  },
  {
    id: 'lab-stab',
    title: 'Stabilizator napięcia (ciągły)',
    short: 'Stabilizator',
    gnome: 'Stabilizator trzyma stałe napięcie wyjściowe, choć napięcie wejściowe faluje, a obciążenie się zmienia. W stabilizatorze **ciągłym (liniowym)** nadmiar napięcia „spala się” na elemencie regulacyjnym – stąd ciepło i radiator.',
    blocks: [
      { h: 'Miejsce w zasilaczu' },
      {
        flow: [
          ['Transformator', 'obniża napięcie sieci 230 V'],
          ['Prostownik', 'diody (mostek Graetza) – prąd jednokierunkowy'],
          ['Filtr', 'kondensator wygładza tętnienia'],
          ['Stabilizator', 'utrzymuje stałe U_wy niezależnie od wahań U_we, obciążenia i temperatury'],
        ],
      },
      { p: '**Ciągły (liniowy)** – element regulacyjny (tranzystor) pracuje w zakresie aktywnym jak regulowany rezystor; prosty, cichy, bez zakłóceń, ale mała sprawność. **Impulsowy** – tranzystor przełącza (klucz), duża sprawność, ale zakłócenia. Na kolokwium – ciągły.' },
      { plot: 'stab-char' },
      { p: 'Stabilizator działa dopiero, gdy U_we przekracza U_wy o **napięcie zapasu** (dropout). Poniżej tego napięcia wyjście „idzie” za wejściem.' },
      { h: 'Podstawowe parametry i wzory' },
      {
        table: {
          head: ['Parametr', 'Wzór', 'Lepszy, gdy…'],
          rows: [
            ['**współczynnik stabilizacji napięciowej**', '$S_U = \\dfrac{\\Delta U_{we}}{\\Delta U_{wy}}\\Big|_{I_{wy} = \\mathrm{const}}$', 'większy'],
            ['współczynnik stabilizacji (względny)', '$S_U\' = \\dfrac{\\Delta U_{we}/U_{we}}{\\Delta U_{wy}/U_{wy}}$', 'większy'],
            ['niestabilność napięciowa (line regulation)', '$\\dfrac{\\Delta U_{wy}}{\\Delta U_{we}}$ (lub w %/V)', 'mniejsza'],
            ['**rezystancja wyjściowa** (stabilizacja obciążeniowa)', '$R_{wy} = \\left|\\dfrac{\\Delta U_{wy}}{\\Delta I_{wy}}\\right|_{U_{we} = \\mathrm{const}}$', 'mniejsza'],
            ['współczynnik temperaturowy', '$\\alpha_T = \\dfrac{\\Delta U_{wy}}{\\Delta T}$ (mV/K lub %/K)', 'mniejszy'],
            ['tłumienie tętnień', '$20\\log\\dfrac{U_{t\\,we}}{U_{t\\,wy}}$ dB', 'większe'],
            ['napięcie zapasu (dropout)', '$U_{we\\,min} - U_{wy}$', 'mniejsze (78xx ≈ 2 V, LDO 0,1–0,5 V)'],
            ['moc strat', '$P_{str} = (U_{we} - U_{wy})\\,I_{wy}$', 'mniejsza'],
            ['sprawność', '$\\eta = \\dfrac{P_{wy}}{P_{we}} \\approx \\dfrac{U_{wy}}{U_{we}}$', 'większa'],
          ],
        },
      },
      { trap: 'Nazewnictwo bywa różne: część instrukcji nazywa „współczynnikiem stabilizacji” odwrotność, $\\Delta U_{wy}/\\Delta U_{we}$ (wtedy lepszy jest mniejszy). Zawsze zapisz wzór, którego używasz.' },
      { h: '1. Stabilizator parametryczny z diodą Zenera' },
      { schem: { type: 'zener', p: { E: 'U_we', R: 'R', RL: 'R_L' } } },
      { eq: r`U_{wy} = U_Z, \qquad I = \frac{U_{we} - U_Z}{R} = I_Z + I_L` },
      { eq: r`R = \frac{U_{we\,min} - U_Z}{I_{Z\,min} + I_{L\,max}}, \qquad I_{Z\,max} = \frac{U_{we\,max} - U_Z}{R}\ (\text{bez obciążenia}), \qquad P_Z = U_Z\, I_{Z\,max}`, note: 'Dobór R: nawet przy najniższym U_we i największym obciążeniu przez Zenera musi płynąć co najmniej I_Z min.' },
      { eq: r`S_U \approx \frac{R + r_z}{r_z} \approx \frac{R}{r_z}, \qquad R_{wy} \approx r_z \parallel R \approx r_z`, note: 'r_z – rezystancja dynamiczna diody Zenera (kilka–kilkadziesiąt Ω). Prosty, ale tylko dla małych prądów i słabo stabilizuje.' },
      { h: '2. Stabilizator z tranzystorem (wtórnik emiterowy)' },
      { schem: { type: 'stab-series', p: {} } },
      { eq: r`U_{wy} = U_Z - U_{BE} \approx U_Z - 0{,}7\ \mathrm{V}, \qquad I_B = \frac{I_{wy}}{\beta + 1}`, note: 'Tranzystor przejmuje prąd obciążenia – przez diodę płynie β razy mniejszy prąd, a rezystancja wyjściowa jest β razy mniejsza.' },
      { h: '3. Stabilizator kompensacyjny (ze sprzężeniem zwrotnym)' },
      { schem: { type: 'stab-fb', p: {} } },
      {
        list: [
          '**Źródło napięcia odniesienia** U_ref (dioda Zenera z R_Z),',
          '**dzielnik** R_1/R_2 – próbkuje napięcie wyjściowe,',
          '**wzmacniacz błędu** – porównuje próbkę z U_ref,',
          '**element regulacyjny** – tranzystor szeregowy (często Darlington) + zwykle **ogranicznik prądu** (zabezpieczenie zwarciowe).',
        ],
      },
      { eq: r`U_{wy} = U_{ref}\left(1 + \frac{R_1}{R_2}\right)`, note: 'Działanie: U_wy spada → próbka z dzielnika spada poniżej U_ref → wzmacniacz błędu podnosi napięcie bazy → tranzystor mocniej przewodzi → U_wy wraca. Bardzo dobra stabilizacja, mała R_wy.' },
      { h: '4. Stabilizatory scalone' },
      { schem: { type: 'stab-ic', p: { k: '78' } } },
      { p: '**78xx** – stałe napięcie dodatnie, xx = napięcie (7805 → 5 V, 7812 → 12 V); **79xx** – ujemne. Trzy wyprowadzenia: IN, GND, OUT. Kondensatory C_we ≈ 0,33 μF i C_wy ≈ 0,1 μF blisko wyprowadzeń zapobiegają wzbudzeniu. U_we co najmniej o ~2 V wyższe niż U_wy.' },
      { schem: { type: 'stab-ic', p: { k: 'lm317' } } },
      { eq: r`U_{wy} = 1{,}25\ \mathrm{V}\left(1 + \frac{R_2}{R_1}\right)`, note: 'LM317 – regulowany (1,25–37 V). Utrzymuje 1,25 V między OUT i ADJ; R_1 typowo 240 Ω. LDO – stabilizatory o małym napięciu zapasu.' },
      { h: 'Pomiar na laboratorium' },
      {
        list: [
          'Wejście z zasilacza regulowanego, na wyjściu obciążenie – opornik dekadowy/reostat z amperomierzem szeregowo; woltomierze na wejściu i na wyjściu.',
          r`**Charakterystyka $U_{wy} = f(U_{we})$** przy stałym prądzie obciążenia → z części płaskiej liczymy $S_U = \Delta U_{we}/\Delta U_{wy}$, odczytujemy napięcie zapasu.`,
          r`**Charakterystyka $U_{wy} = f(I_{wy})$** przy stałym U_we → z nachylenia liczymy $R_{wy} = \Delta U_{wy}/\Delta I_{wy}$; widać też zadziałanie ogranicznika prądu.`,
        ],
      },
      { h: 'Zastosowania' },
      { p: 'Zasilacze laboratoryjne, zasilanie układów cyfrowych (5 V, 3,3 V) i analogowych (±15 V dla wzmacniaczy operacyjnych), źródła napięcia odniesienia (przetworniki A/C), zasilanie czujników – wszędzie tam, gdzie potrzebne jest „czyste”, niskoszumne napięcie.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// PYTANIA TESTOWE
// ---------------------------------------------------------------------------
export const QUIZ = [
  // dioda
  { topic: 'dioda', q: 'Jak włączamy mierniki przy pomiarze charakterystyki diody w kierunku PRZEWODZENIA?', opts: ['Amperomierz szeregowo, woltomierz bezpośrednio na diodzie (poprawnie mierzone napięcie)', 'Woltomierz szeregowo, amperomierz równolegle', 'Woltomierz przed amperomierzem (poprawnie mierzony prąd)', 'Wystarczy sam omomierz'], a: 0, why: 'Przewodząca dioda ma małą rezystancję – prąd woltomierza (MΩ) jest przy niej pomijalny, a spadek na amperomierzu nie byłby. Dlatego woltomierz bezpośrednio na diodzie.' },
  { topic: 'dioda', q: 'Dlaczego przy pomiarze w kierunku ZAPOROWYM woltomierz włączamy przed mikroamperomierzem?', opts: ['Bo prąd wsteczny jest bardzo mały i prąd woltomierza zafałszowałby pomiar', 'Bo dioda zaporowo ma małą rezystancję', 'Bo tak jest bezpieczniej dla zasilacza', 'Kolejność nie ma znaczenia'], a: 0, why: 'Prąd wsteczny to nA–μA, a woltomierz 10 MΩ przy 10 V pobiera 1 μA – byłby porównywalny. Stosujemy układ poprawnie mierzonego prądu.' },
  { topic: 'dioda', q: 'Po co w układzie pomiarowym diody jest rezystor szeregowy R?', opts: ['Ogranicza prąd, żeby nie przekroczyć I_F max', 'Zwiększa napięcie na diodzie', 'Mierzy prąd', 'Nie jest potrzebny'], a: 0, why: 'Za kolanem prąd rośnie wykładniczo – bez rezystora mała zmiana napięcia zasilacza dałaby ogromny prąd.' },
  { topic: 'dioda', q: 'Napięcie przewodzenia diody krzemowej to typowo:', opts: ['0,2–0,3 V', '0,6–0,7 V', '1,6–3,5 V', '5 V'], a: 1, why: 'Krzem 0,6–0,7 V; german i Schottky 0,2–0,4 V; LED 1,6–3,5 V (zależnie od koloru).' },
  { topic: 'dioda', q: 'Jak zmienia się napięcie przewodzenia diody krzemowej, gdy temperatura rośnie (przy stałym prądzie)?', opts: ['Rośnie o ok. 2 mV/K', 'Maleje o ok. 2 mV/K', 'Nie zmienia się', 'Maleje o 0,7 V/K'], a: 1, why: 'Współczynnik temperaturowy ok. −2 mV/K. Prąd wsteczny natomiast podwaja się co ok. 10 K.' },
  { topic: 'dioda', q: 'Rezystancja dynamiczna diody to:', opts: ['$U/I$ w danym punkcie', '$\\Delta U / \\Delta I$ – odwrotność nachylenia charakterystyki', 'zawsze 0,7 Ω', 'rezystancja w kierunku zaporowym'], a: 1, why: 'Dynamiczna (różniczkowa) $r_d = \\Delta U/\\Delta I \\approx nU_T/I$. Statyczna to U/I.' },
  { topic: 'dioda', q: 'Ile wynosi maksymalne napięcie na wyjściu mostka Graetza, jeśli amplituda napięcia wejściowego to U_m?', opts: ['$U_m$', '$U_m - 0{,}7$ V', '$U_m - 1{,}4$ V', '$2U_m$'], a: 2, why: 'W mostku prąd płynie zawsze przez dwie diody szeregowo: 2 · 0,7 V = 1,4 V.' },
  { topic: 'dioda', q: 'Ile diod w mostku Graetza przewodzi jednocześnie?', opts: ['jedna', 'dwie', 'trzy', 'wszystkie cztery'], a: 1, why: 'W każdej połówce przewodzi jedna para: jedna dioda doprowadza prąd do plusa wyjścia, druga odbiera go z minusa. Pozostałe dwie są spolaryzowane zaporowo.' },
  { topic: 'dioda', q: 'Co mostek Graetza robi z ujemną połówką sinusoidy?', opts: ['Wycina ją do zera', 'Odwraca ją, więc na wyjściu też jest dodatnia', 'Przepuszcza bez zmian', 'Podwaja jej amplitudę'], a: 1, why: 'Wycina ją prostownik jednopołówkowy. W mostku przewodzi wtedy druga para diod i prąd płynie przez odbiornik w tę samą stronę co poprzednio.' },
  { topic: 'dioda', q: 'Transformator daje U_sk = 12 V. Jakie jest maksymalne napięcie na wyjściu mostka Graetza z diodami krzemowymi (0,7 V)?', opts: ['10,6 V', '12 V', '15,6 V', '16,3 V'], a: 2, why: '$U_m = \\sqrt{2}\\cdot 12 = 16{,}97$ V, a po odjęciu dwóch diod $16{,}97 - 1{,}4 \\approx 15{,}6$ V. Wynik 10,6 V to brak √2, a 16,3 V to odjęcie tylko jednej diody.' },
  { topic: 'dioda', q: 'Jaką częstotliwość mają tętnienia na wyjściu mostka Graetza zasilanego z sieci 50 Hz?', opts: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'], a: 2, why: 'Na jeden okres sinusoidy przypadają dwie „górki”, więc 2 · 50 Hz = 100 Hz. W prostowniku jednopołówkowym jest jedna górka na okres, czyli 50 Hz.' },
  { topic: 'dioda', q: 'Który parametr katalogowy oznacza maksymalne napięcie wsteczne diody?', opts: ['U_F', 'I_F', 'U_RRM', 't_rr'], a: 2, why: 'U_RRM – maks. powtarzalne napięcie wsteczne. U_F – napięcie przewodzenia, t_rr – czas wyłączania.' },
  { topic: 'dioda', q: 'Do czego służy dioda włączona równolegle do cewki przekaźnika?', opts: ['Do prostowania', 'Do gaszenia przepięcia przy wyłączaniu cewki', 'Do stabilizacji napięcia', 'Do pomiaru prądu'], a: 1, why: 'Dioda gasząca (zwrotna) zamyka obwód dla prądu cewki po wyłączeniu i chroni tranzystor sterujący przed przepięciem.' },
  { topic: 'dioda', q: 'Jak można obejrzeć charakterystykę diody na oscyloskopie?', opts: ['W trybie X–Y: napięcie diody na X, napięcie z rezystora pomiarowego (∝ prąd) na Y', 'Tylko w trybie Y–t na jednym kanale', 'Nie da się', 'Mierząc częstotliwość'], a: 0, why: 'Oscyloskop mierzy napięcia, więc prąd zamieniamy na napięcie małym rezystorem szeregowym.' },
  // BJT
  { topic: 'BJT', q: 'Charakterystyka wyjściowa tranzystora bipolarnego w układzie WE to:', opts: ['$I_B = f(U_{BE})$ przy $U_{CE}$ = const', '$I_C = f(U_{CE})$ przy $I_B$ = const', '$I_C = f(I_B)$', '$U_{BE} = f(U_{CE})$'], a: 1, why: 'Wyjściowa: prąd kolektora w funkcji U_CE, rodzina krzywych dla kilku stałych I_B.' },
  { topic: 'BJT', q: 'Charakterystyka wejściowa BJT (WE) przypomina charakterystykę:', opts: ['rezystora', 'diody w kierunku przewodzenia', 'kondensatora', 'diody Zenera w przebiciu'], a: 1, why: 'Wejście to złącze baza–emiter, czyli dioda: I_B zaczyna płynąć ok. 0,6–0,7 V.' },
  { topic: 'BJT', q: 'Charakterystyka przejściowa I_C = f(I_B) jest w przybliżeniu:', opts: ['parabolą', 'prostą o nachyleniu β', 'wykładnicza', 'poziomą linią'], a: 1, why: 'W stanie aktywnym I_C = βI_B – zależność liniowa, nachylenie to wzmocnienie prądowe.' },
  { topic: 'BJT', q: 'Jakie mierniki są w obwodzie bazy przy pomiarze charakterystyk BJT?', opts: ['mikroamperomierz (I_B) i woltomierz (U_BE)', 'tylko omomierz', 'miliamperomierz i watomierz', 'żadne'], a: 0, why: 'Prąd bazy jest mały (μA), stąd mikroamperomierz. W obwodzie kolektora: miliamperomierz (I_C) i woltomierz (U_CE).' },
  { topic: 'BJT', q: 'W stanie NASYCENIA tranzystora bipolarnego:', opts: ['BE zaporowo, BC zaporowo', 'BE przewodzi, BC zaporowo', 'oba złącza przewodzą, U_CE ≈ 0,2 V', 'BE zaporowo, BC przewodzi'], a: 2, why: 'Nasycenie = oba złącza w kierunku przewodzenia; tranzystor to zamknięty klucz, I_C < βI_B.' },
  { topic: 'BJT', q: 'Który stan pracy BJT wykorzystuje się we wzmacniaczu?', opts: ['odcięcia', 'aktywny (normalny)', 'nasycenia', 'inwersyjny'], a: 1, why: 'Tylko w stanie aktywnym I_C = βI_B – mała zmiana I_B daje proporcjonalną, dużą zmianę I_C.' },
  { topic: 'BJT', q: 'Tranzystor jako klucz pracuje na przemian w stanach:', opts: ['aktywnym i inwersyjnym', 'odcięcia i nasycenia', 'aktywnym i nasycenia', 'tylko aktywnym'], a: 1, why: 'Odcięcie = klucz otwarty (I_C ≈ 0), nasycenie = klucz zamknięty (U_CE ≈ 0).' },
  { topic: 'BJT', q: 'Który układ pracy BJT ma wzmocnienie napięciowe ≈ 1, dużą R_we i małą R_wy?', opts: ['WE', 'WB', 'WC (wtórnik emiterowy)', 'żaden'], a: 2, why: 'Wspólny kolektor: napięcie na emiterze „idzie za” bazą (K_u ≈ 1), prąd wzmacnia β + 1 razy – bufor.' },
  { topic: 'BJT', q: 'Który układ pracy BJT odwraca fazę sygnału?', opts: ['WE', 'WB', 'WC', 'wszystkie'], a: 0, why: 'We wspólnym emiterze wzrost U_we zwiększa I_C, więc U_CE = U_CC − I_C R_C maleje – przesunięcie 180°.' },
  { topic: 'BJT', q: 'Hiperbola mocy maksymalnej na charakterystykach wyjściowych to krzywa:', opts: ['$U_{CE}\\cdot I_C = P_{max}$', '$I_C = \\beta I_B$', '$U_{BE} = 0{,}7$ V', '$I_C = U_{CC}/R_C$'], a: 0, why: 'Punkt pracy musi leżeć pod nią, bo moc wydzielana w tranzystorze to U_CE · I_C.' },
  { topic: 'BJT', q: 'Związek między prądami tranzystora:', opts: ['$I_C = I_E + I_B$', '$I_E = I_C + I_B$', '$I_B = I_C + I_E$', '$I_E = I_C - I_B$'], a: 1, why: 'Prąd emitera to suma prądu kolektora i bazy (prawo Kirchhoffa dla tranzystora).' },
  // MOS
  { topic: 'MOS', q: 'Dlaczego w obwodzie bramki przy pomiarze charakterystyk MOS nie stosuje się amperomierza?', opts: ['Bo prąd bramki jest praktycznie zerowy (izolowana bramka)', 'Bo prąd bramki jest za duży', 'Bo amperomierz uszkodziłby zasilacz', 'Stosuje się zawsze dwa amperomierze'], a: 0, why: 'Bramka jest odizolowana tlenkiem – płyną pA. Mierzymy tylko napięcie U_GS.' },
  { topic: 'MOS', q: 'Charakterystyka przejściowa MOSFET-a to:', opts: ['$I_D = f(U_{DS})$ przy $U_{GS}$ = const', '$I_D = f(U_{GS})$ przy $U_{DS}$ = const', '$I_G = f(U_{GS})$', '$U_{DS} = f(I_G)$'], a: 1, why: 'Przejściowa (przenoszenia) wiąże wejście (U_GS) z wyjściem (I_D). Dla wzbogacanego zaczyna się od U_TH i jest parabolą.' },
  { topic: 'MOS', q: 'MOS kanał n wzbogacany: $U_{GS} = 4$ V, $U_{TH} = 2$ V, $U_{DS} = 1$ V. Zakres pracy:', opts: ['odcięcie', 'liniowy (triodowy)', 'nasycenie', 'przebicie'], a: 1, why: '$U_{GS} > U_{TH}$, ale $U_{DS} = 1 < U_{GS} - U_{TH} = 2$ V → zakres liniowy (triodowy).' },
  { topic: 'MOS', q: 'MOS kanał n wzbogacany: $U_{GS} = 4$ V, $U_{TH} = 2$ V, $U_{DS} = 5$ V. Zakres pracy:', opts: ['odcięcie', 'liniowy (triodowy)', 'nasycenie (pentodowy)', 'inwersyjny'], a: 2, why: '$U_{DS} = 5 \\ge U_{GS} - U_{TH} = 2$ V → nasycenie, $I_D = K(U_{GS} - U_{TH})^2$.' },
  { topic: 'MOS', q: 'W którym zakresie MOSFET pracuje jako wzmacniacz?', opts: ['odcięcia', 'liniowym', 'nasycenia (pentodowym)', 'w żadnym'], a: 2, why: 'W nasyceniu I_D zależy prawie tylko od U_GS – tranzystor jest źródłem prądu sterowanym napięciem. Uwaga: odwrotnie niż w BJT!' },
  { topic: 'MOS', q: 'Włączony klucz MOS (głęboki zakres liniowy) zachowuje się jak:', opts: ['źródło prądowe', 'mały rezystor R_DS(on)', 'przerwa', 'dioda 0,7 V'], a: 1, why: 'Przy małym U_DS kanał to rezystor $R_{DS} = 1/[2K(U_{GS}-U_{TH})]$.' },
  { topic: 'MOS', q: 'Tranzystor MOS zubażany (normalnie włączony) przewodzi przy $U_{GS} = 0$?', opts: ['Tak – kanał istnieje bez napięcia bramki', 'Nie – trzeba przekroczyć U_TH > 0', 'Tylko kanał p', 'Tylko w temperaturze > 100 °C'], a: 0, why: 'Zubażany ma wbudowany kanał; zamyka go napięcie ujemne (dla kanału n). Wzbogacany potrzebuje U_GS > U_TH.' },
  { topic: 'MOS', q: 'Transkonduktancja MOSFET-a w nasyceniu wynosi:', opts: ['$g_m = I_D/U_T$', '$g_m = 2K(U_{GS} - U_{TH})$', '$g_m = \\beta/r_\\pi$', '$g_m = 1/R_{DS}$'], a: 1, why: '$g_m = dI_D/dU_{GS} = 2K(U_{GS}-U_{TH}) = 2\\sqrt{KI_D}$. Wzór $I_C/U_T$ jest dla BJT.' },
  { topic: 'MOS', q: 'Na co szczególnie uważać przy pracy z tranzystorami MOS w laboratorium?', opts: ['Na ładunki elektrostatyczne – mogą przebić tlenek bramki', 'Na zbyt mały prąd bramki', 'Na światło', 'Na pole magnetyczne Ziemi'], a: 0, why: 'Warstwa SiO₂ jest bardzo cienka; ESD łatwo ją przebija. Nie dotykać wyprowadzeń, bramka nigdy „w powietrzu”.' },
  { topic: 'MOS', q: 'Typowe zastosowanie MOSFET-ów w technice cyfrowej to:', opts: ['bramki CMOS (para nMOS + pMOS)', 'diody gaszące', 'transformatory', 'bezpieczniki'], a: 0, why: 'Inwerter CMOS: jeden tranzystor zawsze zatkany, więc w spoczynku prawie nie pobiera prądu.' },
  // wzmacniacz różnicowy
  { topic: 'wzm. różnicowy', q: 'Napięcie różnicowe i sumacyjne wzmacniacza różnicowego to:', opts: ['$U_d = U_1 - U_2$, $U_s = (U_1 + U_2)/2$', '$U_d = U_1 + U_2$, $U_s = U_1 - U_2$', '$U_d = U_1 U_2$, $U_s = U_1/U_2$', '$U_d = U_s$'], a: 0, why: 'Każdą parę napięć wejściowych da się rozłożyć na część różnicową (użyteczną) i wspólną (zwykle zakłócenie).' },
  { topic: 'wzm. różnicowy', q: 'Czym zasila się połączone emitery wzmacniacza różnicowego, by uzyskać duży CMRR?', opts: ['Źródłem prądowym (duża rezystancja wewnętrzna)', 'Zwarciem do masy', 'Kondensatorem', 'Diodą Zenera'], a: 0, why: '$K_s \\approx R_C/(2R_E)$ – im większa rezystancja źródła prądowego R_E, tym mniejsze K_s i większy CMRR.' },
  { topic: 'wzm. różnicowy', q: 'Gdy na oba wejścia podamy ten sam sygnał (wspólny), to w idealnym wzmacniaczu różnicowym:', opts: ['prądy kolektorów prawie się nie zmieniają, wyjście ≈ 0', 'wyjście się podwaja', 'jeden tranzystor się odcina', 'tranzystory wchodzą w nasycenie'], a: 0, why: 'Źródło prądowe trzyma stałą sumę prądów, a symetria – ich równy podział. Sygnał wspólny jest tłumiony.' },
  { topic: 'wzm. różnicowy', q: 'Napięcia na kolektorach T_1 i T_2 przy sygnale różnicowym zmieniają się:', opts: ['w fazie', 'w przeciwfazie', 'tylko na T_1', 'wcale'], a: 1, why: 'Prąd ubywa w jednej gałęzi i przybywa w drugiej – napięcia kolektorów zmieniają się w przeciwnych kierunkach.' },
  { topic: 'wzm. różnicowy', q: 'Wzmocnienie różnicowe dla wyjścia NIESYMETRYCZNEGO (z jednego kolektora) wynosi:', opts: ['$g_m R_C$', '$g_m R_C / 2$', '$R_C/(2R_E)$', '1'], a: 1, why: 'Na każde wejście „przypada” połowa U_d. Wyjście symetryczne (między kolektorami) daje dwa razy więcej: $g_m R_C$.' },
  { topic: 'wzm. różnicowy', q: 'CMRR to:', opts: ['stosunek wzmocnienia różnicowego do sumacyjnego', 'wzmocnienie sumacyjne', 'rezystancja wyjściowa', 'napięcie niezrównoważenia'], a: 0, why: '$\\mathrm{CMRR} = |K_r/K_s|$, w dB: $20\\log|K_r/K_s|$. Mówi, ile razy lepiej wzmacniana jest różnica niż sygnał wspólny.' },
  { topic: 'wzm. różnicowy', q: 'CMRR = 1000. Ile to decybeli?', opts: ['30 dB', '60 dB', '100 dB', '1000 dB'], a: 1, why: '$20\\log 1000 = 20\\cdot 3 = 60$ dB.' },
  { topic: 'wzm. różnicowy', q: 'Przy jakim napięciu różnicowym para różnicowa (bez rezystorów emiterowych) przestaje pracować liniowo?', opts: ['już od kilkudziesięciu mV, przy ~100 mV cały prąd płynie przez jeden tranzystor', 'dopiero przy 10 V', 'przy 0,7 V', 'nigdy'], a: 0, why: 'Prądy dzielą się jak $1/(1 + e^{-U_d/U_T})$ – zakres liniowy to ok. ±2U_T (±50 mV).' },
  { topic: 'wzm. różnicowy', q: 'Gdzie typowo stosuje się wzmacniacz różnicowy?', opts: ['jako stopień wejściowy wzmacniacza operacyjnego', 'jako prostownik', 'jako stabilizator Zenera', 'jako transformator'], a: 0, why: 'Stąd wejścia (+) i (−) wzmacniacza operacyjnego. Też: wzmacniacze pomiarowe, komparatory, ECL, transmisja różnicowa.' },
  { topic: 'wzm. różnicowy', q: 'Dlaczego oba tranzystory pary różnicowej powinny być identyczne (najlepiej w jednym układzie scalonym)?', opts: ['Dla symetrii – mały offset i kompensacja dryftu temperaturowego', 'Żeby było taniej', 'Żeby zwiększyć U_BE', 'Nie ma to znaczenia'], a: 0, why: 'Niedopasowanie daje napięcie niezrównoważenia, a ta sama temperatura sprawia, że zmiany U_BE się znoszą.' },
  // wzmacniacz operacyjny
  { topic: 'wzm. operacyjny', q: 'Wzmocnienie wzmacniacza odwracającego to:', opts: ['$1 + R_2/R_1$', '$-R_2/R_1$', '$R_1/R_2$', '1'], a: 1, why: 'Masa pozorna na wejściu (−): $I = U_{we}/R_1$, $U_{wy} = -IR_2$.' },
  { topic: 'wzm. operacyjny', q: 'Wzmocnienie wzmacniacza nieodwracającego to:', opts: ['$-R_2/R_1$', '$1 + R_2/R_1$', '$R_2/R_1$', '$-1$'], a: 1, why: 'Dzielnik z wyjścia na (−): $U_{we} = U_{wy}R_1/(R_1 + R_2)$ → $K = 1 + R_2/R_1$.' },
  { topic: 'wzm. operacyjny', q: 'Rezystancja wejściowa wzmacniacza odwracającego wynosi:', opts: ['∞', '$R_1$', '$R_2$', '0'], a: 1, why: 'Wejście (−) to masa pozorna, więc źródło „widzi” tylko R_1. Nieodwracający ma R_we ≈ ∞.' },
  { topic: 'wzm. operacyjny', q: 'Do czego służy wtórnik napięciowy (K = 1)?', opts: ['Do separacji (buforowania) – duża R_we, mała R_wy', 'Do wzmacniania napięcia', 'Do całkowania', 'Do prostowania'], a: 0, why: 'Nie obciąża źródła i może zasilić małe obciążenie – dopasowanie impedancji.' },
  { topic: 'wzm. operacyjny', q: 'Zasada „zwarcia wirtualnego” mówi, że przy ujemnym sprzężeniu zwrotnym:', opts: ['$U_+ = U_-$', '$U_{wy} = 0$', 'prąd wejść jest nieskończony', '$U_+ = -U_-$'], a: 0, why: 'Przy ogromnym A wystarczy mikroskopijne U_d – wyjście ustawia się tak, by napięcia wejść były równe.' },
  { topic: 'wzm. operacyjny', q: 'Jaki element jest w pętli sprzężenia zwrotnego integratora?', opts: ['rezystor', 'kondensator', 'dioda', 'cewka'], a: 1, why: 'Prąd $U_{we}/R$ ładuje C, więc $U_{wy} = -\\frac{1}{RC}\\int U_{we}dt$. Prostokąt → trójkąt.' },
  { topic: 'wzm. operacyjny', q: 'Wzór na napięcie wyjściowe sumatora odwracającego:', opts: ['$U_{wy} = -R_f(U_1/R_1 + U_2/R_2)$', '$U_{wy} = U_1 + U_2$', '$U_{wy} = R_f(U_1 - U_2)$', '$U_{wy} = (U_1 + U_2)/2$'], a: 0, why: 'Prądy z wejść sumują się w masie pozornej i płyną przez R_f.' },
  { topic: 'wzm. operacyjny', q: 'Pole wzmocnienia GBW = 1 MHz, wzmacniacz ma K = 100. Pasmo wynosi ok.:', opts: ['100 MHz', '1 MHz', '10 kHz', '100 Hz'], a: 2, why: '$f_g \\approx GBW/K = 1\\ \\mathrm{MHz}/100 = 10$ kHz.' },
  { topic: 'wzm. operacyjny', q: 'Parametr SR (slew rate) wzmacniacza operacyjnego to:', opts: ['maksymalna szybkość zmian napięcia wyjściowego [V/μs]', 'wzmocnienie w dB', 'rezystancja wyjściowa', 'prąd zasilania'], a: 0, why: 'Ogranicza dużą amplitudę przy wysokiej częstotliwości: $f_{max} = SR/(2\\pi U_m)$.' },
  { topic: 'wzm. operacyjny', q: 'Który parametr idealnego wzmacniacza operacyjnego jest równy ZERU?', opts: ['wzmocnienie A', 'rezystancja wejściowa', 'rezystancja wyjściowa', 'CMRR'], a: 2, why: 'Idealny: A, R_we, CMRR, pasmo → ∞; R_wy, U_os, prądy wejść → 0.' },
  { topic: 'wzm. operacyjny', q: 'Wzmacniacz operacyjny bez sprzężenia zwrotnego (z otwartą pętlą) pracuje jako:', opts: ['komparator – wyjście w nasyceniu ±U_sat', 'wtórnik', 'integrator', 'wzmacniacz o K = 1'], a: 0, why: 'A jest tak duże, że już ułamek mV różnicy nasyca wyjście. Z dodatnim sprzężeniem – przerzutnik Schmitta.' },
  // stabilizator
  { topic: 'stabilizator', q: 'Współczynnik stabilizacji napięciowej stabilizatora to:', opts: ['$S_U = \\Delta U_{we}/\\Delta U_{wy}$ przy stałym prądzie obciążenia', '$\\Delta U_{wy}/\\Delta I_{wy}$', '$P_{wy}/P_{we}$', '$U_{we} - U_{wy}$'], a: 0, why: 'Mówi, ile razy zmiana wejścia jest większa od zmiany wyjścia – im większy, tym lepiej.' },
  { topic: 'stabilizator', q: 'Rezystancja wyjściowa stabilizatora $R_{wy} = \\Delta U_{wy}/\\Delta I_{wy}$ powinna być:', opts: ['jak najmniejsza', 'jak największa', 'równa R_L', 'nieskończona'], a: 0, why: 'Mała R_wy = napięcie prawie nie spada przy wzroście obciążenia (dobra stabilizacja obciążeniowa).' },
  { topic: 'stabilizator', q: 'Moc tracona w stabilizatorze ciągłym to:', opts: ['$(U_{we} - U_{wy})\\,I_{wy}$', '$U_{wy} I_{wy}$', '$U_{we} I_{wy}$', '0'], a: 0, why: 'Nadmiar napięcia odkłada się na elemencie regulacyjnym, przez który płynie prąd obciążenia – stąd radiatory.' },
  { topic: 'stabilizator', q: 'Sprawność stabilizatora ciągłego (szeregowego) jest w przybliżeniu równa:', opts: ['$U_{wy}/U_{we}$', '$U_{we}/U_{wy}$', '100%', '$I_Z/I_L$'], a: 0, why: 'Prąd wejściowy ≈ wyjściowy, więc $\\eta = P_{wy}/P_{we} \\approx U_{wy}/U_{we}$. Np. 5 V z 12 V → ok. 42%.' },
  { topic: 'stabilizator', q: 'Jakie napięcie daje stabilizator 7812?', opts: ['+7,8 V', '+12 V', '−12 V', '78 V'], a: 1, why: '78xx – dodatnie, xx = napięcie. 79xx – ujemne.' },
  { topic: 'stabilizator', q: 'Wzór na napięcie wyjściowe LM317:', opts: ['$U_{wy} = 1{,}25\\ \\mathrm{V}(1 + R_2/R_1)$', '$U_{wy} = 5$ V', '$U_{wy} = U_{we} - 0{,}7$ V', '$U_{wy} = R_2/R_1$'], a: 0, why: 'LM317 utrzymuje 1,25 V na R_1 (między OUT i ADJ); ten prąd płynie też przez R_2.' },
  { topic: 'stabilizator', q: 'Jakie bloki ma stabilizator kompensacyjny?', opts: ['źródło napięcia odniesienia, dzielnik (próbkowanie), wzmacniacz błędu, element regulacyjny', 'tylko diodę Zenera i rezystor', 'transformator i prostownik', 'kondensator i cewkę'], a: 0, why: 'Pętla ujemnego sprzężenia zwrotnego porównuje próbkę U_wy z U_ref i steruje tranzystorem szeregowym.' },
  { topic: 'stabilizator', q: 'Napięcie wyjściowe stabilizatora z tranzystorem (wtórnik) i diodą Zenera U_Z wynosi:', opts: ['$U_Z$', '$U_Z - 0{,}7$ V', '$U_Z + 0{,}7$ V', '$U_{we}$'], a: 1, why: 'Emiter jest o U_BE ≈ 0,7 V niżej niż baza, a baza jest na potencjale U_Z.' },
  { topic: 'stabilizator', q: 'Co to jest napięcie zapasu (dropout)?', opts: ['minimalna różnica U_we − U_wy, przy której stabilizator jeszcze stabilizuje', 'napięcie tętnień', 'napięcie Zenera', 'spadek na bezpieczniku'], a: 0, why: '78xx potrzebuje ok. 2 V zapasu, stabilizatory LDO 0,1–0,5 V.' },
  { topic: 'stabilizator', q: 'Jak dobrać rezystor R stabilizatora z diodą Zenera?', opts: ['$R = (U_{we\\,min} - U_Z)/(I_{Z\\,min} + I_{L\\,max})$', '$R = U_Z/I_L$', '$R = U_{we}/I_Z$', 'dowolnie'], a: 0, why: 'W najgorszym przypadku (najniższe U_we, największe obciążenie) przez Zenera musi płynąć co najmniej I_Z min.' },
  ...LAB_EXTRA,
]

// ---------------------------------------------------------------------------
// PYTANIA OPISOWE (typowe na kolokwium laboratoryjnym) – odpowiedź w blokach teorii
// ---------------------------------------------------------------------------
export const OPEN = [
  {
    topic: 'Dioda', ch: 'lab-dioda',
    q: 'Narysuj układ do pomiaru charakterystyki diody w kierunku przewodzenia i zaporowym. Wyjaśnij, czym się różnią.',
    a: [
      { schem: { type: 'lab-diode', p: {} } },
      { schem: { type: 'lab-diode', p: { rev: true } } },
      { p: 'Przewodzenie: woltomierz bezpośrednio na diodzie (poprawnie mierzone napięcie) – dioda ma małą rezystancję, prąd woltomierza pomijalny. Zaporowo: mikroamperomierz bezpośrednio przy diodzie, woltomierz przed nim (poprawnie mierzony prąd) – prąd wsteczny jest tak mały, że prąd woltomierza by go zafałszował. W obu układach rezystor R ogranicza prąd.' },
    ],
  },
  {
    topic: 'Dioda', ch: 'lab-dioda',
    q: 'Narysuj i opisz charakterystykę prądowo-napięciową diody półprzewodnikowej.',
    a: [
      { plot: 'diode-iv' },
      { p: 'Kierunek przewodzenia: do ok. 0,5 V prąd znikomy, potem wykładniczy wzrost (krzem ≈ 0,7 V). Kierunek zaporowy: mały prąd wsteczny I_R (nA–μA). Po przekroczeniu napięcia przebicia – gwałtowny wzrost prądu (praca diody Zenera). Opis: $I = I_S[\\exp(U/nU_T) - 1]$.' },
    ],
  },
  {
    topic: 'Dioda', ch: 'lab-dioda',
    q: 'Wymień parametry diody i co najmniej 5 zastosowań diod.',
    a: [
      { p: '**Parametry:** napięcie przewodzenia U_F, maks. prąd przewodzenia I_F max, maks. napięcie wsteczne U_RRM, prąd wsteczny I_R, moc strat P_max, czas wyłączania t_rr, rezystancja dynamiczna r_d; dla Zenera – U_Z i r_z.' },
      { p: '**Zastosowania:** prostowniki (mostek Graetza), stabilizatory (Zener), ograniczniki i zabezpieczenia przed odwrotną polaryzacją, dioda gasząca przy cewce przekaźnika, detektory AM, LED i fotodiody, warikapy (strojenie), diody Schottky’ego w przetwornicach.' },
    ],
  },
  {
    topic: 'Dioda', ch: 'lab-dioda',
    q: 'Narysuj mostek Graetza i wyjaśnij jego działanie. Zaznacz drogę prądu w obu połówkach i narysuj przebieg napięcia wyjściowego.',
    a: [
      { schem: { type: 'graetz', p: { half: 1 } } },
      { schem: { type: 'graetz', p: { half: 2 } } },
      { p: 'Plus na A: prąd płynie A → D₁ → R → D₄ → B. Plus na B: B → D₂ → R → D₃ → A. Przez R prąd płynie zawsze w tę samą stronę, więc ujemna połówka zostaje odwrócona, a nie wycięta.' },
      { plot: 'graetz' },
      { eq: r`U_{wy\,max} = \sqrt{2}\,U_{sk} - 2\cdot 0{,}7\ \mathrm{V}` },
      { p: 'Odejmujemy dwa spadki, bo prąd przechodzi zawsze przez dwie diody. Tętnienia mają podwójną częstotliwość sieci (100 Hz), dlatego łatwiej je wygładzić kondensatorem.' },
    ],
  },
  {
    topic: 'Dioda', ch: 'lab-dioda',
    q: 'Opisz diodę Zenera: charakterystyka, czym różni się od zwykłej diody i jak się ją podłącza.',
    a: [
      { plot: 'zener-iv-lab' },
      { p: 'W kierunku przewodzenia działa jak zwykła dioda (ok. 0,7 V). W kierunku zaporowym najpierw nie przewodzi, a przy napięciu U_Z następuje przebicie. Prąd może się wtedy bardzo zmieniać, a napięcie pozostaje prawie stałe. Zwykłą diodę przebicie może zniszczyć, dioda Zenera jest do niego zbudowana.' },
      { schem: { type: 'zener', p: { E: 'U_we', R: 'R', RL: 'R_L' } } },
      { p: 'Włącza się ją zaporowo (katoda do plusa), równolegle do odbiornika i z rezystorem szeregowym, który ogranicza prąd. Prąd diody musi być między I_Z min a I_Z max.' },
    ],
  },
  {
    topic: 'Tranzystor bipolarny', ch: 'lab-bjt',
    q: 'Narysuj układ do wyznaczania charakterystyk tranzystora bipolarnego w układzie WE i opisz procedurę pomiaru.',
    a: [
      { schem: { type: 'lab-tr', p: {} } },
      { p: 'Obwód bazy: zasilacz E_B z R_B, mikroamperomierz (I_B), woltomierz (U_BE). Obwód kolektora: zasilacz E_C, miliamperomierz (I_C), woltomierz (U_CE). Wyjściowa: stałe I_B, zmieniamy U_CE, notujemy I_C – powtarzamy dla kilku I_B. Wejściowa: stałe U_CE, zmieniamy E_B, notujemy (U_BE, I_B).' },
    ],
  },
  {
    topic: 'Tranzystor bipolarny', ch: 'lab-bjt',
    q: 'Narysuj rodzinę charakterystyk wyjściowych BJT i zaznacz obszary pracy.',
    a: [
      { plot: 'bjt-out' },
      { p: 'I_C = f(U_CE) dla kilku stałych I_B. Przy małym U_CE (≈ 0,2 V) – **nasycenie** (stroma część), dalej płaskie półki – **stan aktywny** (I_C = βI_B), pod krzywą I_B = 0 – **odcięcie**. Ograniczenia: I_C max, U_CE0 max, hiperbola mocy P_max.' },
    ],
  },
  {
    topic: 'Tranzystor bipolarny', ch: 'lab-bjt',
    q: 'Wymień stany pracy tranzystora bipolarnego, podaj polaryzację złączy i zastosowania.',
    a: [
      {
        table: {
          head: ['Stan', 'BE', 'BC', 'Zastosowanie'],
          rows: [
            ['aktywny', 'przewodzi', 'zaporowo', 'wzmacniacz, I_C = βI_B'],
            ['nasycenia', 'przewodzi', 'przewodzi', 'klucz zamknięty, U_CE ≈ 0,2 V'],
            ['odcięcia', 'zaporowo', 'zaporowo', 'klucz otwarty, I_C ≈ 0'],
            ['inwersyjny', 'zaporowo', 'przewodzi', 'rzadko (TTL)'],
          ],
        },
      },
    ],
  },
  {
    topic: 'Tranzystor bipolarny', ch: 'lab-bjt',
    q: 'Porównaj układy pracy WE, WB i WC. Podaj zastosowania tranzystora bipolarnego.',
    a: [
      { p: '**WE**: duże K_u i K_i, odwraca fazę – uniwersalny wzmacniacz. **WB**: K_i ≈ 1, mała R_we, faza zgodna – wzmacniacze w.cz. **WC (wtórnik)**: K_u ≈ 1, duża R_we, mała R_wy – bufor, stopnie wyjściowe.' },
      { p: '**Zastosowania:** wzmacniacze, klucze (przekaźnik, LED, silnik), źródła i lustra prądowe, wzmacniacz różnicowy, element regulacyjny stabilizatora, generatory, układy TTL.' },
    ],
  },
  {
    topic: 'Tranzystor MOS', ch: 'lab-mos',
    q: 'Narysuj charakterystyki przejściową i wyjściowe tranzystora MOS z kanałem n i zaznacz zakresy pracy.',
    a: [
      { plot: 'mos-transfer' },
      { plot: 'mos-out' },
      { p: 'Przejściowa I_D = f(U_GS): zero do U_TH, potem parabola $I_D = K(U_{GS}-U_{TH})^2$. Wyjściowe I_D = f(U_DS) przy stałym U_GS: zakres liniowy (triodowy) dla $U_{DS} < U_{GS} - U_{TH}$, nasycenie (płaskie) dla $U_{DS} \\ge U_{GS} - U_{TH}$; odcięcie dla $U_{GS} < U_{TH}$.' },
    ],
  },
  {
    topic: 'Tranzystor MOS', ch: 'lab-mos',
    q: 'Narysuj układ do wyznaczania charakterystyk MOSFET-a. Czym różni się od układu dla BJT?',
    a: [
      { schem: { type: 'lab-tr', p: { mos: true } } },
      { p: 'W obwodzie bramki nie ma amperomierza – prąd bramki jest praktycznie zerowy (izolowana bramka), mierzymy tylko U_GS. Rezystor R_G chroni bramkę. W obwodzie drenu: E_D, miliamperomierz (I_D), woltomierz (U_DS). Uwaga na ESD.' },
    ],
  },
  {
    topic: 'Tranzystor MOS', ch: 'lab-mos',
    q: 'Wymień stany pracy tranzystora MOS z warunkami i wzorami. Podaj zastosowania.',
    a: [
      {
        table: {
          head: ['Zakres', 'Warunek', 'I_D'],
          rows: [
            ['odcięcia', '$U_{GS} < U_{TH}$', '0'],
            ['liniowy (triodowy)', '$U_{DS} < U_{GS} - U_{TH}$', '$2K[(U_{GS}-U_{TH})U_{DS} - U_{DS}^2/2]$'],
            ['nasycenia', '$U_{DS} \\ge U_{GS} - U_{TH}$', '$K(U_{GS}-U_{TH})^2$'],
          ],
        },
      },
      { p: '**Zastosowania:** klucze mocy (przetwornice, PWM silników), bramki logiczne CMOS i pamięci, wzmacniacze o dużej R_we, źródła prądowe, rezystory sterowane napięciem, klucze analogowe.' },
    ],
  },
  {
    topic: 'Wzmacniacz różnicowy', ch: 'lab-diff',
    q: 'Narysuj wzmacniacz różnicowy na tranzystorach bipolarnych i opisz jego budowę.',
    a: [
      { schem: { type: 'diff-amp', p: {} } },
      { p: 'Dwa identyczne tranzystory z połączonymi emiterami zasilanymi źródłem prądowym I_EE (lub dużym R_E), jednakowe rezystory kolektorowe R_C, zasilanie symetryczne ±U. Wejścia: bazy (U_1, U_2), wyjścia: kolektory – symetryczne (między kolektorami) lub niesymetryczne (jeden kolektor – masa).' },
    ],
  },
  {
    topic: 'Wzmacniacz różnicowy', ch: 'lab-diff',
    q: 'Opisz zachowanie sygnałów wejściowych i wyjściowych wzmacniacza różnicowego (sygnał różnicowy i wspólny).',
    a: [
      { eq: r`U_d = U_1 - U_2, \quad U_s = \frac{U_1 + U_2}{2}, \quad U_{wy} = K_r U_d + K_s U_s` },
      { p: '**Różnicowy:** prąd przechodzi z jednej gałęzi do drugiej (suma = I_EE), napięcia kolektorów zmieniają się w przeciwfazie – wyjście symetryczne ma podwójną amplitudę. **Wspólny:** źródło prądowe trzyma sumę prądów, symetria – podział, więc wyjście prawie się nie zmienia (tłumienie). **Duży U_d** (≳ 100 mV): cały prąd w jednym tranzystorze – ograniczenie.' },
      { plot: 'diff-transfer' },
    ],
  },
  {
    topic: 'Wzmacniacz różnicowy', ch: 'lab-diff',
    q: 'Podaj podstawowe parametry i wzory wzmacniacza różnicowego oraz jego zastosowania.',
    a: [
      { eq: r`g_m = \frac{I_{EE}}{2U_T}, \quad K_{r\,sym} = g_m R_C, \quad K_{r\,niesym} = \frac{g_m R_C}{2}, \quad K_s \approx \frac{R_C}{2R_E}` },
      { eq: r`\mathrm{CMRR} = \left|\frac{K_r}{K_s}\right|, \qquad \mathrm{CMRR_{dB}} = 20\log\left|\frac{K_r}{K_s}\right|` },
      { p: 'Inne parametry: napięcie niezrównoważenia (offset), prąd polaryzacji wejść, R_we różnicowa = 2r_π, dryft temperaturowy. **Zastosowania:** stopień wejściowy wzmacniaczy operacyjnych, wzmacniacze pomiarowe (mostki, czujniki), komparatory, ECL, transmisja różnicowa, wzmacniacze prądu stałego.' },
    ],
  },
  {
    topic: 'Wzmacniacz operacyjny', ch: 'lab-oa',
    q: 'Narysuj wzmacniacz odwracający i nieodwracający, wyprowadź wzory na wzmocnienie.',
    a: [
      { schem: { type: 'oa', p: { k: 'inv' } } },
      { eq: r`U_- = 0 \Rightarrow I = \frac{U_{we}}{R_1},\ U_{wy} = -IR_2 \;\Rightarrow\; K_u = -\frac{R_2}{R_1}` },
      { schem: { type: 'oa', p: { k: 'noninv' } } },
      { eq: r`U_- = U_{we} = U_{wy}\frac{R_1}{R_1 + R_2} \;\Rightarrow\; K_u = 1 + \frac{R_2}{R_1}` },
      { p: 'Korzystamy z zasad: U_+ = U_− (zwarcie wirtualne) i brak prądów wejściowych.' },
    ],
  },
  {
    topic: 'Wzmacniacz operacyjny', ch: 'lab-oa',
    q: 'Wymień konfiguracje wzmacniacza operacyjnego z wzorami (sumator, odejmujący, integrator, różniczkujący, wtórnik).',
    a: [
      { eq: r`\text{wtórnik: } K = 1 \qquad \text{sumator: } U_{wy} = -R_f\sum \frac{U_i}{R_i} \qquad \text{odejmujący: } U_{wy} = \frac{R_2}{R_1}(U_2 - U_1)` },
      { eq: r`\text{integrator: } U_{wy} = -\frac{1}{RC}\int U_{we}\,dt \qquad \text{różniczkujący: } U_{wy} = -RC\frac{dU_{we}}{dt}` },
      { schem: { type: 'oa', p: { k: 'sum' } } },
      { schem: { type: 'oa', p: { k: 'int' } } },
    ],
  },
  {
    topic: 'Wzmacniacz operacyjny', ch: 'lab-oa',
    q: 'Podaj parametry wzmacniacza operacyjnego – idealnego i rzeczywistego.',
    a: [
      {
        table: {
          head: ['Parametr', 'Idealny', 'Rzeczywisty'],
          rows: [
            ['A_u0', '∞', '10⁵–10⁶'],
            ['R_we', '∞', 'MΩ – TΩ'],
            ['R_wy', '0', 'kilkadziesiąt Ω'],
            ['GBW', '∞', '1–100 MHz'],
            ['SR', '∞', '0,5–20 V/μs'],
            ['CMRR', '∞', '80–120 dB'],
            ['U_os, I_B', '0', 'mV, nA–pA'],
          ],
        },
      },
      { eq: r`f_g \approx \frac{GBW}{K}, \qquad f_{max} = \frac{SR}{2\pi U_m}` },
    ],
  },
  {
    topic: 'Stabilizator', ch: 'lab-stab',
    q: 'Podaj podstawowe parametry stabilizatora napięcia i wzory, które je definiują.',
    a: [
      { eq: r`S_U = \frac{\Delta U_{we}}{\Delta U_{wy}}\Big|_{I = \mathrm{const}}, \qquad R_{wy} = \left|\frac{\Delta U_{wy}}{\Delta I_{wy}}\right|_{U_{we} = \mathrm{const}}, \qquad \alpha_T = \frac{\Delta U_{wy}}{\Delta T}` },
      { eq: r`P_{str} = (U_{we} - U_{wy})I_{wy}, \qquad \eta \approx \frac{U_{wy}}{U_{we}}, \qquad \text{zapas: } U_{we\,min} - U_{wy}` },
      { p: 'Do tego: tłumienie tętnień (dB), maks. prąd wyjściowy, zakres napięć wejściowych.' },
    ],
  },
  {
    topic: 'Stabilizator', ch: 'lab-stab',
    q: 'Narysuj stabilizator parametryczny z diodą Zenera, opisz działanie i podaj wzory.',
    a: [
      { schem: { type: 'zener', p: { E: 'U_we', R: 'R', RL: 'R_L' } } },
      { p: 'Dioda Zenera pracuje w przebiciu – napięcie na niej prawie się nie zmienia. Gdy U_we rośnie, rośnie prąd I_Z, a nadmiar napięcia odkłada się na R. Gdy obciążenie pobiera więcej, I_Z maleje.' },
      { eq: r`R = \frac{U_{we\,min} - U_Z}{I_{Z\,min} + I_{L\,max}}, \qquad S_U \approx \frac{R}{r_z}, \qquad R_{wy} \approx r_z` },
    ],
  },
  {
    topic: 'Stabilizator', ch: 'lab-stab',
    q: 'Narysuj schemat blokowy/ideowy stabilizatora kompensacyjnego i wyjaśnij jego działanie.',
    a: [
      { schem: { type: 'stab-fb', p: {} } },
      { p: 'Źródło odniesienia (Zener) daje U_ref, dzielnik R_1/R_2 próbkuje U_wy, wzmacniacz błędu porównuje oba napięcia i steruje tranzystorem szeregowym (element regulacyjny). Gdy U_wy spada, tranzystor przewodzi mocniej i U_wy wraca – ujemne sprzężenie zwrotne.' },
      { eq: r`U_{wy} = U_{ref}\left(1 + \frac{R_1}{R_2}\right)` },
    ],
  },
]

// ---------------------------------------------------------------------------
// ZADANIA
// ---------------------------------------------------------------------------
export const TASKS = [
  {
    id: 'ld1',
    title: 'Rezystancja statyczna i dynamiczna z pomiarów',
    topic: 'Dioda',
    level: 1,
    text: 'Podczas pomiaru charakterystyki diody w kierunku przewodzenia zanotowano: $U = 0{,}62$ V → $I = 2$ mA oraz $U = 0{,}66$ V → $I = 6$ mA. Oblicz rezystancję statyczną w drugim punkcie i rezystancję dynamiczną między punktami.',
    fields: [
      { k: 'rs', label: 'R_st', unit: 'Ω', ans: 0.66 / 6e-3 },
      { k: 'rd', label: 'r_d', unit: 'Ω', ans: 0.04 / 4e-3, traps: [{ v: 0.66 / 6e-3, msg: 'To rezystancja statyczna (U/I). Dynamiczna to ΔU/ΔI.' }] },
    ],
    hints: ['Statyczna: U/I w jednym punkcie.', 'Dynamiczna: ΔU/ΔI między dwoma punktami.'],
    steps: [
      { t: 'Rezystancja statyczna', eq: [r`R_{st} = \frac{U}{I} = \frac{0{,}66\ \mathrm{V}}{6\ \mathrm{mA}} = ${t(0.66 / 6e-3)}\ \Omega`] },
      { t: 'Rezystancja dynamiczna', eq: [r`r_d = \frac{\Delta U}{\Delta I} = \frac{0{,}66 - 0{,}62}{6 - 2}\ \frac{\mathrm{V}}{\mathrm{mA}} = \frac{0{,}04\ \mathrm{V}}{4\ \mathrm{mA}} = 10\ \Omega`], s: 'Dynamiczna jest dużo mniejsza od statycznej – charakterystyka jest w tym miejscu stroma.' },
    ],
  },
  {
    id: 'ld2',
    title: 'Rezystor dla diody LED',
    topic: 'Dioda',
    level: 1,
    schem: { type: 'diode-r', p: { E: 'E = 5 V', R: 'R = ?' } },
    text: 'Dioda LED ma napięcie przewodzenia $U_F = 2$ V i ma świecić przy prądzie $I_F = 10$ mA. Zasilanie $E = 5$ V. Oblicz rezystor szeregowy i moc w nim wydzielaną.',
    fields: [
      { k: 'r', label: 'R', unit: 'Ω', ans: 300, traps: [{ v: 430, msg: 'Przyjęto 0,7 V – a LED ma U_F = 2 V.' }, { v: 500, msg: 'Zapomniano odjąć napięcia na diodzie.' }] },
      { k: 'p', label: 'P_R', unit: 'mW', ans: 30 },
    ],
    hints: ['Na rezystorze zostaje E − U_F.', 'P = U_R · I.'],
    steps: [
      { t: 'Rezystor', eq: [r`R = \frac{E - U_F}{I_F} = \frac{5 - 2}{10\ \mathrm{mA}} = 300\ \Omega`] },
      { t: 'Moc', eq: [r`P_R = (E - U_F)\,I_F = 3\ \mathrm{V}\cdot 10\ \mathrm{mA} = 30\ \mathrm{mW}`] },
    ],
  },
  {
    id: 'ld3',
    title: 'Prostownik jednopołówkowy i mostek Graetza',
    topic: 'Dioda',
    level: 1,
    text: 'Napięcie skuteczne z transformatora wynosi $U_{sk} = 12$ V. Oblicz maksymalne napięcie wyjściowe prostownika jednopołówkowego oraz mostka Graetza (diody krzemowe, 0,7 V).',
    fields: [
      { k: 'u1', label: 'U_wy max (1-połówkowy)', unit: 'V', ans: 12 * Math.SQRT2 - 0.7, traps: [{ v: 11.3, msg: '12 V to wartość skuteczna. Najpierw policz amplitudę: √2 · 12.' }] },
      { k: 'u2', label: 'U_wy max (Graetz)', unit: 'V', ans: 12 * Math.SQRT2 - 1.4, traps: [{ v: 12 * Math.SQRT2 - 0.7, msg: 'W mostku prąd płynie przez DWIE diody naraz.' }, { v: 10.6, msg: '12 V to wartość skuteczna. Najpierw policz amplitudę: √2 · 12.' }] },
    ],
    hints: ['Amplituda U_m = √2 · U_sk.', 'Mostek: dwie diody w drodze prądu.'],
    steps: [
      { t: 'Amplituda', eq: [r`U_m = \sqrt2\cdot 12 = ${t(12 * Math.SQRT2)}\ \mathrm{V}`] },
      { t: 'Prostownik jednopołówkowy', eq: [r`U_{wy\,max} = ${t(12 * Math.SQRT2)} - 0{,}7 = ${t(12 * Math.SQRT2 - 0.7)}\ \mathrm{V}`], s: 'Na drodze prądu jest jedna dioda.' },
      { t: 'Mostek Graetza', eq: [r`U_{wy\,max} = ${t(12 * Math.SQRT2)} - 2\cdot 0{,}7 = ${t(12 * Math.SQRT2 - 1.4)}\ \mathrm{V}`], s: 'Na drodze prądu są dwie diody: jedna przed odbiornikiem, druga za nim.' },
    ],
  },
  {
    id: 'ld4',
    title: 'Mostek Graetza – którędy płynie prąd',
    topic: 'Dioda',
    level: 1,
    schem: { type: 'graetz', p: {} },
    text: 'W pewnej chwili napięcie wejściowe mostka wynosi 10 V, a **plus jest na zacisku B**. Diody są krzemowe (0,7 V), $R = 430$ Ω. Które diody przewodzą, jakie jest napięcie na R i jaki płynie prąd?',
    fields: [
      { k: 'd', label: 'przewodzą', choice: ['D₁ i D₂', 'D₁ i D₄', 'D₂ i D₃', 'D₃ i D₄'], ans: 'D₂ i D₃' },
      { k: 'u', label: 'U_wy', unit: 'V', ans: 8.6, traps: [{ v: 9.3, msg: 'Odjęto jedną diodę, a prąd płynie przez dwie.' }, { v: 10, msg: 'Zapomniano o spadkach napięcia na diodach.' }] },
      { k: 'i', label: 'I', unit: 'mA', ans: 20 },
    ],
    hints: ['Wyjdź z zacisku B i idź tylko zgodnie z kierunkiem diod – do plusa wyjścia.', 'Z minusa wyjścia prąd musi wrócić do zacisku A.', 'Na rezystorze zostaje napięcie wejściowe minus dwie diody.'],
    steps: [
      { t: 'Droga prądu', s: 'B → D₂ → R → D₃ → A. Diody D₁ i D₄ są spolaryzowane zaporowo.' },
      { t: 'Napięcie na R', eq: [r`U_{wy} = 10 - 2\cdot 0{,}7 = 8{,}6\ \mathrm{V}`] },
      { t: 'Prąd', eq: [r`I = \frac{U_{wy}}{R} = \frac{8{,}6\ \mathrm{V}}{430\ \Omega} = 20\ \mathrm{mA}`] },
    ],
  },
  {
    id: 'ld5',
    title: 'Dobór transformatora do mostka Graetza',
    topic: 'Dioda',
    level: 2,
    text: 'Na wyjściu mostka Graetza (diody krzemowe, 0,7 V) napięcie ma osiągać w szczycie 15 V. Jaka musi być amplituda $U_m$ i wartość skuteczna $U_{sk}$ napięcia z transformatora?',
    fields: [
      { k: 'um', label: 'U_m', unit: 'V', ans: 16.4, traps: [{ v: 15.7, msg: 'Doliczono jedną diodę, a w mostku są dwie na drodze prądu.' }, { v: 13.6, msg: 'Diody zabierają napięcie, więc transformator musi dać WIĘCEJ niż 15 V.' }] },
      { k: 'us', label: 'U_sk', unit: 'V', ans: 16.4 / Math.SQRT2, traps: [{ v: 15 / Math.SQRT2, msg: 'Pominięto spadki napięcia na diodach.' }, { v: 16.4 * Math.SQRT2, msg: 'Wartość skuteczna jest MNIEJSZA od amplitudy – trzeba podzielić przez √2.' }] },
    ],
    hints: ['To zadanie z mostka liczone od końca: do napięcia wyjściowego dodaj spadki na diodach.', 'U_sk = U_m / √2.'],
    steps: [
      { t: 'Amplituda', eq: [r`U_m = U_{wy\,max} + 2\cdot 0{,}7 = 15 + 1{,}4 = 16{,}4\ \mathrm{V}`] },
      { t: 'Wartość skuteczna', eq: [r`U_{sk} = \frac{U_m}{\sqrt{2}} = \frac{16{,}4}{\sqrt{2}} = ${t(16.4 / Math.SQRT2)}\ \mathrm{V}`] },
    ],
  },
  {
    id: 'lb1',
    title: 'β, α i I_E z pomiaru',
    topic: 'Tranzystor bipolarny',
    level: 1,
    text: 'W układzie do pomiaru charakterystyk zmierzono $I_B = 40$ μA i $I_C = 6$ mA (stan aktywny). Oblicz β, α i prąd emitera.',
    fields: [
      { k: 'b', label: 'β', unit: '', ans: 150 },
      { k: 'a', label: 'α', unit: '', ans: 150 / 151, tol: 0.001, abs: 0.0005 },
      { k: 'ie', label: 'I_E', unit: 'mA', ans: 6.04 },
    ],
    hints: ['β = I_C / I_B (uważaj na μA i mA).', 'α = β/(β+1) albo I_C/I_E.'],
    steps: [
      { t: 'Wzmocnienie prądowe', eq: [r`\beta = \frac{I_C}{I_B} = \frac{6\ \mathrm{mA}}{0{,}04\ \mathrm{mA}} = 150`] },
      { t: 'Prąd emitera i α', eq: [r`I_E = I_C + I_B = 6{,}04\ \mathrm{mA}`, r`\alpha = \frac{I_C}{I_E} = \frac{6}{6{,}04} = ${t(150 / 151, 4)}`] },
    ],
  },
  {
    id: 'lb2',
    title: 'Ustal stan pracy BJT (aktywny?)',
    topic: 'Tranzystor bipolarny',
    level: 2,
    schem: { type: 'bjt-sw', p: { RB: 'R_B = 47 kΩ', RC: 'R_C = 1 kΩ', beta: 'β = 100, U_CC = 10 V' } },
    text: 'Tranzystor npn: $U_{CC} = 10$ V, $R_C = 1$ kΩ, $R_B = 47$ kΩ, $\\beta = 100$, na wejściu $U_{we} = 5$ V. Ustal stan pracy, oblicz I_B i U_CE.',
    fields: [
      { k: 'ib', label: 'I_B', unit: 'μA', ans: B1.Ib * 1e6 },
      { k: 'st', label: 'stan pracy', choice: ['odcięcia', 'aktywny', 'nasycenia'], ans: 'aktywny' },
      { k: 'uce', label: 'U_CE', unit: 'V', ans: B1.Uce },
    ],
    hints: ['I_B = (U_we − 0,7)/R_B.', 'Porównaj βI_B z I_C sat = U_CC/R_C.'],
    steps: [
      { t: 'Prąd bazy', eq: [r`I_B = \frac{5 - 0{,}7}{47\ \mathrm{k\Omega}} = ${t(B1.Ib * 1e6)}\ \mu\mathrm{A}`] },
      { t: 'Porównanie', eq: [r`\beta I_B = ${t(B1.Ic * 1000)}\ \mathrm{mA} < I_{C\,sat} = \frac{10\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 10\ \mathrm{mA}`], s: 'Mniejsze → stan **aktywny**, $I_C = \\beta I_B$.' },
      { t: 'Napięcie U_CE', eq: [r`U_{CE} = U_{CC} - I_C R_C = 10 - ${t(B1.Ic * 1000)} = ${t(B1.Uce)}\ \mathrm{V}`] },
    ],
  },
  {
    id: 'lb3',
    title: 'Klucz tranzystorowy – nasycenie',
    topic: 'Tranzystor bipolarny',
    level: 2,
    schem: { type: 'bjt-sw', p: { RB: 'R_B = 10 kΩ', RC: 'R_C = 470 Ω', beta: 'β = 120, U_CC = 5 V' } },
    text: 'Wyjście mikrokontrolera ($U_{we} = 5$ V) steruje tranzystorem przez $R_B = 10$ kΩ. $R_C = 470$ Ω, $U_{CC} = 5$ V, $\\beta = 120$. Oblicz I_B, I_C sat i ustal stan pracy.',
    fields: [
      { k: 'ib', label: 'I_B', unit: 'μA', ans: B2.Ib * 1e6 },
      { k: 'ic', label: 'I_C sat', unit: 'mA', ans: B2.Icsat * 1000 },
      { k: 'st', label: 'stan pracy', choice: ['odcięcia', 'aktywny', 'nasycenia'], ans: 'nasycenia' },
    ],
    hints: ['βI_B porównaj z U_CC/R_C.'],
    steps: [
      { t: 'Prąd bazy', eq: [r`I_B = \frac{5 - 0{,}7}{10\ \mathrm{k\Omega}} = ${t(B2.Ib * 1e6)}\ \mu\mathrm{A}`] },
      { t: 'Porównanie', eq: [r`\beta I_B = 120\cdot ${t(B2.Ib * 1000)}\ \mathrm{mA} = ${t(B2.beta * B2.Ib * 1000)}\ \mathrm{mA} > I_{C\,sat} = \frac{5}{470} = ${t(B2.Icsat * 1000)}\ \mathrm{mA}`], s: 'Baza „chce” więcej, niż obwód kolektora przepuści → **nasycenie**, U_CE ≈ 0,2 V – klucz zamknięty.' },
    ],
  },
  {
    id: 'lm1',
    title: 'MOS – zakres pracy, I_D i g_m',
    topic: 'Tranzystor MOS',
    level: 2,
    schem: { type: 'mos', p: {} },
    text: 'MOS z kanałem n, wzbogacany: $K = 0{,}5$ mA/V², $U_{TH} = 2$ V. Ustawiono $U_{GS} = 4$ V, $U_{DS} = 6$ V. Ustal zakres pracy, oblicz I_D i transkonduktancję g_m.',
    fields: [
      { k: 'st', label: 'zakres', choice: ['odcięcia', 'liniowy (triodowy)', 'nasycenia'], ans: 'nasycenia' },
      { k: 'id', label: 'I_D', unit: 'mA', ans: 2 },
      { k: 'gm', label: 'g_m', unit: 'mS', ans: 2 },
    ],
    hints: ['Sprawdź U_DS względem U_GS − U_TH.', 'Nasycenie: I_D = K(U_GS − U_TH)², g_m = 2K(U_GS − U_TH).'],
    steps: [
      { t: 'Zakres', eq: [r`U_{GS} - U_{TH} = 2\ \mathrm{V}, \quad U_{DS} = 6\ \mathrm{V} \ge 2\ \mathrm{V} \Rightarrow \text{nasycenie}`] },
      { t: 'Prąd i transkonduktancja', eq: [r`I_D = 0{,}5\cdot 2^2 = 2\ \mathrm{mA}`, r`g_m = 2\cdot 0{,}5\cdot 2 = 2\ \mathrm{mS}`] },
    ],
  },
  {
    id: 'lm2',
    title: 'MOS w zakresie liniowym (klucz)',
    topic: 'Tranzystor MOS',
    level: 2,
    text: 'Ten sam tranzystor ($K = 0{,}5$ mA/V², $U_{TH} = 2$ V): $U_{GS} = 5$ V, $U_{DS} = 1$ V. Ustal zakres, oblicz I_D oraz rezystancję kanału dla małych U_DS.',
    fields: [
      { k: 'st', label: 'zakres', choice: ['odcięcia', 'liniowy (triodowy)', 'nasycenia'], ans: 'liniowy (triodowy)' },
      { k: 'id', label: 'I_D', unit: 'mA', ans: 2.5, traps: [{ v: 4.5, msg: 'To wzór z nasycenia – a tu U_DS < U_GS − U_TH.' }] },
      { k: 'r', label: 'R_DS', unit: 'Ω', ans: 1 / 3e-3 },
    ],
    hints: ['U_GS − U_TH = 3 V, a U_DS = 1 V.', 'I_D = 2K[(U_GS − U_TH)U_DS − U_DS²/2], R_DS = 1/[2K(U_GS − U_TH)].'],
    steps: [
      { t: 'Zakres', eq: [r`U_{DS} = 1\ \mathrm{V} < U_{GS} - U_{TH} = 3\ \mathrm{V} \Rightarrow \text{liniowy}`] },
      { t: 'Prąd', eq: [r`I_D = 2\cdot0{,}5\left[3\cdot1 - \tfrac12\cdot1^2\right] = 2{,}5\ \mathrm{mA}`] },
      { t: 'Rezystancja kanału', eq: [r`R_{DS} = \frac{1}{2\cdot 0{,}5\ \mathrm{mA/V^2}\cdot 3\ \mathrm{V}} = \frac{1}{3\ \mathrm{mS}} = ${t(1 / 3e-3)}\ \Omega`] },
    ],
  },
  {
    id: 'lm3',
    title: 'U_TH i K z charakterystyki przejściowej',
    topic: 'Tranzystor MOS',
    level: 3,
    text: 'Z pomiaru charakterystyki przejściowej (w nasyceniu): $U_{GS} = 3$ V → $I_D = 0{,}5$ mA, $U_{GS} = 5$ V → $I_D = 4{,}5$ mA. Wyznacz U_TH i K.',
    fields: [
      { k: 'uth', label: 'U_TH', unit: 'V', ans: 2 },
      { k: 'k', label: 'K', unit: 'mA/V²', ans: 0.5 },
    ],
    hints: ['Podziel stronami: √(I_D2/I_D1) = (U_GS2 − U_TH)/(U_GS1 − U_TH).'],
    steps: [
      { t: 'Stosunek prądów', eq: [r`\sqrt{\frac{4{,}5}{0{,}5}} = 3 = \frac{5 - U_{TH}}{3 - U_{TH}} \Rightarrow 9 - 3U_{TH} = 5 - U_{TH} \Rightarrow U_{TH} = 2\ \mathrm{V}`] },
      { t: 'Współczynnik K', eq: [r`K = \frac{0{,}5\ \mathrm{mA}}{(3 - 2)^2\ \mathrm{V^2}} = 0{,}5\ \mathrm{mA/V^2}`] },
    ],
  },
  {
    id: 'lr1',
    title: 'Wzmacniacz różnicowy – punkt pracy i wzmocnienia',
    topic: 'Wzmacniacz różnicowy',
    level: 2,
    schem: { type: 'diff-amp', p: { ee: 'I_EE = 1 mA' } },
    text: 'Wzmacniacz różnicowy: $I_{EE} = 1$ mA, $R_C = 10$ kΩ, $U_{CC} = 12$ V, $U_T = 26$ mV. Oblicz napięcie na kolektorach w spoczynku, wzmocnienie różnicowe dla wyjścia symetrycznego i niesymetrycznego.',
    fields: [
      { k: 'uc', label: 'U_C', unit: 'V', ans: DA.Uc, traps: [{ v: 2, msg: 'Przez każdy tranzystor płynie POŁOWA I_EE.' }] },
      { k: 'krs', label: 'K_r sym', unit: '', ans: DA.Krs },
      { k: 'krn', label: 'K_r niesym', unit: '', ans: DA.Krn },
    ],
    hints: ['I_C = I_EE/2, g_m = I_C/U_T.', 'Symetryczne: g_m R_C, niesymetryczne: połowa.'],
    steps: [
      { t: 'Spoczynek', eq: [r`I_C = \frac{I_{EE}}{2} = 0{,}5\ \mathrm{mA}, \quad U_C = 12 - 10\ \mathrm{k\Omega}\cdot0{,}5\ \mathrm{mA} = ${t(DA.Uc)}\ \mathrm{V}`] },
      { t: 'Transkonduktancja', eq: [r`g_m = \frac{0{,}5\ \mathrm{mA}}{26\ \mathrm{mV}} = ${t(DA.gm * 1000)}\ \mathrm{mS}`] },
      { t: 'Wzmocnienia', eq: [r`K_{r\,sym} = g_m R_C = ${t(DA.Krs)}, \qquad K_{r\,niesym} = \frac{g_m R_C}{2} = ${t(DA.Krn)}`] },
    ],
  },
  {
    id: 'lr2',
    title: 'CMRR wzmacniacza różnicowego',
    topic: 'Wzmacniacz różnicowy',
    level: 2,
    text: `Dla wzmacniacza z poprzedniego zadania ($K_{r\\,niesym} = ${t(DA.Krn)}$, $R_C = 10$ kΩ) źródło prądowe ma rezystancję wewnętrzną $R_E = 50$ kΩ. Oblicz wzmocnienie sumacyjne (wyjście niesymetryczne) i CMRR w decybelach.`,
    fields: [
      { k: 'ks', label: 'K_s', unit: '', ans: DA.Ks, abs: 0.002 },
      { k: 'db', label: 'CMRR', unit: 'dB', ans: DA.cmrrDb, tol: 0.005 },
    ],
    hints: ['K_s ≈ R_C/(2R_E).', 'CMRR_dB = 20 log(K_r/K_s).'],
    steps: [
      { t: 'Wzmocnienie sumacyjne', eq: [r`K_s = \frac{R_C}{2R_E} = \frac{10}{100} = ${t(DA.Ks)}`] },
      { t: 'CMRR', eq: [r`\mathrm{CMRR} = \frac{${t(DA.Krn)}}{${t(DA.Ks)}} = ${t(DA.cmrr)}, \qquad 20\log ${t(DA.cmrr)} = ${t(DA.cmrrDb)}\ \mathrm{dB}`] },
    ],
  },
  {
    id: 'lr3',
    title: 'Sygnał różnicowy i wspólny na wyjściu',
    topic: 'Wzmacniacz różnicowy',
    level: 2,
    text: 'Na wejścia podano $U_1 = 2{,}005$ V i $U_2 = 1{,}995$ V. Wzmacniacz ma $K_r = 100$ i $K_s = 0{,}05$. Oblicz U_d, U_s oraz zmianę napięcia wyjściowego $\\Delta U_{wy} = K_r U_d + K_s U_s$.',
    fields: [
      { k: 'ud', label: 'U_d', unit: 'mV', ans: 10 },
      { k: 'us', label: 'U_s', unit: 'V', ans: 2 },
      { k: 'uwy', label: 'ΔU_wy', unit: 'V', ans: 1.1, traps: [{ v: 1, msg: 'Brakuje składnika od sygnału wspólnego K_s·U_s.' }] },
    ],
    hints: ['U_d = U_1 − U_2, U_s = (U_1 + U_2)/2.'],
    steps: [
      { t: 'Rozkład sygnału', eq: [r`U_d = 2{,}005 - 1{,}995 = 10\ \mathrm{mV}, \qquad U_s = \frac{2{,}005 + 1{,}995}{2} = 2\ \mathrm{V}`] },
      { t: 'Wyjście', eq: [r`\Delta U_{wy} = 100\cdot 0{,}01 + 0{,}05\cdot 2 = 1 + 0{,}1 = 1{,}1\ \mathrm{V}`], s: 'Sygnał wspólny 2 V „przecieka” na wyjście jako 0,1 V – to 10% błędu. Dlatego tak ważny jest duży CMRR.' },
    ],
  },
  {
    id: 'lo1',
    title: 'Wzmacniacz odwracający',
    topic: 'Wzmacniacz operacyjny',
    level: 1,
    schem: { type: 'oa', p: { k: 'inv' } },
    text: '$R_1 = 10$ kΩ, $R_2 = 100$ kΩ, $U_{we} = 0{,}2$ V. Oblicz wzmocnienie, napięcie wyjściowe i rezystancję wejściową układu.',
    fields: [
      { k: 'k', label: 'K_u', unit: '', ans: -10 },
      { k: 'u', label: 'U_wy', unit: 'V', ans: -2 },
      { k: 'r', label: 'R_we', unit: 'kΩ', ans: 10 },
    ],
    hints: ['K = −R_2/R_1 (pamiętaj o minusie).', 'R_we = R_1 (wejście (−) to masa pozorna).'],
    steps: [
      { t: 'Wzmocnienie', eq: [r`K_u = -\frac{100}{10} = -10`] },
      { t: 'Wyjście i R_we', eq: [r`U_{wy} = -10\cdot0{,}2 = -2\ \mathrm{V}, \qquad R_{we} = R_1 = 10\ \mathrm{k\Omega}`] },
    ],
  },
  {
    id: 'lo2',
    title: 'Wzmacniacz nieodwracający i nasycenie',
    topic: 'Wzmacniacz operacyjny',
    level: 2,
    schem: { type: 'oa', p: { k: 'noninv' } },
    text: '$R_1 = 1$ kΩ, $R_2 = 9$ kΩ, zasilanie ±12 V (przyjmij, że wyjście nasyca się przy ±12 V). Oblicz wzmocnienie oraz U_wy dla $U_{we} = 0{,}5$ V i dla $U_{we} = 1{,}5$ V.',
    fields: [
      { k: 'k', label: 'K_u', unit: '', ans: 10, traps: [{ v: 9, msg: 'Nieodwracający: 1 + R_2/R_1.' }] },
      { k: 'u1', label: 'U_wy (0,5 V)', unit: 'V', ans: 5 },
      { k: 'u2', label: 'U_wy (1,5 V)', unit: 'V', ans: 12, traps: [{ v: 15, msg: 'Wyjście nie może przekroczyć napięcia zasilania – wzmacniacz się nasyca.' }] },
    ],
    hints: ['K = 1 + R_2/R_1.', 'Sprawdź, czy K·U_we mieści się w ±12 V.'],
    steps: [
      { t: 'Wzmocnienie', eq: [r`K_u = 1 + \frac{9}{1} = 10`] },
      { t: 'Wyjścia', eq: [r`U_{wy} = 10\cdot0{,}5 = 5\ \mathrm{V}`, r`10\cdot1{,}5 = 15\ \mathrm{V} > 12\ \mathrm{V} \Rightarrow U_{wy} = 12\ \mathrm{V}\ \text{(nasycenie)}`] },
    ],
  },
  {
    id: 'lo3',
    title: 'Sumator',
    topic: 'Wzmacniacz operacyjny',
    level: 2,
    schem: { type: 'oa', p: { k: 'sum' } },
    text: '$R_f = 10$ kΩ, $R_1 = 10$ kΩ, $R_2 = 5$ kΩ, $U_1 = 0{,}3$ V, $U_2 = -0{,}2$ V. Oblicz U_wy.',
    fields: [{ k: 'u', label: 'U_wy', unit: 'V', ans: 0.1, abs: 0.005 }],
    hints: ['U_wy = −R_f(U_1/R_1 + U_2/R_2). Uważaj na znak U_2.'],
    steps: [
      { t: 'Wzór sumatora', eq: [r`U_{wy} = -10\left(\frac{0{,}3}{10} + \frac{-0{,}2}{5}\right) = -(0{,}3 - 0{,}4) = 0{,}1\ \mathrm{V}`] },
    ],
  },
  {
    id: 'lo4',
    title: 'Wzmacniacz odejmujący',
    topic: 'Wzmacniacz operacyjny',
    level: 1,
    schem: { type: 'oa', p: { k: 'diff' } },
    text: '$R_1 = R_3 = 10$ kΩ, $R_2 = R_4 = 47$ kΩ, $U_1 = 1{,}0$ V, $U_2 = 1{,}2$ V. Oblicz U_wy.',
    fields: [{ k: 'u', label: 'U_wy', unit: 'V', ans: 0.94 }],
    hints: ['U_wy = (R_2/R_1)(U_2 − U_1).'],
    steps: [{ t: 'Wynik', eq: [r`U_{wy} = \frac{47}{10}(1{,}2 - 1{,}0) = 4{,}7\cdot0{,}2 = 0{,}94\ \mathrm{V}`] }],
  },
  {
    id: 'lo5',
    title: 'Integrator – stałe napięcie na wejściu',
    topic: 'Wzmacniacz operacyjny',
    level: 2,
    schem: { type: 'oa', p: { k: 'int' } },
    text: 'Integrator: $R = 10$ kΩ, $C = 100$ nF, w chwili 0 kondensator rozładowany. Na wejście podano stałe $U_{we} = 1$ V. Oblicz U_wy po 2 ms oraz czas, po którym wyjście dojdzie do nasycenia −12 V.',
    fields: [
      { k: 'u', label: 'U_wy(2 ms)', unit: 'V', ans: -2 },
      { k: 'ts', label: 't_nas', unit: 'ms', ans: 12 },
    ],
    hints: ['RC = 1 ms. Przy stałym U_we: U_wy = −U_we·t/(RC).'],
    steps: [
      { t: 'Stała czasowa', eq: [r`RC = 10\ \mathrm{k\Omega}\cdot100\ \mathrm{nF} = 1\ \mathrm{ms}`] },
      { t: 'Wyjście', eq: [r`U_{wy}(t) = -\frac{U_{we}}{RC}t = -\frac{1\ \mathrm{V}}{1\ \mathrm{ms}}\cdot 2\ \mathrm{ms} = -2\ \mathrm{V}`, r`t_{nas} = \frac{12\ \mathrm{V}}{1\ \mathrm{V/ms}} = 12\ \mathrm{ms}`] },
    ],
  },
  {
    id: 'lo6',
    title: 'Pasmo (GBW) i szybkość narastania (SR)',
    topic: 'Wzmacniacz operacyjny',
    level: 2,
    text: 'Wzmacniacz nieodwracający z $R_1 = 1$ kΩ, $R_2 = 100$ kΩ, wzmacniacz operacyjny ma $GBW = 1$ MHz i $SR = 0{,}5$ V/μs. Oblicz pasmo układu oraz maksymalną częstotliwość sinusoidy o amplitudzie 10 V, przy której SR jeszcze nie zniekształca sygnału.',
    fields: [
      { k: 'fg', label: 'f_g', unit: 'kHz', ans: GB.fg / 1000 },
      { k: 'fm', label: 'f_max', unit: 'kHz', ans: GB.fmax / 1000 },
    ],
    hints: ['K = 1 + R_2/R_1 = 101, f_g = GBW/K.', 'f_max = SR/(2πU_m), SR w V/s.'],
    steps: [
      { t: 'Pasmo', eq: [r`K = 101, \qquad f_g = \frac{1\ \mathrm{MHz}}{101} = ${t(GB.fg / 1000)}\ \mathrm{kHz}`] },
      { t: 'Ograniczenie SR', eq: [r`f_{max} = \frac{0{,}5\cdot10^6\ \mathrm{V/s}}{2\pi\cdot10\ \mathrm{V}} = ${t(GB.fmax / 1000)}\ \mathrm{kHz}`] },
    ],
  },
  {
    id: 'ls1',
    title: 'Dobór rezystora stabilizatora Zenera',
    topic: 'Stabilizator',
    level: 2,
    schem: { type: 'zener', p: { E: 'U_we', R: 'R = ?', RL: 'R_L' } },
    text: 'Stabilizator z diodą Zenera $U_Z = 5{,}6$ V. Napięcie wejściowe zmienia się od 10 do 12 V, prąd obciążenia do 20 mA, $I_{Z\\,min} = 5$ mA. Dobierz R, a następnie oblicz największy prąd Zenera (bez obciążenia, przy 12 V) i moc w diodzie.',
    fields: [
      { k: 'r', label: 'R', unit: 'Ω', ans: Z.R },
      { k: 'iz', label: 'I_Z max', unit: 'mA', ans: Z.Izmax * 1000 },
      { k: 'p', label: 'P_Z', unit: 'mW', ans: Z.Pz * 1000 },
    ],
    hints: ['R = (U_we min − U_Z)/(I_Z min + I_L max).', 'Bez obciążenia cały prąd z R płynie przez diodę.'],
    steps: [
      { t: 'Rezystor', eq: [r`R = \frac{10 - 5{,}6}{5 + 20\ \mathrm{mA}} = \frac{4{,}4\ \mathrm{V}}{25\ \mathrm{mA}} = ${t(Z.R)}\ \Omega`] },
      { t: 'Najgorszy przypadek dla diody', eq: [r`I_{Z\,max} = \frac{12 - 5{,}6}{${t(Z.R)}\ \Omega} = ${t(Z.Izmax * 1000)}\ \mathrm{mA}`, r`P_Z = 5{,}6\cdot ${t(Z.Izmax * 1000)}\ \mathrm{mA} = ${t(Z.Pz * 1000)}\ \mathrm{mW}`], s: 'Dioda o mocy 0,5 W wystarczy.' },
    ],
  },
  {
    id: 'ls2',
    title: 'S_U i R_wy z pomiarów',
    topic: 'Stabilizator',
    level: 1,
    text: 'Pomiar stabilizatora: przy stałym obciążeniu zmiana U_we z 12 V na 15 V zmieniła U_wy z 5,00 V na 5,03 V. Przy stałym U_we wzrost prądu obciążenia z 0 do 100 mA obniżył U_wy z 5,03 V do 5,00 V. Oblicz współczynnik stabilizacji S_U i rezystancję wyjściową.',
    fields: [
      { k: 's', label: 'S_U', unit: '', ans: 100 },
      { k: 'r', label: 'R_wy', unit: 'Ω', ans: 0.3 },
    ],
    hints: ['S_U = ΔU_we/ΔU_wy.', 'R_wy = ΔU_wy/ΔI_wy (w amperach).'],
    steps: [
      { t: 'Stabilizacja napięciowa', eq: [r`S_U = \frac{15 - 12}{5{,}03 - 5{,}00} = \frac{3}{0{,}03} = 100`] },
      { t: 'Rezystancja wyjściowa', eq: [r`R_{wy} = \frac{0{,}03\ \mathrm{V}}{0{,}1\ \mathrm{A}} = 0{,}3\ \Omega`] },
    ],
  },
  {
    id: 'ls3',
    title: 'LM317 – rezystor, moc strat, sprawność',
    topic: 'Stabilizator',
    level: 2,
    schem: { type: 'stab-ic', p: { k: 'lm317' } },
    text: 'LM317 z $R_1 = 240$ Ω ma dawać 9 V. Dobierz R_2. Przy $U_{we} = 15$ V i prądzie 0,5 A oblicz moc traconą w stabilizatorze i sprawność.',
    fields: [
      { k: 'r2', label: 'R_2', unit: 'Ω', ans: LM.R2 },
      { k: 'p', label: 'P_str', unit: 'W', ans: LM.P },
      { k: 'eta', label: 'η', unit: '%', ans: LM.eta },
    ],
    hints: ['U_wy = 1,25(1 + R_2/R_1) → R_2 = R_1(U_wy/1,25 − 1).', 'P = (U_we − U_wy)·I, η ≈ U_wy/U_we.'],
    steps: [
      { t: 'Rezystor R_2', eq: [r`R_2 = 240\left(\frac{9}{1{,}25} - 1\right) = 240\cdot 6{,}2 = ${t(LM.R2, 4)}\ \Omega`] },
      { t: 'Straty i sprawność', eq: [r`P_{str} = (15 - 9)\cdot0{,}5 = 3\ \mathrm{W}`, r`\eta \approx \frac{9}{15} = 60\%`], s: '3 W to dużo – potrzebny radiator.' },
    ],
  },
  {
    id: 'ls4',
    title: 'Stabilizator z tranzystorem i Zenerem',
    topic: 'Stabilizator',
    level: 1,
    schem: { type: 'stab-series', p: {} },
    text: 'Stabilizator z wtórnikiem emiterowym: $U_Z = 6{,}2$ V, $\\beta = 50$, prąd obciążenia 200 mA. Oblicz napięcie wyjściowe i prąd bazy tranzystora.',
    fields: [
      { k: 'u', label: 'U_wy', unit: 'V', ans: ST.Uwy },
      { k: 'ib', label: 'I_B', unit: 'mA', ans: ST.Ib * 1000 },
    ],
    hints: ['U_wy = U_Z − 0,7 V.', 'I_B = I_E/(β+1).'],
    steps: [
      { t: 'Napięcie wyjściowe', eq: [r`U_{wy} = 6{,}2 - 0{,}7 = ${t(ST.Uwy)}\ \mathrm{V}`] },
      { t: 'Prąd bazy', eq: [r`I_B = \frac{200\ \mathrm{mA}}{51} = ${t(ST.Ib * 1000)}\ \mathrm{mA}`], s: 'Dioda i rezystor R muszą dostarczyć tylko kilka mA zamiast 200 mA.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// ŚCIĄGA
// ---------------------------------------------------------------------------
export const CHEAT = [
  {
    title: 'Dioda',
    items: [
      [r`I = I_S\left[e^{U/nU_T} - 1\right],\ U_T \approx 26\ \mathrm{mV}`, 'Shockley'],
      [r`U_F \approx 0{,}7\ \mathrm{V}`, 'Si; Schottky 0,3 V; LED 1,6–3,5 V'],
      [r`R_{st} = U/I,\ \ r_d = \Delta U/\Delta I \approx nU_T/I`, ''],
      ['\\text{przewodzenie: V na diodzie}', 'poprawnie mierzone napięcie'],
      ['\\text{zaporowo: V przed }\\mu A', 'poprawnie mierzony prąd'],
      [r`U_{wy} = U_m - 0{,}7\ |\ U_m - 1{,}4`, 'jednopołówkowy | Graetz'],
      [r`I_Z = \frac{U_{we} - U_Z}{R} - I_L`, 'Zener: przebicie, katoda do plusa, R szeregowo'],
    ],
  },
  {
    title: 'Tranzystor bipolarny',
    items: [
      [r`I_E = I_C + I_B,\ \ I_C = \beta I_B,\ \ \alpha = \frac{\beta}{\beta+1}`, ''],
      [r`I_B(U_{BE}),\ I_C(I_B),\ I_C(U_{CE})|_{I_B}`, 'wejściowa, przejściowa, wyjściowa'],
      ['\\text{aktywny: BE}+,\\ \\text{BC}-', 'wzmacniacz'],
      ['\\text{nasycenie: BE}+,\\ \\text{BC}+', 'klucz ON, U_CE ≈ 0,2 V'],
      ['\\text{odcięcie: BE}-,\\ \\text{BC}-', 'klucz OFF'],
      [r`\beta I_B \lessgtr I_{C\,sat} = U_{CC}/R_C`, '< aktywny, > nasycenie'],
    ],
  },
  {
    title: 'Tranzystor MOS (n, wzbogacany)',
    items: [
      [r`U_{GS} < U_{TH}:\ I_D = 0`, 'odcięcie'],
      [r`U_{DS} < U_{GS}-U_{TH}:\ I_D = 2K\left[(U_{GS}-U_{TH})U_{DS} - \tfrac12U_{DS}^2\right]`, 'liniowy (triodowy)'],
      [r`U_{DS} \ge U_{GS}-U_{TH}:\ I_D = K(U_{GS}-U_{TH})^2`, 'nasycenie – wzmacniacz'],
      [r`g_m = 2K(U_{GS}-U_{TH}) = 2\sqrt{KI_D}`, ''],
      [r`R_{DS} = \frac{1}{2K(U_{GS}-U_{TH})}`, 'klucz ON'],
      [r`I_G = 0`, 'brak amperomierza w bramce; ESD!'],
    ],
  },
  {
    title: 'Wzmacniacz różnicowy',
    items: [
      [r`U_d = U_1 - U_2,\ \ U_s = \tfrac{U_1+U_2}{2}`, ''],
      [r`U_{wy} = K_rU_d + K_sU_s`, ''],
      [r`g_m = \frac{I_{EE}}{2U_T},\ \ U_C = U_{CC} - R_C\frac{I_{EE}}{2}`, ''],
      [r`K_r = g_mR_C\ |\ \tfrac12 g_mR_C`, 'wyjście sym. | niesym.'],
      [r`K_s \approx \frac{R_C}{2R_E}`, 'R_E – źródło prądowe'],
      [r`\mathrm{CMRR} = \left|\frac{K_r}{K_s}\right|,\ \ 20\log\left|\frac{K_r}{K_s}\right|\ \mathrm{dB}`, ''],
    ],
  },
  {
    title: 'Wzmacniacz operacyjny',
    items: [
      [r`U_+ = U_-,\ \ I_+ = I_- = 0`, 'złote zasady'],
      [r`K = -R_2/R_1,\ \ R_{we} = R_1`, 'odwracający'],
      [r`K = 1 + R_2/R_1`, 'nieodwracający; wtórnik K = 1'],
      [r`U_{wy} = -R_f\sum U_i/R_i`, 'sumator'],
      [r`U_{wy} = \tfrac{R_2}{R_1}(U_2 - U_1)`, 'odejmujący'],
      [r`-\tfrac{1}{RC}\int U_{we}dt\ \ |\ \ -RC\tfrac{dU_{we}}{dt}`, 'integrator | różniczkujący'],
      [r`f_g = GBW/K,\ \ f_{max} = \frac{SR}{2\pi U_m}`, ''],
    ],
  },
  {
    title: 'Stabilizator ciągły',
    items: [
      [r`S_U = \frac{\Delta U_{we}}{\Delta U_{wy}}`, 'przy I = const, im więcej tym lepiej'],
      [r`R_{wy} = \frac{\Delta U_{wy}}{\Delta I_{wy}}`, 'im mniej tym lepiej'],
      [r`P_{str} = (U_{we}-U_{wy})I,\ \ \eta \approx \frac{U_{wy}}{U_{we}}`, ''],
      [r`R = \frac{U_{we\,min} - U_Z}{I_{Z\,min} + I_{L\,max}}`, 'Zener'],
      [r`U_{wy} = U_Z - 0{,}7`, 'z tranzystorem'],
      [r`U_{wy} = U_{ref}(1 + R_1/R_2)`, 'kompensacyjny'],
      [r`U_{wy} = 1{,}25(1 + R_2/R_1)`, 'LM317; 78xx – stałe xx V'],
    ],
  },
]
