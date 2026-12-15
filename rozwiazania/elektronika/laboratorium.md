# Podstawy elektroniki – laboratorium: kolokwium zaliczeniowe

> Plik wygenerowany automatycznie poleceniem `npm run solutions` z danych aplikacji
> (`src/data/elektronika/laboratorium.js`). Nie edytuj ręcznie – zmień dane i wygeneruj ponownie.

## Zakres materiału (od prowadzącego laboratorium)

1. **Dioda półprzewodnikowa** – charakterystyki diody, schematy do wyznaczania charakterystyk, zastosowania.
2. **Tranzystor bipolarny** – charakterystyki tranzystora, schematy do wyznaczania charakterystyk, zastosowania, stany pracy.
3. **Tranzystor MOS** – charakterystyki tranzystora, schematy do wyznaczania charakterystyk, zastosowania, stany pracy.
4. **Wzmacniacz różnicowy** – podstawowe parametry i wzory, zastosowania, budowa wzmacniacza różnicowego na tranzystorach bipolarnych, zachowanie sygnałów wejściowych i wyjściowych.
5. **Wzmacniacz operacyjny** – konfiguracje wzmacniaczy operacyjnych, schematy, zastosowania, parametry, wzory na wzmocnienie poszczególnych układów.
6. **Stabilizator napięcia (ciągły)** – podstawowe parametry i wzory określające działanie stabilizatorów napięcia.

## Pytania opisowe – odpowiedzi w skrócie

1. **[Dioda]** Narysuj układ do pomiaru charakterystyki diody w kierunku przewodzenia i zaporowym. Wyjaśnij, czym się różnią.

   _(schemat: lab-diode – w aplikacji)_

   _(schemat: lab-diode – w aplikacji)_

   Przewodzenie: woltomierz bezpośrednio na diodzie (poprawnie mierzone napięcie) – dioda ma małą rezystancję, prąd woltomierza pomijalny. Zaporowo: mikroamperomierz bezpośrednio przy diodzie, woltomierz przed nim (poprawnie mierzony prąd) – prąd wsteczny jest tak mały, że prąd woltomierza by go zafałszował. W obu układach rezystor R ogranicza prąd.

2. **[Dioda]** Narysuj i opisz charakterystykę prądowo-napięciową diody półprzewodnikowej.

   _(wykres: diode-iv – w aplikacji)_

   Kierunek przewodzenia: do ok. 0,5 V prąd znikomy, potem wykładniczy wzrost (krzem ≈ 0,7 V). Kierunek zaporowy: mały prąd wsteczny I_R (nA–μA). Po przekroczeniu napięcia przebicia – gwałtowny wzrost prądu (praca diody Zenera). Opis: $I = I_S[\exp(U/nU_T) - 1]$.

3. **[Dioda]** Wymień parametry diody i co najmniej 5 zastosowań diod.

   **Parametry:** napięcie przewodzenia U_F, maks. prąd przewodzenia I_F max, maks. napięcie wsteczne U_RRM, prąd wsteczny I_R, moc strat P_max, czas wyłączania t_rr, rezystancja dynamiczna r_d; dla Zenera – U_Z i r_z.

   **Zastosowania:** prostowniki (mostek Graetza), stabilizatory (Zener), ograniczniki i zabezpieczenia przed odwrotną polaryzacją, dioda gasząca przy cewce przekaźnika, detektory AM, LED i fotodiody, warikapy (strojenie), diody Schottky’ego w przetwornicach.

4. **[Tranzystor bipolarny]** Narysuj układ do wyznaczania charakterystyk tranzystora bipolarnego w układzie WE i opisz procedurę pomiaru.

   _(schemat: lab-tr – w aplikacji)_

   Obwód bazy: zasilacz E_B z R_B, mikroamperomierz (I_B), woltomierz (U_BE). Obwód kolektora: zasilacz E_C, miliamperomierz (I_C), woltomierz (U_CE). Wyjściowa: stałe I_B, zmieniamy U_CE, notujemy I_C – powtarzamy dla kilku I_B. Wejściowa: stałe U_CE, zmieniamy E_B, notujemy (U_BE, I_B).

5. **[Tranzystor bipolarny]** Narysuj rodzinę charakterystyk wyjściowych BJT i zaznacz obszary pracy.

   _(wykres: bjt-out – w aplikacji)_

   I_C = f(U_CE) dla kilku stałych I_B. Przy małym U_CE (≈ 0,2 V) – **nasycenie** (stroma część), dalej płaskie półki – **stan aktywny** (I_C = βI_B), pod krzywą I_B = 0 – **odcięcie**. Ograniczenia: I_C max, U_CE0 max, hiperbola mocy P_max.

6. **[Tranzystor bipolarny]** Wymień stany pracy tranzystora bipolarnego, podaj polaryzację złączy i zastosowania.

   | Stan | BE | BC | Zastosowanie |
   |---|---|---|---|
   | aktywny | przewodzi | zaporowo | wzmacniacz, I_C = βI_B |
   | nasycenia | przewodzi | przewodzi | klucz zamknięty, U_CE ≈ 0,2 V |
   | odcięcia | zaporowo | zaporowo | klucz otwarty, I_C ≈ 0 |
   | inwersyjny | zaporowo | przewodzi | rzadko (TTL) |

7. **[Tranzystor bipolarny]** Porównaj układy pracy WE, WB i WC. Podaj zastosowania tranzystora bipolarnego.

   **WE**: duże K_u i K_i, odwraca fazę – uniwersalny wzmacniacz. **WB**: K_i ≈ 1, mała R_we, faza zgodna – wzmacniacze w.cz. **WC (wtórnik)**: K_u ≈ 1, duża R_we, mała R_wy – bufor, stopnie wyjściowe.

   **Zastosowania:** wzmacniacze, klucze (przekaźnik, LED, silnik), źródła i lustra prądowe, wzmacniacz różnicowy, element regulacyjny stabilizatora, generatory, układy TTL.

8. **[Tranzystor MOS]** Narysuj charakterystyki przejściową i wyjściowe tranzystora MOS z kanałem n i zaznacz zakresy pracy.

   _(wykres: mos-transfer – w aplikacji)_

   _(wykres: mos-out – w aplikacji)_

   Przejściowa I_D = f(U_GS): zero do U_TH, potem parabola $I_D = K(U_{GS}-U_{TH})^2$. Wyjściowe I_D = f(U_DS) przy stałym U_GS: zakres liniowy (triodowy) dla $U_{DS} < U_{GS} - U_{TH}$, nasycenie (płaskie) dla $U_{DS} \ge U_{GS} - U_{TH}$; odcięcie dla $U_{GS} < U_{TH}$.

9. **[Tranzystor MOS]** Narysuj układ do wyznaczania charakterystyk MOSFET-a. Czym różni się od układu dla BJT?

   _(schemat: lab-tr – w aplikacji)_

   W obwodzie bramki nie ma amperomierza – prąd bramki jest praktycznie zerowy (izolowana bramka), mierzymy tylko U_GS. Rezystor R_G chroni bramkę. W obwodzie drenu: E_D, miliamperomierz (I_D), woltomierz (U_DS). Uwaga na ESD.

