// Podstawy elektroniki › Diody i tranzystory.
// Treść oparta na notatkach z wykładu (Wykład_tranzystor.pdf) + typowe pytania zaliczeniowe.
// Wyniki zadań liczone są tutaj, w kodzie – kroki rozwiązania używają tych samych liczb.
//
// Znaczniki w tekstach (komponent Rich): $…$ – wzór LaTeX, I_D – symbol z indeksem, **…** – pogrubienie.

import { WYKLAD_EXTRA } from '../testy/elektronika.js'

const r = String.raw

/** Liczba po polsku: 3 cyfry znaczące, przecinek dziesiętny. */
export function fmt(x, sig = 3) {
  if (x === 0) return '0'
  const a = Math.abs(x)
  const d = Math.max(0, sig - 1 - Math.floor(Math.log10(a)))
  let s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(Math.min(d, 6))
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '')
  return s.replace('-', '−').replace('.', ',')
}
/** To samo, ale do wzorów LaTeX ({,} zamiast przecinka). */
const t = (x, sig) => fmt(x, sig).replace('−', '-').replace(',', '{,}')

export const UT = 0.026 // potencjał termiczny w 300 K (w notatkach: 26 mV)

// ---------------------------------------------------------------------------
// Co trzeba umieć – na podstawie notatek (str. 18: „wymienić stany pracy”,
// „umieć ustalić stan pracy tranzystora”, „spadek napięcia na diodzie”; dopisek „ZAL!” przy tabeli stanów).
// ---------------------------------------------------------------------------
export const EXAM = [
  { t: 'Wymienić stany pracy tranzystora bipolarnego (aktywny, odcięcia, nasycenia, inwersyjny) i powiedzieć, jak spolaryzowane są złącza.', src: 'wykładowca', ch: 'bjt-stany' },
  { t: 'Ustalić stan pracy tranzystora w podanym układzie (policzyć I_B, porównać $\\beta I_B$ z $I_{C\\,sat}$).', src: 'wykładowca', ch: 'bjt-stany' },
  { t: 'Policzyć prąd i spadek napięcia na diodzie w modelu uproszczonym (0,7 V).', src: 'wykładowca', ch: 'dioda' },
  { t: 'Narysować i opisać charakterystykę diody, znać równanie Shockleya i $U_T \\approx 26$ mV.', src: 'notatki', ch: 'dioda' },
  { t: 'Model małosygnałowy: $r_d = nU_T/I_D$, $g_m = I_C/U_T$, $r_\\pi$, $r_{ce}$ – i kolejność analizy DC → AC.', src: 'notatki', ch: 'malosygnal' },
  { t: 'Tranzystor jako klucz: $I_{C\\,sat}$, $I_{B\\,min}$, $V_{we\\,sat}$.', src: 'notatki', ch: 'bjt-zastosowania' },
  { t: 'MOSFET: symbole, zakresy pracy (odcięcie, nasycenie, triodowy) i wzory na I_D.', src: 'notatki', ch: 'mos' },
  { t: 'Dioda Zenera i fotodioda – do czego służą, jak wygląda charakterystyka.', src: 'notatki + typowe pytania', ch: 'dioda-specjalne' },
  { t: 'MOS – model małosygnałowy (zakres pentodowy): $g_m = 2K(V_{GS} - V_{TH}) = 2\\sqrt{K I_D}$, $g_{ds} = \\lambda I_D$; typowe zastosowania MOS.', src: 'wykład sobotni', ch: 'mos-klucz' },
  { t: 'MOS jako klucz: odcięcie ($V_{we} < V_{TH}$ → I = 0) i głęboki zakres triodowy ($R_{DS} = 1/[2K(V_{GS} - V_{TH})]$, dzielnik napięcia).', src: 'wykład sobotni', ch: 'mos-klucz' },
  { t: 'Wzmacniacz operacyjny: wejścia (+)/(−), model $A V_d$, tabela parametrów idealny vs rzeczywisty, charakterystyka $V_{wy}(V_d)$, $V_{os}$.', src: 'wykład sobotni', ch: 'wzm-op' },
  { t: 'CMRR: $A_{cm} = V_{wy}/V_{we}$ (oba wejścia razem), $\\mathrm{CMRR} = |A/A_{cm}|$, $\\mathrm{CMRR_{dB}} = 20\\log|A/A_{cm}|$.', src: 'wykład sobotni', ch: 'wzm-op' },
]

