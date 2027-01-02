# Podstawy elektroniki – diody i tranzystory: zadania i rozwiązania

> Plik wygenerowany automatycznie poleceniem `npm run solutions` z danych aplikacji
> (`src/data/elektronika/diodyTranzystory.js`). Nie edytuj ręcznie – zmień dane i wygeneruj ponownie.

## Założenia

- Dioda krzemowa w modelu uproszczonym: przewodzi → źródło 0,7 V, nie przewodzi → przerwa.
- Tranzystor bipolarny: V_BE = 0,7 V, w nasyceniu V_CE ≈ 0 (jak na wykładzie), I_C sat = V_CC / R_C.
- U_T = 26 mV (T = 300 K), n = 1, o ile nie podano inaczej.

## Co trzeba umieć

1. Wymienić stany pracy tranzystora bipolarnego (aktywny, odcięcia, nasycenia, inwersyjny) i powiedzieć, jak spolaryzowane są złącza. _(wykładowca)_
2. Ustalić stan pracy tranzystora w podanym układzie (policzyć I_B, porównać $\beta I_B$ z $I_{C\,sat}$). _(wykładowca)_
3. Policzyć prąd i spadek napięcia na diodzie w modelu uproszczonym (0,7 V). _(wykładowca)_
4. Narysować i opisać charakterystykę diody, znać równanie Shockleya i $U_T \approx 26$ mV. _(notatki)_
5. Model małosygnałowy: $r_d = nU_T/I_D$, $g_m = I_C/U_T$, $r_\pi$, $r_{ce}$ – i kolejność analizy DC → AC. _(notatki)_
6. Tranzystor jako klucz: $I_{C\,sat}$, $I_{B\,min}$, $V_{we\,sat}$. _(notatki)_
7. MOSFET: symbole, zakresy pracy (odcięcie, nasycenie, triodowy) i wzory na I_D. _(notatki)_
8. Dioda Zenera i fotodioda – do czego służą, jak wygląda charakterystyka. _(notatki + typowe pytania)_
9. MOS – model małosygnałowy (zakres pentodowy): $g_m = 2K(V_{GS} - V_{TH}) = 2\sqrt{K I_D}$, $g_{ds} = \lambda I_D$; typowe zastosowania MOS. _(wykład sobotni)_
10. MOS jako klucz: odcięcie ($V_{we} < V_{TH}$ → I = 0) i głęboki zakres triodowy ($R_{DS} = 1/[2K(V_{GS} - V_{TH})]$, dzielnik napięcia). _(wykład sobotni)_
11. Wzmacniacz operacyjny: wejścia (+)/(−), model $A V_d$, tabela parametrów idealny vs rzeczywisty, charakterystyka $V_{wy}(V_d)$, $V_{os}$. _(wykład sobotni)_
12. CMRR: $A_{cm} = V_{wy}/V_{we}$ (oba wejścia razem), $\mathrm{CMRR} = |A/A_{cm}|$, $\mathrm{CMRR_{dB}} = 20\log|A/A_{cm}|$. _(wykład sobotni)_

## Spis zadań