10. **[Tranzystor MOS]** Wymień stany pracy tranzystora MOS z warunkami i wzorami. Podaj zastosowania.

   | Zakres | Warunek | I_D |
   |---|---|---|
   | odcięcia | $U_{GS} < U_{TH}$ | 0 |
   | liniowy (triodowy) | $U_{DS} < U_{GS} - U_{TH}$ | $2K[(U_{GS}-U_{TH})U_{DS} - U_{DS}^2/2]$ |
   | nasycenia | $U_{DS} \ge U_{GS} - U_{TH}$ | $K(U_{GS}-U_{TH})^2$ |

   **Zastosowania:** klucze mocy (przetwornice, PWM silników), bramki logiczne CMOS i pamięci, wzmacniacze o dużej R_we, źródła prądowe, rezystory sterowane napięciem, klucze analogowe.

11. **[Wzmacniacz różnicowy]** Narysuj wzmacniacz różnicowy na tranzystorach bipolarnych i opisz jego budowę.

   _(schemat: diff-amp – w aplikacji)_

   Dwa identyczne tranzystory z połączonymi emiterami zasilanymi źródłem prądowym I_EE (lub dużym R_E), jednakowe rezystory kolektorowe R_C, zasilanie symetryczne ±U. Wejścia: bazy (U_1, U_2), wyjścia: kolektory – symetryczne (między kolektorami) lub niesymetryczne (jeden kolektor – masa).

12. **[Wzmacniacz różnicowy]** Opisz zachowanie sygnałów wejściowych i wyjściowych wzmacniacza różnicowego (sygnał różnicowy i wspólny).

   $$U_d = U_1 - U_2, \quad U_s = \frac{U_1 + U_2}{2}, \quad U_{wy} = K_r U_d + K_s U_s$$

   **Różnicowy:** prąd przechodzi z jednej gałęzi do drugiej (suma = I_EE), napięcia kolektorów zmieniają się w przeciwfazie – wyjście symetryczne ma podwójną amplitudę. **Wspólny:** źródło prądowe trzyma sumę prądów, symetria – podział, więc wyjście prawie się nie zmienia (tłumienie). **Duży U_d** (≳ 100 mV): cały prąd w jednym tranzystorze – ograniczenie.

   _(wykres: diff-transfer – w aplikacji)_

13. **[Wzmacniacz różnicowy]** Podaj podstawowe parametry i wzory wzmacniacza różnicowego oraz jego zastosowania.

   $$g_m = \frac{I_{EE}}{2U_T}, \quad K_{r\,sym} = g_m R_C, \quad K_{r\,niesym} = \frac{g_m R_C}{2}, \quad K_s \approx \frac{R_C}{2R_E}$$

   $$\mathrm{CMRR} = \left|\frac{K_r}{K_s}\right|, \qquad \mathrm{CMRR_{dB}} = 20\log\left|\frac{K_r}{K_s}\right|$$

   Inne parametry: napięcie niezrównoważenia (offset), prąd polaryzacji wejść, R_we różnicowa = 2r_π, dryft temperaturowy. **Zastosowania:** stopień wejściowy wzmacniaczy operacyjnych, wzmacniacze pomiarowe (mostki, czujniki), komparatory, ECL, transmisja różnicowa, wzmacniacze prądu stałego.

14. **[Wzmacniacz operacyjny]** Narysuj wzmacniacz odwracający i nieodwracający, wyprowadź wzory na wzmocnienie.

   _(schemat: oa – w aplikacji)_

   $$U_- = 0 \Rightarrow I = \frac{U_{we}}{R_1},\ U_{wy} = -IR_2 \;\Rightarrow\; K_u = -\frac{R_2}{R_1}$$

   _(schemat: oa – w aplikacji)_

   $$U_- = U_{we} = U_{wy}\frac{R_1}{R_1 + R_2} \;\Rightarrow\; K_u = 1 + \frac{R_2}{R_1}$$

   Korzystamy z zasad: U_+ = U_− (zwarcie wirtualne) i brak prądów wejściowych.

15. **[Wzmacniacz operacyjny]** Wymień konfiguracje wzmacniacza operacyjnego z wzorami (sumator, odejmujący, integrator, różniczkujący, wtórnik).

   $$\text{wtórnik: } K = 1 \qquad \text{sumator: } U_{wy} = -R_f\sum \frac{U_i}{R_i} \qquad \text{odejmujący: } U_{wy} = \frac{R_2}{R_1}(U_2 - U_1)$$

   $$\text{integrator: } U_{wy} = -\frac{1}{RC}\int U_{we}\,dt \qquad \text{różniczkujący: } U_{wy} = -RC\frac{dU_{we}}{dt}$$

   _(schemat: oa – w aplikacji)_

   _(schemat: oa – w aplikacji)_

16. **[Wzmacniacz operacyjny]** Podaj parametry wzmacniacza operacyjnego – idealnego i rzeczywistego.

   | Parametr | Idealny | Rzeczywisty |
   |---|---|---|
   | A_u0 | ∞ | 10⁵–10⁶ |
   | R_we | ∞ | MΩ – TΩ |
   | R_wy | 0 | kilkadziesiąt Ω |
   | GBW | ∞ | 1–100 MHz |
   | SR | ∞ | 0,5–20 V/μs |
   | CMRR | ∞ | 80–120 dB |
   | U_os, I_B | 0 | mV, nA–pA |

   $$f_g \approx \frac{GBW}{K}, \qquad f_{max} = \frac{SR}{2\pi U_m}$$

17. **[Stabilizator]** Podaj podstawowe parametry stabilizatora napięcia i wzory, które je definiują.

   $$S_U = \frac{\Delta U_{we}}{\Delta U_{wy}}\Big|_{I = \mathrm{const}}, \qquad R_{wy} = \left|\frac{\Delta U_{wy}}{\Delta I_{wy}}\right|_{U_{we} = \mathrm{const}}, \qquad \alpha_T = \frac{\Delta U_{wy}}{\Delta T}$$

   $$P_{str} = (U_{we} - U_{wy})I_{wy}, \qquad \eta \approx \frac{U_{wy}}{U_{we}}, \qquad \text{zapas: } U_{we\,min} - U_{wy}$$

   Do tego: tłumienie tętnień (dB), maks. prąd wyjściowy, zakres napięć wejściowych.

18. **[Stabilizator]** Narysuj stabilizator parametryczny z diodą Zenera, opisz działanie i podaj wzory.

   _(schemat: zener – w aplikacji)_

   Dioda Zenera pracuje w przebiciu – napięcie na niej prawie się nie zmienia. Gdy U_we rośnie, rośnie prąd I_Z, a nadmiar napięcia odkłada się na R. Gdy obciążenie pobiera więcej, I_Z maleje.

   $$R = \frac{U_{we\,min} - U_Z}{I_{Z\,min} + I_{L\,max}}, \qquad S_U \approx \frac{R}{r_z}, \qquad R_{wy} \approx r_z$$