// ---------------------------------------------------------------------------
// TEORIA
// ---------------------------------------------------------------------------
export const THEORY = [
  {
    id: 'dioda',
    title: 'Dioda półprzewodnikowa',
    short: 'Dioda',
    gnome: 'Dioda to „zawór” na prąd: przepuszcza od anody do katody, w drugą stronę – prawie nic. Na zaliczeniu najważniejsze: model 0,7 V i umiejętność policzenia prądu w prostym obwodzie.',
    blocks: [
      { h: 'Budowa i symbol' },
      { p: 'Dioda to **złącze p–n**. Obszar p to **anoda (A)**, obszar n to **katoda (K)**. Trójkąt w symbolu pokazuje kierunek, w którym płynie prąd (od A do K). Napięcie V_D mierzymy od anody do katody.' },
      { symbols: ['diode'] },
      { h: 'Równanie diody (Shockleya)' },
      { eq: r`I_D = I_S\left[\exp\!\left(\frac{V_D}{n\,U_T}\right) - 1\right]` },
      {
        list: [
          r`$I_S$ – teoretyczny **prąd nasycenia** (prąd wsteczny), bardzo mały (rzędu $10^{-12}$ A i mniej),`,
          r`$n$ – **współczynnik emisji**, $n \in \langle 1; 2\rangle$,`,
          r`$U_T$ – **potencjał termiczny**.`,
        ],
      },
      { eq: r`U_T = \frac{kT}{q} \approx 26\ \mathrm{mV}\ \ (T = 300\ \mathrm{K})`, note: 'k = 1,38·10⁻²³ J/K – stała Boltzmanna, T – temperatura w kelwinach, q = 1,6·10⁻¹⁹ C – ładunek elementarny.' },
      { h: 'Charakterystyka prądowo-napięciowa' },
      { plot: 'diode-iv' },
      {
        list: [
          '**Zakres zaporowy** ($V_D < 0$): płynie tylko maleńki prąd $-I_S$ – praktycznie zero.',
          '**Zakres przewodzenia**: od ok. **0,7 V** (krzem) prąd rośnie wykładniczo – bardzo szybko.',
          'Przy dużym napięciu wstecznym następuje **przebicie** (wykorzystuje je dioda Zenera).',
        ],
      },
      { h: 'Uproszczony model wielkosygnałowy (0,7 V)' },
      { plot: 'diode-model' },
      {
        list: [
          r`$V_D < 0{,}7$ V → dioda **nie przewodzi** → zastępujemy ją **przerwą** (rozwarcie), $I_D = 0$.`,
          r`Dioda przewodzi → zastępujemy ją **źródłem napięcia 0,7 V** (plus na anodzie).`,
        ],
      },
      { zal: r`**Spadek napięcia na przewodzącej diodzie = 0,7 V.** Napięcie na rezystorze to „reszta”: $U_R = E - 0{,}7$ V.` },
      {
        ex: {
          title: 'Przykład z wykładu: oblicz prąd płynący przez diodę',
          schem: { type: 'diode-r', p: { E: 'E = 5 V', R: 'R = 2 kΩ' } },
          lines: [
            { s: 'Diodę zastępujemy źródłem 0,7 V. Z prawa Kirchhoffa dla oczka:' },
            { eq: r`I_D = \frac{E - 0{,}7\ \mathrm{V}}{R} = \frac{5\ \mathrm{V} - 0{,}7\ \mathrm{V}}{2\ \mathrm{k\Omega}} = 2{,}15\ \mathrm{mA}` },
          ],
        },
      },
      { trap: 'Zawsze sprawdź założenie! Jeśli wyszło $I_D < 0$, dioda jednak nie przewodzi – wtedy $I_D = 0$, a całe napięcie odkłada się na diodzie.' },
      { h: 'Zastosowanie: prostownik jednopołówkowy' },
      { schem: { type: 'rectifier', p: { E: 'V_we', R: 'R' } } },
      { eq: r`V_{wy} = \begin{cases} 0 & \text{dla } V_{we} < 0{,}7\ \mathrm{V} \\ V_{we} - 0{,}7\ \mathrm{V} & \text{dla } V_{we} \ge 0{,}7\ \mathrm{V} \end{cases}` },
      { plot: 'rectifier' },
      { p: 'Na wyjściu zostają tylko „górki” sinusoidy, obniżone o 0,7 V. Ujemne połówki są obcinane do zera.' },
    ],
  },
  {
    id: 'dioda-specjalne',
    title: 'Dioda Zenera i fotodioda',
    short: 'Zener, fotodioda',
    gnome: 'Zwykła dioda boi się przebicia, a dioda Zenera z niego żyje! Pracuje w kierunku zaporowym i trzyma stałe napięcie – dlatego służy do stabilizacji.',
    blocks: [
      { symbols: ['zener', 'photo'] },
      { h: 'Dioda Zenera' },
      { plot: 'zener-iv' },
      {
        list: [
          'W kierunku przewodzenia zachowuje się jak zwykła dioda (0,7 V).',
          r`W kierunku zaporowym po przekroczeniu **napięcia Zenera** $V_Z$ następuje przebicie – napięcie prawie się nie zmienia, choć prąd rośnie.`,
          r`Żeby stabilizowała, musi płynąć prąd co najmniej $I_{Z\,min}$.`,
        ],
      },
      { h: 'Model uproszczony Zenera (trzy stany)' },
      {
        table: {
          head: ['Napięcie na diodzie', 'Stan', 'Zastępujemy'],
          rows: [
            ['$V_{AK} \\ge 0{,}7$ V', 'przewodzenie', 'źródło 0,7 V (plus na A)'],
            ['$-V_Z < V_{AK} < 0{,}7$ V', 'zatkanie', 'przerwa'],
            ['$V_{KA} = V_Z$', 'przebicie (praca Zenera)', 'źródło $V_Z$ (plus na K)'],
          ],
        },
      },
      { p: '**Zastosowanie:** stabilizator napięcia – rezystor szeregowy R plus dioda Zenera. Na wyjściu jest stałe $V_Z$, nawet gdy napięcie zasilania się waha.' },
      { schem: { type: 'zener', p: { E: 'E', R: 'R', RL: 'R_L' } } },
      { eq: r`I = \frac{E - V_Z}{R}, \qquad I_L = \frac{V_Z}{R_L}, \qquad I_Z = I - I_L` },
      { h: 'Fotodioda' },
      { plot: 'photo-iv' },
      {
        list: [
          r`Światło generuje w złączu prąd $I = f(\Phi)$ – w modelu to **źródło prądowe** równoległe do diody.`,
          'Im mocniejsze światło, tym charakterystyka przesuwa się niżej.',
          '**III ćwiartka** (polaryzacja zaporowa): fotodetektor – prąd proporcjonalny do natężenia światła.',
          '**IV ćwiartka** – **praca fotowoltaiczna**: dioda sama oddaje energię do obciążenia R (tak działa ogniwo słoneczne).',
        ],
      },
    ],
  },
  {
    id: 'malosygnal',
    title: 'Praca małosygnałowa i analiza DC/AC',
    short: 'Mały sygnał',
    gnome: 'Gdy na stałe napięcie nałożymy malutki sygnał zmienny, dioda (i tranzystor) zachowuje się jak zwykły rezystor. Jego wartość zależy od prądu stałego – dlatego ZAWSZE najpierw liczymy DC!',
    blocks: [
      { h: 'Punkt pracy i rezystancja dynamiczna' },
      { plot: 'diode-ss' },
      { p: 'Przez diodę płynie prąd stały I_D (punkt pracy Q) plus mały prąd zmienny i_d. Dla małych zmian charakterystykę zastępujemy **styczną** w punkcie pracy. Jej nachylenie to **konduktancja dynamiczna**:' },
      { eq: r`g_d = \frac{dI_D}{dV_D} = \frac{I_S \exp\left(\frac{V_D}{nU_T}\right)}{nU_T} = \frac{I_D + I_S}{nU_T} \approx \frac{I_D}{nU_T}` },
      { eq: r`r_d = \frac{1}{g_d} = \frac{n\,U_T}{I_D}`, note: 'I_D – prąd STAŁY (z analizy DC). Np. I_D = 1 mA, n = 1 → r_d = 26 Ω.' },
      { p: 'Model małosygnałowy diody = **rezystor** $r_d$.' },
      { h: 'Analiza małosygnałowa układów nieliniowych – algorytm' },
      {
        flow: [
          ['Analiza DC', 'Źródła AC zerujemy (napięciowe → zwarcie). Kondensatory = przerwa. Liczymy punkt pracy: I_D, I_B, I_C…'],
          ['Parametry małosygnałowe', 'Z prądów DC: $r_d = nU_T/I_D$, $g_m = I_C/U_T$, $r_\\pi = nU_T/I_B$, $r_{ce} = V_A/I_C$.'],
          ['Analiza AC', 'Źródła DC zerujemy (napięciowe → zwarcie do masy). Duże kondensatory ($C = \\infty$) = zwarcie. Rysujemy schemat zastępczy AC.'],
          ['Suma', 'Jeśli trzeba – sumujemy wyniki DC i AC (np. $V_D + v_d$).'],
        ],
      },
      {
        ex: {
          title: 'Przykład z wykładu: oblicz amplitudę napięcia na diodzie',
          schem: { type: 'diode-ac', p: { v: 'v = 10 mV', Rg: 'R_g = 50 Ω', RB: 'R_B = 4,3 kΩ', E: 'E = 5 V' } },
          lines: [
            { s: '**Krok 1 – DC** (źródło AC = 0, kondensator = przerwa):' },
            { eq: r`I_D = \frac{E - 0{,}7}{R_B} = \frac{5 - 0{,}7}{4{,}3\ \mathrm{k\Omega}} = 1\ \mathrm{mA}` },
            { s: '**Krok 2 – AC** (E = 0, czyli R_B do masy; C = zwarcie; dioda → r_d):' },
            { eq: r`r_d = \frac{nU_T}{I_D} = \frac{26\ \mathrm{mV}}{1\ \mathrm{mA}} = 26\ \Omega` },
            { eq: r`v_d = \frac{r_d \parallel R_B}{r_d \parallel R_B + R_g}\, v \approx \frac{r_d}{r_d + R_g}\, v = \frac{26}{26 + 50}\cdot 10\ \mathrm{mV} \approx 3{,}4\ \mathrm{mV}` },
          ],
        },
      },
    ],
  },
  {
    id: 'bjt',
    title: 'Tranzystor bipolarny – budowa i model',
    short: 'BJT – budowa',
    gnome: 'Tranzystorów jest kilka rodzin. Najpierw uporządkujmy je w drzewko, a potem zajrzyjmy do bipolarnego: dwa złącza p–n i trzy końcówki – kolektor, baza, emiter.',
    blocks: [
      { h: 'Podział tranzystorów' },
      { tree: true },
      { h: 'Tranzystor bipolarny (BJT): npn i pnp' },
      { symbols: ['npn', 'pnp'] },
      {
        list: [
          '**npn**: warstwy n–p–n. Strzałka na emiterze skierowana **na zewnątrz**.',
          '**pnp**: warstwy p–n–p. Strzałka skierowana **do środka**.',
          'Strzałka pokazuje kierunek prądu emitera (od p do n).',
          'Końcówki: **C – kolektor**, **B – baza** (środkowa, cienka warstwa), **E – emiter**.',
        ],
      },
      { p: 'W środku są dwa złącza p–n, czyli dwie „diody”: **DE** (baza–emiter, dioda emiterowa) i **DC** (baza–kolektor, dioda kolektorowa).' },
      { h: 'Model wielkosygnałowy Ebersa–Molla (npn)' },
      { em: true },
      {
        list: [
          r`Dwie diody: emiterowa (prąd $I_{DE}$) i kolektorowa (prąd $I_{DC}$).`,
          r`Dwa sterowane źródła prądowe: $\alpha_F I_{DE}$ (od strony kolektora) i $\alpha_R I_{DC}$ (od strony emitera).`,
          r`$\alpha_F$ – współczynnik wzmocnienia „w przód”, typowo **0,99 – 0,998**.`,
          r`$\alpha_R$ – współczynnik „wsteczny”, dużo mniejszy (w notatkach typ. ok. 0,7).`,
        ],
      },
      { h: 'Charakterystyki statyczne (układ WE)' },
      { plot: 'bjt-in' },
      { p: '**Wejściowa** $I_B = f(V_{BE})$ wygląda jak charakterystyka diody – „startuje” przy ok. 0,7 V. Podobnie **przejściowa** $I_C = f(V_{BE})$.' },
      { plot: 'bjt-ic-ib' },
      { p: '**Prądowa** $I_C = f(I_B)$ przy $V_{CE} = $ const to prosta. Jej nachylenie to **β**.' },
      { plot: 'bjt-out' },
      { p: '**Wyjściowa** $I_C = f(V_{CE})$ przy $I_B = $ const to rodzina krzywych. Przy małym $V_{CE}$ jest stromy fragment (nasycenie), dalej prawie poziomo (stan aktywny). Lekkie nachylenie wynika z **efektu Early\'ego** (napięcie $V_A$).' },
    ],
  },
  {
    id: 'bjt-stany',
    title: 'Stany pracy tranzystora bipolarnego',
    short: 'Stany pracy ★',
    star: true,
    gnome: 'To jest NAJWAŻNIEJSZY rozdział – wykładowca dopisał przy nim „ZAL!”. Trzeba umieć wymienić 4 stany i ustalić, w którym stanie pracuje tranzystor w układzie. Zapamiętaj tabelkę z plusami i minusami!',
    blocks: [
      { zal: 'Wykładowca: „wymienić stany pracy” i „umieć ustalić stan pracy tranzystora”.' },
      { h: 'Tabela stanów (plus = złącze spolaryzowane w kierunku przewodzenia)' },
      {
        table: {
          head: ['Stan', 'Złącze DE (B–E)', 'Złącze DC (B–C)', 'Zastosowanie'],
          rows: [
            ['**aktywny** (normalny)', '+ przewodzi', '− zaporowo', 'wzmacniacz (układy analogowe)'],
            ['**odcięcia** (zatkania)', '− zaporowo', '− zaporowo', 'klucz wyłączony (OFF)'],
            ['**nasycenia**', '+ przewodzi', '+ przewodzi', 'klucz włączony (ON)'],
            ['**inwersyjny** (aktywny odwrotny)', '− zaporowo', '+ przewodzi', 'rzadko – C i E zamieniają się rolami'],
          ],
        },
      },
      { trap: 'Ściągawka pamięciowa: aktywny „+ −”, odcięcie „− −”, nasycenie „+ +”, inwersja „− +”. Kolejność zawsze: najpierw DE, potem DC.' },
      { h: '1. Stan aktywny' },
      { eq: r`I_E = I_C + I_B, \qquad I_C = \alpha_F\, I_E` },
      { eq: r`\frac{I_C}{I_B} = \frac{\alpha_F}{1 - \alpha_F} = \beta \gg 1 \qquad\Rightarrow\qquad \boxed{I_C = \beta\, I_B}`, note: 'Np. α_F = 0,99 → β = 0,99/0,01 = 99. Model: dioda B–E (0,7 V) + źródło prądowe βI_B między C i E.' },
      { h: '2. Stan odcięcia' },
      { p: 'Złącza są spolaryzowane zaporowo, więc **„nic nie płynie”**: $I_B = I_C = I_E = 0$. Między C i E jest przerwa (klucz otwarty).' },
      { h: '3. Stan nasycenia' },
      { p: 'B–E zastępujemy źródłem **0,7 V**, a C–E **zwarciem** (klucz zamknięty, $V_{CE} \\approx 0$; w praktyce ok. 0,2 V). Prąd kolektora nie zależy już od $I_B$ – ogranicza go tylko obwód zewnętrzny.' },
      { h: '4. Stan inwersyjny' },
      { p: 'Kolektor pracuje jak emiter, a emiter jak kolektor. Źródło prądowe $\\alpha_R I_R$ działa w drugą stronę. Wzmocnienie jest małe, więc ten stan praktycznie się nie przydaje.' },
      { h: 'Jak USTALIĆ stan pracy? (npn, emiter na masie)' },
      {
        flow: [
          ['Sprawdź bazę', 'Jeśli $V_{we} < 0{,}7$ V (lub $I_B \\le 0$) → **odcięcie**: $I_B = I_C = 0$, $V_{CE} = V_{CC}$.'],
          ['Policz prąd bazy', '$I_B = \\dfrac{V_{we} - 0{,}7}{R_B}$'],
          ['Policz prąd nasycenia', '$I_{C\\,sat} = \\dfrac{V_{CC}}{R_C}$ – największy prąd, jaki obwód w ogóle przepuści ($V_{CE} \\approx 0$).'],
          ['Porównaj', 'Jeśli $\\beta I_B < I_{C\\,sat}$ → **aktywny**: $I_C = \\beta I_B$, $V_{CE} = V_{CC} - I_C R_C$. Jeśli $\\beta I_B \\ge I_{C\\,sat}$ → **nasycenie**: $I_C = I_{C\\,sat}$, $V_{CE} \\approx 0$.'],
        ],
      },
      { trap: 'Równoważny test: załóż stan aktywny i policz $V_{CE} = V_{CC} - \\beta I_B R_C$. Wyszło ujemne (albo prawie 0)? To nie może być stan aktywny – tranzystor jest w nasyceniu.' },
      { p: 'Dla **pnp** wszystko jest odwrotnie: napięcia i prądy mają przeciwne znaki ($V_{EB} = 0{,}7$ V, emiter na wyższym potencjale).' },
    ],
  },
  {
    id: 'bjt-zastosowania',
    title: 'BJT: model małosygnałowy i zastosowania',
    short: 'BJT – zastosowania',
    gnome: 'Tranzystor ma trzy główne zadania: klucz (włącz/wyłącz), źródło prądowe i wzmacniacz małych sygnałów. Do wzmacniacza potrzebny jest model małosygnałowy.',
    blocks: [
      { h: 'Model małosygnałowy (hybryd π)' },
      { hybrid: true },
      { eq: r`g_\pi = \frac{1}{r_\pi} = \frac{dI_B}{dV_{BE}} = \frac{I_B}{nU_T}`, note: 'Konduktancja wejściowa (B–E). Równoważnie r_π = β / g_m.' },
      { eq: r`g_m = \frac{dI_C}{dV_{BE}} = \frac{I_C}{U_T}`, note: 'Transkonduktancja – „ile mA prądu kolektora daje 1 V na bazie”. Źródło prądowe g_m·v_be.' },
      { eq: r`g_{ce} = \frac{1}{r_{ce}} = \frac{dI_C}{dV_{CE}} = \frac{I_C}{V_A}`, note: 'Konduktancja wyjściowa. V_A – napięcie Early\'ego, typ. 100 V (npn), 50 V (pnp).' },
      { h: '1. Tranzystor jako klucz' },
      { schem: { type: 'bjt-sw', p: { RB: 'R_B', RC: 'R_L' } } },
      {
        list: [
          '$V_{we}$ niskie → stan **odcięcia** → $I_C = 0$ (obciążenie wyłączone).',
          '$V_{we}$ wysokie → stan **nasycenia** → $I_C = I_{C\\,sat}$ (obciążenie włączone).',
        ],
      },
      { p: 'Jakie napięcie wejściowe wystarczy do nasycenia?' },
      { eq: r`I_{C\,sat} = \frac{V_{CC}}{R_L}, \qquad I_{B\,min} = \frac{I_{C\,sat}}{\beta} = \frac{V_{CC}}{\beta R_L}` },
      { eq: r`\boxed{V_{we\,sat} = I_{B\,min}\cdot R_B + 0{,}7\ \mathrm{V}}` },
      { h: '2. Tranzystor jako źródło prądowe' },
      { schem: { type: 'bjt-cs', p: { R1: 'R_1', R2: 'R_2', RE: 'R_E' } } },
      { p: 'Dzielnik $R_1, R_2$ ustala napięcie bazy. Emiter jest o 0,7 V niżej, więc prąd emitera zależy tylko od $R_E$. W stanie aktywnym prąd kolektora **nie zależy od obciążenia**:' },
      { eq: r`V_B = V_{CC}\frac{R_2}{R_1 + R_2}, \quad V_E = V_B - 0{,}7, \quad I_C \approx I_E = \frac{V_E}{R_E}`, note: 'Pomijamy mały prąd bazy (β duże).' },
      { h: '3. Wzmacniacz małych sygnałów (układ WE)' },
      { schem: { type: 'bjt-ce', p: { Rg: 'R_g', RB: 'R_B', RC: 'R_C', RL: 'R_L', beta: 'β', VA: 'V_A' } } },
      {
        list: [
          r`**Wzmocnienie napięciowe**: $K_u = \dfrac{v_{wy}}{v_{we}} = -g_m\,(r_{ce}\parallel R_C \parallel R_L)$. Minus oznacza odwrócenie fazy.`,
          r`**Rezystancja wejściowa**: $R_{we} = R_B \parallel r_\pi$.`,
          r`**Rezystancja wyjściowa**: $R_{wy} = R_C \parallel r_{ce}$.`,
          r`**Wzmocnienie skuteczne** (od źródła $e_g$): $K_{us} = \dfrac{v_{wy}}{e_g} = K_u\,\dfrac{R_{we}}{R_{we} + R_g}$.`,
        ],
      },
      { p: 'Pełne obliczenia dla przykładu z wykładu są w zadaniach (zadanie „Wzmacniacz WE z wykładu”).' },
    ],
  },
  {
    id: 'mos',
    title: 'Tranzystor MOS (MOSFET)',
    short: 'MOSFET',
    gnome: 'MOSFET steruje się NAPIĘCIEM bramki, a nie prądem jak bipolarny. Bramka jest odizolowana tlenkiem, więc I_G = 0. Uważaj na pułapkę: „nasycenie” w MOS to coś innego niż nasycenie w BJT!',
    blocks: [
      { h: 'Budowa i symbole' },
      { symbols: ['nmos', 'pmos', 'nmosd'] },
      {
        list: [
          '**G – bramka**, **D – dren**, **S – źródło**, **B – podłoże** (zwykle połączone ze źródłem).',
          'Budowa (kanał n): podłoże typu p, dwa obszary n⁺ (źródło i dren), nad kanałem bramka odizolowana warstwą **SiO₂**.',
          r`Bramka jest izolowana, więc $I_G = 0$ **zawsze**.`,
          '**Z kanałem wzbogacanym**: bez napięcia na bramce kanału nie ma (normalnie wyłączony). W symbolu kanał jest **przerywany**.',
          '**Z kanałem zubażanym**: kanał istnieje już przy $V_{GS} = 0$ (normalnie włączony). W symbolu linia **ciągła**.',
          'Typ n: strzałka podłoża do kanału. Typ p: strzałka od kanału.',
        ],
      },
      { h: 'Zakresy pracy (nMOS z kanałem wzbogacanym)' },
      { p: 'V_TH – **napięcie progowe** [V]. K – **parametr transkonduktancji** [mA/V²].' },
      {
        table: {
          head: ['Zakres', 'Warunki', 'Prąd drenu'],
          rows: [
            ['**odcięcia**', '$V_{GS} < V_{TH}$', '$I_D = 0$'],
            ['**nasycenia** (pentodowy)', '$V_{GS} \\ge V_{TH}$ i $V_{DS} \\ge V_{GS} - V_{TH}$', '$I_D = K(V_{GS} - V_{TH})^2$'],
            ['**triodowy** (liniowy)', '$V_{GS} \\ge V_{TH}$ i $V_{DS} < V_{GS} - V_{TH}$', '$I_D = 2K\\left[(V_{GS} - V_{TH})V_{DS} - \\tfrac12 V_{DS}^2\\right]$'],
          ],
        },
      },
      { eq: r`V_{DS} \to 0:\quad I_D \approx 2K(V_{GS} - V_{TH})\,V_{DS} \quad\Rightarrow\quad R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})}`, note: 'Przy małym V_DS tranzystor zachowuje się jak rezystor sterowany napięciem bramki (klucz MOS).' },
      { trap: '„Nasycenie” w MOSFET (prąd prawie nie zależy od V_DS) odpowiada stanowi AKTYWNEMU w BJT – tu MOS wzmacnia. Zakres „triodowy” w MOS odpowiada nasyceniu w BJT (klucz włączony).' },
      { h: 'Jak ustalić zakres pracy?' },
      {
        flow: [
          ['Próg', 'Jeśli $V_{GS} < V_{TH}$ → **odcięcie**, $I_D = 0$.'],
          ['Napięcie przesterowania', 'Policz $V_{GS} - V_{TH}$ (tzw. $V_{ov}$).'],
          ['Porównaj z V_DS', '$V_{DS} \\ge V_{GS} - V_{TH}$ → **nasycenie**; $V_{DS} < V_{GS} - V_{TH}$ → **triodowy**.'],
          ['Z rezystorem R_D', 'Załóż nasycenie, policz $I_D$, potem $V_{DS} = V_{DD} - I_D R_D$ i sprawdź warunek. Nie pasuje? Licz jako triodowy.'],
        ],
      },
      { h: 'Charakterystyki statyczne' },
      { plot: 'mos-transfer' },
      { p: '**Przejściowa** $I_D = f(V_{GS})$ to parabola $K(V_{GS} - V_{TH})^2$ od progu $V_{TH}$ (wzbogacany). Dla kanału zubażanego zaczyna się przy ujemnym $V_{GS}$.' },
      { plot: 'mos-out' },
      { p: '**Wyjściowa** $I_D = f(V_{DS})$ przy różnych $V_{GS}$. Przerywana parabola $V_{DS} = V_{GS} - V_{TH}$ oddziela zakres triodowy (po lewej) od nasycenia (po prawej).' },
    ],
  },
  {
    id: 'mos-klucz',
    title: 'MOS – model małosygnałowy i tranzystor jako klucz',
    short: 'MOS: klucz',
    gnome: 'Z sobotniego wykładu: MOS w dwóch rolach. Jako wzmacniacz (zakres pentodowy) zastępujemy go źródłem g_m·v_gs i konduktancją g_ds. Jako klucz – albo przerwa (odcięcie), albo malutki rezystor R_DS (głęboki zakres triodowy), który z R_obc robi dzielnik napięcia.',
    blocks: [
      { h: 'Model małosygnałowy MOSFET' },
      { p: 'Model jest **ważny w zakresie pentodowym** (= zakres nasycenia MOS, tam gdzie $I_D = K(V_{GS} - V_{TH})^2$). Bramka to przerwa ($I_G = 0$), między drenem a źródłem: sterowane źródło prądowe $g_m v_{gs}$ i równolegle konduktancja $g_{ds}$.' },
      { mosss: true },
      { h: 'Transkonduktancja' },
      { eq: r`g_m = \frac{dI_D}{dV_{GS}} = \frac{d}{dV_{GS}}\Big[K(V_{GS} - V_{TH})^2\Big] = 2K(V_{GS} - V_{TH}) = 2\sqrt{K I_D}`, note: r`Ostatnia postać, bo z nasycenia: $\sqrt{I_D/K} = V_{GS} - V_{TH}$.` },
      { trap: 'W notatkach z tablicy przy $g_m = 2(V_{GS} - V_{TH})$ zgubiło się **K**. Poprawnie: $g_m = 2K(V_{GS} - V_{TH})$. Sprawdź jednostki: mA/V² · V = mA/V, czyli konduktancja.' },
      { h: 'Konduktancja wyjściowa' },
      { eq: r`g_{ds} = \frac{dI_D}{dV_{DS}} = \lambda I_D \qquad r_{ds} = \frac{1}{g_{ds}} = \frac{1}{\lambda I_D}`, note: r`λ – współczynnik modulacji długości kanału. Typowo $\lambda \approx 0{,}01\ \mathrm{V^{-1}}$ (kanał n), $\lambda \approx 0{,}02\ \mathrm{V^{-1}}$ (kanał p).` },
      { trap: r`Na tablicy zapisano $g_{ds} = 1/(\lambda I_D)$ – to jest **rezystancja** $r_{ds}$. Konduktancja to odwrotność: $g_{ds} = \lambda I_D$ (wynika z $I_D = K(V_{GS} - V_{TH})^2(1 + \lambda V_{DS})$). Na teście sprawdź, czy pytają o g czy o r.` },
      { h: 'Typowe zastosowania MOS' },
      { list: ['**klucz** (przełącznik),', '**wzmacniacz małych sygnałów**,', '**źródło prądowe**,', '**regulowana / sterowana rezystancja**.'] },
      { h: 'Tranzystor MOS jako klucz' },
      { schem: { type: 'mos-rd', p: { RD: 'R_obc', VG: 'V_we', VDD: '+V_DD' } } },
      {
        table: {
          head: ['Sytuacja', 'Zakres', 'Schemat zastępczy', 'Wynik'],
          rows: [
            ['$V_{we} < V_{TH}$', '**odcięcia**', 'tranzystor = **przerwa**', '$I = 0$, $V_{DS} = V_{DD}$ (klucz otwarty)'],
            ['$V_{we} \\gg V_{TH}$', '**głęboki triodowy**', 'tranzystor = **rezystor** $R_{DS}$', '$V_{DS} \\approx 0$ (klucz zamknięty)'],
          ],
        },
      },
      { eq: r`R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})}`, note: 'Bramka podłączona do wejścia, źródło do masy → $V_{GS} = V_{we}$.' },
      { p: 'Gdy klucz jest zamknięty, **$R_{obc}$ i $R_{DS}$ tworzą dzielnik napięcia**. Ponieważ $R_{DS} \\ll R_{obc}$, napięcie na kluczu jest bliskie zera:' },
      { eq: r`V_{DS} = \frac{R_{DS}}{R_{DS} + R_{obc}}\cdot V_{DD} \;\to\; 0` },
      {
        ex: {
          title: 'Przykład z wykładu: oblicz napięcie na zamkniętym kluczu',
          schem: { type: 'mos-rd', p: { RD: 'R_obc = 1 kΩ', VG: 'V_we = 5 V', VDD: '+V_DD = 10 V' } },
          lines: [
            { s: 'Dane: $K = 10\\ \\mathrm{mA/V^2}$, $V_{TH} = 1$ V, $V_{we} = 5$ V, $V_{DD} = 10$ V, $R_{obc} = 1$ kΩ.' },
            { eq: r`R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})} = \frac{1}{2\cdot 10\,\frac{\mathrm{mA}}{\mathrm{V^2}}\,(5\ \mathrm{V} - 1\ \mathrm{V})} = \frac{1}{0{,}08\ \mathrm{A/V}} = 12{,}5\ \Omega` },
            { eq: r`V_{DS} = \frac{R_{DS}}{R_{DS} + R_{obc}}\cdot V_{DD} = \frac{12{,}5}{12{,}5 + 1000}\cdot 10\ \mathrm{V} \approx 123\ \mathrm{mV}\ \ (\text{na tablicy zaokrąglone do} \approx 125\ \mathrm{mV})` },
          ],
        },
      },
      { zal: 'Klucz MOS: **odcięcie → przerwa, I = 0**; **głęboki triodowy → $R_{DS} = 1/[2K(V_{GS} - V_{TH})]$** i dzielnik napięcia z $R_{obc}$.' },
    ],
  },
  {
    id: 'wzm-op',
    title: 'Wzmacniacze operacyjne',
    short: 'Wzm. operacyjne',
    gnome: 'Wzmacniacz operacyjny wzmacnia RÓŻNICĘ napięć między wejściem (+) a (−). Idealny ma wszystko „nieskończone” poza rezystancją wyjściową, która jest zerowa. Tabelkę idealny/rzeczywisty warto wykuć – to pewne pytania testowe.',
    blocks: [
      { h: 'Symbol i wejścia' },
      { opamp: 'symbol' },
      {
        list: [
          '**(+) – wejście nieodwracające**: sygnał na wyjściu ma ten sam znak.',
          '**(−) – wejście odwracające**: sygnał na wyjściu jest odwrócony.',
          'Zasilanie $\\pm V_{zas}$ – wyjście nie może wyjść poza te napięcia (**nasycenie**).',
        ],
      },
      { h: 'Model: źródło sterowane napięciem różnicowym' },
      { opamp: 'model' },
      { eq: r`V_d = V_{+} - V_{-}, \qquad V_{wy} = A\cdot V_d`, note: r`Idealny wzmacniacz: wzmocnienie nieskończenie duże, $A \to \infty$.` },
      { h: 'Parametry: idealny i rzeczywisty' },
      {
        table: {
          head: ['Parametr', 'Idealny', 'Rzeczywisty'],
          rows: [
            ['wzmocnienie napięciowe $A$', '$\\infty$', '$10^4 \\div 10^6$ V/V'],
            ['rezystancja wejściowa różnicowa', '$\\infty$', '1 MΩ ÷ 1 TΩ'],
            ['rezystancja wewnętrzna (wyjściowa)', '**0**', 'typowo 50 Ω'],
            ['pasmo (do 0 dB)', '$\\infty$', '1 MHz ÷ 100 MHz'],
            ['CMRR', '$\\infty$', '100 ÷ 120 dB'],
          ],
        },
      },
      { trap: 'Jedyny parametr idealnego wzmacniacza równy **zero** to rezystancja wyjściowa (wewnętrzna). Reszta → ∞.' },
      { h: 'Charakterystyka przejściowa' },
      { plot: 'opamp-vtc' },
      {
        list: [
          'W zakresie liniowym $V_{wy} = A V_d$ – nachylenie prostej to **A**. Idealny element: prosta przechodzi przez zero.',
          'Wyjście nasyca się na poziomie $+V_{zas}$ lub $-V_{zas}$. Przy dużym A wystarczą mikrowolty, żeby dojść do nasycenia.',
          '**Rzeczywisty element**: charakterystyka jest przesunięta o $V_{os}$ – **wejściowe napięcie niezrównoważenia** (offset). Tyle trzeba podać na wejście, żeby na wyjściu było 0.',
        ],
      },
      { h: 'Wzmocnienie sumacyjne (sygnału wspólnego) i CMRR' },
      { opamp: 'cm' },
      { p: 'Oba wejścia zwieramy i podajemy na nie **ten sam** sygnał $V_{we}$. Idealny wzmacniacz da wtedy $V_{wy} = 0$ (bo $V_d = 0$), rzeczywisty – trochę przepuści:' },
      { eq: r`A_{Vcm} = \frac{V_{wy}}{V_{we}}`, note: 'wzmocnienie sumacyjne (sygnału wspólnego, ang. common mode).' },
      { p: '**Współczynnik tłumienia sygnału sumacyjnego** (CMRR) – ile razy wzmocnienie różnicowe jest większe od sumacyjnego:' },
      { eq: r`\mathrm{CMRR} = \left|\frac{A}{A_{Vcm}}\right| \qquad \mathrm{CMRR_{dB}} = 20\log\left|\frac{A}{A_{Vcm}}\right|` },
      { p: 'Ściąga do decybeli: $10^4 \\to 80$ dB, $10^5 \\to 100$ dB, $10^6 \\to 120$ dB (każde ×10 to +20 dB).' },
      { zal: '**CMRR = |A / A_cm|**, w dB: **20·log|A / A_cm|**. Idealnie CMRR → ∞ (sygnał wspólny całkowicie stłumiony).' },
    ],
  },
]

