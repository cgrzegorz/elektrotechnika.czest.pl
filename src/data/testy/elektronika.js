// Dodatkowe pytania ABCD do testów z elektroniki – dopełniają zakres rozdziałów z THEORY.
// [temat, pytanie, [poprawna, zła, zła, zła], wyjaśnienie] – poprawna zawsze pierwsza (kolejność miesza Quiz).
const r = String.raw
const pack = (rows) => rows.map(([topic, q, opts, why]) => ({ topic, q, opts, a: 0, why }))

// Laboratorium – kolokwium zaliczeniowe
export const LAB_EXTRA = pack([
  // --- dioda ---
  ['dioda', 'Który obszar złącza p–n jest anodą?', ['Obszar p', 'Obszar n', 'Warstwa tlenku', 'Zależy od kierunku prądu'], 'Anoda to p, katoda to n. Dioda przewodzi, gdy anoda ma wyższy potencjał.'],
  ['dioda', 'Jaki prąd płynie przez diodę w kierunku zaporowym, przed przebiciem?', ['Bardzo mały (nA–μA), prawie niezależny od napięcia', 'Rosnący wykładniczo z napięciem', 'Taki sam jak w kierunku przewodzenia', 'Dokładnie zero'], 'To prąd wsteczny I_R. Rośnie za to z temperaturą.'],
  ['dioda', 'Ile wynosi potencjał termiczny U_T w temperaturze pokojowej?', ['ok. 26 mV', 'ok. 0,7 V', 'ok. 2 mV', 'ok. 260 mV'], r`$U_T = kT/q$. Wartość 0,7 V to napięcie przewodzenia diody krzemowej.`],
  ['dioda', 'Która dioda ma NAJMNIEJSZE napięcie przewodzenia?', ['Schottky’ego', 'Krzemowa prostownicza', 'LED czerwona', 'LED niebieska'], 'Schottky: 0,2–0,4 V, krzemowa: 0,6–0,7 V, LED: 1,6–3,5 V.'],
  ['dioda', 'Co oznacza parametr t_rr?', ['Czas wyłączania diody', 'Maksymalną temperaturę złącza', 'Czas narastania napięcia zasilania', 'Maksymalny prąd przewodzenia'], 'Ważny przy szybkim przełączaniu, np. w przetwornicach.'],
  ['dioda', r`Przez diodę (n = 1) płynie 2 mA. Rezystancja dynamiczna wynosi około:`, ['13 Ω', '350 Ω', '52 Ω', '26 Ω'], r`$r_d = U_T/I = 26\ \mathrm{mV}/2\ \mathrm{mA} = 13$ Ω. Wartość 350 Ω to rezystancja statyczna 0,7 V / 2 mA.`],
  ['dioda', 'Mierzysz element o MAŁEJ rezystancji. Jak włączasz woltomierz?', ['Bezpośrednio na elemencie (poprawnie mierzone napięcie)', 'Przed amperomierzem (poprawnie mierzony prąd)', 'Szeregowo z elementem', 'Na zasilaczu'], 'Prąd woltomierza jest wtedy pomijalny wobec prądu elementu.'],
  ['dioda', 'Gdzie na charakterystyce diody trzeba zbierać punkty najgęściej?', ['W okolicy kolana, 0,5–0,8 V', 'W pobliżu zera', 'W środku kierunku zaporowego', 'Wszędzie tak samo'], 'Tam prąd zmienia się najszybciej.'],
  ['dioda', 'Co robi prostownik jednopołówkowy z ujemną połówką sinusoidy?', ['Wycina ją', 'Odwraca ją', 'Przepuszcza bez zmian', 'Wygładza ją'], 'Odwraca ją dopiero mostek Graetza.'],
  ['dioda', r`Transformator daje $U_{sk} = 12$ V. Maksimum na wyjściu prostownika JEDNOPOŁÓWKOWEGO (dioda 0,7 V):`, ['16,3 V', '11,3 V', '15,6 V', '12 V'], r`$12\sqrt2 - 0{,}7 = 16{,}3$ V. Wynik 15,6 V byłby dla mostka, gdzie prąd płynie przez dwie diody.`],
  ['dioda', 'W mostku Graetza plus jest na zacisku A. Którędy płynie prąd?', ['A → D₁ → R → D₄ → B', 'A → D₃ → R → D₂ → B', 'A → D₁ → D₂ → B', 'A → D₄ → R → D₁ → B'], 'D₁ prowadzi do plusa wyjścia, a D₄ odbiera prąd z minusa. Oznaczenia jak na schemacie w teorii.'],
  ['dioda', 'Do czego służy warikap?', ['Do strojenia – ma pojemność zależną od napięcia', 'Do prostowania dużych prądów', 'Do świecenia', 'Do stabilizacji napięcia'], 'Stosowany w obwodach rezonansowych, np. w tunerach.'],

  // --- dioda Zenera ---
  ['dioda Zenera', 'W jakim stanie pracuje dioda Zenera, gdy stabilizuje napięcie?', ['W przebiciu, w kierunku zaporowym', 'W kierunku przewodzenia', 'W stanie zatkania', 'W stanie nasycenia'], 'Po przebiciu napięcie prawie się nie zmienia, choć prąd rośnie.'],
  ['dioda Zenera', 'Jak dioda Zenera zachowuje się w kierunku PRZEWODZENIA?', ['Jak zwykła dioda, ok. 0,7 V', r`Ma napięcie U_Z`, 'Nie przewodzi', 'Świeci'], 'Różni się od zwykłej diody dopiero w kierunku zaporowym, po przebiciu.'],
  ['dioda Zenera', 'Dlaczego przebicie nie niszczy diody Zenera?', ['Jest do tego zbudowana, a prąd ogranicza rezystor', 'Bo prąd w przebiciu jest zerowy', 'Bo napięcie spada wtedy do zera', 'Bo przebicie trwa tylko chwilę'], r`Zniszczyć ją może przekroczenie mocy: $P_Z = U_Z I_Z$. Dlatego rezystor szeregowy jest konieczny.`],
  ['dioda Zenera', 'Gdzie w układzie stabilizatora podłącza się katodę diody Zenera?', ['Do plusa', 'Do minusa', 'Obojętnie gdzie', 'Do masy przez kondensator'], 'Dioda ma pracować zaporowo, więc włącza się ją odwrotnie niż zwykłą diodę.'],
  ['dioda Zenera', r`Ile wynosi napięcie na diodzie Zenera 5,6 V, gdy napięcie zaporowe ma tylko 3 V?`, ['3 V, a dioda nie przewodzi', '5,6 V', '0,7 V', '0 V'], r`Poniżej U_Z dioda jest zatkana, czyli jest przerwą. Stabilizacji wtedy nie ma.`],
  ['dioda Zenera', 'Co opisuje rezystancja dynamiczna r_z?', [r`Nachylenie charakterystyki w przebiciu: $\Delta U_Z/\Delta I_Z$`, r`Stosunek $U_Z/I_Z$`, 'Rezystancję w kierunku przewodzenia', 'Rezystancję rezystora szeregowego'], 'Im mniejsza, tym charakterystyka bardziej stroma i tym lepsza stabilizacja.'],
  ['dioda Zenera', r`U_we = 12 V, U_Z = 5,6 V, R = 320 Ω, obciążenie pobiera 10 mA. Prąd Zenera wynosi:`, ['10 mA', '20 mA', '30 mA', '37,5 mA'], r`$I = (12 - 5{,}6)/320 = 20$ mA, a $I_Z = 20 - 10 = 10$ mA.`],
  ['dioda Zenera', 'Obciążenie stabilizatora z diodą Zenera zostaje odłączone. Co dzieje się z prądem diody?', ['Rośnie – dioda przejmuje cały prąd', 'Spada do zera', 'Nie zmienia się', 'Zmienia kierunek'], 'Prąd przez R jest stały, więc bez obciążenia całość płynie przez diodę. To najgorszy przypadek dla jej mocy.'],
  ['dioda Zenera', r`Dioda $U_Z = 5{,}6$ V przewodzi 20 mA w przebiciu. Moc strat:`, ['112 mW', '14 mW', '280 mW', '1,12 W'], r`$P_Z = 5{,}6\cdot20 = 112$ mW.`],

  // --- BJT ---
  ['BJT', r`α = 0,99. Ile wynosi β?`, ['99', '100', '0,99', '990'], r`$\beta = \alpha/(1-\alpha) = 0{,}99/0{,}01 = 99$.`],
  ['BJT', r`I_B = 50 μA, β = 200, stan aktywny. Prąd kolektora:`, ['10 mA', '4 mA', '0,25 μA', '100 mA'], r`$I_C = \beta I_B = 200\cdot50\ \mu\mathrm{A} = 10$ mA.`],
  ['BJT', 'Co utrzymuje się stałe przy pomiarze charakterystyki WYJŚCIOWEJ?', ['Prąd bazy I_B', 'Napięcie U_CE', 'Prąd kolektora I_C', 'Napięcie E_C'], 'Zmienia się U_CE i notuje I_C. Potem powtarza dla innego I_B i powstaje rodzina krzywych.'],
  ['BJT', 'Co utrzymuje się stałe przy pomiarze charakterystyki WEJŚCIOWEJ?', ['Napięcie U_CE', 'Prąd bazy I_B', 'Napięcie U_BE', 'Prąd emitera I_E'], 'Zmienia się zasilanie bazy i notuje pary (U_BE, I_B).'],
  ['BJT', 'Jak z pomiarów wyznaczyć β?', [r`Z nachylenia I_C = f(I_B): $\Delta I_C/\Delta I_B$`, r`Z nachylenia I_B = f(U_BE)`, r`Ze stosunku $U_{CE}/U_{BE}$`, r`Z iloczynu $I_C\cdot I_B$`], 'Charakterystyka prądowa jest prawie prostą, a β to jej nachylenie.'],
  ['BJT', 'Jak spolaryzowane są złącza w stanie AKTYWNYM?', ['BE przewodzi, BC zaporowo', 'BE przewodzi, BC przewodzi', 'BE zaporowo, BC zaporowo', 'BE zaporowo, BC przewodzi'], 'Oba w przewodzeniu to nasycenie, oba zaporowo to odcięcie, a układ odwrotny to stan inwersyjny.'],
  ['BJT', r`U_we = 5 V, R_B = 43 kΩ, β = 100, U_CC = 12 V, R_C = 1 kΩ. Stan pracy:`, ['aktywny, I_C = 10 mA', 'nasycenie, I_C = 12 mA', 'odcięcie', 'aktywny, I_C = 12 mA'], r`$I_B = 4{,}3/43\ \mathrm{k}\Omega = 0{,}1$ mA, $\beta I_B = 10$ mA, a to mniej niż $I_{C\,sat} = 12$ mA.`],
  ['BJT', 'Ile wynosi U_CE w stanie nasycenia?', ['ok. 0,1–0,3 V', 'ok. 0,7 V', r`U_CC`, r`U_CC/2`], 'Klucz jest zamknięty, więc zostaje na nim bardzo małe napięcie.'],
  ['BJT', 'Ile wynosi U_CE w stanie odcięcia?', [r`ok. U_CC`, 'ok. 0 V', 'ok. 0,7 V', 'ok. 0,2 V'], r`Prąd nie płynie, więc na R_C nie ma spadku napięcia.`],
  ['BJT', 'Co się zmienia w układzie pomiarowym dla tranzystora PNP?', ['Bieguny zasilaczy i mierników są odwrócone', 'Nic', 'Zamienia się miejscami bazę z emiterem', 'Zamiast mikroamperomierza daje się woltomierz'], 'W pnp wszystkie napięcia i prądy mają przeciwne znaki.'],
  ['BJT', 'Który układ pracy ma wzmocnienie prądowe ok. 1 i małą rezystancję wejściową?', ['Wspólna baza (WB)', 'Wspólny emiter (WE)', 'Wspólny kolektor (WC)', 'Żaden'], 'WB stosuje się głównie przy wysokich częstotliwościach.'],
  ['BJT', 'Tranzystor steruje przekaźnikiem. W jakim stanie jest, gdy przekaźnik jest WŁĄCZONY?', ['Nasycenia', 'Aktywnym', 'Odcięcia', 'Inwersyjnym'], 'Klucz zamknięty: małe U_CE, więc mało ciepła w tranzystorze.'],

  // --- MOS ---
  ['MOS', 'Jak steruje się tranzystorem MOS?', ['Napięciem bramki', 'Prądem bramki', 'Prądem drenu', 'Temperaturą podłoża'], 'Bramka jest odizolowana tlenkiem, więc prąd praktycznie przez nią nie płynie.'],
  ['MOS', 'Końcówki tranzystora MOS to:', ['Bramka, dren, źródło', 'Baza, kolektor, emiter', 'Anoda, katoda, bramka', 'Baza, dren, emiter'], 'G, D, S, a dodatkowo podłoże B, zwykle zwarte ze źródłem.'],
  ['MOS', 'Kiedy w tranzystorze WZBOGACANYM z kanałem n płynie prąd?', [r`Gdy $U_{GS} > U_{TH}$`, r`Gdy $U_{GS} = 0$`, r`Gdy $U_{GS} < 0$`, 'Zawsze'], 'Bez napięcia na bramce nie ma kanału, dlatego nazywa się go normalnie wyłączonym.'],
  ['MOS', r`Wzór na prąd drenu w zakresie nasycenia (notacja z wykładu):`, [r`$I_D = K(U_{GS} - U_{TH})^2$`, r`$I_D = \beta I_G$`, r`$I_D = K(U_{GS} - U_{TH})$`, r`$I_D = I_S(e^{U_{GS}/U_T} - 1)$`], 'Zależność jest kwadratowa, więc charakterystyka przejściowa to parabola.'],
  ['MOS', r`K = 0,5 mA/V², U_TH = 2 V, U_GS = 5 V, nasycenie. Prąd drenu:`, ['4,5 mA', '1,5 mA', '12,5 mA', '9 mA'], r`$0{,}5\cdot(5-2)^2 = 4{,}5$ mA.`],
  ['MOS', 'Co oddziela na charakterystykach wyjściowych zakres liniowy od nasycenia?', [r`Linia $U_{DS} = U_{GS} - U_{TH}$`, r`Linia $U_{DS} = U_{TH}$`, 'Hiperbola mocy', r`Linia $U_{GS} = 0$`], r`Po lewej jest zakres liniowy ($U_{DS} < U_{GS} - U_{TH}$), po prawej nasycenie.`],
  ['MOS', 'Jak odczytać napięcie progowe z pomiarów w nasyceniu?', [r`Z prostej $\sqrt{I_D} = f(U_{GS})$ – punkt przecięcia z osią U_GS`, r`Z prostej $I_D = f(U_{DS})$`, r`Z maksimum I_D`, r`Z ilorazu $U_{DS}/I_D$`], r`Skoro $I_D = K(U_{GS}-U_{TH})^2$, to pierwiastek z prądu rośnie liniowo.`],
  ['MOS', r`Jak R_DS włączonego klucza zależy od U_GS?`, [r`Im większe U_GS, tym mniejsza`, r`Im większe U_GS, tym większa`, 'Nie zależy', r`Jest równa U_GS/I_G`], r`$R_{DS} = \dfrac{1}{2K(U_{GS}-U_{TH})}$.`],
  ['MOS', r`K = 0,5 mA/V², U_GS − U_TH = 3 V. Transkonduktancja w nasyceniu:`, ['3 mA/V', '1,5 mA/V', '4,5 mA/V', '0,17 mA/V'], r`$g_m = 2K(U_{GS}-U_{TH}) = 2\cdot0{,}5\cdot3 = 3$ mA/V.`],
  ['MOS', 'Co oznacza „nasycenie” w MOS w porównaniu z BJT?', ['W MOS to zakres wzmacniania, w BJT włączony klucz', 'W obu to włączony klucz', 'W obu to zakres wzmacniania', 'W MOS to wyłączony klucz, w BJT zakres wzmacniania'], 'To częsta pułapka. Włączony klucz MOS pracuje w zakresie liniowym.'],
  ['MOS', 'Z jakich tranzystorów składa się inwerter CMOS?', ['Z nMOS i pMOS', 'Z dwóch nMOS', 'Z npn i pnp', 'Z nMOS i diody'], 'W stanie ustalonym jeden z nich jest zawsze wyłączony, więc układ prawie nie pobiera prądu.'],

  // --- wzmacniacz różnicowy ---
  ['wzm. różnicowy', r`U_1 = 1,01 V, U_2 = 0,99 V. Napięcie różnicowe i wspólne wynoszą:`, [r`U_d = 20 mV, U_s = 1 V`, r`U_d = 2 V, U_s = 10 mV`, r`U_d = 1 V, U_s = 20 mV`, r`U_d = 20 mV, U_s = 2 V`], r`$U_d = U_1 - U_2$, $U_s = (U_1+U_2)/2$.`],
  ['wzm. różnicowy', r`I_EE = 1 mA, oba wejścia równe. Prąd kolektora każdego tranzystora:`, ['0,5 mA', '1 mA', '2 mA', '0'], 'Prąd źródła dzieli się po połowie.'],
  ['wzm. różnicowy', 'Ile razy wzmocnienie przy wyjściu symetrycznym jest większe niż przy niesymetrycznym?', ['2 razy', '4 razy', r`$\sqrt2$ razy`, 'Jest takie samo'], r`Między kolektorami $g_mR_C$, a z jednego kolektora $g_mR_C/2$.`],
  ['wzm. różnicowy', r`K_r = 100, K_s = 0,1. CMRR w decybelach:`, ['60 dB', '1000 dB', '30 dB', '40 dB'], r`$100/0{,}1 = 1000$, a $20\log1000 = 60$ dB.`],
  ['wzm. różnicowy', r`I_C = 0,5 mA, R_C = 10 kΩ. Wzmocnienie różnicowe przy wyjściu symetrycznym (U_T = 26 mV) to około:`, ['192', '96', '19', '5000'], r`$g_m = 0{,}5/26 = 19{,}2$ mS, a $g_mR_C = 192$. Połowa, czyli 96, jest dla jednego kolektora.`],
  ['wzm. różnicowy', 'Co to jest napięcie niezrównoważenia (offset)?', ['Różnica napięć wejściowych potrzebna, by wyjście było zerem', 'Napięcie na wyjściu przy odłączonym zasilaniu', 'Średnia z napięć wejściowych', 'Spadek napięcia na źródle prądowym'], 'Wynika z tego, że tranzystory nie są idealnie jednakowe.'],

  // --- wzmacniacz operacyjny ---
  ['wzm. operacyjny', 'Wzór na napięcie wyjściowe wzmacniacza operacyjnego bez sprzężenia:', [r`$U_{wy} = A(U_+ - U_-)$`, r`$U_{wy} = A(U_+ + U_-)$`, r`$U_{wy} = A(U_- - U_+)$`, r`$U_{wy} = A\,U_+U_-$`], 'Wzmacnia różnicę: plus minus minus. Wyjście i tak nie przekroczy napięć zasilania.'],
  ['wzm. operacyjny', r`Układ odwracający: R_1 = 10 kΩ, R_2 = 100 kΩ, U_we = 0,2 V. Napięcie wyjściowe:`, ['−2 V', '2 V', '2,2 V', '−0,02 V'], r`$K_u = -R_2/R_1 = -10$. Wynik 2,2 V byłby dla układu nieodwracającego.`],
  ['wzm. operacyjny', r`Układ nieodwracający: R_1 = 10 kΩ, R_2 = 90 kΩ. Wzmocnienie:`, ['10', '9', '−9', '0,1'], r`$1 + R_2/R_1 = 1 + 9 = 10$.`],
  ['wzm. operacyjny', 'Co oznacza „masa pozorna” w układzie odwracającym?', ['Wejście (−) ma potencjał ok. 0 V, choć nie jest połączone z masą', 'Wejście (−) jest zwarte z masą', 'Wyjście ma zawsze 0 V', 'Zasilanie jest odłączone'], 'Wynika to ze zwarcia wirtualnego: (+) jest na masie, więc (−) ma ten sam potencjał.'],
  ['wzm. operacyjny', 'Jaki prąd wpływa do wejść idealnego wzmacniacza operacyjnego?', ['Zerowy', r`$U_{we}/R_1$`, 'Równy prądowi wyjściowemu', 'Nieskończony'], 'Druga złota zasada. Dlatego cały prąd z R_1 płynie przez element sprzężenia.'],
  ['wzm. operacyjny', r`Układ odejmujący z $R_2/R_1 = 10$: U_1 = 1,0 V, U_2 = 1,2 V. Wyjście:`, ['2 V', '−2 V', '22 V', '12 V'], r`$U_{wy} = \frac{R_2}{R_1}(U_2 - U_1) = 10\cdot0{,}2 = 2$ V.`],
  ['wzm. operacyjny', 'Na wejście integratora podano prostokąt. Co jest na wyjściu?', ['Trójkąt', 'Prostokąt', 'Krótkie szpilki', 'Sinusoida'], 'Całka ze stałej to prosta, więc wyjście na zmianę rośnie i maleje liniowo.'],
  ['wzm. operacyjny', 'Gdzie jest kondensator w układzie RÓŻNICZKUJĄCYM?', ['Na wejściu', 'W sprzężeniu zwrotnym', 'Między wejściami (+) i (−)', 'Na wyjściu do masy'], r`$U_{wy} = -RC\,dU_{we}/dt$. W integratorze jest odwrotnie: kondensator w sprzężeniu.`],
  ['wzm. operacyjny', 'Jak powstaje przerzutnik Schmitta?', ['Komparator z dodatnim sprzężeniem zwrotnym', 'Wtórnik z kondensatorem', 'Układ odwracający z ujemnym sprzężeniem', 'Dwa integratory szeregowo'], 'Dodatnie sprzężenie daje histerezę, czyli dwa różne progi przełączania.'],
  ['wzm. operacyjny', r`SR = 0,5 V/μs. Ile czasu potrzebuje wyjście, by zmienić się o 10 V?`, ['20 μs', '5 μs', '0,05 μs', '2 μs'], r`$10/0{,}5 = 20$ μs.`],
  ['wzm. operacyjny', r`Wartość rezystancji wejściowej układu NIEODWRACAJĄCEGO:`, ['Bardzo duża', r`R_1`, r`R_2`, 'Bliska zera'], 'Sygnał wchodzi wprost na wejście (+). W układzie odwracającym jest to tylko R_1.'],
  ['wzm. operacyjny', 'Jak rozpoznać na oscyloskopie, że wzmacniacz wyszedł z zakresu liniowego?', ['Wierzchołki sygnału wyjściowego są obcięte', 'Sygnał wyjściowy ma odwróconą fazę', 'Częstotliwość wyjścia jest dwa razy większa', 'Sygnał wejściowy znika'], 'Wyjście dochodzi do napięcia nasycenia, blisko zasilania.'],

  // --- stabilizator ---
  ['stabilizator', 'Jaka jest kolejność bloków w zasilaczu?', ['Transformator, prostownik, filtr, stabilizator', 'Prostownik, transformator, stabilizator, filtr', 'Transformator, filtr, prostownik, stabilizator', 'Stabilizator, transformator, prostownik, filtr'], 'Najpierw obniżamy napięcie, potem prostujemy, wygładzamy i na końcu stabilizujemy.'],
  ['stabilizator', 'Czym różni się stabilizator ciągły od impulsowego?', ['Ciągły ma mniejszą sprawność, ale nie robi zakłóceń', 'Ciągły ma większą sprawność, ale robi zakłócenia', 'Ciągły działa tylko z baterią', 'Niczym'], 'W ciągłym tranzystor działa jak regulowany rezystor i zamienia nadmiar napięcia na ciepło.'],
  ['stabilizator', r`Stabilizator 7805, U_we = 12 V, I = 0,5 A. Moc strat:`, ['3,5 W', '2,5 W', '6 W', '8,5 W'], r`$(12-5)\cdot0{,}5 = 3{,}5$ W. Do odbiornika trafia 2,5 W.`],
  ['stabilizator', r`U_we = 12 V, U_wy = 5 V. Sprawność stabilizatora ciągłego to około:`, ['42%', '58%', '240%', '95%'], r`$\eta \approx U_{wy}/U_{we} = 5/12 \approx 42\%$.`],
  ['stabilizator', r`U_we zmieniło się o 4 V, a U_wy o 0,02 V. $S_U = \Delta U_{we}/\Delta U_{wy}$ wynosi:`, ['200', '0,005', '80', '2'], 'Im większy, tym lepszy stabilizator. Uwaga: w części instrukcji tę nazwę ma odwrotność.'],
  ['stabilizator', r`Prąd obciążenia wzrósł o 0,5 A, a U_wy spadło o 50 mV. Rezystancja wyjściowa:`, ['0,1 Ω', '10 Ω', '25 Ω', '0,025 Ω'], r`$0{,}05/0{,}5 = 0{,}1$ Ω.`],
  ['stabilizator', 'Co robi stabilizator kompensacyjny, gdy napięcie wyjściowe spadnie?', ['Mocniej otwiera tranzystor szeregowy', 'Mocniej zatyka tranzystor szeregowy', 'Zwiera wyjście', 'Zmienia napięcie odniesienia'], 'Wzmacniacz błędu wykrywa różnicę względem U_ref i podnosi napięcie bazy.'],
  ['stabilizator', r`Wtórnik z diodą Zenera: U_Z = 12,7 V. Napięcie wyjściowe to około:`, ['12 V', '12,7 V', '13,4 V', '0,7 V'], r`$U_Z - U_{BE} = 12{,}7 - 0{,}7 = 12$ V.`],
  ['stabilizator', r`LM317: R_1 = 240 Ω, R_2 = 720 Ω. Napięcie wyjściowe:`, ['5 V', '3,75 V', '1,67 V', '1,25 V'], r`$1{,}25(1 + 720/240) = 1{,}25\cdot4 = 5$ V.`],
  ['stabilizator', 'Jakie napięcie daje układ 7905?', ['−5 V', '+5 V', '+9 V', '−9,05 V'], '79xx to stabilizatory napięć ujemnych, a 78xx dodatnich.'],
  ['stabilizator', 'Po co przy 78xx daje się kondensatory blisko wyprowadzeń?', ['Żeby zapobiec wzbudzaniu się układu', 'Żeby podnieść napięcie wyjściowe', 'Żeby ograniczyć prąd zwarcia', 'Żeby odwrócić fazę'], 'Typowo ok. 0,33 μF na wejściu i 0,1 μF na wyjściu.'],
  ['stabilizator', r`Jak wyznacza się rezystancję wyjściową na laboratorium?`, [r`Z charakterystyki U_wy = f(I_wy) przy stałym U_we`, r`Z charakterystyki U_wy = f(U_we) przy stałym I_wy`, 'Omomierzem na wyjściu', 'Z pomiaru temperatury'], r`Z charakterystyki U_wy = f(U_we) liczy się współczynnik S_U i napięcie zapasu.`],
])