19. **[Stabilizator]** Narysuj schemat blokowy/ideowy stabilizatora kompensacyjnego i wyjaśnij jego działanie.

   _(schemat: stab-fb – w aplikacji)_

   Źródło odniesienia (Zener) daje U_ref, dzielnik R_1/R_2 próbkuje U_wy, wzmacniacz błędu porównuje oba napięcia i steruje tranzystorem szeregowym (element regulacyjny). Gdy U_wy spada, tranzystor przewodzi mocniej i U_wy wraca – ujemne sprzężenie zwrotne.

   $$U_{wy} = U_{ref}\left(1 + \frac{R_1}{R_2}\right)$$

## Zadania

### 1. Rezystancja statyczna i dynamiczna z pomiarów

_Dioda · poziom ★☆☆_

Podczas pomiaru charakterystyki diody w kierunku przewodzenia zanotowano: $U = 0{,}62$ V → $I = 2$ mA oraz $U = 0{,}66$ V → $I = 6$ mA. Oblicz rezystancję statyczną w drugim punkcie i rezystancję dynamiczną między punktami.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| R_st | 110 Ω |
| r_d | 10 Ω |

**Rozwiązanie:**

1. **Rezystancja statyczna**

   $$R_{st} = \frac{U}{I} = \frac{0{,}66\ \mathrm{V}}{6\ \mathrm{mA}} = 110\ \Omega$$

2. **Rezystancja dynamiczna**

   $$r_d = \frac{\Delta U}{\Delta I} = \frac{0{,}66 - 0{,}62}{6 - 2}\ \frac{\mathrm{V}}{\mathrm{mA}} = \frac{0{,}04\ \mathrm{V}}{4\ \mathrm{mA}} = 10\ \Omega$$

   Dynamiczna jest dużo mniejsza od statycznej – charakterystyka jest w tym miejscu stroma.

### 2. Rezystor dla diody LED

_Dioda · poziom ★☆☆_

Dioda LED ma napięcie przewodzenia $U_F = 2$ V i ma świecić przy prądzie $I_F = 10$ mA. Zasilanie $E = 5$ V. Oblicz rezystor szeregowy i moc w nim wydzielaną.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| R | 300 Ω |
| P_R | 30 mW |

**Rozwiązanie:**

1. **Rezystor**

   $$R = \frac{E - U_F}{I_F} = \frac{5 - 2}{10\ \mathrm{mA}} = 300\ \Omega$$

2. **Moc**

   $$P_R = (E - U_F)\,I_F = 3\ \mathrm{V}\cdot 10\ \mathrm{mA} = 30\ \mathrm{mW}$$

### 3. Prostownik jednopołówkowy i mostek Graetza

_Dioda · poziom ★☆☆_

Napięcie skuteczne z transformatora wynosi $U_{sk} = 12$ V. Oblicz maksymalne napięcie wyjściowe prostownika jednopołówkowego oraz mostka Graetza (diody krzemowe, 0,7 V).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_wy max (1-połówkowy) | 16,27 V |
| U_wy max (Graetz) | 15,57 V |

**Rozwiązanie:**

1. **Amplituda**

   $$U_m = \sqrt2\cdot 12 = 17\ \mathrm{V}$$

2. **Wyniki**

   $$U_{wy\,max} = 17 - 0{,}7 = 16{,}3\ \mathrm{V}$$

   $$U_{wy\,max} = 17 - 1{,}4 = 15{,}6\ \mathrm{V}$$

### 4. β, α i I_E z pomiaru

_Tranzystor bipolarny · poziom ★☆☆_

W układzie do pomiaru charakterystyk zmierzono $I_B = 40$ μA i $I_C = 6$ mA (stan aktywny). Oblicz β, α i prąd emitera.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| β | 150 |
| α | 0,9934 |
| I_E | 6,04 mA |

**Rozwiązanie:**

1. **Wzmocnienie prądowe**

   $$\beta = \frac{I_C}{I_B} = \frac{6\ \mathrm{mA}}{0{,}04\ \mathrm{mA}} = 150$$

2. **Prąd emitera i α**

   $$I_E = I_C + I_B = 6{,}04\ \mathrm{mA}$$

   $$\alpha = \frac{I_C}{I_E} = \frac{6}{6{,}04} = 0{,}9934$$

### 5. Ustal stan pracy BJT (aktywny?)

_Tranzystor bipolarny · poziom ★★☆_

Tranzystor npn: $U_{CC} = 10$ V, $R_C = 1$ kΩ, $R_B = 47$ kΩ, $\beta = 100$, na wejściu $U_{we} = 5$ V. Ustal stan pracy, oblicz I_B i U_CE.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_B | 91,49 μA |
| stan pracy | aktywny |
| U_CE | 0,8511 V |

**Rozwiązanie:**

1. **Prąd bazy**

   $$I_B = \frac{5 - 0{,}7}{47\ \mathrm{k\Omega}} = 91{,}5\ \mu\mathrm{A}$$