// ---------------------------------------------------------------------------
// PYTANIA TEORETYCZNE (jednokrotny wybór). zal: true – z listy wykładowcy.
// ---------------------------------------------------------------------------
export const QUIZ = [
  { topic: 'dioda', q: 'Jak nazywają się końcówki diody i w którą stronę przewodzi?', opts: ['Anoda i katoda; przewodzi od anody do katody', 'Anoda i katoda; przewodzi od katody do anody', 'Baza i emiter; przewodzi od bazy do emitera', 'Dren i źródło; przewodzi od drenu do źródła'], a: 0, why: 'Anoda to obszar p, katoda to n. Trójkąt w symbolu wskazuje kierunek prądu: A → K.' },
  { topic: 'dioda', zal: true, q: 'Jaki spadek napięcia przyjmujemy na przewodzącej diodzie krzemowej w modelu uproszczonym?', opts: ['0 V', 'ok. 0,7 V', 'ok. 5 V', '26 mV'], a: 1, why: 'Model wielkosygnałowy: przewodząca dioda = źródło 0,7 V. 26 mV to potencjał termiczny U_T.' },
  { topic: 'dioda', q: 'Ile wynosi potencjał termiczny U_T w temperaturze 300 K?', opts: ['ok. 0,7 V', 'ok. 26 mV', 'ok. 1,38 V', 'ok. 2,6 V'], a: 1, why: '$U_T = kT/q = 1{,}38\\cdot10^{-23}\\cdot 300 / 1{,}6\\cdot10^{-19} \\approx 26$ mV.' },
  { topic: 'dioda', q: 'Który wzór opisuje prąd diody (równanie Shockleya)?', opts: ['$I_D = V_D / R$', '$I_D = I_S[\\exp(V_D/nU_T) - 1]$', '$I_D = K(V_D - V_{TH})^2$', '$I_D = \\beta I_S$'], a: 1, why: 'Prąd rośnie wykładniczo z napięciem. I_S – prąd nasycenia, n – współczynnik emisji (1…2), U_T – potencjał termiczny.' },
  { topic: 'dioda', q: 'Jaki prąd płynie przez diodę spolaryzowaną zaporowo (przed przebiciem)?', opts: ['Bardzo duży', 'Praktycznie zero – tylko maleńki prąd $-I_S$', 'Zawsze 1 mA', 'Prąd równy $E/R$'], a: 1, why: 'Dla V_D < 0 eksponenta znika i zostaje $I_D \\approx -I_S$ – to pikoampery. W modelu uproszczonym: przerwa.' },
  { topic: 'dioda', q: 'Czym zastępujemy diodę NIEprzewodzącą w modelu uproszczonym?', opts: ['Zwarciem', 'Źródłem 0,7 V', 'Przerwą (rozwarciem)', 'Rezystorem 26 Ω'], a: 2, why: 'Gdy V_D < 0,7 V, prąd nie płynie – dioda to przerwa.' },
  { topic: 'dioda', q: 'Ile wynosi napięcie wyjściowe prostownika jednopołówkowego dla V_we ≥ 0,7 V?', opts: ['V_we', 'V_we − 0,7 V', '0', '0,7 V'], a: 1, why: 'Dioda „zjada” 0,7 V, reszta odkłada się na rezystorze: V_wy = V_we − 0,7 V. Dla V_we < 0,7 V jest 0.' },
  { topic: 'dioda', q: 'Do czego służy dioda Zenera?', opts: ['Do wzmacniania sygnałów', 'Do stabilizacji napięcia – pracuje w zakresie przebicia', 'Do generowania światła', 'Do prostowania prądów wielkiej częstotliwości'], a: 1, why: 'W kierunku zaporowym, po przekroczeniu V_Z, napięcie prawie się nie zmienia – układ R + Zener to prosty stabilizator.' },
  { topic: 'dioda', q: 'W jakim kierunku pracuje dioda Zenera jako stabilizator?', opts: ['W kierunku przewodzenia', 'W kierunku zaporowym (przebicie)', 'Bez polaryzacji', 'Tylko przy prądzie zmiennym'], a: 1, why: 'Katoda na wyższym potencjale, napięcie = V_Z. Trzeba też zapewnić prąd ≥ I_Z min.' },
  { topic: 'dioda', q: 'Czym zastępujemy fotodiodę w modelu?', opts: ['Źródłem prądowym $I = f(\\Phi)$ równoległym do diody', 'Samym rezystorem', 'Kondensatorem', 'Źródłem napięcia 0,7 V'], a: 0, why: 'Światło generuje prąd proporcjonalny do natężenia oświetlenia – charakterystyka przesuwa się w dół.' },
  { topic: 'dioda', q: 'W której ćwiartce charakterystyki fotodioda pracuje fotowoltaicznie (jak ogniwo słoneczne)?', opts: ['I', 'II', 'III', 'IV'], a: 3, why: 'W IV ćwiartce napięcie jest dodatnie, a prąd ujemny, więc dioda oddaje moc do obciążenia. III ćwiartka to praca jako fotodetektor.' },
  { topic: 'mały sygnał', q: 'Rezystancja dynamiczna (małosygnałowa) diody wynosi:', opts: ['$r_d = nU_T / I_D$', '$r_d = 0{,}7\\ \\mathrm{V} / I_D$', '$r_d = I_D / nU_T$', '$r_d = E / I_D$'], a: 0, why: 'To odwrotność nachylenia charakterystyki w punkcie pracy. Np. 26 mV / 1 mA = 26 Ω.' },
  { topic: 'mały sygnał', q: 'Od czego zaczynamy analizę małosygnałową układu z diodą lub tranzystorem?', opts: ['Od analizy AC', 'Od analizy DC – wyznaczenia punktu pracy', 'Od zsumowania wyników', 'Od pomiaru β'], a: 1, why: 'Parametry małosygnałowe (r_d, g_m, r_π) zależą od prądów stałych, więc najpierw DC (źródła AC wyzerowane), potem AC.' },
  { topic: 'mały sygnał', q: 'Co robimy ze źródłem napięcia stałego w analizie AC?', opts: ['Zostawiamy bez zmian', 'Zastępujemy przerwą', 'Zerujemy – zastępujemy zwarciem', 'Podwajamy'], a: 2, why: 'W analizie AC liczymy tylko zmiany. Stałe źródło napięcia nie ma składowej zmiennej, więc zostaje zwarciem (do masy).' },
  { topic: 'mały sygnał', q: 'Jak traktujemy duży kondensator sprzęgający (C = ∞) w analizie DC, a jak w AC?', opts: ['DC – zwarcie, AC – przerwa', 'DC – przerwa, AC – zwarcie', 'W obu przerwa', 'W obu zwarcie'], a: 1, why: 'Kondensator nie przepuszcza prądu stałego (przerwa), a dla sygnału o dużej pojemności ma znikomą reaktancję (zwarcie).' },
  { topic: 'MOS', q: 'Które tranzystory należą do unipolarnych (polowych)?', opts: ['npn i pnp', 'JFET i MOSFET', 'Tylko npn', 'Diody Zenera'], a: 1, why: 'Podział: bipolarne (npn, pnp) i unipolarne/polowe: złączowe (JFET) oraz z izolowaną bramką (MOS) – z kanałem wzbogacanym lub zubażanym.' },
  { topic: 'BJT', q: 'Jak nazywają się końcówki tranzystora bipolarnego?', opts: ['Bramka, dren, źródło', 'Baza, kolektor, emiter', 'Anoda, katoda, bramka', 'Baza, dren, emiter'], a: 1, why: 'B – baza, C – kolektor, E – emiter. Bramka/dren/źródło to MOSFET.' },
  { topic: 'BJT', q: 'Po czym na symbolu odróżnisz tranzystor npn od pnp?', opts: ['Po grubości bazy', 'Po strzałce na emiterze: npn – na zewnątrz, pnp – do środka', 'Po strzałce na kolektorze', 'Nie da się odróżnić'], a: 1, why: 'Strzałka na emiterze pokazuje kierunek prądu (od p do n).' },
  { topic: 'BJT', zal: true, q: 'Wymień stany pracy tranzystora bipolarnego. Która lista jest pełna i poprawna?', opts: ['aktywny, odcięcia, nasycenia, inwersyjny', 'odcięcia, triodowy, nasycenia', 'przewodzenia i zaporowy', 'aktywny, pasywny, reaktywny'], a: 0, why: 'Cztery stany wynikają z kombinacji polaryzacji dwóch złączy (DE i DC). Triodowy to zakres MOSFET-a.' },
  { topic: 'BJT', zal: true, q: 'W stanie AKTYWNYM złącza są spolaryzowane:', opts: ['DE zaporowo, DC zaporowo', 'DE w kierunku przewodzenia, DC zaporowo', 'DE i DC w kierunku przewodzenia', 'DE zaporowo, DC w kierunku przewodzenia'], a: 1, why: 'Aktywny = „+ −”. To stan wzmacniania: I_C = βI_B.' },
  { topic: 'BJT', zal: true, q: 'W stanie NASYCENIA złącza są spolaryzowane:', opts: ['+ −', '− −', '+ +', '− +'], a: 2, why: 'Oba złącza przewodzą. C–E to prawie zwarcie (V_CE ≈ 0…0,2 V), klucz włączony.' },
  { topic: 'BJT', zal: true, q: 'W stanie ODCIĘCIA:', opts: ['Płynie maksymalny prąd kolektora', 'Prądy są praktycznie równe zeru, oba złącza zaporowo', 'I_C = βI_B', 'V_CE ≈ 0'], a: 1, why: 'Odcięcie = „− −”, nic nie płynie. Klucz wyłączony, V_CE = V_CC.' },
  { topic: 'BJT', zal: true, q: 'Stan inwersyjny to:', opts: ['DE +, DC −', 'DE −, DC −', 'DE +, DC +', 'DE −, DC +'], a: 3, why: 'Kolektor i emiter zamieniają się rolami. β jest wtedy małe – stan rzadko używany.' },
  { topic: 'BJT', zal: true, q: 'W jakim stanie pracuje tranzystor we WZMACNIACZU, a w jakim jako KLUCZ w układach cyfrowych?', opts: ['Wzmacniacz – nasycenie; klucz – aktywny', 'Wzmacniacz – aktywny; klucz – odcięcie i nasycenie', 'Oba – inwersyjny', 'Wzmacniacz – odcięcie; klucz – aktywny'], a: 1, why: 'Wzmacnia w stanie aktywnym (I_C = βI_B). Klucz przełącza między odcięciem (OFF) i nasyceniem (ON).' },
  { topic: 'BJT', q: 'Jaki jest związek między α a β?', opts: ['$\\beta = \\alpha/(1-\\alpha)$', '$\\beta = 1 - \\alpha$', '$\\beta = \\alpha^2$', '$\\beta = 1/\\alpha$'], a: 0, why: 'Z $I_E = I_C + I_B$ i $I_C = \\alpha I_E$. Dla α = 0,99: β = 99.' },
  { topic: 'BJT', q: 'Jakie są typowe wartości α_F?', opts: ['0,1 – 0,5', '0,99 – 0,998', '10 – 100', 'dokładnie 1'], a: 1, why: 'Prawie cały prąd emitera dociera do kolektora. Stąd duże β (100–500).' },
  { topic: 'BJT', zal: true, q: 'Tranzystor (β = 100, V_CC = 10 V, R_C = 1 kΩ) ma prąd bazy I_B = 0,5 mA. W jakim jest stanie?', opts: ['Aktywnym, I_C = 50 mA', 'Nasycenia – βI_B = 50 mA > I_C sat = 10 mA', 'Odcięcia', 'Inwersyjnym'], a: 1, why: 'Obwód przepuści co najwyżej $I_{C\\,sat} = V_{CC}/R_C = 10$ mA. Skoro βI_B = 50 mA > 10 mA – nasycenie, I_C = 10 mA.' },
  { topic: 'BJT', zal: true, q: 'Napięcie na wejściu klucza z tranzystorem npn wynosi 0,3 V (emiter na masie). Stan pracy?', opts: ['Aktywny', 'Nasycenie', 'Odcięcie', 'Inwersyjny'], a: 2, why: 'Złącze B–E potrzebuje ok. 0,7 V, żeby przewodzić. 0,3 V to za mało – I_B = 0, odcięcie.' },
  { topic: 'BJT', q: 'Charakterystyka wejściowa tranzystora bipolarnego I_B = f(V_BE) przypomina:', opts: ['Prostą przez zero', 'Charakterystykę diody (start ok. 0,7 V)', 'Parabolę od V_TH', 'Linię poziomą'], a: 1, why: 'Złącze B–E to dioda – wykładniczy wzrost po ok. 0,7 V.' },
  { topic: 'BJT', q: 'Co pokazuje nachylenie charakterystyki I_C = f(I_B)?', opts: ['Napięcie Early\'ego', 'Współczynnik wzmocnienia prądowego β', 'Rezystancję r_d', 'Napięcie progowe'], a: 1, why: 'W stanie aktywnym I_C = βI_B – prosta o nachyleniu β.' },
  { topic: 'BJT', q: 'Transkonduktancja tranzystora bipolarnego to:', opts: ['$g_m = I_C/U_T$', '$g_m = U_T/I_C$', '$g_m = \\beta/I_B$', '$g_m = V_A/I_C$'], a: 0, why: 'Np. I_C = 1 mA → g_m = 1/26 S ≈ 38,5 mS. Natomiast r_ce = V_A/I_C.' },
  { topic: 'BJT', q: 'Co to jest napięcie Early\'ego V_A?', opts: ['Napięcie progowe MOSFET-a', 'Parametr opisujący nachylenie charakterystyk wyjściowych, r_ce = V_A/I_C', 'Napięcie przebicia diody', 'Spadek na złączu B–E'], a: 1, why: 'Typowo ok. 100 V dla npn i 50 V dla pnp. Im większe, tym bardziej płaskie charakterystyki wyjściowe.' },
  { topic: 'BJT', q: 'Ile wynosi wzmocnienie napięciowe wzmacniacza WE?', opts: ['$K_u = -g_m (r_{ce}\\parallel R_C \\parallel R_L)$', '$K_u = \\beta$', '$K_u = R_C/R_B$', '$K_u = +g_m R_g$'], a: 0, why: 'Minus oznacza odwrócenie fazy (o 180°).' },
  { topic: 'BJT', q: 'Tranzystor jako źródło prądowe (dzielnik R1, R2 i R_E): od czego zależy prąd kolektora?', opts: ['Od rezystancji obciążenia', 'Od V_B i R_E – prawie nie zależy od obciążenia', 'Tylko od β', 'Od pojemności'], a: 1, why: '$I_C \\approx (V_B - 0{,}7)/R_E$, dopóki tranzystor jest w stanie aktywnym.' },
  { topic: 'MOS', q: 'Jak nazywają się końcówki tranzystora MOS?', opts: ['Bramka (G), dren (D), źródło (S), podłoże (B)', 'Baza, kolektor, emiter', 'Anoda, katoda', 'Bramka, kolektor, emiter'], a: 0, why: 'G – gate, D – drain, S – source, B – bulk (podłoże).' },
  { topic: 'MOS', q: 'Ile wynosi prąd bramki MOSFET-a?', opts: ['β razy prąd drenu', 'Praktycznie zero – bramka jest odizolowana tlenkiem SiO₂', 'Tyle samo co prąd drenu', '0,7 mA'], a: 1, why: 'MOSFET steruje się napięciem – I_G = 0.' },
  { topic: 'MOS', q: 'Czym różni się MOSFET z kanałem wzbogacanym od zubażanego?', opts: ['Wzbogacany przewodzi już przy V_GS = 0', 'Wzbogacany nie ma kanału przy V_GS = 0 (normalnie wyłączony); zubażany ma (normalnie włączony)', 'Nie różnią się', 'Zubażany nie ma bramki'], a: 1, why: 'W symbolu: wzbogacany – kanał przerywany, zubażany – ciągły.' },
  { topic: 'MOS', q: 'Kiedy nMOS jest w zakresie odcięcia?', opts: ['$V_{GS} < V_{TH}$', '$V_{DS} < V_{GS} - V_{TH}$', '$V_{GS} > V_{TH}$', '$V_{DS} = 0$'], a: 0, why: 'Poniżej napięcia progowego kanał nie powstaje: I_D = 0.' },
  { topic: 'MOS', q: 'Warunki zakresu NASYCENIA nMOS:', opts: ['$V_{GS} < V_{TH}$', '$V_{GS} \\ge V_{TH}$ i $V_{DS} \\ge V_{GS} - V_{TH}$', '$V_{GS} \\ge V_{TH}$ i $V_{DS} < V_{GS} - V_{TH}$', '$V_{DS} < 0$'], a: 1, why: 'Wtedy $I_D = K(V_{GS} - V_{TH})^2$ – prąd prawie nie zależy od V_DS.' },
  { topic: 'MOS', q: 'Wzór na prąd drenu w zakresie nasycenia:', opts: ['$I_D = K(V_{GS} - V_{TH})^2$', '$I_D = \\beta I_G$', '$I_D = 2K(V_{GS}-V_{TH})V_{DS}$', '$I_D = I_S \\exp(V_{GS}/U_T)$'], a: 0, why: 'K – parametr transkonduktancji. Wzór 2K(V_GS−V_TH)V_DS opisuje zakres triodowy przy małym V_DS.' },
  { topic: 'MOS', q: 'Zakres „nasycenia” MOSFET-a odpowiada w tranzystorze bipolarnym stanowi:', opts: ['Nasycenia', 'Aktywnemu', 'Odcięcia', 'Inwersyjnemu'], a: 1, why: 'Pułapka nazw! W MOS „nasycenie” = prąd się nasyca (nie rośnie z V_DS) – to praca wzmacniająca, jak stan aktywny BJT.' },
  { topic: 'MOS', q: 'Jak zachowuje się MOSFET w zakresie triodowym przy bardzo małym V_DS?', opts: ['Jak przerwa', 'Jak rezystor sterowany napięciem $R_{DS} = 1/[2K(V_{GS}-V_{TH})]$', 'Jak źródło napięcia 0,7 V', 'Jak dioda Zenera'], a: 1, why: 'I_D ≈ 2K(V_GS − V_TH)·V_DS – prąd proporcjonalny do napięcia, czyli rezystor.' },
  { sob: true, topic: 'MOS', q: 'W jakim zakresie pracy MOSFET-a obowiązuje model małosygnałowy $g_m v_{gs}$ ∥ $g_{ds}$?', opts: ['W zakresie odcięcia', 'W zakresie pentodowym (nasycenia)', 'W głębokim zakresie triodowym', 'W każdym zakresie'], a: 1, why: 'Model wyprowadza się ze wzoru $I_D = K(V_{GS} - V_{TH})^2$ – a ten opisuje zakres pentodowy (nasycenia MOS).' },
  { sob: true, topic: 'MOS', q: 'Transkonduktancja MOSFET-a w zakresie nasycenia wynosi:', opts: ['$g_m = 2K(V_{GS} - V_{TH}) = 2\\sqrt{K I_D}$', '$g_m = I_C / U_T$', '$g_m = K(V_{GS} - V_{TH})^2$', '$g_m = \\lambda I_D$'], a: 0, why: 'To pochodna $dI_D/dV_{GS}$ wzoru $K(V_{GS} - V_{TH})^2$. $I_C/U_T$ to g_m tranzystora bipolarnego, $\\lambda I_D$ to g_ds.' },
  { sob: true, topic: 'MOS', q: 'Konduktancja wyjściowa $g_{ds}$ MOSFET-a to:', opts: ['$dI_D/dV_{GS}$', '$dI_D/dV_{DS} = \\lambda I_D$', '$1/R_{obc}$', '$2K(V_{GS} - V_{TH})$'], a: 1, why: 'g_ds opisuje, jak prąd drenu zależy od V_DS (modulacja długości kanału). Jej odwrotność to $r_{ds} = 1/(\\lambda I_D)$.' },
  { sob: true, topic: 'MOS', q: 'Typowa wartość współczynnika λ dla MOSFET-a z kanałem n to:', opts: ['0,01 V⁻¹', '26 mV', '100 V', '0,7 V'], a: 0, why: 'Z wykładu: λ ≈ 0,01 V⁻¹ (kanał n), λ ≈ 0,02 V⁻¹ (kanał p).' },
  { sob: true, topic: 'MOS', q: 'Które z poniższych NIE jest typowym zastosowaniem tranzystora MOS wymienionym na wykładzie?', opts: ['klucz', 'wzmacniacz małych sygnałów', 'źródło prądowe', 'prostownik jednopołówkowy'], a: 3, why: 'Wymienione zastosowania: klucz, wzmacniacz małych sygnałów, źródło prądowe, regulowana/sterowana rezystancja. Prostownik buduje się z diod.' },
  { sob: true, topic: 'MOS', q: 'Klucz MOS z $V_{we} < V_{TH}$ – czym zastępujemy tranzystor?', opts: ['Przerwą – zakres odcięcia, I = 0', 'Zwarciem', 'Rezystorem R_DS', 'Źródłem 0,7 V'], a: 0, why: 'Poniżej progu kanału nie ma, prąd nie płynie, a całe V_DD odkłada się na tranzystorze.' },
  { sob: true, topic: 'MOS', q: 'Klucz MOS z $V_{we} \\gg V_{TH}$ pracuje w zakresie:', opts: ['odcięcia', 'nasycenia', 'głębokim triodowym – jak mały rezystor $R_{DS}$', 'przebicia'], a: 2, why: 'Tranzystor jest „zamknięty”: $R_{DS} = 1/[2K(V_{GS} - V_{TH})]$, a z $R_{obc}$ tworzy dzielnik napięcia.' },
  { sob: true, topic: 'MOS', q: 'Zamknięty klucz MOS: $R_{DS} = 10\\ \\Omega$, $R_{obc} = 990\\ \\Omega$, $V_{DD} = 10$ V. Ile wynosi $V_{DS}$?', opts: ['10 V', '0,1 V', '9,9 V', '0 V'], a: 1, why: '$V_{DS} = \\frac{10}{10 + 990}\\cdot 10 = 0{,}1$ V – dzielnik napięcia.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Wejście oznaczone „+” we wzmacniaczu operacyjnym to wejście:', opts: ['odwracające', 'nieodwracające', 'zasilające', 'masy'], a: 1, why: '(+) – nieodwracające, (−) – odwracające.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Wzmacniacz operacyjny wzmacnia:', opts: ['sumę napięć wejściowych', 'różnicę napięć $V_d = V_+ - V_-$', 'tylko napięcie na wejściu (+)', 'prąd wejściowy'], a: 1, why: 'Model: źródło napięcia $A V_d$ sterowane napięciem różnicowym.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Rezystancja wyjściowa (wewnętrzna) IDEALNEGO wzmacniacza operacyjnego wynosi:', opts: ['∞', '0', '50 Ω', '1 MΩ'], a: 1, why: 'Idealny: A, R_we, pasmo, CMRR → ∞, ale R_wy = 0. Rzeczywisty ma typowo ok. 50 Ω.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Typowe wzmocnienie napięciowe rzeczywistego wzmacniacza operacyjnego to:', opts: ['1 ÷ 10 V/V', '10⁴ ÷ 10⁶ V/V', '10¹² V/V', '100 ÷ 120 V/V'], a: 1, why: 'Z tabeli z wykładu: 10⁴–10⁶ V/V (idealnie ∞).' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Rezystancja wejściowa różnicowa rzeczywistego wzmacniacza operacyjnego to:', opts: ['ok. 50 Ω', '1 MΩ ÷ 1 TΩ', '1 ÷ 100 Ω', 'dokładnie 0'], a: 1, why: 'Idealnie ∞, w praktyce 1 MΩ – 1 TΩ.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Typowe pasmo (do 0 dB) rzeczywistego wzmacniacza operacyjnego:', opts: ['1 MHz ÷ 100 MHz', '50 Hz', '1 THz', 'nieskończone'], a: 0, why: 'Z tabeli z wykładu: 1–100 MHz.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Co to jest $V_{os}$?', opts: ['Napięcie zasilania', 'Wejściowe napięcie niezrównoważenia – przesunięcie charakterystyki rzeczywistego wzmacniacza', 'Napięcie nasycenia wyjścia', 'Napięcie progowe MOS'], a: 1, why: 'U rzeczywistego wzmacniacza charakterystyka $V_{wy}(V_d)$ nie przechodzi przez zero – jest przesunięta o $V_{os}$ (offset).' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Do jakiej wartości może dojść napięcie wyjściowe wzmacniacza operacyjnego?', opts: ['Dowolnie dużej, bo A → ∞', 'Najwyżej do napięć zasilania $\\pm V_{zas}$ (nasycenie)', 'Zawsze 0,7 V', 'Do $A\\cdot V_{zas}$'], a: 1, why: 'Wyjście nasyca się na $\\pm V_{zas}$ – płaskie odcinki charakterystyki.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Jak mierzy się wzmocnienie sumacyjne $A_{Vcm}$?', opts: ['Zwiera się oba wejścia i podaje na nie ten sam sygnał; $A_{Vcm} = V_{wy}/V_{we}$', 'Podaje się sygnał tylko na (+)', 'Zwiera się wyjście z masą', 'Odłącza się zasilanie'], a: 0, why: 'Sygnał wspólny (sumacyjny) – identyczny na obu wejściach. Idealny wzmacniacz da 0 na wyjściu.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'CMRR (współczynnik tłumienia sygnału sumacyjnego) to:', opts: ['$|A_{Vcm}/A|$', '$|A/A_{Vcm}|$', '$A\\cdot A_{Vcm}$', '$V_{wy}/V_d$'], a: 1, why: 'Ile razy wzmocnienie różnicowe przewyższa wzmocnienie sygnału wspólnego. W dB: $20\\log|A/A_{Vcm}|$.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'CMRR = 10⁵. Ile to decybeli?', opts: ['50 dB', '100 dB', '105 dB', '10 dB'], a: 1, why: '$20\\log 10^5 = 20\\cdot 5 = 100$ dB.' },
  { sob: true, topic: 'wzm. operacyjny', q: 'Typowy CMRR rzeczywistego wzmacniacza operacyjnego:', opts: ['1 ÷ 3 dB', '20 dB', '100 ÷ 120 dB', '−100 dB'], a: 2, why: 'Z tabeli z wykładu: 100–120 dB (idealnie ∞).' },
  ...WYKLAD_EXTRA,
]