// Zaliczenie wykładu – diody, tranzystory, wzmacniacze operacyjne
export const WYKLAD_EXTRA = pack([
  ['dioda', r`E = 5 V, R = 2 kΩ i dioda krzemowa szeregowo. Prąd diody:`, ['2,15 mA', '2,5 mA', '2,85 mA', '0,35 mA'], r`$(5 - 0{,}7)/2\ \mathrm{k}\Omega = 2{,}15$ mA. Wynik 2,5 mA to pominięcie spadku na diodzie.`],
  ['dioda', r`Zakładamy, że dioda przewodzi, a z obliczeń wychodzi $I_D < 0$. Co to znaczy?`, [r`Dioda nie przewodzi, więc $I_D = 0$`, 'Prąd płynie od katody do anody', 'Trzeba zmienić znak i wynik jest dobry', 'Dioda jest uszkodzona'], 'Ujemny prąd zaprzecza założeniu. Zastępujemy diodę przerwą i liczymy od nowa.'],
  ['dioda', r`W jakim zakresie leży współczynnik emisji n?`, ['Od 1 do 2', 'Od 0 do 1', 'Od 10 do 20', 'Od 50 do 500'], 'Zakres 50–500 to typowe wartości β tranzystora.'],
  ['dioda', r`Jaki stan ma dioda Zenera, gdy $-V_Z < V_{AK} < 0{,}7$ V?`, ['Zatkanie – przerwa', r`Przebicie – źródło V_Z`, 'Przewodzenie – źródło 0,7 V', 'Zwarcie'], 'Za małe napięcie na przewodzenie i za małe zaporowe na przebicie.'],
  ['dioda', r`Czym zastępujemy diodę Zenera w przebiciu?`, [r`Źródłem V_Z z plusem na katodzie`, r`Źródłem V_Z z plusem na anodzie`, 'Źródłem 0,7 V z plusem na anodzie', 'Przerwą'], 'W przebiciu prąd płynie od katody do anody, więc katoda ma wyższy potencjał.'],
  ['dioda', r`Stabilizator: E = 12 V, V_Z = 5 V, R = 350 Ω, R_L = 500 Ω. Prąd Zenera:`, ['10 mA', '20 mA', '30 mA', '14 mA'], r`$I = 7/350 = 20$ mA, $I_L = 5/500 = 10$ mA, więc $I_Z = 10$ mA.`],
  ['dioda', r`Co się stanie, gdy prąd diody Zenera spadnie poniżej $I_{Z\,min}$?`, ['Przestanie stabilizować', 'Spali się', 'Napięcie wzrośnie dwukrotnie', 'Zacznie świecić'], 'Punkt pracy schodzi z płaskiej części charakterystyki.'],
  ['dioda', 'Jak światło zmienia charakterystykę fotodiody?', ['Przesuwa ją w dół', 'Przesuwa ją w górę', 'Przesuwa ją w prawo', 'Nie zmienia jej'], 'Fotoprąd płynie w kierunku zaporowym i jest proporcjonalny do natężenia światła.'],
  ['dioda', 'W której ćwiartce fotodioda pracuje jako detektor światła?', ['W III, przy polaryzacji zaporowej', 'W I, przy polaryzacji przewodzenia', 'W IV, bez zasilania', 'W II'], 'IV ćwiartka to praca fotowoltaiczna, czyli oddawanie energii.'],
  ['mały sygnał', r`Przez diodę (n = 1) płynie prąd stały 1 mA. Rezystancja dynamiczna r_d:`, ['26 Ω', '700 Ω', '2,6 Ω', '1 kΩ'], r`$r_d = nU_T/I_D = 26\ \mathrm{mV}/1\ \mathrm{mA}$.`],
  ['mały sygnał', r`r_d = 26 Ω, R_g = 50 Ω, sygnał 10 mV, R_B pomijamy. Amplituda na diodzie:`, ['ok. 3,4 mV', 'ok. 6,6 mV', 'ok. 10 mV', 'ok. 5,2 mV'], r`Dzielnik: $10\cdot26/(26+50) \approx 3{,}4$ mV.`],
  ['mały sygnał', 'Jaka jest właściwa kolejność analizy?', ['DC, parametry małosygnałowe, AC, suma', 'AC, DC, suma, parametry małosygnałowe', 'Parametry małosygnałowe, AC, DC, suma', 'Kolejność nie ma znaczenia'], r`Parametry $r_d$, $g_m$ i $r_\pi$ zależą od prądu stałego, więc trzeba go znać najpierw.`],
  ['BJT', r`$\alpha_F = 0{,}99$. Ile wynosi β?`, ['99', '100', '0,01', '9,9'], r`$\beta = \alpha_F/(1-\alpha_F) = 0{,}99/0{,}01$.`],
  ['BJT', 'Z czego składa się model Ebersa–Molla?', ['Z dwóch diod i dwóch sterowanych źródeł prądowych', 'Z jednej diody i rezystora', 'Z dwóch rezystorów i kondensatora', 'Z jednego źródła napięcia'], r`Diody odpowiadają złączom, a źródła to $\alpha_F I_{DE}$ i $\alpha_R I_{DC}$.`],
  ['BJT', r`V_CC = 10 V, R_L = 1 kΩ, β = 100. Najmniejszy prąd bazy do nasycenia:`, ['0,1 mA', '10 mA', '1 mA', '0,01 mA'], r`$I_{C\,sat} = 10$ mA, a $I_{B\,min} = 10/100 = 0{,}1$ mA.`],
  ['BJT', r`$I_{B\,min} = 0{,}1$ mA, $R_B = 20$ kΩ. Jakie napięcie wejściowe wystarczy do nasycenia?`, ['2,7 V', '2 V', '0,7 V', '1,3 V'], r`$V_{we\,sat} = I_{B\,min}R_B + 0{,}7 = 2 + 0{,}7$ V.`],
  ['BJT', r`I_C = 2,6 mA. Transkonduktancja g_m (U_T = 26 mV):`, ['100 mA/V', '10 mA/V', '67,6 mA/V', '0,01 mA/V'], r`$g_m = I_C/U_T = 2{,}6/0{,}026 = 100$ mA/V.`],
  ['BJT', r`V_A = 100 V, I_C = 1 mA. Rezystancja wyjściowa r_ce:`, ['100 kΩ', '100 Ω', '1 kΩ', '10 kΩ'], r`$r_{ce} = V_A/I_C = 100/0{,}001$.`],
  ['BJT', 'Rezystancja wejściowa wzmacniacza WE z rezystorem R_B:', [r`$R_B \parallel r_\pi$`, r`$R_B + r_\pi$`, r`$R_C \parallel r_{ce}$`, r`$R_g \parallel R_C$`], r`$R_C \parallel r_{ce}$ to rezystancja wyjściowa.`],
  ['BJT', r`Źródło prądowe: V_B = 2,7 V, R_E = 1 kΩ. Prąd kolektora to około:`, ['2 mA', '2,7 mA', '0,7 mA', '3,4 mA'], r`$V_E = 2{,}7 - 0{,}7 = 2$ V, a $I_C \approx I_E = V_E/R_E$.`],
  ['BJT', r`Zakładamy stan aktywny, a z obliczeń wychodzi $V_{CE} = -40$ V. W jakim stanie jest tranzystor?`, ['W nasyceniu', 'W stanie aktywnym', 'W odcięciu', 'Jest uszkodzony'], 'Takie napięcie jest niemożliwe, więc założenie było błędne: prąd ogranicza obwód kolektora.'],
  ['MOS', r`V_GS = 3 V, V_TH = 1 V, V_DS = 1 V. Zakres pracy nMOS:`, ['triodowy', 'nasycenia', 'odcięcia', 'inwersyjny'], r`$V_{GS} - V_{TH} = 2$ V, a $V_{DS} = 1$ V jest mniejsze.`],
  ['MOS', r`K = 1 mA/V², V_GS = 3 V, V_TH = 1 V, nasycenie. Prąd drenu:`, ['4 mA', '2 mA', '9 mA', '1 mA'], r`$1\cdot(3-1)^2 = 4$ mA.`],
  ['MOS', 'Jak na symbolu odróżnić MOSFET wzbogacany od zubażanego?', ['Wzbogacany ma kanał przerywany, zubażany ciągły', 'Wzbogacany ma kanał ciągły, zubażany przerywany', 'Po strzałce na emiterze', 'Nie da się'], 'Linia przerywana: bez napięcia na bramce kanału nie ma.'],
  ['MOS', r`K = 10 mA/V², V_TH = 1 V, V_GS = 5 V. Rezystancja włączonego klucza:`, ['12,5 Ω', '25 Ω', '80 Ω', '6,25 Ω'], r`$1/(2\cdot0{,}01\cdot4) = 12{,}5$ Ω.`],
  ['MOS', r`I_D = 4 mA, K = 1 mA/V². Transkonduktancja:`, ['4 mA/V', '2 mA/V', '8 mA/V', '1 mA/V'], r`$g_m = 2\sqrt{K I_D} = 2\sqrt4 = 4$ mA/V.`],
  ['MOS', r`λ = 0,01 V⁻¹, I_D = 1 mA. Rezystancja wyjściowa r_ds:`, ['100 kΩ', '10 kΩ', '1 kΩ', '10 μΩ'], r`$r_{ds} = 1/(\lambda I_D) = 1/(0{,}01\cdot0{,}001)$.`],
  ['wzm. operacyjny', r`Co dzieje się na wyjściu, gdy sygnał podamy na wejście (−)?`, ['Jest odwrócony', 'Ma ten sam znak', 'Jest zawsze zerowy', 'Ma podwojoną częstotliwość'], 'Dlatego wejście (−) nazywa się odwracającym.'],
  ['wzm. operacyjny', r`A = 10⁵, zasilanie ±10 V. Jakie napięcie różnicowe wystarczy do nasycenia wyjścia?`, ['0,1 mV', '10 V', '1 V', '0,7 V'], r`$10/10^5 = 10^{-4}$ V = 0,1 mV.`],
  ['wzm. operacyjny', r`A = 10⁶, $A_{Vcm} = 10$. CMRR w decybelach:`, ['100 dB', '120 dB', '20 dB', '140 dB'], r`$10^6/10 = 10^5$, a $20\log10^5 = 100$ dB.`],
])