2. **Porównanie**

   $$\beta I_B = 9{,}15\ \mathrm{mA} < I_{C\,sat} = \frac{10\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 10\ \mathrm{mA}$$

   Mniejsze → stan **aktywny**, $I_C = \beta I_B$.

3. **Napięcie U_CE**

   $$U_{CE} = U_{CC} - I_C R_C = 10 - 9{,}15 = 0{,}851\ \mathrm{V}$$

### 6. Klucz tranzystorowy – nasycenie

_Tranzystor bipolarny · poziom ★★☆_

Wyjście mikrokontrolera ($U_{we} = 5$ V) steruje tranzystorem przez $R_B = 10$ kΩ. $R_C = 470$ Ω, $U_{CC} = 5$ V, $\beta = 120$. Oblicz I_B, I_C sat i ustal stan pracy.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_B | 430 μA |
| I_C sat | 10,64 mA |
| stan pracy | nasycenia |

**Rozwiązanie:**

1. **Prąd bazy**

   $$I_B = \frac{5 - 0{,}7}{10\ \mathrm{k\Omega}} = 430\ \mu\mathrm{A}$$

2. **Porównanie**

   $$\beta I_B = 120\cdot 0{,}43\ \mathrm{mA} = 51{,}6\ \mathrm{mA} > I_{C\,sat} = \frac{5}{470} = 10{,}6\ \mathrm{mA}$$

   Baza „chce” więcej, niż obwód kolektora przepuści → **nasycenie**, U_CE ≈ 0,2 V – klucz zamknięty.

### 7. MOS – zakres pracy, I_D i g_m

_Tranzystor MOS · poziom ★★☆_

MOS z kanałem n, wzbogacany: $K = 0{,}5$ mA/V², $U_{TH} = 2$ V. Ustawiono $U_{GS} = 4$ V, $U_{DS} = 6$ V. Ustal zakres pracy, oblicz I_D i transkonduktancję g_m.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| zakres | nasycenia |
| I_D | 2 mA |
| g_m | 2 mS |

**Rozwiązanie:**

1. **Zakres**

   $$U_{GS} - U_{TH} = 2\ \mathrm{V}, \quad U_{DS} = 6\ \mathrm{V} \ge 2\ \mathrm{V} \Rightarrow \text{nasycenie}$$

2. **Prąd i transkonduktancja**

   $$I_D = 0{,}5\cdot 2^2 = 2\ \mathrm{mA}$$

   $$g_m = 2\cdot 0{,}5\cdot 2 = 2\ \mathrm{mS}$$

### 8. MOS w zakresie liniowym (klucz)

_Tranzystor MOS · poziom ★★☆_

Ten sam tranzystor ($K = 0{,}5$ mA/V², $U_{TH} = 2$ V): $U_{GS} = 5$ V, $U_{DS} = 1$ V. Ustal zakres, oblicz I_D oraz rezystancję kanału dla małych U_DS.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| zakres | liniowy (triodowy) |
| I_D | 2,5 mA |
| R_DS | 333,3 Ω |

**Rozwiązanie:**

1. **Zakres**

   $$U_{DS} = 1\ \mathrm{V} < U_{GS} - U_{TH} = 3\ \mathrm{V} \Rightarrow \text{liniowy}$$

2. **Prąd**

   $$I_D = 2\cdot0{,}5\left[3\cdot1 - \tfrac12\cdot1^2\right] = 2{,}5\ \mathrm{mA}$$

3. **Rezystancja kanału**

   $$R_{DS} = \frac{1}{2\cdot 0{,}5\ \mathrm{mA/V^2}\cdot 3\ \mathrm{V}} = \frac{1}{3\ \mathrm{mS}} = 333\ \Omega$$

### 9. U_TH i K z charakterystyki przejściowej

_Tranzystor MOS · poziom ★★★_

Z pomiaru charakterystyki przejściowej (w nasyceniu): $U_{GS} = 3$ V → $I_D = 0{,}5$ mA, $U_{GS} = 5$ V → $I_D = 4{,}5$ mA. Wyznacz U_TH i K.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_TH | 2 V |
| K | 0,5 mA/V² |

**Rozwiązanie:**

1. **Stosunek prądów**

   $$\sqrt{\frac{4{,}5}{0{,}5}} = 3 = \frac{5 - U_{TH}}{3 - U_{TH}} \Rightarrow 9 - 3U_{TH} = 5 - U_{TH} \Rightarrow U_{TH} = 2\ \mathrm{V}$$

2. **Współczynnik K**

   $$K = \frac{0{,}5\ \mathrm{mA}}{(3 - 2)^2\ \mathrm{V^2}} = 0{,}5\ \mathrm{mA/V^2}$$

### 10. Wzmacniacz różnicowy – punkt pracy i wzmocnienia

_Wzmacniacz różnicowy · poziom ★★☆_

Wzmacniacz różnicowy: $I_{EE} = 1$ mA, $R_C = 10$ kΩ, $U_{CC} = 12$ V, $U_T = 26$ mV. Oblicz napięcie na kolektorach w spoczynku, wzmocnienie różnicowe dla wyjścia symetrycznego i niesymetrycznego.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_C | 7 V |
| K_r sym | 192,3 |
| K_r niesym | 96,15 |

**Rozwiązanie:**

1. **Spoczynek**

   $$I_C = \frac{I_{EE}}{2} = 0{,}5\ \mathrm{mA}, \quad U_C = 12 - 10\ \mathrm{k\Omega}\cdot0{,}5\ \mathrm{mA} = 7\ \mathrm{V}$$

2. **Transkonduktancja**

   $$g_m = \frac{0{,}5\ \mathrm{mA}}{26\ \mathrm{mV}} = 19{,}2\ \mathrm{mS}$$

3. **Wzmocnienia**

   $$K_{r\,sym} = g_m R_C = 192, \qquad K_{r\,niesym} = \frac{g_m R_C}{2} = 96{,}2$$

### 11. CMRR wzmacniacza różnicowego

_Wzmacniacz różnicowy · poziom ★★☆_

Dla wzmacniacza z poprzedniego zadania ($K_{r\,niesym} = 96{,}2$, $R_C = 10$ kΩ) źródło prądowe ma rezystancję wewnętrzną $R_E = 50$ kΩ. Oblicz wzmocnienie sumacyjne (wyjście niesymetryczne) i CMRR w decybelach.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| K_s | 0,1 |
| CMRR | 59,66 dB |

**Rozwiązanie:**

1. **Wzmocnienie sumacyjne**

   $$K_s = \frac{R_C}{2R_E} = \frac{10}{100} = 0{,}1$$

2. **CMRR**

   $$\mathrm{CMRR} = \frac{96{,}2}{0{,}1} = 962, \qquad 20\log 962 = 59{,}7\ \mathrm{dB}$$

### 12. Sygnał różnicowy i wspólny na wyjściu

_Wzmacniacz różnicowy · poziom ★★☆_

Na wejścia podano $U_1 = 2{,}005$ V i $U_2 = 1{,}995$ V. Wzmacniacz ma $K_r = 100$ i $K_s = 0{,}05$. Oblicz U_d, U_s oraz zmianę napięcia wyjściowego $\Delta U_{wy} = K_r U_d + K_s U_s$.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_d | 10 mV |
| U_s | 2 V |
| ΔU_wy | 1,1 V |

**Rozwiązanie:**

1. **Rozkład sygnału**

   $$U_d = 2{,}005 - 1{,}995 = 10\ \mathrm{mV}, \qquad U_s = \frac{2{,}005 + 1{,}995}{2} = 2\ \mathrm{V}$$

2. **Wyjście**

   $$\Delta U_{wy} = 100\cdot 0{,}01 + 0{,}05\cdot 2 = 1 + 0{,}1 = 1{,}1\ \mathrm{V}$$

   Sygnał wspólny 2 V „przecieka” na wyjście jako 0,1 V – to 10% błędu. Dlatego tak ważny jest duży CMRR.

### 13. Wzmacniacz odwracający

_Wzmacniacz operacyjny · poziom ★☆☆_

$R_1 = 10$ kΩ, $R_2 = 100$ kΩ, $U_{we} = 0{,}2$ V. Oblicz wzmocnienie, napięcie wyjściowe i rezystancję wejściową układu.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| K_u | −10 |
| U_wy | −2 V |
| R_we | 10 kΩ |

**Rozwiązanie:**

1. **Wzmocnienie**

   $$K_u = -\frac{100}{10} = -10$$

2. **Wyjście i R_we**

   $$U_{wy} = -10\cdot0{,}2 = -2\ \mathrm{V}, \qquad R_{we} = R_1 = 10\ \mathrm{k\Omega}$$

### 14. Wzmacniacz nieodwracający i nasycenie

_Wzmacniacz operacyjny · poziom ★★☆_

$R_1 = 1$ kΩ, $R_2 = 9$ kΩ, zasilanie ±12 V (przyjmij, że wyjście nasyca się przy ±12 V). Oblicz wzmocnienie oraz U_wy dla $U_{we} = 0{,}5$ V i dla $U_{we} = 1{,}5$ V.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| K_u | 10 |
| U_wy (0,5 V) | 5 V |
| U_wy (1,5 V) | 12 V |

**Rozwiązanie:**

1. **Wzmocnienie**

   $$K_u = 1 + \frac{9}{1} = 10$$

2. **Wyjścia**

   $$U_{wy} = 10\cdot0{,}5 = 5\ \mathrm{V}$$

   $$10\cdot1{,}5 = 15\ \mathrm{V} > 12\ \mathrm{V} \Rightarrow U_{wy} = 12\ \mathrm{V}\ \text{(nasycenie)}$$

### 15. Sumator

_Wzmacniacz operacyjny · poziom ★★☆_

$R_f = 10$ kΩ, $R_1 = 10$ kΩ, $R_2 = 5$ kΩ, $U_1 = 0{,}3$ V, $U_2 = -0{,}2$ V. Oblicz U_wy.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_wy | 0,1 V |

**Rozwiązanie:**

1. **Wzór sumatora**

   $$U_{wy} = -10\left(\frac{0{,}3}{10} + \frac{-0{,}2}{5}\right) = -(0{,}3 - 0{,}4) = 0{,}1\ \mathrm{V}$$

### 16. Wzmacniacz odejmujący

_Wzmacniacz operacyjny · poziom ★☆☆_

$R_1 = R_3 = 10$ kΩ, $R_2 = R_4 = 47$ kΩ, $U_1 = 1{,}0$ V, $U_2 = 1{,}2$ V. Oblicz U_wy.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_wy | 0,94 V |

**Rozwiązanie:**

1. **Wynik**

   $$U_{wy} = \frac{47}{10}(1{,}2 - 1{,}0) = 4{,}7\cdot0{,}2 = 0{,}94\ \mathrm{V}$$

### 17. Integrator – stałe napięcie na wejściu

_Wzmacniacz operacyjny · poziom ★★☆_

Integrator: $R = 10$ kΩ, $C = 100$ nF, w chwili 0 kondensator rozładowany. Na wejście podano stałe $U_{we} = 1$ V. Oblicz U_wy po 2 ms oraz czas, po którym wyjście dojdzie do nasycenia −12 V.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_wy(2 ms) | −2 V |
| t_nas | 12 ms |

**Rozwiązanie:**

1. **Stała czasowa**

   $$RC = 10\ \mathrm{k\Omega}\cdot100\ \mathrm{nF} = 1\ \mathrm{ms}$$

2. **Wyjście**

   $$U_{wy}(t) = -\frac{U_{we}}{RC}t = -\frac{1\ \mathrm{V}}{1\ \mathrm{ms}}\cdot 2\ \mathrm{ms} = -2\ \mathrm{V}$$

   $$t_{nas} = \frac{12\ \mathrm{V}}{1\ \mathrm{V/ms}} = 12\ \mathrm{ms}$$

### 18. Pasmo (GBW) i szybkość narastania (SR)

_Wzmacniacz operacyjny · poziom ★★☆_

Wzmacniacz nieodwracający z $R_1 = 1$ kΩ, $R_2 = 100$ kΩ, wzmacniacz operacyjny ma $GBW = 1$ MHz i $SR = 0{,}5$ V/μs. Oblicz pasmo układu oraz maksymalną częstotliwość sinusoidy o amplitudzie 10 V, przy której SR jeszcze nie zniekształca sygnału.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| f_g | 9,901 kHz |
| f_max | 7,958 kHz |

**Rozwiązanie:**

1. **Pasmo**

   $$K = 101, \qquad f_g = \frac{1\ \mathrm{MHz}}{101} = 9{,}9\ \mathrm{kHz}$$

2. **Ograniczenie SR**

   $$f_{max} = \frac{0{,}5\cdot10^6\ \mathrm{V/s}}{2\pi\cdot10\ \mathrm{V}} = 7{,}96\ \mathrm{kHz}$$

### 19. Dobór rezystora stabilizatora Zenera

_Stabilizator · poziom ★★☆_

Stabilizator z diodą Zenera $U_Z = 5{,}6$ V. Napięcie wejściowe zmienia się od 10 do 12 V, prąd obciążenia do 20 mA, $I_{Z\,min} = 5$ mA. Dobierz R, a następnie oblicz największy prąd Zenera (bez obciążenia, przy 12 V) i moc w diodzie.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| R | 176 Ω |
| I_Z max | 36,36 mA |
| P_Z | 203,6 mW |

**Rozwiązanie:**

1. **Rezystor**

   $$R = \frac{10 - 5{,}6}{5 + 20\ \mathrm{mA}} = \frac{4{,}4\ \mathrm{V}}{25\ \mathrm{mA}} = 176\ \Omega$$

2. **Najgorszy przypadek dla diody**

   $$I_{Z\,max} = \frac{12 - 5{,}6}{176\ \Omega} = 36{,}4\ \mathrm{mA}$$

   $$P_Z = 5{,}6\cdot 36{,}4\ \mathrm{mA} = 204\ \mathrm{mW}$$

   Dioda o mocy 0,5 W wystarczy.

### 20. S_U i R_wy z pomiarów

_Stabilizator · poziom ★☆☆_

Pomiar stabilizatora: przy stałym obciążeniu zmiana U_we z 12 V na 15 V zmieniła U_wy z 5,00 V na 5,03 V. Przy stałym U_we wzrost prądu obciążenia z 0 do 100 mA obniżył U_wy z 5,03 V do 5,00 V. Oblicz współczynnik stabilizacji S_U i rezystancję wyjściową.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| S_U | 100 |
| R_wy | 0,3 Ω |

**Rozwiązanie:**

1. **Stabilizacja napięciowa**

   $$S_U = \frac{15 - 12}{5{,}03 - 5{,}00} = \frac{3}{0{,}03} = 100$$

2. **Rezystancja wyjściowa**

   $$R_{wy} = \frac{0{,}03\ \mathrm{V}}{0{,}1\ \mathrm{A}} = 0{,}3\ \Omega$$

### 21. LM317 – rezystor, moc strat, sprawność

_Stabilizator · poziom ★★☆_

LM317 z $R_1 = 240$ Ω ma dawać 9 V. Dobierz R_2. Przy $U_{we} = 15$ V i prądzie 0,5 A oblicz moc traconą w stabilizatorze i sprawność.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| R_2 | 1488 Ω |
| P_str | 3 W |
| η | 60 % |

**Rozwiązanie:**

1. **Rezystor R_2**

   $$R_2 = 240\left(\frac{9}{1{,}25} - 1\right) = 240\cdot 6{,}2 = 1488\ \Omega$$

2. **Straty i sprawność**

   $$P_{str} = (15 - 9)\cdot0{,}5 = 3\ \mathrm{W}$$

   $$\eta \approx \frac{9}{15} = 60\%$$

   3 W to dużo – potrzebny radiator.

### 22. Stabilizator z tranzystorem i Zenerem

_Stabilizator · poziom ★☆☆_

Stabilizator z wtórnikiem emiterowym: $U_Z = 6{,}2$ V, $\beta = 50$, prąd obciążenia 200 mA. Oblicz napięcie wyjściowe i prąd bazy tranzystora.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_wy | 5,5 V |
| I_B | 3,922 mA |

**Rozwiązanie:**

1. **Napięcie wyjściowe**

   $$U_{wy} = 6{,}2 - 0{,}7 = 5{,}5\ \mathrm{V}$$

2. **Prąd bazy**

   $$I_B = \frac{200\ \mathrm{mA}}{51} = 3{,}92\ \mathrm{mA}$$

   Dioda i rezystor R muszą dostarczyć tylko kilka mA zamiast 200 mA.

## Pytania testowe – odpowiedzi

1. _[dioda]_ Jak włączamy mierniki przy pomiarze charakterystyki diody w kierunku PRZEWODZENIA?

   **Odpowiedź:** Amperomierz szeregowo, woltomierz bezpośrednio na diodzie (poprawnie mierzone napięcie)

   Przewodząca dioda ma małą rezystancję – prąd woltomierza (MΩ) jest przy niej pomijalny, a spadek na amperomierzu nie byłby. Dlatego woltomierz bezpośrednio na diodzie.

2. _[dioda]_ Dlaczego przy pomiarze w kierunku ZAPOROWYM woltomierz włączamy przed mikroamperomierzem?

   **Odpowiedź:** Bo prąd wsteczny jest bardzo mały i prąd woltomierza zafałszowałby pomiar

   Prąd wsteczny to nA–μA, a woltomierz 10 MΩ przy 10 V pobiera 1 μA – byłby porównywalny. Stosujemy układ poprawnie mierzonego prądu.

3. _[dioda]_ Po co w układzie pomiarowym diody jest rezystor szeregowy R?

   **Odpowiedź:** Ogranicza prąd, żeby nie przekroczyć I_F max

   Za kolanem prąd rośnie wykładniczo – bez rezystora mała zmiana napięcia zasilacza dałaby ogromny prąd.

4. _[dioda]_ Napięcie przewodzenia diody krzemowej to typowo:

   **Odpowiedź:** 0,6–0,7 V

   Krzem 0,6–0,7 V; german i Schottky 0,2–0,4 V; LED 1,6–3,5 V (zależnie od koloru).

5. _[dioda]_ Jak zmienia się napięcie przewodzenia diody krzemowej, gdy temperatura rośnie (przy stałym prądzie)?

   **Odpowiedź:** Maleje o ok. 2 mV/K

   Współczynnik temperaturowy ok. −2 mV/K. Prąd wsteczny natomiast podwaja się co ok. 10 K.

6. _[dioda]_ Rezystancja dynamiczna diody to:

   **Odpowiedź:** $\Delta U / \Delta I$ – odwrotność nachylenia charakterystyki

   Dynamiczna (różniczkowa) $r_d = \Delta U/\Delta I \approx nU_T/I$. Statyczna to U/I.

7. _[dioda]_ Ile wynosi maksymalne napięcie na wyjściu mostka Graetza, jeśli amplituda napięcia wejściowego to U_m?

   **Odpowiedź:** $U_m - 1{,}4$ V

   W mostku prąd płynie zawsze przez dwie diody szeregowo: 2 · 0,7 V = 1,4 V.

8. _[dioda]_ Który parametr katalogowy oznacza maksymalne napięcie wsteczne diody?

   **Odpowiedź:** U_RRM

   U_RRM – maks. powtarzalne napięcie wsteczne. U_F – napięcie przewodzenia, t_rr – czas wyłączania.

9. _[dioda]_ Do czego służy dioda włączona równolegle do cewki przekaźnika?

   **Odpowiedź:** Do gaszenia przepięcia przy wyłączaniu cewki

   Dioda gasząca (zwrotna) zamyka obwód dla prądu cewki po wyłączeniu i chroni tranzystor sterujący przed przepięciem.

10. _[dioda]_ Jak można obejrzeć charakterystykę diody na oscyloskopie?

   **Odpowiedź:** W trybie X–Y: napięcie diody na X, napięcie z rezystora pomiarowego (∝ prąd) na Y

   Oscyloskop mierzy napięcia, więc prąd zamieniamy na napięcie małym rezystorem szeregowym.

11. _[BJT]_ Charakterystyka wyjściowa tranzystora bipolarnego w układzie WE to:

   **Odpowiedź:** $I_C = f(U_{CE})$ przy $I_B$ = const

   Wyjściowa: prąd kolektora w funkcji U_CE, rodzina krzywych dla kilku stałych I_B.

12. _[BJT]_ Charakterystyka wejściowa BJT (WE) przypomina charakterystykę:

   **Odpowiedź:** diody w kierunku przewodzenia

   Wejście to złącze baza–emiter, czyli dioda: I_B zaczyna płynąć ok. 0,6–0,7 V.

13. _[BJT]_ Charakterystyka przejściowa I_C = f(I_B) jest w przybliżeniu:

   **Odpowiedź:** prostą o nachyleniu β

   W stanie aktywnym I_C = βI_B – zależność liniowa, nachylenie to wzmocnienie prądowe.

14. _[BJT]_ Jakie mierniki są w obwodzie bazy przy pomiarze charakterystyk BJT?

   **Odpowiedź:** mikroamperomierz (I_B) i woltomierz (U_BE)

   Prąd bazy jest mały (μA), stąd mikroamperomierz. W obwodzie kolektora: miliamperomierz (I_C) i woltomierz (U_CE).

15. _[BJT]_ W stanie NASYCENIA tranzystora bipolarnego:

   **Odpowiedź:** oba złącza przewodzą, U_CE ≈ 0,2 V

   Nasycenie = oba złącza w kierunku przewodzenia; tranzystor to zamknięty klucz, I_C < βI_B.

16. _[BJT]_ Który stan pracy BJT wykorzystuje się we wzmacniaczu?

   **Odpowiedź:** aktywny (normalny)

   Tylko w stanie aktywnym I_C = βI_B – mała zmiana I_B daje proporcjonalną, dużą zmianę I_C.

17. _[BJT]_ Tranzystor jako klucz pracuje na przemian w stanach:

   **Odpowiedź:** odcięcia i nasycenia

   Odcięcie = klucz otwarty (I_C ≈ 0), nasycenie = klucz zamknięty (U_CE ≈ 0).

18. _[BJT]_ Który układ pracy BJT ma wzmocnienie napięciowe ≈ 1, dużą R_we i małą R_wy?

   **Odpowiedź:** WC (wtórnik emiterowy)

   Wspólny kolektor: napięcie na emiterze „idzie za” bazą (K_u ≈ 1), prąd wzmacnia β + 1 razy – bufor.

19. _[BJT]_ Który układ pracy BJT odwraca fazę sygnału?

   **Odpowiedź:** WE

   We wspólnym emiterze wzrost U_we zwiększa I_C, więc U_CE = U_CC − I_C R_C maleje – przesunięcie 180°.

20. _[BJT]_ Hiperbola mocy maksymalnej na charakterystykach wyjściowych to krzywa:

   **Odpowiedź:** $U_{CE}\cdot I_C = P_{max}$

   Punkt pracy musi leżeć pod nią, bo moc wydzielana w tranzystorze to U_CE · I_C.

21. _[BJT]_ Związek między prądami tranzystora:

   **Odpowiedź:** $I_E = I_C + I_B$

   Prąd emitera to suma prądu kolektora i bazy (prawo Kirchhoffa dla tranzystora).

22. _[MOS]_ Dlaczego w obwodzie bramki przy pomiarze charakterystyk MOS nie stosuje się amperomierza?

   **Odpowiedź:** Bo prąd bramki jest praktycznie zerowy (izolowana bramka)

   Bramka jest odizolowana tlenkiem – płyną pA. Mierzymy tylko napięcie U_GS.

23. _[MOS]_ Charakterystyka przejściowa MOSFET-a to:

   **Odpowiedź:** $I_D = f(U_{GS})$ przy $U_{DS}$ = const

   Przejściowa (przenoszenia) wiąże wejście (U_GS) z wyjściem (I_D). Dla wzbogacanego zaczyna się od U_TH i jest parabolą.

24. _[MOS]_ MOS kanał n wzbogacany: $U_{GS} = 4$ V, $U_{TH} = 2$ V, $U_{DS} = 1$ V. Zakres pracy:

   **Odpowiedź:** liniowy (triodowy)

   $U_{GS} > U_{TH}$, ale $U_{DS} = 1 < U_{GS} - U_{TH} = 2$ V → zakres liniowy (triodowy).

25. _[MOS]_ MOS kanał n wzbogacany: $U_{GS} = 4$ V, $U_{TH} = 2$ V, $U_{DS} = 5$ V. Zakres pracy:

   **Odpowiedź:** nasycenie (pentodowy)

   $U_{DS} = 5 \ge U_{GS} - U_{TH} = 2$ V → nasycenie, $I_D = K(U_{GS} - U_{TH})^2$.

26. _[MOS]_ W którym zakresie MOSFET pracuje jako wzmacniacz?

   **Odpowiedź:** nasycenia (pentodowym)

   W nasyceniu I_D zależy prawie tylko od U_GS – tranzystor jest źródłem prądu sterowanym napięciem. Uwaga: odwrotnie niż w BJT!

27. _[MOS]_ Włączony klucz MOS (głęboki zakres liniowy) zachowuje się jak:

   **Odpowiedź:** mały rezystor R_DS(on)

   Przy małym U_DS kanał to rezystor $R_{DS} = 1/[2K(U_{GS}-U_{TH})]$.

28. _[MOS]_ Tranzystor MOS zubażany (normalnie włączony) przewodzi przy $U_{GS} = 0$?

   **Odpowiedź:** Tak – kanał istnieje bez napięcia bramki

   Zubażany ma wbudowany kanał; zamyka go napięcie ujemne (dla kanału n). Wzbogacany potrzebuje U_GS > U_TH.

29. _[MOS]_ Transkonduktancja MOSFET-a w nasyceniu wynosi:

   **Odpowiedź:** $g_m = 2K(U_{GS} - U_{TH})$

   $g_m = dI_D/dU_{GS} = 2K(U_{GS}-U_{TH}) = 2\sqrt{KI_D}$. Wzór $I_C/U_T$ jest dla BJT.

30. _[MOS]_ Na co szczególnie uważać przy pracy z tranzystorami MOS w laboratorium?

   **Odpowiedź:** Na ładunki elektrostatyczne – mogą przebić tlenek bramki

   Warstwa SiO₂ jest bardzo cienka; ESD łatwo ją przebija. Nie dotykać wyprowadzeń, bramka nigdy „w powietrzu”.

31. _[MOS]_ Typowe zastosowanie MOSFET-ów w technice cyfrowej to:

   **Odpowiedź:** bramki CMOS (para nMOS + pMOS)

   Inwerter CMOS: jeden tranzystor zawsze zatkany, więc w spoczynku prawie nie pobiera prądu.

32. _[wzm. różnicowy]_ Napięcie różnicowe i sumacyjne wzmacniacza różnicowego to:

   **Odpowiedź:** $U_d = U_1 - U_2$, $U_s = (U_1 + U_2)/2$

   Każdą parę napięć wejściowych da się rozłożyć na część różnicową (użyteczną) i wspólną (zwykle zakłócenie).

33. _[wzm. różnicowy]_ Czym zasila się połączone emitery wzmacniacza różnicowego, by uzyskać duży CMRR?

   **Odpowiedź:** Źródłem prądowym (duża rezystancja wewnętrzna)

   $K_s \approx R_C/(2R_E)$ – im większa rezystancja źródła prądowego R_E, tym mniejsze K_s i większy CMRR.

34. _[wzm. różnicowy]_ Gdy na oba wejścia podamy ten sam sygnał (wspólny), to w idealnym wzmacniaczu różnicowym:

   **Odpowiedź:** prądy kolektorów prawie się nie zmieniają, wyjście ≈ 0

   Źródło prądowe trzyma stałą sumę prądów, a symetria – ich równy podział. Sygnał wspólny jest tłumiony.

35. _[wzm. różnicowy]_ Napięcia na kolektorach T_1 i T_2 przy sygnale różnicowym zmieniają się:

   **Odpowiedź:** w przeciwfazie

   Prąd ubywa w jednej gałęzi i przybywa w drugiej – napięcia kolektorów zmieniają się w przeciwnych kierunkach.

36. _[wzm. różnicowy]_ Wzmocnienie różnicowe dla wyjścia NIESYMETRYCZNEGO (z jednego kolektora) wynosi:

   **Odpowiedź:** $g_m R_C / 2$

   Na każde wejście „przypada” połowa U_d. Wyjście symetryczne (między kolektorami) daje dwa razy więcej: $g_m R_C$.

37. _[wzm. różnicowy]_ CMRR to:

   **Odpowiedź:** stosunek wzmocnienia różnicowego do sumacyjnego

   $\mathrm{CMRR} = |K_r/K_s|$, w dB: $20\log|K_r/K_s|$. Mówi, ile razy lepiej wzmacniana jest różnica niż sygnał wspólny.

38. _[wzm. różnicowy]_ CMRR = 1000. Ile to decybeli?

   **Odpowiedź:** 60 dB

   $20\log 1000 = 20\cdot 3 = 60$ dB.

39. _[wzm. różnicowy]_ Przy jakim napięciu różnicowym para różnicowa (bez rezystorów emiterowych) przestaje pracować liniowo?

   **Odpowiedź:** już od kilkudziesięciu mV, przy ~100 mV cały prąd płynie przez jeden tranzystor

   Prądy dzielą się jak $1/(1 + e^{-U_d/U_T})$ – zakres liniowy to ok. ±2U_T (±50 mV).

40. _[wzm. różnicowy]_ Gdzie typowo stosuje się wzmacniacz różnicowy?

   **Odpowiedź:** jako stopień wejściowy wzmacniacza operacyjnego

   Stąd wejścia (+) i (−) wzmacniacza operacyjnego. Też: wzmacniacze pomiarowe, komparatory, ECL, transmisja różnicowa.

41. _[wzm. różnicowy]_ Dlaczego oba tranzystory pary różnicowej powinny być identyczne (najlepiej w jednym układzie scalonym)?

   **Odpowiedź:** Dla symetrii – mały offset i kompensacja dryftu temperaturowego

   Niedopasowanie daje napięcie niezrównoważenia, a ta sama temperatura sprawia, że zmiany U_BE się znoszą.

42. _[wzm. operacyjny]_ Wzmocnienie wzmacniacza odwracającego to:

   **Odpowiedź:** $-R_2/R_1$

   Masa pozorna na wejściu (−): $I = U_{we}/R_1$, $U_{wy} = -IR_2$.

43. _[wzm. operacyjny]_ Wzmocnienie wzmacniacza nieodwracającego to:

   **Odpowiedź:** $1 + R_2/R_1$

   Dzielnik z wyjścia na (−): $U_{we} = U_{wy}R_1/(R_1 + R_2)$ → $K = 1 + R_2/R_1$.

44. _[wzm. operacyjny]_ Rezystancja wejściowa wzmacniacza odwracającego wynosi:

   **Odpowiedź:** $R_1$

   Wejście (−) to masa pozorna, więc źródło „widzi” tylko R_1. Nieodwracający ma R_we ≈ ∞.

45. _[wzm. operacyjny]_ Do czego służy wtórnik napięciowy (K = 1)?

   **Odpowiedź:** Do separacji (buforowania) – duża R_we, mała R_wy

   Nie obciąża źródła i może zasilić małe obciążenie – dopasowanie impedancji.

46. _[wzm. operacyjny]_ Zasada „zwarcia wirtualnego” mówi, że przy ujemnym sprzężeniu zwrotnym:

   **Odpowiedź:** $U_+ = U_-$

   Przy ogromnym A wystarczy mikroskopijne U_d – wyjście ustawia się tak, by napięcia wejść były równe.

47. _[wzm. operacyjny]_ Jaki element jest w pętli sprzężenia zwrotnego integratora?

   **Odpowiedź:** kondensator

   Prąd $U_{we}/R$ ładuje C, więc $U_{wy} = -\frac{1}{RC}\int U_{we}dt$. Prostokąt → trójkąt.

48. _[wzm. operacyjny]_ Wzór na napięcie wyjściowe sumatora odwracającego:

   **Odpowiedź:** $U_{wy} = -R_f(U_1/R_1 + U_2/R_2)$

   Prądy z wejść sumują się w masie pozornej i płyną przez R_f.

49. _[wzm. operacyjny]_ Pole wzmocnienia GBW = 1 MHz, wzmacniacz ma K = 100. Pasmo wynosi ok.:

   **Odpowiedź:** 10 kHz

   $f_g \approx GBW/K = 1\ \mathrm{MHz}/100 = 10$ kHz.

50. _[wzm. operacyjny]_ Parametr SR (slew rate) wzmacniacza operacyjnego to:

   **Odpowiedź:** maksymalna szybkość zmian napięcia wyjściowego [V/μs]

   Ogranicza dużą amplitudę przy wysokiej częstotliwości: $f_{max} = SR/(2\pi U_m)$.

51. _[wzm. operacyjny]_ Który parametr idealnego wzmacniacza operacyjnego jest równy ZERU?

   **Odpowiedź:** rezystancja wyjściowa

   Idealny: A, R_we, CMRR, pasmo → ∞; R_wy, U_os, prądy wejść → 0.

52. _[wzm. operacyjny]_ Wzmacniacz operacyjny bez sprzężenia zwrotnego (z otwartą pętlą) pracuje jako:

   **Odpowiedź:** komparator – wyjście w nasyceniu ±U_sat

   A jest tak duże, że już ułamek mV różnicy nasyca wyjście. Z dodatnim sprzężeniem – przerzutnik Schmitta.

53. _[stabilizator]_ Współczynnik stabilizacji napięciowej stabilizatora to:

   **Odpowiedź:** $S_U = \Delta U_{we}/\Delta U_{wy}$ przy stałym prądzie obciążenia

   Mówi, ile razy zmiana wejścia jest większa od zmiany wyjścia – im większy, tym lepiej.

54. _[stabilizator]_ Rezystancja wyjściowa stabilizatora $R_{wy} = \Delta U_{wy}/\Delta I_{wy}$ powinna być:

   **Odpowiedź:** jak najmniejsza

   Mała R_wy = napięcie prawie nie spada przy wzroście obciążenia (dobra stabilizacja obciążeniowa).

55. _[stabilizator]_ Moc tracona w stabilizatorze ciągłym to:

   **Odpowiedź:** $(U_{we} - U_{wy})\,I_{wy}$

   Nadmiar napięcia odkłada się na elemencie regulacyjnym, przez który płynie prąd obciążenia – stąd radiatory.

56. _[stabilizator]_ Sprawność stabilizatora ciągłego (szeregowego) jest w przybliżeniu równa:

   **Odpowiedź:** $U_{wy}/U_{we}$

   Prąd wejściowy ≈ wyjściowy, więc $\eta = P_{wy}/P_{we} \approx U_{wy}/U_{we}$. Np. 5 V z 12 V → ok. 42%.

57. _[stabilizator]_ Jakie napięcie daje stabilizator 7812?

   **Odpowiedź:** +12 V

   78xx – dodatnie, xx = napięcie. 79xx – ujemne.

58. _[stabilizator]_ Wzór na napięcie wyjściowe LM317:

   **Odpowiedź:** $U_{wy} = 1{,}25\ \mathrm{V}(1 + R_2/R_1)$

   LM317 utrzymuje 1,25 V na R_1 (między OUT i ADJ); ten prąd płynie też przez R_2.

59. _[stabilizator]_ Jakie bloki ma stabilizator kompensacyjny?

   **Odpowiedź:** źródło napięcia odniesienia, dzielnik (próbkowanie), wzmacniacz błędu, element regulacyjny

   Pętla ujemnego sprzężenia zwrotnego porównuje próbkę U_wy z U_ref i steruje tranzystorem szeregowym.

60. _[stabilizator]_ Napięcie wyjściowe stabilizatora z tranzystorem (wtórnik) i diodą Zenera U_Z wynosi:

   **Odpowiedź:** $U_Z - 0{,}7$ V

   Emiter jest o U_BE ≈ 0,7 V niżej niż baza, a baza jest na potencjale U_Z.

61. _[stabilizator]_ Co to jest napięcie zapasu (dropout)?

   **Odpowiedź:** minimalna różnica U_we − U_wy, przy której stabilizator jeszcze stabilizuje

   78xx potrzebuje ok. 2 V zapasu, stabilizatory LDO 0,1–0,5 V.

62. _[stabilizator]_ Jak dobrać rezystor R stabilizatora z diodą Zenera?

   **Odpowiedź:** $R = (U_{we\,min} - U_Z)/(I_{Z\,min} + I_{L\,max})$

   W najgorszym przypadku (najniższe U_we, największe obciążenie) przez Zenera musi płynąć co najmniej I_Z min.