// ---------------------------------------------------------------------------
// ZADANIA OBLICZENIOWE
// field: { k, label, unit, ans, tol, abs, traps: [{ v, msg }] }  albo  { k, label, choice: [...], ans }
// ---------------------------------------------------------------------------
const STATES = ['aktywny', 'odcięcia', 'nasycenia', 'inwersyjny']
const MOS_STATES = ['odcięcia', 'nasycenia', 'triodowy']

function bjtState({ Vwe, RB, RC, VCC, beta }) {
  if (Vwe <= 0.7) return { st: 'odcięcia', IB: 0, IC: 0, VCE: VCC, ICsat: VCC / RC }
  const IB = (Vwe - 0.7) / RB
  const ICsat = VCC / RC
  if (beta * IB < ICsat) return { st: 'aktywny', IB, IC: beta * IB, VCE: VCC - beta * IB * RC, ICsat }
  return { st: 'nasycenia', IB, IC: ICsat, VCE: 0, ICsat }
}

function bjtTask(id, title, level, d) {
  const s = bjtState(d)
  const steps = [
    {
      t: 'Krok 1 – czy baza przewodzi?',
      s: d.Vwe <= 0.7
        ? `$V_{we} = ${t(d.Vwe)}$ V < 0,7 V – złącze B–E nie przewodzi.`
        : `$V_{we} = ${t(d.Vwe)}$ V > 0,7 V – złącze B–E przewodzi (spadek 0,7 V).`,
    },
  ]
  if (s.st === 'odcięcia') {
    steps.push({ t: 'Wniosek – odcięcie', s: 'Prąd bazy nie płynie, więc kolektor też nie. Na rezystorze R_C nie ma spadku napięcia, całe V_CC jest na tranzystorze.', eq: [r`I_B = 0,\quad I_C = 0,\quad V_{CE} = V_{CC} = ${t(d.VCC)}\ \mathrm{V}`] })
  } else {
    steps.push({ t: 'Krok 2 – prąd bazy', eq: [r`I_B = \frac{V_{we} - 0{,}7}{R_B} = \frac{${t(d.Vwe)} - 0{,}7}{${t(d.RB / 1000)}\ \mathrm{k\Omega}} = ${t(s.IB * 1000, 4)}\ \mathrm{mA}`] })
    steps.push({ t: 'Krok 3 – prąd nasycenia (maksymalny)', eq: [r`I_{C\,sat} = \frac{V_{CC}}{R_C} = \frac{${t(d.VCC)}}{${t(d.RC / 1000)}\ \mathrm{k\Omega}} = ${t(s.ICsat * 1000)}\ \mathrm{mA}`] })
    steps.push({
      t: 'Krok 4 – porównanie',
      eq: [r`\beta I_B = ${d.beta}\cdot ${t(s.IB * 1000, 4)}\ \mathrm{mA} = ${t(d.beta * s.IB * 1000, 4)}\ \mathrm{mA}\ ${s.st === 'aktywny' ? '<' : '>'}\ I_{C\,sat} = ${t(s.ICsat * 1000)}\ \mathrm{mA}`],
      s: s.st === 'aktywny'
        ? 'βI_B mieści się poniżej prądu nasycenia → **stan aktywny**, I_C = βI_B.'
        : 'Obwód nie przepuści tyle prądu → **stan nasycenia**, I_C = I_C sat, V_CE ≈ 0.',
    })
    steps.push(
      s.st === 'aktywny'
        ? { t: 'Krok 5 – napięcie C–E', eq: [r`V_{CE} = V_{CC} - I_C R_C = ${t(d.VCC)} - ${t(s.IC * 1000, 4)}\ \mathrm{mA}\cdot ${t(d.RC / 1000)}\ \mathrm{k\Omega} = ${t(s.VCE)}\ \mathrm{V}`], s: 'V_CE > 0 – zgadza się ze stanem aktywnym (złącze B–C zaporowo).' }
        : { t: 'Krok 5 – wynik', eq: [r`I_C = I_{C\,sat} = ${t(s.ICsat * 1000)}\ \mathrm{mA},\quad V_{CE} \approx 0`] },
    )
  }
  return {
    id,
    title,
    topic: 'BJT',
    level,
    zal: true,
    schem: { type: 'bjt-sw', p: { RB: `R_B = ${fmt(d.RB / 1000)} kΩ`, RC: `R_C = ${fmt(d.RC / 1000)} kΩ`, beta: `β = ${d.beta}` } },
    text: `Tranzystor npn, emiter na masie. Dane: $V_{we} = ${t(d.Vwe)}$ V, $R_B = ${t(d.RB / 1000)}$ kΩ, $R_C = ${t(d.RC / 1000)}$ kΩ, $V_{CC} = ${t(d.VCC)}$ V, $\\beta = ${d.beta}$. **Ustal stan pracy** tranzystora, oblicz I_C i V_CE (w nasyceniu przyjmij $V_{CE} \\approx 0$).`,
    fields: [
      { k: 'st', label: 'Stan pracy', choice: STATES, ans: s.st },
      {
        k: 'ic',
        label: 'I_C',
        unit: 'mA',
        ans: s.IC * 1000,
        traps: s.st === 'nasycenia' ? [{ v: d.beta * s.IB * 1000, msg: 'To jest βI_B – ale obwód nie przepuści aż tyle prądu! Porównaj z I_C sat = V_CC/R_C.' }] : [],
      },
      { k: 'vce', label: 'V_CE', unit: 'V', ans: s.VCE, ...(s.st === 'nasycenia' ? { abs: 0.25 } : {}) },
    ],
    hints: ['Najpierw sprawdź, czy V_we przekracza 0,7 V.', 'Policz I_B i I_C sat = V_CC / R_C, potem porównaj βI_B z I_C sat.'],
    steps,
  }
}