1. [Prąd diody (przykład z wykładu)](#1-prąd-diody-przykład-z-wykładu) – **na zaliczenie**
2. [Dioda odwrotnie – pułapka](#2-dioda-odwrotnie-pułapka) – **na zaliczenie**
3. [Dwie diody szeregowo](#3-dwie-diody-szeregowo)
4. [Potencjał termiczny i r_d](#4-potencjał-termiczny-i-rd)
5. [Amplituda na diodzie (przykład z wykładu)](#5-amplituda-na-diodzie-przykład-z-wykładu)
6. [Prostownik jednopołówkowy](#6-prostownik-jednopołówkowy)
7. [Stabilizator z diodą Zenera](#7-stabilizator-z-diodą-zenera)
8. [Współczynniki α i β](#8-współczynniki-α-i-β)
9. [Prądy w stanie aktywnym](#9-prądy-w-stanie-aktywnym)
10. [Ustal stan pracy – przykład 1](#10-ustal-stan-pracy-przykład-1) – **na zaliczenie**
11. [Ustal stan pracy – przykład 2](#11-ustal-stan-pracy-przykład-2) – **na zaliczenie**
12. [Ustal stan pracy – przykład 3](#12-ustal-stan-pracy-przykład-3) – **na zaliczenie**
13. [Ustal stan pracy – przykład 4](#13-ustal-stan-pracy-przykład-4) – **na zaliczenie**
14. [Tranzystor jako klucz](#14-tranzystor-jako-klucz) – **na zaliczenie**
15. [Tranzystor jako źródło prądowe](#15-tranzystor-jako-źródło-prądowe)
16. [Parametry małosygnałowe BJT](#16-parametry-małosygnałowe-bjt)
17. [Wzmacniacz WE z wykładu](#17-wzmacniacz-we-z-wykładu)
18. [MOSFET – trzy zakresy pracy](#18-mosfet-trzy-zakresy-pracy)
19. [MOSFET z rezystorem drenu](#19-mosfet-z-rezystorem-drenu)
20. [MOSFET – gdy założenie nie pasuje](#20-mosfet-gdy-założenie-nie-pasuje)
21. [Klucz MOS – przykład z wykładu](#21-klucz-mos-przykład-z-wykładu) – **na zaliczenie**
22. [Klucz MOS – otwarty i zamknięty](#22-klucz-mos-otwarty-i-zamknięty)
23. [Parametry małosygnałowe MOS](#23-parametry-małosygnałowe-mos)
24. [CMRR z pomiaru](#24-cmrr-z-pomiaru) – **na zaliczenie**
25. [CMRR w dB → napięcie na wyjściu](#25-cmrr-w-db-napięcie-na-wyjściu)
26. [Wzmacniacz bez sprzężenia – nasycenie](#26-wzmacniacz-bez-sprzężenia-nasycenie)

## 1. Prąd diody (przykład z wykładu)

_Dioda · poziom ★☆☆ · na zaliczenie_

Oblicz prąd płynący przez diodę oraz napięcie na rezystorze. Przyjmij uproszczony model diody (0,7 V).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_D | 2,15 mA |
| U_R | 4,3 V |

**Rozwiązanie:**

1. **Model diody**

   Anoda jest od strony plusa źródła → dioda przewodzi → zastępujemy ją źródłem 0,7 V.

2. **Napięcie na rezystorze**

   $$U_R = E - 0{,}7\ \mathrm{V} = 5 - 0{,}7 = 4{,}3\ \mathrm{V}$$

3. **Prąd**

   $$I_D = \frac{U_R}{R} = \frac{4{,}3\ \mathrm{V}}{2\ \mathrm{k\Omega}} = 2{,}15\ \mathrm{mA}$$

   Wynik dodatni – założenie o przewodzeniu było dobre.

## 2. Dioda odwrotnie – pułapka

_Dioda · poziom ★☆☆ · na zaliczenie_

Dioda jest wlutowana odwrotnie (katoda od strony plusa). Oblicz prąd, napięcie na rezystorze i napięcie na diodzie $V_D$ (anoda–katoda).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_D | 0 mA |
| U_R | 0 V |
| V_D | −5 V |

**Rozwiązanie:**

1. **Kierunek**

   Katoda jest podłączona (przez R) do plusa, anoda do minusa → dioda spolaryzowana **zaporowo** → przerwa.

2. **Prąd i napięcia**

   $$I_D = 0 \;\Rightarrow\; U_R = I_D R = 0$$

   $$V_D = -(E - U_R) = -5\ \mathrm{V}$$

   Całe napięcie źródła odkłada się na diodzie – ze znakiem minus, bo mierzymy od anody do katody.

## 3. Dwie diody szeregowo

_Dioda · poziom ★☆☆_

Dwie jednakowe diody krzemowe połączone szeregowo z rezystorem. Oblicz prąd w obwodzie.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I | 5,067 mA |

**Rozwiązanie:**

1. **Spadek na diodach**

   $$2\cdot 0{,}7\ \mathrm{V} = 1{,}4\ \mathrm{V}$$

2. **Prąd**

   $$I = \frac{E - 1{,}4\ \mathrm{V}}{R} = \frac{9 - 1{,}4}{1{,}5\ \mathrm{k\Omega}} = 5{,}07\ \mathrm{mA}$$

## 4. Potencjał termiczny i r_d

_Mały sygnał · poziom ★☆☆_

Oblicz potencjał termiczny w temperaturze $T = 300$ K ($k = 1{,}38\cdot10^{-23}$ J/K, $q = 1{,}6\cdot10^{-19}$ C). Następnie oblicz rezystancję dynamiczną diody, przez którą płynie prąd stały $I_D = 2$ mA ($n = 1$, przyjmij $U_T = 26$ mV).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_T | 25,88 mV |
| r_d | 13 Ω |

**Rozwiązanie:**

1. **Potencjał termiczny**

   $$U_T = \frac{kT}{q} = \frac{1{,}38\cdot10^{-23}\cdot 300}{1{,}6\cdot10^{-19}} = 25{,}9\ \mathrm{mV} \approx 26\ \mathrm{mV}$$

2. **Rezystancja dynamiczna**

   $$r_d = \frac{nU_T}{I_D} = \frac{26\ \mathrm{mV}}{2\ \mathrm{mA}} = 13\ \Omega$$

## 5. Amplituda na diodzie (przykład z wykładu)

_Mały sygnał · poziom ★★☆_

Oblicz amplitudę napięcia zmiennego $v_d$ na diodzie. Dane: $n = 1$, $T = 300$ K ($U_T = 26$ mV), $C_s = \infty$.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_D (DC) | 1 mA |
| r_d | 26 Ω |
| v_d | 3,407 mV |

**Rozwiązanie:**

1. **Analiza DC**

   $$I_D = \frac{E - 0{,}7}{R_B} = \frac{4{,}3\ \mathrm{V}}{4{,}3\ \mathrm{k\Omega}} = 1\ \mathrm{mA}$$

2. **Parametr małosygnałowy**

   $$r_d = \frac{nU_T}{I_D} = \frac{26\ \mathrm{mV}}{1\ \mathrm{mA}} = 26\ \Omega$$

3. **Analiza AC – dzielnik**

   $$v_d = \frac{r_d \parallel R_B}{r_d \parallel R_B + R_g}\, v = \frac{25{,}8}{25{,}8 + 50}\cdot 10\ \mathrm{mV} = 3{,}41\ \mathrm{mV}$$

   R_B = 4,3 kΩ jest dużo większe od r_d, więc r_d ∥ R_B ≈ r_d – na wykładzie od razu pominięto R_B.

## 6. Prostownik jednopołówkowy

_Dioda · poziom ★☆☆_

Na wejście prostownika podano sinusoidę o amplitudzie $V_m = 10$ V. Oblicz maksymalne napięcie wyjściowe i maksymalny prąd diody. Ile wynosi napięcie wyjściowe w chwili, gdy $V_{we} = 0{,}5$ V?

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| V_wy max | 9,3 V |
| I_max | 9,3 mA |
| V_wy przy V_we = 0,5 V | 0 V |

**Rozwiązanie:**

1. **Szczyt**

   $$V_{wy\,max} = V_m - 0{,}7 = 9{,}3\ \mathrm{V}, \qquad I_{max} = \frac{9{,}3\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 9{,}3\ \mathrm{mA}$$

2. **Mała wartość**

   0,5 V < 0,7 V → dioda nie przewodzi → V_wy = 0.

## 7. Stabilizator z diodą Zenera

_Dioda · poziom ★★☆_

Stabilizator: $E = 12$ V, $R = 470\ \Omega$, dioda Zenera $V_Z = 5{,}1$ V, obciążenie $R_L = 1$ kΩ. Oblicz napięcie na R, prąd I, prąd obciążenia I_L i prąd diody I_Z.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| U_R | 6,9 V |
| I | 14,68 mA |
| I_L | 5,1 mA |
| I_Z | 9,581 mA |

**Rozwiązanie:**

1. **Rezystor szeregowy**

   $$U_R = E - V_Z = 12 - 5{,}1 = 6{,}9\ \mathrm{V}, \qquad I = \frac{6{,}9\ \mathrm{V}}{470\ \Omega} = 14{,}68\ \mathrm{mA}$$

2. **Obciążenie**

   $$I_L = \frac{V_Z}{R_L} = \frac{5{,}1\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 5{,}1\ \mathrm{mA}$$

3. **Prąd Zenera (I prawo Kirchhoffa)**

   $$I_Z = I - I_L = 14{,}68 - 5{,}1 = 9{,}581\ \mathrm{mA}$$

   I_Z > 0 – dioda rzeczywiście stabilizuje.

## 8. Współczynniki α i β

_BJT · poziom ★☆☆_

(a) Tranzystor ma $\alpha_F = 0{,}99$. Oblicz β. (b) Inny tranzystor ma $\beta = 200$. Oblicz $\alpha_F$.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| β (a) | 99 |
| α_F (b) | 0,995 |

**Rozwiązanie:**

1. **(a)**

   $$\beta = \frac{\alpha_F}{1 - \alpha_F} = \frac{0{,}99}{0{,}01} = 99$$

2. **(b)**

   $$\alpha_F = \frac{\beta}{\beta + 1} = \frac{200}{201} \approx 0{,}995$$

## 9. Prądy w stanie aktywnym

_BJT · poziom ★☆☆_

Tranzystor pracuje w stanie aktywnym, $I_B = 20\ \mu$A, $\beta = 150$. Oblicz I_C oraz I_E.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_C | 3 mA |
| I_E | 3,02 mA |

**Rozwiązanie:**

1. **Prąd kolektora**

   $$I_C = \beta I_B = 150\cdot 20\ \mu\mathrm{A} = 3000\ \mu\mathrm{A} = 3\ \mathrm{mA}$$

2. **Prąd emitera**

   $$I_E = I_C + I_B = 3 + 0{,}02 = 3{,}02\ \mathrm{mA}$$

## 10. Ustal stan pracy – przykład 1

_BJT · poziom ★☆☆ · na zaliczenie_

Tranzystor npn, emiter na masie. Dane: $V_{we} = 0{,}3$ V, $R_B = 10$ kΩ, $R_C = 1$ kΩ, $V_{CC} = 10$ V, $\beta = 100$. **Ustal stan pracy** tranzystora, oblicz I_C i V_CE (w nasyceniu przyjmij $V_{CE} \approx 0$).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| Stan pracy | odcięcia |
| I_C | 0 mA |
| V_CE | 10 V |

**Rozwiązanie:**

1. **Krok 1 – czy baza przewodzi?**

   $V_{we} = 0{,}3$ V < 0,7 V – złącze B–E nie przewodzi.

2. **Wniosek – odcięcie**

   $$I_B = 0,\quad I_C = 0,\quad V_{CE} = V_{CC} = 10\ \mathrm{V}$$

   Prąd bazy nie płynie, więc kolektor też nie. Na rezystorze R_C nie ma spadku napięcia, całe V_CC jest na tranzystorze.

## 11. Ustal stan pracy – przykład 2

_BJT · poziom ★★☆ · na zaliczenie_

Tranzystor npn, emiter na masie. Dane: $V_{we} = 2$ V, $R_B = 100$ kΩ, $R_C = 2$ kΩ, $V_{CC} = 12$ V, $\beta = 100$. **Ustal stan pracy** tranzystora, oblicz I_C i V_CE (w nasyceniu przyjmij $V_{CE} \approx 0$).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| Stan pracy | aktywny |
| I_C | 1,3 mA |
| V_CE | 9,4 V |

**Rozwiązanie:**

1. **Krok 1 – czy baza przewodzi?**

   $V_{we} = 2$ V > 0,7 V – złącze B–E przewodzi (spadek 0,7 V).

2. **Krok 2 – prąd bazy**

   $$I_B = \frac{V_{we} - 0{,}7}{R_B} = \frac{2 - 0{,}7}{100\ \mathrm{k\Omega}} = 0{,}013\ \mathrm{mA}$$

3. **Krok 3 – prąd nasycenia (maksymalny)**

   $$I_{C\,sat} = \frac{V_{CC}}{R_C} = \frac{12}{2\ \mathrm{k\Omega}} = 6\ \mathrm{mA}$$

4. **Krok 4 – porównanie**

   $$\beta I_B = 100\cdot 0{,}013\ \mathrm{mA} = 1{,}3\ \mathrm{mA}\ <\ I_{C\,sat} = 6\ \mathrm{mA}$$

   βI_B mieści się poniżej prądu nasycenia → **stan aktywny**, I_C = βI_B.

5. **Krok 5 – napięcie C–E**

   $$V_{CE} = V_{CC} - I_C R_C = 12 - 1{,}3\ \mathrm{mA}\cdot 2\ \mathrm{k\Omega} = 9{,}4\ \mathrm{V}$$

   V_CE > 0 – zgadza się ze stanem aktywnym (złącze B–C zaporowo).

## 12. Ustal stan pracy – przykład 3

_BJT · poziom ★★☆ · na zaliczenie_

Tranzystor npn, emiter na masie. Dane: $V_{we} = 5$ V, $R_B = 10$ kΩ, $R_C = 1$ kΩ, $V_{CC} = 10$ V, $\beta = 100$. **Ustal stan pracy** tranzystora, oblicz I_C i V_CE (w nasyceniu przyjmij $V_{CE} \approx 0$).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| Stan pracy | nasycenia |
| I_C | 10 mA |
| V_CE | 0 V |

**Rozwiązanie:**

1. **Krok 1 – czy baza przewodzi?**

   $V_{we} = 5$ V > 0,7 V – złącze B–E przewodzi (spadek 0,7 V).

2. **Krok 2 – prąd bazy**

   $$I_B = \frac{V_{we} - 0{,}7}{R_B} = \frac{5 - 0{,}7}{10\ \mathrm{k\Omega}} = 0{,}43\ \mathrm{mA}$$

3. **Krok 3 – prąd nasycenia (maksymalny)**

   $$I_{C\,sat} = \frac{V_{CC}}{R_C} = \frac{10}{1\ \mathrm{k\Omega}} = 10\ \mathrm{mA}$$

4. **Krok 4 – porównanie**

   $$\beta I_B = 100\cdot 0{,}43\ \mathrm{mA} = 43\ \mathrm{mA}\ >\ I_{C\,sat} = 10\ \mathrm{mA}$$

   Obwód nie przepuści tyle prądu → **stan nasycenia**, I_C = I_C sat, V_CE ≈ 0.

5. **Krok 5 – wynik**

   $$I_C = I_{C\,sat} = 10\ \mathrm{mA},\quad V_{CE} \approx 0$$

## 13. Ustal stan pracy – przykład 4

_BJT · poziom ★★☆ · na zaliczenie_

Tranzystor npn, emiter na masie. Dane: $V_{we} = 3$ V, $R_B = 47$ kΩ, $R_C = 2$ kΩ, $V_{CC} = 9$ V, $\beta = 80$. **Ustal stan pracy** tranzystora, oblicz I_C i V_CE (w nasyceniu przyjmij $V_{CE} \approx 0$).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| Stan pracy | aktywny |
| I_C | 3,915 mA |
| V_CE | 1,17 V |

**Rozwiązanie:**

1. **Krok 1 – czy baza przewodzi?**

   $V_{we} = 3$ V > 0,7 V – złącze B–E przewodzi (spadek 0,7 V).

2. **Krok 2 – prąd bazy**

   $$I_B = \frac{V_{we} - 0{,}7}{R_B} = \frac{3 - 0{,}7}{47\ \mathrm{k\Omega}} = 0{,}04894\ \mathrm{mA}$$

3. **Krok 3 – prąd nasycenia (maksymalny)**

   $$I_{C\,sat} = \frac{V_{CC}}{R_C} = \frac{9}{2\ \mathrm{k\Omega}} = 4{,}5\ \mathrm{mA}$$

4. **Krok 4 – porównanie**

   $$\beta I_B = 80\cdot 0{,}04894\ \mathrm{mA} = 3{,}915\ \mathrm{mA}\ <\ I_{C\,sat} = 4{,}5\ \mathrm{mA}$$

   βI_B mieści się poniżej prądu nasycenia → **stan aktywny**, I_C = βI_B.

5. **Krok 5 – napięcie C–E**

   $$V_{CE} = V_{CC} - I_C R_C = 9 - 3{,}915\ \mathrm{mA}\cdot 2\ \mathrm{k\Omega} = 1{,}17\ \mathrm{V}$$

   V_CE > 0 – zgadza się ze stanem aktywnym (złącze B–C zaporowo).

## 14. Tranzystor jako klucz

_BJT · poziom ★★☆ · na zaliczenie_

Klucz tranzystorowy włącza obciążenie $R_L = 600\ \Omega$ zasilane z $V_{CC} = 12$ V. $\beta = 50$, $R_B = 10$ kΩ. Oblicz prąd nasycenia, minimalny prąd bazy i minimalne napięcie wejściowe, przy którym tranzystor się nasyci.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_C sat | 20 mA |
| I_B min | 0,4 mA |
| V_we sat | 4,7 V |

**Rozwiązanie:**

1. **Prąd nasycenia**

   $$I_{C\,sat} = \frac{V_{CC}}{R_L} = \frac{12\ \mathrm{V}}{600\ \Omega} = 20\ \mathrm{mA}$$

2. **Minimalny prąd bazy**

   $$I_{B\,min} = \frac{I_{C\,sat}}{\beta} = \frac{20\ \mathrm{mA}}{50} = 0{,}4\ \mathrm{mA}$$

3. **Napięcie wejściowe**

   $$V_{we\,sat} = I_{B\,min} R_B + 0{,}7 = 0{,}4\ \mathrm{mA}\cdot 10\ \mathrm{k\Omega} + 0{,}7 = 4{,}7\ \mathrm{V}$$

   Każde V_we ≥ 4,7 V nasyci tranzystor (klucz włączony). Dla V_we < 0,7 V – odcięcie.

## 15. Tranzystor jako źródło prądowe

_BJT · poziom ★★☆_

$V_{CC} = 15$ V, $R_1 = 20$ kΩ, $R_2 = 10$ kΩ, $R_E = 1$ kΩ. Pomiń prąd bazy. Oblicz napięcie bazy, napięcie emitera i prąd kolektora (źródła prądowego).

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| V_B | 5 V |
| V_E | 4,3 V |
| I_C | 4,3 mA |

**Rozwiązanie:**

1. **Dzielnik**

   $$V_B = V_{CC}\frac{R_2}{R_1 + R_2} = 15\cdot\frac{10}{30} = 5\ \mathrm{V}$$

2. **Emiter**

   $$V_E = V_B - 0{,}7 = 4{,}3\ \mathrm{V}$$

3. **Prąd**

   $$I_C \approx I_E = \frac{V_E}{R_E} = \frac{4{,}3\ \mathrm{V}}{1\ \mathrm{k\Omega}} = 4{,}3\ \mathrm{mA}$$

   Prąd nie zależy od R_obc (o ile tranzystor zostaje w stanie aktywnym).

## 16. Parametry małosygnałowe BJT

_BJT · poziom ★☆☆_

Tranzystor pracuje w punkcie $I_C = 2$ mA, $\beta = 100$, $V_A = 100$ V, $U_T = 26$ mV. Oblicz $g_m$, $r_\pi$ i $r_{ce}$.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| g_m | 76,92 mS |
| r_π | 1,3 kΩ |
| r_ce | 50 kΩ |

**Rozwiązanie:**

1. **Transkonduktancja**

   $$g_m = \frac{I_C}{U_T} = \frac{2\ \mathrm{mA}}{26\ \mathrm{mV}} = 76{,}9\ \mathrm{mS}$$

2. **Rezystancja wejściowa**

   $$r_\pi = \frac{\beta}{g_m} = \frac{100}{76{,}9\ \mathrm{mS}} = 1{,}3\ \mathrm{k\Omega}$$

   To samo co nU_T/I_B przy I_B = I_C/β = 20 µA.

3. **Rezystancja wyjściowa**

   $$r_{ce} = \frac{V_A}{I_C} = \frac{100\ \mathrm{V}}{2\ \mathrm{mA}} = 50\ \mathrm{k\Omega}$$

## 17. Wzmacniacz WE z wykładu

_BJT · poziom ★★★_

Dla wzmacniacza z rysunku ($V_{CC} = 5$ V, $C_1 = C_2 = \infty$, $U_T = 26$ mV) oblicz: prąd kolektora, parametry małosygnałowe, wzmocnienie napięciowe $K_u = v_{wy}/v_{we}$, rezystancję wejściową i wyjściową oraz wzmocnienie skuteczne $K_{us} = v_{wy}/e_g$.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_C | 1 mA |
| g_m | 38,46 mS |
| r_π | 2,6 kΩ |
| K_u | −124,1 V/V |
| R_we | 2,584 kΩ |
| R_wy | 4,762 kΩ |
| K_us | −89,46 V/V |

**Rozwiązanie:**

1. **Analiza DC**

   $$I_B = \frac{V_{CC} - 0{,}7}{R_B} = \frac{4{,}3\ \mathrm{V}}{430\ \mathrm{k\Omega}} = 10\ \mu\mathrm{A}, \qquad I_C = \beta I_B = 1\ \mathrm{mA}$$

2. **Parametry małosygnałowe**

   $$g_m = \frac{I_C}{U_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38{,}5\ \mathrm{mS}$$

   $$r_\pi = \frac{\beta}{g_m} = \frac{100}{38{,}5\ \mathrm{mS}} = 2{,}6\ \mathrm{k\Omega}$$

   $$r_{ce} = \frac{V_A}{I_C} = \frac{100\ \mathrm{V}}{1\ \mathrm{mA}} = 100\ \mathrm{k\Omega}$$

3. **Wzmocnienie napięciowe**

   $$r_{ce}\parallel R_C\parallel R_L = 100\parallel 5\parallel 10\ \mathrm{k\Omega} = 3{,}23\ \mathrm{k\Omega}$$

   $$K_u = -g_m\,(r_{ce}\parallel R_C\parallel R_L) = -38{,}5\ \mathrm{mS}\cdot 3{,}23\ \mathrm{k\Omega} = -124$$

4. **Rezystancje**

   $$R_{we} = R_B\parallel r_\pi = 430\parallel 2{,}6 = 2{,}58\ \mathrm{k\Omega}$$

   $$R_{wy} = R_C\parallel r_{ce} = 5\parallel 100 = 4{,}76\ \mathrm{k\Omega}$$

5. **Wzmocnienie skuteczne**

   $$K_{us} = K_u\,\frac{R_{we}}{R_{we} + R_g} = -124\cdot\frac{2{,}58}{2{,}58 + 1} = -89{,}5$$

   Część sygnału „gubi się” na rezystancji źródła R_g, dlatego |K_us| < |K_u|.

## 18. MOSFET – trzy zakresy pracy

_MOS · poziom ★★☆_

Tranzystor nMOS z kanałem wzbogacanym: $V_{TH} = 2$ V, $K = 0{,}5$ mA/V². Ustal zakres pracy i oblicz I_D dla: (a) $V_{GS} = 1{,}5$ V, $V_{DS} = 5$ V; (b) $V_{GS} = 4$ V, $V_{DS} = 5$ V; (c) $V_{GS} = 4$ V, $V_{DS} = 1$ V.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| (a) zakres | odcięcia |
| (a) I_D | 0 mA |
| (b) zakres | nasycenia |
| (b) I_D | 2 mA |
| (c) zakres | triodowy |
| (c) I_D | 1,5 mA |

**Rozwiązanie:**

1. **(a)**

   $V_{GS} = 1{,}5$ V < $V_{TH} = 2$ V → **odcięcie**, I_D = 0.

2. **(b)**

   $$V_{GS} - V_{TH} = 2\ \mathrm{V},\quad V_{DS} = 5\ \mathrm{V} \ge 2\ \mathrm{V} \Rightarrow \text{nasycenie}$$

   $$I_D = K(V_{GS} - V_{TH})^2 = 0{,}5\cdot 2^2 = 2\ \mathrm{mA}$$

3. **(c)**

   $$V_{DS} = 1\ \mathrm{V} < 2\ \mathrm{V} \Rightarrow \text{triodowy}$$

   $$I_D = 2K\left[(V_{GS}-V_{TH})V_{DS} - \tfrac12 V_{DS}^2\right]$$

   $$I_D = 2\cdot 0{,}5\cdot[2\cdot 1 - \tfrac12\cdot 1^2] = 1{,}5\ \mathrm{mA}$$

## 19. MOSFET z rezystorem drenu

_MOS · poziom ★★☆_

$V_{DD} = 12$ V, $R_D = 2$ kΩ, $V_{GS} = 3$ V, $V_{TH} = 1$ V, $K = 1$ mA/V². Oblicz I_D i V_DS oraz ustal zakres pracy.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_D | 4 mA |
| V_DS | 4 V |
| Zakres | nasycenia |

**Rozwiązanie:**

1. **Założenie: nasycenie**

   $$I_D = K(V_{GS} - V_{TH})^2 = 1\cdot(3 - 1)^2 = 4\ \mathrm{mA}$$

2. **Napięcie dren–źródło**

   $$V_{DS} = V_{DD} - I_D R_D = 12 - 4\ \mathrm{mA}\cdot 2\ \mathrm{k\Omega} = 4\ \mathrm{V}$$

3. **Sprawdzenie**

   $$V_{DS} = 4\ \mathrm{V} \ge V_{GS} - V_{TH} = 2\ \mathrm{V}\ \checkmark$$

   Założenie się zgadza – **nasycenie**.

## 20. MOSFET – gdy założenie nie pasuje

_MOS · poziom ★★★_

$V_{DD} = 10$ V, $R_D = 5$ kΩ, $V_{GS} = 5$ V, $V_{TH} = 2$ V, $K = 0{,}5$ mA/V². Ustal zakres pracy i oblicz V_DS oraz I_D.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| Zakres | triodowy |
| V_DS | 0,702 V |
| I_D | 1,86 mA |

**Rozwiązanie:**

1. **Założenie: nasycenie**

   $$I_D = 0{,}5\cdot(5 - 2)^2 = 4{,}5\ \mathrm{mA} \Rightarrow V_{DS} = 10 - 4{,}5\cdot 5 = -12{,}5\ \mathrm{V}$$

   Niemożliwe (V_DS < V_GS − V_TH = 3 V) → tranzystor jest w zakresie **triodowym**.

2. **Równanie**

   $$\frac{V_{DD} - V_{DS}}{R_D} = 2K\left[(V_{GS} - V_{TH})V_{DS} - \tfrac12 V_{DS}^2\right]$$

   $$\frac{10 - x}{5} = 2\cdot 0{,}5\,[3x - 0{,}5x^2] \;\Rightarrow\; 2{,}5x^2 - 16x + 10 = 0$$

3. **Rozwiązanie**

   $$x = V_{DS} = \frac{16 - \sqrt{256 - 100}}{5} = 0{,}702\ \mathrm{V}$$

   $$I_D = \frac{10 - 0{,}702}{5\ \mathrm{k\Omega}} = 1{,}86\ \mathrm{mA}$$

   Drugi pierwiastek (≈ 5,7 V) odrzucamy – nie spełnia V_DS < 3 V. Tranzystor działa jak włączony klucz.

## 21. Klucz MOS – przykład z wykładu

_MOS · poziom ★☆☆ · na zaliczenie_

Oblicz napięcie na zamkniętym kluczu MOS. $K = 10$ mA/V², $V_{TH} = 1$ V, $V_{we} = 5$ V, $V_{DD} = 10$ V, $R_{obc} = 1$ kΩ.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| R_DS | 12,5 Ω |
| V_DS | 123,5 mV |

**Rozwiązanie:**

1. **Rezystancja klucza**

   $$R_{DS} = \frac{1}{2K(V_{GS} - V_{TH})} = \frac{1}{2\cdot 0{,}01\cdot(5 - 1)} = \frac{1}{0{,}08} = 12{,}5\ \Omega$$

2. **Dzielnik napięcia**

   $$V_{DS} = \frac{R_{DS}}{R_{DS} + R_{obc}}\,V_{DD} = \frac{12{,}5}{1012{,}5}\cdot 10\ \mathrm{V} = 123\ \mathrm{mV}$$

   Na tablicy zaokrąglono do ≈ 125 mV (pominięte 12,5 Ω w mianowniku). Obie odpowiedzi są OK – klucz jest praktycznie zwarty.

## 22. Klucz MOS – otwarty i zamknięty

_MOS · poziom ★★☆_

Klucz MOS: $K = 5$ mA/V², $V_{TH} = 2$ V, $V_{DD} = 5$ V, $R_{obc} = 2{,}2$ kΩ. (a) $V_{we} = 0{,}5$ V – oblicz prąd i $V_{DS}$. (b) $V_{we} = 8$ V – oblicz $R_{DS}$, $V_{DS}$ i prąd.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| (a) zakres | odcięcia |
| (a) I | 0 mA |
| (a) V_DS | 5 V |
| (b) R_DS | 16,67 Ω |
| (b) V_DS | 37,59 mV |
| (b) I | 2,256 mA |

**Rozwiązanie:**

1. **(a) odcięcie**

   $V_{we} = 0{,}5$ V < $V_{TH} = 2$ V → tranzystor = przerwa, $I = 0$, więc $U_{R} = 0$ i **$V_{DS} = V_{DD} = 5$ V** (klucz otwarty).

2. **(b) rezystancja**

   $$R_{DS} = \frac{1}{2\cdot 0{,}005\cdot(8 - 2)} = \frac{1}{0{,}06} = 16{,}7\ \Omega$$

3. **(b) dzielnik i prąd**

   $$V_{DS} = \frac{16{,}7}{16{,}7 + 2200}\cdot 5\ \mathrm{V} = 37{,}6\ \mathrm{mV}$$

   $$I = \frac{V_{DD}}{R_{DS} + R_{obc}} = \frac{5}{2217} = 2{,}26\ \mathrm{mA}$$

   Klucz zamknięty: prawie całe napięcie odkłada się na obciążeniu.

## 23. Parametry małosygnałowe MOS

_MOS · poziom ★★☆_

nMOS w zakresie nasycenia (pentodowym): $K = 0{,}5$ mA/V², $V_{TH} = 1$ V, $V_{GS} = 3$ V, $\lambda = 0{,}01\ \mathrm{V^{-1}}$. Oblicz $I_D$, $g_m$, $g_{ds}$ i $r_{ds}$.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| I_D | 2 mA |
| g_m | 2 mA/V |
| g_ds | 20 µS |
| r_ds | 50 kΩ |

**Rozwiązanie:**

1. **Punkt pracy (DC)**

   $$I_D = 0{,}5\cdot(3 - 1)^2 = 2\ \mathrm{mA}$$

2. **Transkonduktancja**

   $$g_m = 2K(V_{GS} - V_{TH}) = 2\cdot 0{,}5\cdot 2 = 2\ \mathrm{mA/V}$$

   $$\text{sprawdzenie: } 2\sqrt{K I_D} = 2\sqrt{0{,}5\cdot 2} = 2\ \mathrm{mA/V}\ \checkmark$$

3. **Konduktancja wyjściowa**

   $$g_{ds} = \lambda I_D = 0{,}01\cdot 2\ \mathrm{mA} = 0{,}02\ \mathrm{mA/V} = 20\ \mu\mathrm{S}$$

   $$r_{ds} = \frac{1}{g_{ds}} = \frac{1}{0{,}02\ \mathrm{mA/V}} = 50\ \mathrm{k\Omega}$$

## 24. CMRR z pomiaru

_Wzm. operacyjny · poziom ★☆☆ · na zaliczenie_

Wzmacniacz operacyjny ma wzmocnienie różnicowe $A = 10^5$ V/V. Po zwarciu obu wejść i podaniu $V_{we} = 1$ V zmierzono $V_{wy} = 0{,}1$ V. Oblicz $A_{Vcm}$, CMRR i CMRR w dB.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| A_Vcm | 0,1 V/V |
| CMRR (razy, np. 1e6) | 1000000 |
| CMRR w dB | 120 dB |

**Rozwiązanie:**

1. **Wzmocnienie sumacyjne**

   $$A_{Vcm} = \frac{V_{wy}}{V_{we}} = \frac{0{,}1}{1} = 0{,}1$$

2. **CMRR**

   $$\mathrm{CMRR} = \left|\frac{A}{A_{Vcm}}\right| = \frac{10^5}{0{,}1} = 10^6$$

   $$\mathrm{CMRR_{dB}} = 20\log 10^6 = 120\ \mathrm{dB}$$

   Górna granica typowego zakresu 100–120 dB.

## 25. CMRR w dB → napięcie na wyjściu

_Wzm. operacyjny · poziom ★★☆_

Wzmacniacz operacyjny: $A = 2\cdot 10^5$ V/V, $\mathrm{CMRR} = 100$ dB. Na oba wejścia podano ten sam sygnał $V_{we} = 0{,}1$ V. Oblicz $A_{Vcm}$ i napięcie wyjściowe.

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| A_Vcm | 2 V/V |
| V_wy | 0,2 V |

**Rozwiązanie:**

1. **Z decybeli na razy**

   $$\mathrm{CMRR} = 10^{100/20} = 10^5$$

2. **Wzmocnienie sumacyjne**

   $$A_{Vcm} = \frac{A}{\mathrm{CMRR}} = \frac{2\cdot 10^5}{10^5} = 2$$

3. **Wyjście**

   $$V_{wy} = A_{Vcm}\,V_{we} = 2\cdot 0{,}1 = 0{,}2\ \mathrm{V}$$

   Idealny wzmacniacz dałby 0 V – sygnał wspólny powinien być stłumiony.

## 26. Wzmacniacz bez sprzężenia – nasycenie

_Wzm. operacyjny · poziom ★★☆_

Wzmacniacz operacyjny (idealny poza skończonym wzmocnieniem): $A = 10^5$ V/V, zasilanie $\pm 12$ V, wyjście nasyca się na $\pm V_{zas}$. Oblicz $V_{wy}$ dla (a) $V_d = 50\ \mu$V, (b) $V_d = 1$ mV. (c) Do jakiego $V_d$ wzmacniacz pracuje liniowo?

**Wyniki:**

| Wielkość | Wynik |
|---|---|
| (a) V_wy | 5 V |
| (b) V_wy | 12 V |
| (c) V_d max | 120 µV |

**Rozwiązanie:**

1. **(a)**

   $$V_{wy} = 10^5\cdot 50\cdot 10^{-6} = 5\ \mathrm{V} < 12\ \mathrm{V}$$

   Zakres liniowy.

2. **(b)**

   $$A V_d = 10^5\cdot 10^{-3} = 100\ \mathrm{V} > 12\ \mathrm{V} \Rightarrow V_{wy} = +12\ \mathrm{V}$$

   **Nasycenie** – wyjście nie przekroczy napięcia zasilania.

3. **(c)**

   $$V_{d\,max} = \frac{V_{zas}}{A} = \frac{12}{10^5} = 120\ \mu\mathrm{V}$$

   Dlatego wzmacniacz operacyjny bez sprzężenia zwrotnego prawie zawsze jest w nasyceniu.

## Pytania z teorii – odpowiedzi

1. Jak nazywają się końcówki diody i w którą stronę przewodzi?

   **Odpowiedź:** Anoda i katoda; przewodzi od anody do katody

   Anoda to obszar p, katoda to n. Trójkąt w symbolu wskazuje kierunek prądu: A → K.

2. **[na zaliczenie]** Jaki spadek napięcia przyjmujemy na przewodzącej diodzie krzemowej w modelu uproszczonym?

   **Odpowiedź:** ok. 0,7 V

   Model wielkosygnałowy: przewodząca dioda = źródło 0,7 V. 26 mV to potencjał termiczny U_T.

3. Ile wynosi potencjał termiczny U_T w temperaturze 300 K?

   **Odpowiedź:** ok. 26 mV

   $U_T = kT/q = 1{,}38\cdot10^{-23}\cdot 300 / 1{,}6\cdot10^{-19} \approx 26$ mV.

4. Który wzór opisuje prąd diody (równanie Shockleya)?

   **Odpowiedź:** $I_D = I_S[\exp(V_D/nU_T) - 1]$

   Prąd rośnie wykładniczo z napięciem. I_S – prąd nasycenia, n – współczynnik emisji (1…2), U_T – potencjał termiczny.

5. Jaki prąd płynie przez diodę spolaryzowaną zaporowo (przed przebiciem)?

   **Odpowiedź:** Praktycznie zero – tylko maleńki prąd $-I_S$

   Dla V_D < 0 eksponenta znika i zostaje $I_D \approx -I_S$ – to pikoampery. W modelu uproszczonym: przerwa.

6. Czym zastępujemy diodę NIEprzewodzącą w modelu uproszczonym?

   **Odpowiedź:** Przerwą (rozwarciem)

   Gdy V_D < 0,7 V, prąd nie płynie – dioda to przerwa.

7. Ile wynosi napięcie wyjściowe prostownika jednopołówkowego dla V_we ≥ 0,7 V?

   **Odpowiedź:** V_we − 0,7 V

   Dioda „zjada” 0,7 V, reszta odkłada się na rezystorze: V_wy = V_we − 0,7 V. Dla V_we < 0,7 V jest 0.

8. Do czego służy dioda Zenera?

   **Odpowiedź:** Do stabilizacji napięcia – pracuje w zakresie przebicia

   W kierunku zaporowym, po przekroczeniu V_Z, napięcie prawie się nie zmienia – układ R + Zener to prosty stabilizator.

9. W jakim kierunku pracuje dioda Zenera jako stabilizator?

   **Odpowiedź:** W kierunku zaporowym (przebicie)

   Katoda na wyższym potencjale, napięcie = V_Z. Trzeba też zapewnić prąd ≥ I_Z min.

10. Czym zastępujemy fotodiodę w modelu?

   **Odpowiedź:** Źródłem prądowym $I = f(\Phi)$ równoległym do diody

   Światło generuje prąd proporcjonalny do natężenia oświetlenia – charakterystyka przesuwa się w dół.

11. W której ćwiartce charakterystyki fotodioda pracuje fotowoltaicznie (jak ogniwo słoneczne)?

   **Odpowiedź:** IV

   W IV ćwiartce napięcie jest dodatnie, a prąd ujemny, więc dioda oddaje moc do obciążenia. III ćwiartka to praca jako fotodetektor.

12. Rezystancja dynamiczna (małosygnałowa) diody wynosi:

   **Odpowiedź:** $r_d = nU_T / I_D$

   To odwrotność nachylenia charakterystyki w punkcie pracy. Np. 26 mV / 1 mA = 26 Ω.

13. Od czego zaczynamy analizę małosygnałową układu z diodą lub tranzystorem?

   **Odpowiedź:** Od analizy DC – wyznaczenia punktu pracy

   Parametry małosygnałowe (r_d, g_m, r_π) zależą od prądów stałych, więc najpierw DC (źródła AC wyzerowane), potem AC.

14. Co robimy ze źródłem napięcia stałego w analizie AC?

   **Odpowiedź:** Zerujemy – zastępujemy zwarciem

   W analizie AC liczymy tylko zmiany. Stałe źródło napięcia nie ma składowej zmiennej, więc zostaje zwarciem (do masy).

15. Jak traktujemy duży kondensator sprzęgający (C = ∞) w analizie DC, a jak w AC?

   **Odpowiedź:** DC – przerwa, AC – zwarcie

   Kondensator nie przepuszcza prądu stałego (przerwa), a dla sygnału o dużej pojemności ma znikomą reaktancję (zwarcie).

16. Które tranzystory należą do unipolarnych (polowych)?

   **Odpowiedź:** JFET i MOSFET

   Podział: bipolarne (npn, pnp) i unipolarne/polowe: złączowe (JFET) oraz z izolowaną bramką (MOS) – z kanałem wzbogacanym lub zubażanym.

17. Jak nazywają się końcówki tranzystora bipolarnego?

   **Odpowiedź:** Baza, kolektor, emiter

   B – baza, C – kolektor, E – emiter. Bramka/dren/źródło to MOSFET.

18. Po czym na symbolu odróżnisz tranzystor npn od pnp?

   **Odpowiedź:** Po strzałce na emiterze: npn – na zewnątrz, pnp – do środka

   Strzałka na emiterze pokazuje kierunek prądu (od p do n).

19. **[na zaliczenie]** Wymień stany pracy tranzystora bipolarnego. Która lista jest pełna i poprawna?

   **Odpowiedź:** aktywny, odcięcia, nasycenia, inwersyjny

   Cztery stany wynikają z kombinacji polaryzacji dwóch złączy (DE i DC). Triodowy to zakres MOSFET-a.

20. **[na zaliczenie]** W stanie AKTYWNYM złącza są spolaryzowane:

   **Odpowiedź:** DE w kierunku przewodzenia, DC zaporowo

   Aktywny = „+ −”. To stan wzmacniania: I_C = βI_B.

21. **[na zaliczenie]** W stanie NASYCENIA złącza są spolaryzowane:

   **Odpowiedź:** + +

   Oba złącza przewodzą. C–E to prawie zwarcie (V_CE ≈ 0…0,2 V), klucz włączony.

22. **[na zaliczenie]** W stanie ODCIĘCIA:

   **Odpowiedź:** Prądy są praktycznie równe zeru, oba złącza zaporowo

   Odcięcie = „− −”, nic nie płynie. Klucz wyłączony, V_CE = V_CC.

23. **[na zaliczenie]** Stan inwersyjny to:

   **Odpowiedź:** DE −, DC +

   Kolektor i emiter zamieniają się rolami. β jest wtedy małe – stan rzadko używany.

24. **[na zaliczenie]** W jakim stanie pracuje tranzystor we WZMACNIACZU, a w jakim jako KLUCZ w układach cyfrowych?

   **Odpowiedź:** Wzmacniacz – aktywny; klucz – odcięcie i nasycenie

   Wzmacnia w stanie aktywnym (I_C = βI_B). Klucz przełącza między odcięciem (OFF) i nasyceniem (ON).

25. Jaki jest związek między α a β?

   **Odpowiedź:** $\beta = \alpha/(1-\alpha)$

   Z $I_E = I_C + I_B$ i $I_C = \alpha I_E$. Dla α = 0,99: β = 99.

26. Jakie są typowe wartości α_F?

   **Odpowiedź:** 0,99 – 0,998

   Prawie cały prąd emitera dociera do kolektora. Stąd duże β (100–500).

27. **[na zaliczenie]** Tranzystor (β = 100, V_CC = 10 V, R_C = 1 kΩ) ma prąd bazy I_B = 0,5 mA. W jakim jest stanie?

   **Odpowiedź:** Nasycenia – βI_B = 50 mA > I_C sat = 10 mA

   Obwód przepuści co najwyżej $I_{C\,sat} = V_{CC}/R_C = 10$ mA. Skoro βI_B = 50 mA > 10 mA – nasycenie, I_C = 10 mA.

28. **[na zaliczenie]** Napięcie na wejściu klucza z tranzystorem npn wynosi 0,3 V (emiter na masie). Stan pracy?

   **Odpowiedź:** Odcięcie

   Złącze B–E potrzebuje ok. 0,7 V, żeby przewodzić. 0,3 V to za mało – I_B = 0, odcięcie.

29. Charakterystyka wejściowa tranzystora bipolarnego I_B = f(V_BE) przypomina:

   **Odpowiedź:** Charakterystykę diody (start ok. 0,7 V)

   Złącze B–E to dioda – wykładniczy wzrost po ok. 0,7 V.

30. Co pokazuje nachylenie charakterystyki I_C = f(I_B)?

   **Odpowiedź:** Współczynnik wzmocnienia prądowego β

   W stanie aktywnym I_C = βI_B – prosta o nachyleniu β.

31. Transkonduktancja tranzystora bipolarnego to:

   **Odpowiedź:** $g_m = I_C/U_T$

   Np. I_C = 1 mA → g_m = 1/26 S ≈ 38,5 mS. Natomiast r_ce = V_A/I_C.

32. Co to jest napięcie Early'ego V_A?

   **Odpowiedź:** Parametr opisujący nachylenie charakterystyk wyjściowych, r_ce = V_A/I_C

   Typowo ok. 100 V dla npn i 50 V dla pnp. Im większe, tym bardziej płaskie charakterystyki wyjściowe.

33. Ile wynosi wzmocnienie napięciowe wzmacniacza WE?

   **Odpowiedź:** $K_u = -g_m (r_{ce}\parallel R_C \parallel R_L)$

   Minus oznacza odwrócenie fazy (o 180°).

34. Tranzystor jako źródło prądowe (dzielnik R1, R2 i R_E): od czego zależy prąd kolektora?

   **Odpowiedź:** Od V_B i R_E – prawie nie zależy od obciążenia

   $I_C \approx (V_B - 0{,}7)/R_E$, dopóki tranzystor jest w stanie aktywnym.

35. Jak nazywają się końcówki tranzystora MOS?

   **Odpowiedź:** Bramka (G), dren (D), źródło (S), podłoże (B)

   G – gate, D – drain, S – source, B – bulk (podłoże).

36. Ile wynosi prąd bramki MOSFET-a?

   **Odpowiedź:** Praktycznie zero – bramka jest odizolowana tlenkiem SiO₂

   MOSFET steruje się napięciem – I_G = 0.

37. Czym różni się MOSFET z kanałem wzbogacanym od zubażanego?

   **Odpowiedź:** Wzbogacany nie ma kanału przy V_GS = 0 (normalnie wyłączony); zubażany ma (normalnie włączony)

   W symbolu: wzbogacany – kanał przerywany, zubażany – ciągły.

38. Kiedy nMOS jest w zakresie odcięcia?

   **Odpowiedź:** $V_{GS} < V_{TH}$

   Poniżej napięcia progowego kanał nie powstaje: I_D = 0.

39. Warunki zakresu NASYCENIA nMOS:

   **Odpowiedź:** $V_{GS} \ge V_{TH}$ i $V_{DS} \ge V_{GS} - V_{TH}$

   Wtedy $I_D = K(V_{GS} - V_{TH})^2$ – prąd prawie nie zależy od V_DS.

40. Wzór na prąd drenu w zakresie nasycenia:

   **Odpowiedź:** $I_D = K(V_{GS} - V_{TH})^2$

   K – parametr transkonduktancji. Wzór 2K(V_GS−V_TH)V_DS opisuje zakres triodowy przy małym V_DS.

41. Zakres „nasycenia” MOSFET-a odpowiada w tranzystorze bipolarnym stanowi:

   **Odpowiedź:** Aktywnemu

   Pułapka nazw! W MOS „nasycenie” = prąd się nasyca (nie rośnie z V_DS) – to praca wzmacniająca, jak stan aktywny BJT.

42. Jak zachowuje się MOSFET w zakresie triodowym przy bardzo małym V_DS?

   **Odpowiedź:** Jak rezystor sterowany napięciem $R_{DS} = 1/[2K(V_{GS}-V_{TH})]$

   I_D ≈ 2K(V_GS − V_TH)·V_DS – prąd proporcjonalny do napięcia, czyli rezystor.

43. W jakim zakresie pracy MOSFET-a obowiązuje model małosygnałowy $g_m v_{gs}$ ∥ $g_{ds}$?

   **Odpowiedź:** W zakresie pentodowym (nasycenia)

   Model wyprowadza się ze wzoru $I_D = K(V_{GS} - V_{TH})^2$ – a ten opisuje zakres pentodowy (nasycenia MOS).

44. Transkonduktancja MOSFET-a w zakresie nasycenia wynosi:

   **Odpowiedź:** $g_m = 2K(V_{GS} - V_{TH}) = 2\sqrt{K I_D}$

   To pochodna $dI_D/dV_{GS}$ wzoru $K(V_{GS} - V_{TH})^2$. $I_C/U_T$ to g_m tranzystora bipolarnego, $\lambda I_D$ to g_ds.

45. Konduktancja wyjściowa $g_{ds}$ MOSFET-a to:

   **Odpowiedź:** $dI_D/dV_{DS} = \lambda I_D$

   g_ds opisuje, jak prąd drenu zależy od V_DS (modulacja długości kanału). Jej odwrotność to $r_{ds} = 1/(\lambda I_D)$.

46. Typowa wartość współczynnika λ dla MOSFET-a z kanałem n to:

   **Odpowiedź:** 0,01 V⁻¹

   Z wykładu: λ ≈ 0,01 V⁻¹ (kanał n), λ ≈ 0,02 V⁻¹ (kanał p).

47. Które z poniższych NIE jest typowym zastosowaniem tranzystora MOS wymienionym na wykładzie?

   **Odpowiedź:** prostownik jednopołówkowy

   Wymienione zastosowania: klucz, wzmacniacz małych sygnałów, źródło prądowe, regulowana/sterowana rezystancja. Prostownik buduje się z diod.

48. Klucz MOS z $V_{we} < V_{TH}$ – czym zastępujemy tranzystor?

   **Odpowiedź:** Przerwą – zakres odcięcia, I = 0

   Poniżej progu kanału nie ma, prąd nie płynie, a całe V_DD odkłada się na tranzystorze.

49. Klucz MOS z $V_{we} \gg V_{TH}$ pracuje w zakresie:

   **Odpowiedź:** głębokim triodowym – jak mały rezystor $R_{DS}$

   Tranzystor jest „zamknięty”: $R_{DS} = 1/[2K(V_{GS} - V_{TH})]$, a z $R_{obc}$ tworzy dzielnik napięcia.

50. Zamknięty klucz MOS: $R_{DS} = 10\ \Omega$, $R_{obc} = 990\ \Omega$, $V_{DD} = 10$ V. Ile wynosi $V_{DS}$?

   **Odpowiedź:** 0,1 V

   $V_{DS} = \frac{10}{10 + 990}\cdot 10 = 0{,}1$ V – dzielnik napięcia.

51. Wejście oznaczone „+” we wzmacniaczu operacyjnym to wejście:

   **Odpowiedź:** nieodwracające

   (+) – nieodwracające, (−) – odwracające.

52. Wzmacniacz operacyjny wzmacnia:

   **Odpowiedź:** różnicę napięć $V_d = V_+ - V_-$

   Model: źródło napięcia $A V_d$ sterowane napięciem różnicowym.

53. Rezystancja wyjściowa (wewnętrzna) IDEALNEGO wzmacniacza operacyjnego wynosi:

   **Odpowiedź:** 0

   Idealny: A, R_we, pasmo, CMRR → ∞, ale R_wy = 0. Rzeczywisty ma typowo ok. 50 Ω.

54. Typowe wzmocnienie napięciowe rzeczywistego wzmacniacza operacyjnego to:

   **Odpowiedź:** 10⁴ ÷ 10⁶ V/V

   Z tabeli z wykładu: 10⁴–10⁶ V/V (idealnie ∞).

55. Rezystancja wejściowa różnicowa rzeczywistego wzmacniacza operacyjnego to:

   **Odpowiedź:** 1 MΩ ÷ 1 TΩ

   Idealnie ∞, w praktyce 1 MΩ – 1 TΩ.

56. Typowe pasmo (do 0 dB) rzeczywistego wzmacniacza operacyjnego:

   **Odpowiedź:** 1 MHz ÷ 100 MHz

   Z tabeli z wykładu: 1–100 MHz.

57. Co to jest $V_{os}$?

   **Odpowiedź:** Wejściowe napięcie niezrównoważenia – przesunięcie charakterystyki rzeczywistego wzmacniacza

   U rzeczywistego wzmacniacza charakterystyka $V_{wy}(V_d)$ nie przechodzi przez zero – jest przesunięta o $V_{os}$ (offset).

58. Do jakiej wartości może dojść napięcie wyjściowe wzmacniacza operacyjnego?

   **Odpowiedź:** Najwyżej do napięć zasilania $\pm V_{zas}$ (nasycenie)

   Wyjście nasyca się na $\pm V_{zas}$ – płaskie odcinki charakterystyki.

59. Jak mierzy się wzmocnienie sumacyjne $A_{Vcm}$?

   **Odpowiedź:** Zwiera się oba wejścia i podaje na nie ten sam sygnał; $A_{Vcm} = V_{wy}/V_{we}$

   Sygnał wspólny (sumacyjny) – identyczny na obu wejściach. Idealny wzmacniacz da 0 na wyjściu.

60. CMRR (współczynnik tłumienia sygnału sumacyjnego) to:

   **Odpowiedź:** $|A/A_{Vcm}|$

   Ile razy wzmocnienie różnicowe przewyższa wzmocnienie sygnału wspólnego. W dB: $20\log|A/A_{Vcm}|$.

61. CMRR = 10⁵. Ile to decybeli?

   **Odpowiedź:** 100 dB

   $20\log 10^5 = 20\cdot 5 = 100$ dB.

62. Typowy CMRR rzeczywistego wzmacniacza operacyjnego:

   **Odpowiedź:** 100 ÷ 120 dB

   Z tabeli z wykładu: 100–120 dB (idealnie ∞).

63. E = 5 V, R = 2 kΩ i dioda krzemowa szeregowo. Prąd diody:

   **Odpowiedź:** 2,15 mA

   $(5 - 0{,}7)/2\ \mathrm{k}\Omega = 2{,}15$ mA. Wynik 2,5 mA to pominięcie spadku na diodzie.

64. Zakładamy, że dioda przewodzi, a z obliczeń wychodzi $I_D < 0$. Co to znaczy?

   **Odpowiedź:** Dioda nie przewodzi, więc $I_D = 0$

   Ujemny prąd zaprzecza założeniu. Zastępujemy diodę przerwą i liczymy od nowa.

65. W jakim zakresie leży współczynnik emisji n?

   **Odpowiedź:** Od 1 do 2

   Zakres 50–500 to typowe wartości β tranzystora.

66. Jaki stan ma dioda Zenera, gdy $-V_Z < V_{AK} < 0{,}7$ V?

   **Odpowiedź:** Zatkanie – przerwa

   Za małe napięcie na przewodzenie i za małe zaporowe na przebicie.

67. Czym zastępujemy diodę Zenera w przebiciu?

   **Odpowiedź:** Źródłem V_Z z plusem na katodzie

   W przebiciu prąd płynie od katody do anody, więc katoda ma wyższy potencjał.

68. Stabilizator: E = 12 V, V_Z = 5 V, R = 350 Ω, R_L = 500 Ω. Prąd Zenera:

   **Odpowiedź:** 10 mA

   $I = 7/350 = 20$ mA, $I_L = 5/500 = 10$ mA, więc $I_Z = 10$ mA.

69. Co się stanie, gdy prąd diody Zenera spadnie poniżej $I_{Z\,min}$?

   **Odpowiedź:** Przestanie stabilizować

   Punkt pracy schodzi z płaskiej części charakterystyki.

70. Jak światło zmienia charakterystykę fotodiody?

   **Odpowiedź:** Przesuwa ją w dół

   Fotoprąd płynie w kierunku zaporowym i jest proporcjonalny do natężenia światła.

71. W której ćwiartce fotodioda pracuje jako detektor światła?

   **Odpowiedź:** W III, przy polaryzacji zaporowej

   IV ćwiartka to praca fotowoltaiczna, czyli oddawanie energii.

72. Przez diodę (n = 1) płynie prąd stały 1 mA. Rezystancja dynamiczna r_d:

   **Odpowiedź:** 26 Ω

   $r_d = nU_T/I_D = 26\ \mathrm{mV}/1\ \mathrm{mA}$.

73. r_d = 26 Ω, R_g = 50 Ω, sygnał 10 mV, R_B pomijamy. Amplituda na diodzie:

   **Odpowiedź:** ok. 3,4 mV

   Dzielnik: $10\cdot26/(26+50) \approx 3{,}4$ mV.

74. Jaka jest właściwa kolejność analizy?

   **Odpowiedź:** DC, parametry małosygnałowe, AC, suma

   Parametry $r_d$, $g_m$ i $r_\pi$ zależą od prądu stałego, więc trzeba go znać najpierw.

75. $\alpha_F = 0{,}99$. Ile wynosi β?

   **Odpowiedź:** 99

   $\beta = \alpha_F/(1-\alpha_F) = 0{,}99/0{,}01$.

76. Z czego składa się model Ebersa–Molla?

   **Odpowiedź:** Z dwóch diod i dwóch sterowanych źródeł prądowych

   Diody odpowiadają złączom, a źródła to $\alpha_F I_{DE}$ i $\alpha_R I_{DC}$.

77. V_CC = 10 V, R_L = 1 kΩ, β = 100. Najmniejszy prąd bazy do nasycenia:

   **Odpowiedź:** 0,1 mA

   $I_{C\,sat} = 10$ mA, a $I_{B\,min} = 10/100 = 0{,}1$ mA.

78. $I_{B\,min} = 0{,}1$ mA, $R_B = 20$ kΩ. Jakie napięcie wejściowe wystarczy do nasycenia?

   **Odpowiedź:** 2,7 V

   $V_{we\,sat} = I_{B\,min}R_B + 0{,}7 = 2 + 0{,}7$ V.

79. I_C = 2,6 mA. Transkonduktancja g_m (U_T = 26 mV):

   **Odpowiedź:** 100 mA/V

   $g_m = I_C/U_T = 2{,}6/0{,}026 = 100$ mA/V.

80. V_A = 100 V, I_C = 1 mA. Rezystancja wyjściowa r_ce:

   **Odpowiedź:** 100 kΩ

   $r_{ce} = V_A/I_C = 100/0{,}001$.

81. Rezystancja wejściowa wzmacniacza WE z rezystorem R_B:

   **Odpowiedź:** $R_B \parallel r_\pi$

   $R_C \parallel r_{ce}$ to rezystancja wyjściowa.

82. Źródło prądowe: V_B = 2,7 V, R_E = 1 kΩ. Prąd kolektora to około:

   **Odpowiedź:** 2 mA

   $V_E = 2{,}7 - 0{,}7 = 2$ V, a $I_C \approx I_E = V_E/R_E$.

83. Zakładamy stan aktywny, a z obliczeń wychodzi $V_{CE} = -40$ V. W jakim stanie jest tranzystor?

   **Odpowiedź:** W nasyceniu

   Takie napięcie jest niemożliwe, więc założenie było błędne: prąd ogranicza obwód kolektora.

84. V_GS = 3 V, V_TH = 1 V, V_DS = 1 V. Zakres pracy nMOS:

   **Odpowiedź:** triodowy

   $V_{GS} - V_{TH} = 2$ V, a $V_{DS} = 1$ V jest mniejsze.

85. K = 1 mA/V², V_GS = 3 V, V_TH = 1 V, nasycenie. Prąd drenu:

   **Odpowiedź:** 4 mA

   $1\cdot(3-1)^2 = 4$ mA.

86. Jak na symbolu odróżnić MOSFET wzbogacany od zubażanego?

   **Odpowiedź:** Wzbogacany ma kanał przerywany, zubażany ciągły

   Linia przerywana: bez napięcia na bramce kanału nie ma.

87. K = 10 mA/V², V_TH = 1 V, V_GS = 5 V. Rezystancja włączonego klucza:

   **Odpowiedź:** 12,5 Ω

   $1/(2\cdot0{,}01\cdot4) = 12{,}5$ Ω.

88. I_D = 4 mA, K = 1 mA/V². Transkonduktancja:

   **Odpowiedź:** 4 mA/V

   $g_m = 2\sqrt{K I_D} = 2\sqrt4 = 4$ mA/V.

89. λ = 0,01 V⁻¹, I_D = 1 mA. Rezystancja wyjściowa r_ds:

   **Odpowiedź:** 100 kΩ

   $r_{ds} = 1/(\lambda I_D) = 1/(0{,}01\cdot0{,}001)$.

90. Co dzieje się na wyjściu, gdy sygnał podamy na wejście (−)?

   **Odpowiedź:** Jest odwrócony

   Dlatego wejście (−) nazywa się odwracającym.

91. A = 10⁵, zasilanie ±10 V. Jakie napięcie różnicowe wystarczy do nasycenia wyjścia?

   **Odpowiedź:** 0,1 mV

   $10/10^5 = 10^{-4}$ V = 0,1 mV.

92. A = 10⁶, $A_{Vcm} = 10$. CMRR w decybelach:

   **Odpowiedź:** 100 dB

   $10^6/10 = 10^5$, a $20\log10^5 = 100$ dB.