// --- zadania z liczbami ---
const D3 = (9 - 1.4) / 1500
const rd2 = UT / 0.002
const ac = (() => {
  const ID = (5 - 0.7) / 4300
  const rd = UT / ID
  const par = (rd * 4300) / (rd + 4300)
  return { ID, rd, vd: (par / (par + 50)) * 10 }
})()
const zen = { I: (12 - 5.1) / 470, IL: 5.1 / 1000 }
const sw = { ICsat: 12 / 600, IBmin: 12 / 600 / 50, Vsat: (12 / 600 / 50) * 10000 + 0.7 }
const cs = { VB: (15 * 10) / 30, VE: 5 - 0.7, IC: (5 - 0.7) / 1000 }
const ss = { gm: 0.002 / UT, rpi: 100 / (0.002 / UT), rce: 100 / 0.002 }
const ce = (() => {
  const IB = 4.3 / 430e3
  const IC = 100 * IB
  const gm = IC / UT
  const rpi = 100 / gm
  const rce = 100 / IC
  const Rp = 1 / (1 / rce + 1 / 5000 + 1 / 10000)
  const Ku = -gm * Rp
  const Rwe = (430e3 * rpi) / (430e3 + rpi)
  const Rwy = (5000 * rce) / (5000 + rce)
  return { IB, IC, gm, rpi, rce, Rp, Ku, Rwe, Rwy, Kus: (Ku * Rwe) / (Rwe + 1000) }
})()
const mos1 = { b: 0.5 * (4 - 2) ** 2, c: 2 * 0.5 * ((4 - 2) * 1 - 0.5 * 1 ** 2) }
const mos2 = { ID: 1 * (3 - 1) ** 2, VDS: 12 - 2 * 1 * (3 - 1) ** 2 }
const mos3 = (() => {
  // nasycenie dałoby V_DS < 0 → triodowy: I_D = 2K[(Vov)V_DS − V_DS²/2], V_DS = 10 − I_D·R_D
  const K = 0.5e-3, Vov = 3, VDD = 10, RD = 5000
  // 2K R_D [Vov x − x²/2] = VDD − x  →  K R_D x² − (2K R_D Vov + 1) x + VDD = 0
  const a = K * RD, b = -(2 * K * RD * Vov + 1), c = VDD
  const x = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a)
  return { VDS: x, ID: (VDD - x) / RD, IDsat: K * Vov ** 2 }
})()

const sw1 = (() => {
  const K = 10e-3, VTH = 1, Vwe = 5, VDD = 10, R = 1000
  const RDS = 1 / (2 * K * (Vwe - VTH))
  return { RDS, VDS: (RDS / (RDS + R)) * VDD }
})()
const sw2 = (() => {
  const K = 5e-3, VTH = 2, VDD = 5, R = 2200
  const RDS = 1 / (2 * K * (8 - VTH))
  return { RDS, VDS: (RDS / (RDS + R)) * VDD, I: VDD / (RDS + R) }
})()
const mss = { ID: 0.5 * (3 - 1) ** 2, gm: 2 * 0.5 * (3 - 1), gds: 0.01 * 0.5 * (3 - 1) ** 2 }
const op3 = { Vb: Math.min(12, 1e5 * 1e-3), Vmax: 12 / 1e5 }

export const TASKS = [
  {
    id: 'd1',
    title: 'Prąd diody (przykład z wykładu)',
    topic: 'Dioda',
    level: 1,
    zal: true,
    schem: { type: 'diode-r', p: { E: 'E = 5 V', R: 'R = 2 kΩ' } },
    text: 'Oblicz prąd płynący przez diodę oraz napięcie na rezystorze. Przyjmij uproszczony model diody (0,7 V).',
    fields: [
      { k: 'id', label: 'I_D', unit: 'mA', ans: 2.15 },
      { k: 'ur', label: 'U_R', unit: 'V', ans: 4.3 },
    ],
    hints: ['Dioda przewodzi, więc zastąp ją źródłem 0,7 V.', 'Napięcie na rezystorze = E − 0,7 V, prąd z prawa Ohma.'],
    steps: [
      { t: 'Model diody', s: 'Anoda jest od strony plusa źródła → dioda przewodzi → zastępujemy ją źródłem 0,7 V.' },
      { t: 'Napięcie na rezystorze', eq: [r`U_R = E - 0{,}7\ \mathrm{V} = 5 - 0{,}7 = 4{,}3\ \mathrm{V}`] },
      { t: 'Prąd', eq: [r`I_D = \frac{U_R}{R} = \frac{4{,}3\ \mathrm{V}}{2\ \mathrm{k\Omega}} = 2{,}15\ \mathrm{mA}`], s: 'Wynik dodatni – założenie o przewodzeniu było dobre.' },
    ],
  },
  {
    id: 'd2',
    title: 'Dioda odwrotnie – pułapka',
    topic: 'Dioda',
    level: 1,
    zal: true,
    schem: { type: 'diode-r', p: { E: 'E = 5 V', R: 'R = 1 kΩ', reversed: true } },
    text: 'Dioda jest wlutowana odwrotnie (katoda od strony plusa). Oblicz prąd, napięcie na rezystorze i napięcie na diodzie $V_D$ (anoda–katoda).',
    fields: [
      { k: 'id', label: 'I_D', unit: 'mA', ans: 0, traps: [{ v: 4.3, msg: 'Policzono tak, jakby dioda przewodziła – a ona jest odwrócona!' }, { v: 5, msg: 'Dioda jest spolaryzowana zaporowo – czy prąd w ogóle płynie?' }] },
      { k: 'ur', label: 'U_R', unit: 'V', ans: 0 },
      { k: 'vd', label: 'V_D', unit: 'V', ans: -5 },
    ],
    hints: ['Sprawdź kierunek diody: czy anoda jest na wyższym potencjale niż katoda?', 'Dioda zaporowo = przerwa. Jaki prąd płynie przez przerwę?'],
    steps: [
      { t: 'Kierunek', s: 'Katoda jest podłączona (przez R) do plusa, anoda do minusa → dioda spolaryzowana **zaporowo** → przerwa.' },
      { t: 'Prąd i napięcia', eq: [r`I_D = 0 \;\Rightarrow\; U_R = I_D R = 0`, r`V_D = -(E - U_R) = -5\ \mathrm{V}`], s: 'Całe napięcie źródła odkłada się na diodzie – ze znakiem minus, bo mierzymy od anody do katody.' },
    ],
  },
  {
    id: 'd3',
    title: 'Dwie diody szeregowo',
    topic: 'Dioda',
    level: 1,
    schem: { type: 'diode-r', p: { E: 'E = 9 V', R: 'R = 1,5 kΩ', n: 2 } },
    text: 'Dwie jednakowe diody krzemowe połączone szeregowo z rezystorem. Oblicz prąd w obwodzie.',
    fields: [{ k: 'i', label: 'I', unit: 'mA', ans: D3 * 1000 }],
    hints: ['Każda przewodząca dioda to 0,7 V. Ile to razem dla dwóch?'],
    steps: [
      { t: 'Spadek na diodach', eq: [r`2\cdot 0{,}7\ \mathrm{V} = 1{,}4\ \mathrm{V}`] },
      { t: 'Prąd', eq: [r`I = \frac{E - 1{,}4\ \mathrm{V}}{R} = \frac{9 - 1{,}4}{1{,}5\ \mathrm{k\Omega}} = ${t(D3 * 1000)}\ \mathrm{mA}`] },
    ],
  },
  {
    id: 'd4',
    title: 'Potencjał termiczny i r_d',
    topic: 'Mały sygnał',
    level: 1,
    text: 'Oblicz potencjał termiczny w temperaturze $T = 300$ K ($k = 1{,}38\\cdot10^{-23}$ J/K, $q = 1{,}6\\cdot10^{-19}$ C). Następnie oblicz rezystancję dynamiczną diody, przez którą płynie prąd stały $I_D = 2$ mA ($n = 1$, przyjmij $U_T = 26$ mV).',
    fields: [
      { k: 'ut', label: 'U_T', unit: 'mV', ans: (1.38e-23 * 300) / 1.6e-19 * 1000, tol: 0.03 },
      { k: 'rd', label: 'r_d', unit: 'Ω', ans: rd2 },
    ],
    hints: ['U_T = kT/q – wynik w woltach zamień na mV.', 'r_d = nU_T / I_D.'],
    steps: [
      { t: 'Potencjał termiczny', eq: [r`U_T = \frac{kT}{q} = \frac{1{,}38\cdot10^{-23}\cdot 300}{1{,}6\cdot10^{-19}} = ${t((1.38e-23 * 300) / 1.6e-19 * 1000)}\ \mathrm{mV} \approx 26\ \mathrm{mV}`] },
      { t: 'Rezystancja dynamiczna', eq: [r`r_d = \frac{nU_T}{I_D} = \frac{26\ \mathrm{mV}}{2\ \mathrm{mA}} = ${t(rd2)}\ \Omega`] },
    ],
  },
  {
    id: 'd5',
    title: 'Amplituda na diodzie (przykład z wykładu)',
    topic: 'Mały sygnał',
    level: 2,
    schem: { type: 'diode-ac', p: { v: 'v = 10 mV', Rg: 'R_g = 50 Ω', RB: 'R_B = 4,3 kΩ', E: 'E = 5 V' } },
    text: 'Oblicz amplitudę napięcia zmiennego $v_d$ na diodzie. Dane: $n = 1$, $T = 300$ K ($U_T = 26$ mV), $C_s = \\infty$.',
    fields: [
      { k: 'id', label: 'I_D (DC)', unit: 'mA', ans: ac.ID * 1000 },
      { k: 'rd', label: 'r_d', unit: 'Ω', ans: ac.rd },
      { k: 'vd', label: 'v_d', unit: 'mV', ans: ac.vd, tol: 0.03 },
    ],
    hints: ['Krok 1 – DC: źródło AC zerujemy, kondensator to przerwa. Prąd płynie z E przez R_B i diodę.', 'Krok 2 – AC: E to zwarcie (R_B do masy), C to zwarcie, dioda to r_d. Powstaje dzielnik napięcia.'],
    steps: [
      { t: 'Analiza DC', eq: [r`I_D = \frac{E - 0{,}7}{R_B} = \frac{4{,}3\ \mathrm{V}}{4{,}3\ \mathrm{k\Omega}} = 1\ \mathrm{mA}`] },
      { t: 'Parametr małosygnałowy', eq: [r`r_d = \frac{nU_T}{I_D} = \frac{26\ \mathrm{mV}}{1\ \mathrm{mA}} = 26\ \Omega`] },
      { t: 'Analiza AC – dzielnik', eq: [r`v_d = \frac{r_d \parallel R_B}{r_d \parallel R_B + R_g}\, v = \frac{${t((ac.rd * 4300) / (ac.rd + 4300))}}{${t((ac.rd * 4300) / (ac.rd + 4300))} + 50}\cdot 10\ \mathrm{mV} = ${t(ac.vd)}\ \mathrm{mV}`], s: 'R_B = 4,3 kΩ jest dużo większe od r_d, więc r_d ∥ R_B ≈ r_d – na wykładzie od razu pominięto R_B.' },
    ],
  },
  {
    id: 'd6',
    title: 'Prostownik jednopołówkowy',
    topic: 'Dioda',
    level: 1,
    schem: { type: 'rectifier', p: { E: 'V_we', R: 'R = 1 kΩ' } },
    text: 'Na wejście prostownika podano sinusoidę o amplitudzie $V_m = 10$ V. Oblicz maksymalne napięcie wyjściowe i maksymalny prąd diody. Ile wynosi napięcie wyjściowe w chwili, gdy $V_{we} = 0{,}5$ V?',
    fields: [
      { k: 'vmax', label: 'V_wy max', unit: 'V', ans: 9.3 },
      { k: 'imax', label: 'I_max', unit: 'mA', ans: 9.3 },
      { k: 'v05', label: 'V_wy przy V_we = 0,5 V', unit: 'V', ans: 0 },
    ],
    hints: ['V_wy = V_we − 0,7 V, ale tylko wtedy, gdy V_we ≥ 0,7 V.'],
    steps: [
      { t: 'Szczyt', eq: [r`V_{wy\,max} = V_m - 0{,}7 = 9{,}3\ \mathrm{V}, \qquad I_{max} = \frac{9{,}3\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 9{,}3\ \mathrm{mA}`] },
      { t: 'Mała wartość', s: '0,5 V < 0,7 V → dioda nie przewodzi → V_wy = 0.' },
    ],
  },
  {
    id: 'd7',
    title: 'Stabilizator z diodą Zenera',
    topic: 'Dioda',
    level: 2,
    schem: { type: 'zener', p: { E: 'E = 12 V', R: 'R = 470 Ω', RL: 'R_L = 1 kΩ' } },
    text: 'Stabilizator: $E = 12$ V, $R = 470\\ \\Omega$, dioda Zenera $V_Z = 5{,}1$ V, obciążenie $R_L = 1$ kΩ. Oblicz napięcie na R, prąd I, prąd obciążenia I_L i prąd diody I_Z.',
    fields: [
      { k: 'ur', label: 'U_R', unit: 'V', ans: 12 - 5.1 },
      { k: 'i', label: 'I', unit: 'mA', ans: zen.I * 1000 },
      { k: 'il', label: 'I_L', unit: 'mA', ans: zen.IL * 1000 },
      { k: 'iz', label: 'I_Z', unit: 'mA', ans: (zen.I - zen.IL) * 1000 },
    ],
    hints: ['Na Zenerze i na R_L (połączone równolegle) jest V_Z.', 'Prąd z rezystora R dzieli się na I_Z i I_L.'],
    steps: [
      { t: 'Rezystor szeregowy', eq: [r`U_R = E - V_Z = 12 - 5{,}1 = 6{,}9\ \mathrm{V}, \qquad I = \frac{6{,}9\ \mathrm{V}}{470\ \Omega} = ${t(zen.I * 1000, 4)}\ \mathrm{mA}`] },
      { t: 'Obciążenie', eq: [r`I_L = \frac{V_Z}{R_L} = \frac{5{,}1\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 5{,}1\ \mathrm{mA}`] },
      { t: 'Prąd Zenera (I prawo Kirchhoffa)', eq: [r`I_Z = I - I_L = ${t(zen.I * 1000, 4)} - 5{,}1 = ${t((zen.I - zen.IL) * 1000, 4)}\ \mathrm{mA}`], s: 'I_Z > 0 – dioda rzeczywiście stabilizuje.' },
    ],
  },
  {
    id: 't1',
    title: 'Współczynniki α i β',
    topic: 'BJT',
    level: 1,
    schem: { type: 'bjt' },
    text: '(a) Tranzystor ma $\\alpha_F = 0{,}99$. Oblicz β. (b) Inny tranzystor ma $\\beta = 200$. Oblicz $\\alpha_F$.',
    fields: [
      { k: 'b', label: 'β (a)', unit: '', ans: 99 },
      { k: 'a', label: 'α_F (b)', unit: '', ans: 200 / 201, tol: 0.001 },
    ],
    hints: ['β = α/(1 − α).', 'Po przekształceniu: α = β/(β + 1).'],
    steps: [
      { t: '(a)', eq: [r`\beta = \frac{\alpha_F}{1 - \alpha_F} = \frac{0{,}99}{0{,}01} = 99`] },
      { t: '(b)', eq: [r`\alpha_F = \frac{\beta}{\beta + 1} = \frac{200}{201} \approx 0{,}995`] },
    ],
  },
  {
    id: 't2',
    title: 'Prądy w stanie aktywnym',
    topic: 'BJT',
    level: 1,
    schem: { type: 'bjt' },
    text: 'Tranzystor pracuje w stanie aktywnym, $I_B = 20\\ \\mu$A, $\\beta = 150$. Oblicz I_C oraz I_E.',
    fields: [
      { k: 'ic', label: 'I_C', unit: 'mA', ans: 3 },
      { k: 'ie', label: 'I_E', unit: 'mA', ans: 3.02, tol: 0.003 },
    ],
    hints: ['I_C = βI_B. Uważaj na jednostki: 20 µA = 0,02 mA.', 'I_E = I_C + I_B.'],
    steps: [
      { t: 'Prąd kolektora', eq: [r`I_C = \beta I_B = 150\cdot 20\ \mu\mathrm{A} = 3000\ \mu\mathrm{A} = 3\ \mathrm{mA}`] },
      { t: 'Prąd emitera', eq: [r`I_E = I_C + I_B = 3 + 0{,}02 = 3{,}02\ \mathrm{mA}`] },
    ],
  },
  bjtTask('t3', 'Ustal stan pracy – przykład 1', 1, { Vwe: 0.3, RB: 10000, RC: 1000, VCC: 10, beta: 100 }),
  bjtTask('t4', 'Ustal stan pracy – przykład 2', 2, { Vwe: 2, RB: 100000, RC: 2000, VCC: 12, beta: 100 }),
  bjtTask('t5', 'Ustal stan pracy – przykład 3', 2, { Vwe: 5, RB: 10000, RC: 1000, VCC: 10, beta: 100 }),
  bjtTask('t6', 'Ustal stan pracy – przykład 4', 2, { Vwe: 3, RB: 47000, RC: 2000, VCC: 9, beta: 80 }),
  {
    id: 't7',
    title: 'Tranzystor jako klucz',
    topic: 'BJT',
    level: 2,
    zal: true,
    schem: { type: 'bjt-sw', p: { RB: 'R_B = 10 kΩ', RC: 'R_L = 600 Ω', beta: 'β = 50' } },
    text: 'Klucz tranzystorowy włącza obciążenie $R_L = 600\\ \\Omega$ zasilane z $V_{CC} = 12$ V. $\\beta = 50$, $R_B = 10$ kΩ. Oblicz prąd nasycenia, minimalny prąd bazy i minimalne napięcie wejściowe, przy którym tranzystor się nasyci.',
    fields: [
      { k: 'ics', label: 'I_C sat', unit: 'mA', ans: sw.ICsat * 1000 },
      { k: 'ibm', label: 'I_B min', unit: 'mA', ans: sw.IBmin * 1000 },
      { k: 'vs', label: 'V_we sat', unit: 'V', ans: sw.Vsat },
    ],
    hints: ['W nasyceniu V_CE ≈ 0, więc I_C sat = V_CC / R_L.', 'V_we sat = I_B min · R_B + 0,7 V.'],
    steps: [
      { t: 'Prąd nasycenia', eq: [r`I_{C\,sat} = \frac{V_{CC}}{R_L} = \frac{12\ \mathrm{V}}{600\ \Omega} = 20\ \mathrm{mA}`] },
      { t: 'Minimalny prąd bazy', eq: [r`I_{B\,min} = \frac{I_{C\,sat}}{\beta} = \frac{20\ \mathrm{mA}}{50} = 0{,}4\ \mathrm{mA}`] },
      { t: 'Napięcie wejściowe', eq: [r`V_{we\,sat} = I_{B\,min} R_B + 0{,}7 = 0{,}4\ \mathrm{mA}\cdot 10\ \mathrm{k\Omega} + 0{,}7 = 4{,}7\ \mathrm{V}`], s: 'Każde V_we ≥ 4,7 V nasyci tranzystor (klucz włączony). Dla V_we < 0,7 V – odcięcie.' },
    ],
  },
  {
    id: 't8',
    title: 'Tranzystor jako źródło prądowe',
    topic: 'BJT',
    level: 2,
    schem: { type: 'bjt-cs', p: { R1: 'R_1 = 20 kΩ', R2: 'R_2 = 10 kΩ', RE: 'R_E = 1 kΩ' } },
    text: '$V_{CC} = 15$ V, $R_1 = 20$ kΩ, $R_2 = 10$ kΩ, $R_E = 1$ kΩ. Pomiń prąd bazy. Oblicz napięcie bazy, napięcie emitera i prąd kolektora (źródła prądowego).',
    fields: [
      { k: 'vb', label: 'V_B', unit: 'V', ans: cs.VB },
      { k: 've', label: 'V_E', unit: 'V', ans: cs.VE },
      { k: 'ic', label: 'I_C', unit: 'mA', ans: cs.IC * 1000 },
    ],
    hints: ['V_B z dzielnika napięcia: V_CC · R_2/(R_1 + R_2).', 'Emiter jest o 0,7 V niżej niż baza. I_C ≈ I_E = V_E/R_E.'],
    steps: [
      { t: 'Dzielnik', eq: [r`V_B = V_{CC}\frac{R_2}{R_1 + R_2} = 15\cdot\frac{10}{30} = 5\ \mathrm{V}`] },
      { t: 'Emiter', eq: [r`V_E = V_B - 0{,}7 = 4{,}3\ \mathrm{V}`] },
      { t: 'Prąd', eq: [r`I_C \approx I_E = \frac{V_E}{R_E} = \frac{4{,}3\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 4{,}3\ \mathrm{mA}`], s: 'Prąd nie zależy od R_obc (o ile tranzystor zostaje w stanie aktywnym).' },
    ],
  },
  {
    id: 't9',
    title: 'Parametry małosygnałowe BJT',
    topic: 'BJT',
    level: 1,
    text: 'Tranzystor pracuje w punkcie $I_C = 2$ mA, $\\beta = 100$, $V_A = 100$ V, $U_T = 26$ mV. Oblicz $g_m$, $r_\\pi$ i $r_{ce}$.',
    fields: [
      { k: 'gm', label: 'g_m', unit: 'mS', ans: ss.gm * 1000 },
      { k: 'rpi', label: 'r_π', unit: 'kΩ', ans: ss.rpi / 1000 },
      { k: 'rce', label: 'r_ce', unit: 'kΩ', ans: ss.rce / 1000 },
    ],
    hints: ['g_m = I_C/U_T (A/V = S). 2 mA / 26 mV = ? mS', 'r_π = β/g_m, r_ce = V_A/I_C.'],
    steps: [
      { t: 'Transkonduktancja', eq: [r`g_m = \frac{I_C}{U_T} = \frac{2\ \mathrm{mA}}{26\ \mathrm{mV}} = ${t(ss.gm * 1000)}\ \mathrm{mS}`] },
      { t: 'Rezystancja wejściowa', eq: [r`r_\pi = \frac{\beta}{g_m} = \frac{100}{${t(ss.gm * 1000)}\ \mathrm{mS}} = ${t(ss.rpi / 1000)}\ \mathrm{k\Omega}`], s: 'To samo co nU_T/I_B przy I_B = I_C/β = 20 µA.' },
      { t: 'Rezystancja wyjściowa', eq: [r`r_{ce} = \frac{V_A}{I_C} = \frac{100\ \mathrm{V}}{2\ \mathrm{mA}} = 50\ \mathrm{k\Omega}`] },
    ],
  },
  {
    id: 't10',
    title: 'Wzmacniacz WE z wykładu',
    topic: 'BJT',
    level: 3,
    schem: { type: 'bjt-ce', p: { Rg: 'R_g = 1 kΩ', RB: 'R_B = 430 kΩ', RC: 'R_C = 5 kΩ', RL: 'R_L = 10 kΩ', beta: 'β = 100', VA: 'V_A = 100 V' } },
    text: 'Dla wzmacniacza z rysunku ($V_{CC} = 5$ V, $C_1 = C_2 = \\infty$, $U_T = 26$ mV) oblicz: prąd kolektora, parametry małosygnałowe, wzmocnienie napięciowe $K_u = v_{wy}/v_{we}$, rezystancję wejściową i wyjściową oraz wzmocnienie skuteczne $K_{us} = v_{wy}/e_g$.',
    fields: [
      { k: 'ic', label: 'I_C', unit: 'mA', ans: ce.IC * 1000 },
      { k: 'gm', label: 'g_m', unit: 'mS', ans: ce.gm * 1000 },
      { k: 'rpi', label: 'r_π', unit: 'kΩ', ans: ce.rpi / 1000 },
      { k: 'ku', label: 'K_u', unit: 'V/V', ans: ce.Ku, tol: 0.03 },
      { k: 'rwe', label: 'R_we', unit: 'kΩ', ans: ce.Rwe / 1000, tol: 0.03 },
      { k: 'rwy', label: 'R_wy', unit: 'kΩ', ans: ce.Rwy / 1000, tol: 0.03 },
      { k: 'kus', label: 'K_us', unit: 'V/V', ans: ce.Kus, tol: 0.03 },
    ],
    hints: ['DC: I_B = (V_CC − 0,7)/R_B, I_C = βI_B.', 'K_u = −g_m (r_ce ∥ R_C ∥ R_L). Pamiętaj o minusie!', 'R_we = R_B ∥ r_π, K_us = K_u · R_we/(R_we + R_g).'],
    steps: [
      { t: 'Analiza DC', eq: [r`I_B = \frac{V_{CC} - 0{,}7}{R_B} = \frac{4{,}3\ \mathrm{V}}{430\ \mathrm{k\Omega}} = 10\ \mu\mathrm{A}, \qquad I_C = \beta I_B = 1\ \mathrm{mA}`] },
      { t: 'Parametry małosygnałowe', eq: [r`g_m = \frac{I_C}{U_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = ${t(ce.gm * 1000)}\ \mathrm{mS}`, r`r_\pi = \frac{\beta}{g_m} = \frac{100}{${t(ce.gm * 1000)}\ \mathrm{mS}} = ${t(ce.rpi / 1000)}\ \mathrm{k\Omega}`, r`r_{ce} = \frac{V_A}{I_C} = \frac{100\ \mathrm{V}}{1\ \mathrm{mA}} = 100\ \mathrm{k\Omega}`] },
      { t: 'Wzmocnienie napięciowe', eq: [r`r_{ce}\parallel R_C\parallel R_L = 100\parallel 5\parallel 10\ \mathrm{k\Omega} = ${t(ce.Rp / 1000)}\ \mathrm{k\Omega}`, r`K_u = -g_m\,(r_{ce}\parallel R_C\parallel R_L) = -${t(ce.gm * 1000)}\ \mathrm{mS}\cdot ${t(ce.Rp / 1000)}\ \mathrm{k\Omega} = ${t(ce.Ku)}`] },
      { t: 'Rezystancje', eq: [r`R_{we} = R_B\parallel r_\pi = 430\parallel ${t(ce.rpi / 1000)} = ${t(ce.Rwe / 1000)}\ \mathrm{k\Omega}`, r`R_{wy} = R_C\parallel r_{ce} = 5\parallel 100 = ${t(ce.Rwy / 1000)}\ \mathrm{k\Omega}`] },
      { t: 'Wzmocnienie skuteczne', eq: [r`K_{us} = K_u\,\frac{R_{we}}{R_{we} + R_g} = ${t(ce.Ku)}\cdot\frac{${t(ce.Rwe / 1000)}}{${t(ce.Rwe / 1000)} + 1} = ${t(ce.Kus)}`], s: 'Część sygnału „gubi się” na rezystancji źródła R_g, dlatego |K_us| < |K_u|.' },
    ],
  },
  {
    id: 'm1',
    title: 'MOSFET – trzy zakresy pracy',
    topic: 'MOS',
    level: 2,
    schem: { type: 'mos' },
    text: 'Tranzystor nMOS z kanałem wzbogacanym: $V_{TH} = 2$ V, $K = 0{,}5$ mA/V². Ustal zakres pracy i oblicz I_D dla: (a) $V_{GS} = 1{,}5$ V, $V_{DS} = 5$ V; (b) $V_{GS} = 4$ V, $V_{DS} = 5$ V; (c) $V_{GS} = 4$ V, $V_{DS} = 1$ V.',
    fields: [
      { k: 'sa', label: '(a) zakres', choice: MOS_STATES, ans: 'odcięcia' },
      { k: 'ia', label: '(a) I_D', unit: 'mA', ans: 0 },
      { k: 'sb', label: '(b) zakres', choice: MOS_STATES, ans: 'nasycenia' },
      { k: 'ib', label: '(b) I_D', unit: 'mA', ans: mos1.b },
      { k: 'sc', label: '(c) zakres', choice: MOS_STATES, ans: 'triodowy' },
      { k: 'ic', label: '(c) I_D', unit: 'mA', ans: mos1.c },
    ],
    hints: ['Porównaj V_GS z V_TH. Potem policz V_GS − V_TH i porównaj z V_DS.', 'Nasycenie: K(V_GS − V_TH)². Triodowy: 2K[(V_GS − V_TH)V_DS − V_DS²/2].'],
    steps: [
      { t: '(a)', s: '$V_{GS} = 1{,}5$ V < $V_{TH} = 2$ V → **odcięcie**, I_D = 0.' },
      { t: '(b)', eq: [r`V_{GS} - V_{TH} = 2\ \mathrm{V},\quad V_{DS} = 5\ \mathrm{V} \ge 2\ \mathrm{V} \Rightarrow \text{nasycenie}`, r`I_D = K(V_{GS} - V_{TH})^2 = 0{,}5\cdot 2^2 = 2\ \mathrm{mA}`] },
      { t: '(c)', eq: [r`V_{DS} = 1\ \mathrm{V} < 2\ \mathrm{V} \Rightarrow \text{triodowy}`, r`I_D = 2K\left[(V_{GS}-V_{TH})V_{DS} - \tfrac12 V_{DS}^2\right]`, r`I_D = 2\cdot 0{,}5\cdot[2\cdot 1 - \tfrac12\cdot 1^2] = 1{,}5\ \mathrm{mA}`] },
    ],
  },
  {
    id: 'm2',
    title: 'MOSFET z rezystorem drenu',
    topic: 'MOS',
    level: 2,
    schem: { type: 'mos-rd', p: { RD: 'R_D = 2 kΩ' } },
    text: '$V_{DD} = 12$ V, $R_D = 2$ kΩ, $V_{GS} = 3$ V, $V_{TH} = 1$ V, $K = 1$ mA/V². Oblicz I_D i V_DS oraz ustal zakres pracy.',
    fields: [
      { k: 'id', label: 'I_D', unit: 'mA', ans: mos2.ID },
      { k: 'vds', label: 'V_DS', unit: 'V', ans: mos2.VDS },
      { k: 'st', label: 'Zakres', choice: MOS_STATES, ans: 'nasycenia' },
    ],
    hints: ['Załóż nasycenie i policz I_D = K(V_GS − V_TH)².', 'V_DS = V_DD − I_D·R_D. Sprawdź, czy V_DS ≥ V_GS − V_TH.'],
    steps: [
      { t: 'Założenie: nasycenie', eq: [r`I_D = K(V_{GS} - V_{TH})^2 = 1\cdot(3 - 1)^2 = 4\ \mathrm{mA}`] },
      { t: 'Napięcie dren–źródło', eq: [r`V_{DS} = V_{DD} - I_D R_D = 12 - 4\ \mathrm{mA}\cdot 2\ \mathrm{k\Omega} = 4\ \mathrm{V}`] },
      { t: 'Sprawdzenie', eq: [r`V_{DS} = 4\ \mathrm{V} \ge V_{GS} - V_{TH} = 2\ \mathrm{V}\ \checkmark`], s: 'Założenie się zgadza – **nasycenie**.' },
    ],
  },
  {
    id: 'm3',
    title: 'MOSFET – gdy założenie nie pasuje',
    topic: 'MOS',
    level: 3,
    schem: { type: 'mos-rd', p: { RD: 'R_D = 5 kΩ' } },
    text: '$V_{DD} = 10$ V, $R_D = 5$ kΩ, $V_{GS} = 5$ V, $V_{TH} = 2$ V, $K = 0{,}5$ mA/V². Ustal zakres pracy i oblicz V_DS oraz I_D.',
    fields: [
      { k: 'st', label: 'Zakres', choice: MOS_STATES, ans: 'triodowy' },
      { k: 'vds', label: 'V_DS', unit: 'V', ans: mos3.VDS, tol: 0.03 },
      { k: 'id', label: 'I_D', unit: 'mA', ans: mos3.ID * 1000, tol: 0.03 },
    ],
    hints: ['Załóż nasycenie: I_D = 4,5 mA. Jakie wtedy wychodzi V_DS?', 'V_DS ujemne jest niemożliwe → zakres triodowy. Wstaw I_D = (V_DD − V_DS)/R_D do wzoru triodowego i rozwiąż równanie kwadratowe.'],
    steps: [
      { t: 'Założenie: nasycenie', eq: [r`I_D = 0{,}5\cdot(5 - 2)^2 = 4{,}5\ \mathrm{mA} \Rightarrow V_{DS} = 10 - 4{,}5\cdot 5 = -12{,}5\ \mathrm{V}`], s: 'Niemożliwe (V_DS < V_GS − V_TH = 3 V) → tranzystor jest w zakresie **triodowym**.' },
      { t: 'Równanie', eq: [r`\frac{V_{DD} - V_{DS}}{R_D} = 2K\left[(V_{GS} - V_{TH})V_{DS} - \tfrac12 V_{DS}^2\right]`, r`\frac{10 - x}{5} = 2\cdot 0{,}5\,[3x - 0{,}5x^2] \;\Rightarrow\; 2{,}5x^2 - 16x + 10 = 0`] },
      { t: 'Rozwiązanie', eq: [r`x = V_{DS} = \frac{16 - \sqrt{256 - 100}}{5} = ${t(mos3.VDS)}\ \mathrm{V}`, r`I_D = \frac{10 - ${t(mos3.VDS)}}{5\ \mathrm{k\Omega}} = ${t(mos3.ID * 1000)}\ \mathrm{mA}`], s: 'Drugi pierwiastek (≈ 5,7 V) odrzucamy – nie spełnia V_DS < 3 V. Tranzystor działa jak włączony klucz.' },
    ],
  },
  {
    id: 'm4',
    title: 'Klucz MOS – przykład z wykładu',
    topic: 'MOS',
    level: 1,
    zal: true,
    schem: { type: 'mos-rd', p: { RD: 'R_obc = 1 kΩ', VG: 'V_we', VDD: '+V_DD' } },
    text: 'Oblicz napięcie na zamkniętym kluczu MOS. $K = 10$ mA/V², $V_{TH} = 1$ V, $V_{we} = 5$ V, $V_{DD} = 10$ V, $R_{obc} = 1$ kΩ.',
    fields: [
      { k: 'rds', label: 'R_DS', unit: 'Ω', ans: sw1.RDS },
      { k: 'vds', label: 'V_DS', unit: 'mV', ans: sw1.VDS * 1000, tol: 0.03 },
    ],
    hints: ['$V_{we} = 5$ V ≫ $V_{TH}$ → głęboki zakres triodowy, tranzystor = rezystor $R_{DS} = 1/[2K(V_{GS} - V_{TH})]$.', 'Uważaj na jednostki: 10 mA/V² = 0,01 A/V². Potem dzielnik napięcia z $R_{obc}$.'],
    steps: [
      { t: 'Rezystancja klucza', eq: [r`R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})} = \frac{1}{2\cdot 0{,}01\cdot(5 - 1)} = \frac{1}{0{,}08} = 12{,}5\ \Omega`] },
      { t: 'Dzielnik napięcia', eq: [r`V_{DS} = \frac{R_{DS}}{R_{DS} + R_{obc}}\,V_{DD} = \frac{12{,}5}{1012{,}5}\cdot 10\ \mathrm{V} = ${t(sw1.VDS * 1000)}\ \mathrm{mV}`], s: 'Na tablicy zaokrąglono do ≈ 125 mV (pominięte 12,5 Ω w mianowniku). Obie odpowiedzi są OK – klucz jest praktycznie zwarty.' },
    ],
  },
  {
    id: 'm5',
    title: 'Klucz MOS – otwarty i zamknięty',
    topic: 'MOS',
    level: 2,
    schem: { type: 'mos-rd', p: { RD: 'R_obc = 2,2 kΩ', VG: 'V_we', VDD: '+V_DD = 5 V' } },
    text: 'Klucz MOS: $K = 5$ mA/V², $V_{TH} = 2$ V, $V_{DD} = 5$ V, $R_{obc} = 2{,}2$ kΩ. (a) $V_{we} = 0{,}5$ V – oblicz prąd i $V_{DS}$. (b) $V_{we} = 8$ V – oblicz $R_{DS}$, $V_{DS}$ i prąd.',
    fields: [
      { k: 'sa', label: '(a) zakres', choice: MOS_STATES, ans: 'odcięcia' },
      { k: 'ia', label: '(a) I', unit: 'mA', ans: 0 },
      { k: 'va', label: '(a) V_DS', unit: 'V', ans: 5 },
      { k: 'rb', label: '(b) R_DS', unit: 'Ω', ans: sw2.RDS },
      { k: 'vb', label: '(b) V_DS', unit: 'mV', ans: sw2.VDS * 1000, tol: 0.03 },
      { k: 'ib', label: '(b) I', unit: 'mA', ans: sw2.I * 1000, tol: 0.03 },
    ],
    hints: ['(a) $V_{we} < V_{TH}$ → przerwa. Skoro prąd nie płynie, na $R_{obc}$ nie ma spadku napięcia.', '(b) $R_{DS} = 1/[2K(V_{we} - V_{TH})]$, potem dzielnik i $I = V_{DD}/(R_{DS} + R_{obc})$.'],
    steps: [
      { t: '(a) odcięcie', s: '$V_{we} = 0{,}5$ V < $V_{TH} = 2$ V → tranzystor = przerwa, $I = 0$, więc $U_{R} = 0$ i **$V_{DS} = V_{DD} = 5$ V** (klucz otwarty).' },
      { t: '(b) rezystancja', eq: [r`R_{DS} = \frac{1}{2\cdot 0{,}005\cdot(8 - 2)} = \frac{1}{0{,}06} = ${t(sw2.RDS)}\ \Omega`] },
      { t: '(b) dzielnik i prąd', eq: [r`V_{DS} = \frac{${t(sw2.RDS)}}{${t(sw2.RDS)} + 2200}\cdot 5\ \mathrm{V} = ${t(sw2.VDS * 1000)}\ \mathrm{mV}`, r`I = \frac{V_{DD}}{R_{DS} + R_{obc}} = \frac{5}{${t(sw2.RDS + 2200, 4)}} = ${t(sw2.I * 1000)}\ \mathrm{mA}`], s: 'Klucz zamknięty: prawie całe napięcie odkłada się na obciążeniu.' },
    ],
  },
  {
    id: 'm6',
    title: 'Parametry małosygnałowe MOS',
    topic: 'MOS',
    level: 2,
    schem: { type: 'mos' },
    text: 'nMOS w zakresie nasycenia (pentodowym): $K = 0{,}5$ mA/V², $V_{TH} = 1$ V, $V_{GS} = 3$ V, $\\lambda = 0{,}01\\ \\mathrm{V^{-1}}$. Oblicz $I_D$, $g_m$, $g_{ds}$ i $r_{ds}$.',
    fields: [
      { k: 'id', label: 'I_D', unit: 'mA', ans: mss.ID },
      { k: 'gm', label: 'g_m', unit: 'mA/V', ans: mss.gm },
      { k: 'gds', label: 'g_ds', unit: 'µS', ans: mss.gds * 1000 },
      { k: 'rds', label: 'r_ds', unit: 'kΩ', ans: 1 / mss.gds },
    ],
    hints: ['$I_D = K(V_{GS} - V_{TH})^2$, $g_m = 2K(V_{GS} - V_{TH})$.', '$g_{ds} = \\lambda I_D$ (1 mA/V = 1000 µS), $r_{ds} = 1/g_{ds}$.'],
    steps: [
      { t: 'Punkt pracy (DC)', eq: [r`I_D = 0{,}5\cdot(3 - 1)^2 = 2\ \mathrm{mA}`] },
      { t: 'Transkonduktancja', eq: [r`g_m = 2K(V_{GS} - V_{TH}) = 2\cdot 0{,}5\cdot 2 = 2\ \mathrm{mA/V}`, r`\text{sprawdzenie: } 2\sqrt{K I_D} = 2\sqrt{0{,}5\cdot 2} = 2\ \mathrm{mA/V}\ \checkmark`] },
      { t: 'Konduktancja wyjściowa', eq: [r`g_{ds} = \lambda I_D = 0{,}01\cdot 2\ \mathrm{mA} = 0{,}02\ \mathrm{mA/V} = 20\ \mu\mathrm{S}`, r`r_{ds} = \frac{1}{g_{ds}} = \frac{1}{0{,}02\ \mathrm{mA/V}} = 50\ \mathrm{k\Omega}`] },
    ],
  },
  {
    id: 'op1',
    title: 'CMRR z pomiaru',
    topic: 'Wzm. operacyjny',
    level: 1,
    zal: true,
    text: 'Wzmacniacz operacyjny ma wzmocnienie różnicowe $A = 10^5$ V/V. Po zwarciu obu wejść i podaniu $V_{we} = 1$ V zmierzono $V_{wy} = 0{,}1$ V. Oblicz $A_{Vcm}$, CMRR i CMRR w dB.',
    fields: [
      { k: 'acm', label: 'A_Vcm', unit: 'V/V', ans: 0.1 },
      { k: 'c', label: 'CMRR (razy, np. 1e6)', unit: '', ans: 1e6 },
      { k: 'db', label: 'CMRR w dB', unit: 'dB', ans: 120 },
    ],
    hints: ['$A_{Vcm} = V_{wy}/V_{we}$.', '$\\mathrm{CMRR} = |A/A_{Vcm}|$, w dB: $20\\log$.'],
    steps: [
      { t: 'Wzmocnienie sumacyjne', eq: [r`A_{Vcm} = \frac{V_{wy}}{V_{we}} = \frac{0{,}1}{1} = 0{,}1`] },
      { t: 'CMRR', eq: [r`\mathrm{CMRR} = \left|\frac{A}{A_{Vcm}}\right| = \frac{10^5}{0{,}1} = 10^6`, r`\mathrm{CMRR_{dB}} = 20\log 10^6 = 120\ \mathrm{dB}`], s: 'Górna granica typowego zakresu 100–120 dB.' },
    ],
  },
  {
    id: 'op2',
    title: 'CMRR w dB → napięcie na wyjściu',
    topic: 'Wzm. operacyjny',
    level: 2,
    text: 'Wzmacniacz operacyjny: $A = 2\\cdot 10^5$ V/V, $\\mathrm{CMRR} = 100$ dB. Na oba wejścia podano ten sam sygnał $V_{we} = 0{,}1$ V. Oblicz $A_{Vcm}$ i napięcie wyjściowe.',
    fields: [
      { k: 'acm', label: 'A_Vcm', unit: 'V/V', ans: 2 },
      { k: 'vwy', label: 'V_wy', unit: 'V', ans: 0.2 },
    ],
    hints: ['100 dB → $10^{100/20} = 10^5$.', '$A_{Vcm} = A/\\mathrm{CMRR}$, $V_{wy} = A_{Vcm}\\cdot V_{we}$.'],
    steps: [
      { t: 'Z decybeli na razy', eq: [r`\mathrm{CMRR} = 10^{100/20} = 10^5`] },
      { t: 'Wzmocnienie sumacyjne', eq: [r`A_{Vcm} = \frac{A}{\mathrm{CMRR}} = \frac{2\cdot 10^5}{10^5} = 2`] },
      { t: 'Wyjście', eq: [r`V_{wy} = A_{Vcm}\,V_{we} = 2\cdot 0{,}1 = 0{,}2\ \mathrm{V}`], s: 'Idealny wzmacniacz dałby 0 V – sygnał wspólny powinien być stłumiony.' },
    ],
  },
  {
    id: 'op3',
    title: 'Wzmacniacz bez sprzężenia – nasycenie',
    topic: 'Wzm. operacyjny',
    level: 2,
    text: 'Wzmacniacz operacyjny (idealny poza skończonym wzmocnieniem): $A = 10^5$ V/V, zasilanie $\\pm 12$ V, wyjście nasyca się na $\\pm V_{zas}$. Oblicz $V_{wy}$ dla (a) $V_d = 50\\ \\mu$V, (b) $V_d = 1$ mV. (c) Do jakiego $V_d$ wzmacniacz pracuje liniowo?',
    fields: [
      { k: 'a', label: '(a) V_wy', unit: 'V', ans: 5 },
      { k: 'b', label: '(b) V_wy', unit: 'V', ans: op3.Vb },
      { k: 'c', label: '(c) V_d max', unit: 'µV', ans: op3.Vmax * 1e6 },
    ],
    hints: ['$V_{wy} = A V_d$, ale nigdy więcej niż $V_{zas}$.', '(c) $V_{d\\,max} = V_{zas}/A$.'],
    steps: [
      { t: '(a)', eq: [r`V_{wy} = 10^5\cdot 50\cdot 10^{-6} = 5\ \mathrm{V} < 12\ \mathrm{V}`], s: 'Zakres liniowy.' },
      { t: '(b)', eq: [r`A V_d = 10^5\cdot 10^{-3} = 100\ \mathrm{V} > 12\ \mathrm{V} \Rightarrow V_{wy} = +12\ \mathrm{V}`], s: '**Nasycenie** – wyjście nie przekroczy napięcia zasilania.' },
      { t: '(c)', eq: [r`V_{d\,max} = \frac{V_{zas}}{A} = \frac{12}{10^5} = 120\ \mu\mathrm{V}`], s: 'Dlatego wzmacniacz operacyjny bez sprzężenia zwrotnego prawie zawsze jest w nasyceniu.' },
    ],
  },
]

export const taskById = (id) => TASKS.find((x) => x.id === id)
export const chapterById = (id) => THEORY.find((x) => x.id === id)

// ---------------------------------------------------------------------------
// ŚCIĄGA
// ---------------------------------------------------------------------------
export const CHEAT = [
  {
    title: 'Dioda',
    items: [
      [r`I_D = I_S\left[e^{V_D/nU_T} - 1\right]`, 'równanie Shockleya'],
      [r`U_T = kT/q \approx 26\ \mathrm{mV}`, '300 K'],
      [r`V_D = 0{,}7\ \mathrm{V}`, 'przewodzi → źródło 0,7 V; nie przewodzi → przerwa'],
      [r`r_d = nU_T / I_D`, 'model małosygnałowy'],
      [r`V_{wy} = V_{we} - 0{,}7`, 'prostownik (dla V_we ≥ 0,7)'],
      [r`I_Z = \frac{E - V_Z}{R} - \frac{V_Z}{R_L}`, 'stabilizator Zenera'],
    ],
  },
  {
    title: 'BJT – stany',
    items: [
      ['\\text{aktywny: DE}+,\\ \\text{DC}-', 'wzmacniacz, I_C = βI_B'],
      ['\\text{odcięcie: DE}-,\\ \\text{DC}-', 'I = 0, klucz OFF'],
      ['\\text{nasycenie: DE}+,\\ \\text{DC}+', 'V_CE ≈ 0, klucz ON'],
      ['\\text{inwersja: DE}-,\\ \\text{DC}+', 'C ↔ E'],
      [r`\beta = \frac{\alpha}{1-\alpha},\ \ I_E = I_C + I_B`, ''],
      [r`I_B = \frac{V_{we} - 0{,}7}{R_B},\ \ I_{C\,sat} = \frac{V_{CC}}{R_C}`, 'βI_B < I_C sat → aktywny, inaczej nasycenie'],
    ],
  },
  {
    title: 'BJT – mały sygnał i zastosowania',
    items: [
      [r`g_m = I_C / U_T`, 'transkonduktancja'],
      [r`r_\pi = nU_T/I_B = \beta / g_m`, 'B–E'],
      [r`r_{ce} = V_A / I_C`, 'V_A ≈ 100 V (npn)'],
      [r`K_u = -g_m (r_{ce}\parallel R_C\parallel R_L)`, 'wzmacniacz WE'],
      [r`R_{we} = R_B\parallel r_\pi,\ \ R_{wy} = R_C\parallel r_{ce}`, ''],
      [r`V_{we\,sat} = \frac{V_{CC}}{\beta R_L} R_B + 0{,}7`, 'klucz'],
    ],
  },
  {
    title: 'MOSFET (n, wzbogacany)',
    items: [
      [r`I_D = 0`, 'odcięcie: V_GS < V_TH'],
      [r`I_D = K(V_{GS}-V_{TH})^2`, 'nasycenie: V_GS ≥ V_TH i V_DS ≥ V_GS − V_TH'],
      [r`I_D = 2K\left[(V_{GS}-V_{TH})V_{DS} - \tfrac12 V_{DS}^2\right]`, 'triodowy: V_GS ≥ V_TH i V_DS < V_GS − V_TH'],
      [r`R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})}`, 'małe V_DS'],
      [r`I_G = 0`, 'bramka izolowana'],
    ],
  },
  {
    title: 'MOS – mały sygnał i klucz',
    items: [
      [r`g_m = 2K(V_{GS}-V_{TH}) = 2\sqrt{K I_D}`, 'transkonduktancja (zakres pentodowy)'],
      [r`g_{ds} = \lambda I_D,\ \ r_{ds} = \frac{1}{\lambda I_D}`, 'λ ≈ 0,01 V⁻¹ (n), 0,02 V⁻¹ (p)'],
      [r`V_{we} < V_{TH}:\ I = 0,\ V_{DS} = V_{DD}`, 'klucz otwarty (odcięcie)'],
      [r`R_{DS} = \frac{1}{2K(V_{GS}-V_{TH})}`, 'klucz zamknięty (głęboki triodowy)'],
      [r`V_{DS} = \frac{R_{DS}}{R_{DS}+R_{obc}}V_{DD}`, 'dzielnik napięcia'],
    ],
  },
  {
    title: 'Wzmacniacz operacyjny',
    items: [
      [r`V_{wy} = A\,V_d,\ \ V_d = V_+ - V_-`, 'w granicach ±V_zas'],
      [r`A:\ \infty\ |\ 10^4\div10^6`, 'idealny | rzeczywisty'],
      [r`R_{we}:\ \infty\ |\ 1\,\mathrm{M\Omega}\div1\,\mathrm{T\Omega}`, 'rezystancja wejściowa różnicowa'],
      [r`R_{wy}:\ 0\ |\ \approx 50\,\Omega`, 'rezystancja wewnętrzna'],
      [r`B:\ \infty\ |\ 1\div100\,\mathrm{MHz}`, 'pasmo (0 dB)'],
      [r`\mathrm{CMRR} = |A/A_{Vcm}|,\ \ 20\log|A/A_{Vcm}|`, 'idealnie ∞, typowo 100–120 dB'],
      [r`A_{Vcm} = V_{wy}/V_{we}`, 'oba wejścia razem'],
    ],
  },
]
