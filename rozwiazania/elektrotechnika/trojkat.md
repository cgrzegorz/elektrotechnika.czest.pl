# Trójfaza – odbiornik w trójkąt: zadania i rozwiązania

> Plik wygenerowany automatycznie poleceniem `npm run solutions` z silnika aplikacji
> (`src/lib/delta/solver.js`, dane w `src/data/trojkat.js`). Nie edytuj ręcznie.

## Założenia i konwencje

- Odbiornik w trójkąt; dane jedno napięcie międzyfazowe. Kolejność AB → BC → CA: każde następne obrócone o −120°.
- Prądy fazowe I_AB (od A do B), I_BC (od B do C), I_CA (od C do A): I_XY = U_XY / Z_XY.
- Prądy przewodowe z I prawa Kirchhoffa: I_A = I_AB − I_CA, I_B = I_BC − I_AB, I_C = I_CA − I_BC.
- Kąty w stopniach, sprowadzone do (−180°, 180°] (za mały kąt +360°, za duży −360°).
- Watomierz: P = |U| · |I| · cos(φ_U − φ_I), prąd przewodowy. Amperomierz: moduł prądu w swoim przewodzie lub gałęzi.

## Spis

| Nr | Zadanie | (A) | (W) |
|---|---|---|---|
| T1 | Zadanie wzorcowe z kolokwium | 5,176 A | 1000 W |
| T2 | Z tablicy: U_AB = 380·e^(j120°) | 10 A | 509,1 W |
| T3 | Kąt −210° – jak go poprawić? | 3,8 A | 722 W |
| T4 | Odbiornik symetryczny | 20 A | 12000 W |
| T5 | Minus przed j: U_AB = −j400 | 10,35 A | 4000 W |
| T6 | Podane U_BC zamiast U_AB | 33,38 A | 13328,2 W |
| T7 | Watomierz, który pokazuje zero | 10 A | 0 W |
| T8 | Watomierz pokazuje wartość ujemną | 5,176 A | −2196,2 W |
| T9 | Podane U_CA pod kątem −150° | 38,64 A | 1071,8 W |
| T10 | Trzy impedancje R + jX | 28,64 A | 11406,7 W |
| TP1 | R, L, C po 40 Ω | 19,32 A | 7464,1 W |
| TP2 | Trzy rezystory, U_AB = j380 | 17,32 A | 5700 W |
| TP3 | Amperomierz w gałęzi AB | 20 A | 14928,2 W |
| TP4 | Podane U_BC = −j400 | 5,176 A | 2000 W |
| TP5 | U_AB = −400 V | 10,35 A | 4000 W |
| TP6 | Symetryczny 30 + j40 | 17,32 A | 7964,1 W |
| TP7 | Podane U_CA = 400·e^(j120°) | 30,12 A | 14928,2 W |
| TP8 | Dwa kondensatory i ujemny kąt | 20 A | 2000 W |
| TP9 | U_AB = 100 + j100√3 | 34,64 A | 2000 W |
| TP10 | U_AB = −200 + j200 – druga ćwiartka | 19,32 A | 2000 W |

## Część 1 – zadania z opracowaniem (z krasnalem)

### T1. Zadanie wzorcowe z kolokwium

_Dokładnie to zadanie prowadząca rozwiązała jako wzór na kolokwium: U_AB = j200 V, R = X_L = X_C = 20 Ω. Przejdź je krok po kroku – łącznie z rysowaniem wykresu._

**Dane**

- U_AB = j200 V (napięcie międzyfazowe)
- gałąź AB: R = 20 Ω (rezystor)
- gałąź BC: X_C = 20 Ω (kondensator)
- gałąź CA: X_L = 20 Ω (cewka)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_B, napięcie U_BC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 200 · e^(j90°) V | j200 V |
| 1. Napięcia międzyfazowe | U_BC | 200 · e^(−j30°) V | 173,2 − j100 V |
| 1. Napięcia międzyfazowe | U_CA | 200 · e^(−j150°) V | −173,2 − j100 V |
| 3. Impedancje | Z_AB | 20 Ω | 20 Ω |
| 3. Impedancje | Z_BC | 20 · e^(−j90°) Ω | −j20 Ω |
| 3. Impedancje | Z_CA | 20 · e^(j90°) Ω | j20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 · e^(j90°) A | j10 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(j60°) A | 5 + j8,66 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(j120°) A | −5 + j8,66 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 5,176 · e^(j15°) A | 5 + j1,34 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 5,176 · e^(−j15°) A | 5 − j1,34 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 10 · e^(j180°) A | −10 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_A| = **5,176 A**
- **Watomierz:** φ_U = −30°, φ_I = −15°, ψ = −15°  
  P = |U_BC| · |I_B| · cos ψ = 200 · 5,176 · 0,966 = **1000 W**

### T2. Z tablicy: U_AB = 380·e^(j120°)

_Zadanie z zajęć: cewka między A i B, rezystor między B i C, kondensator między C i A. Wszystkie elementy po 38 Ω._

**Dane**

- U_AB = 380·e^(j120°) V (napięcie międzyfazowe)
- gałąź AB: X_L = 38 Ω (cewka)
- gałąź BC: R = 38 Ω (rezystor)
- gałąź CA: X_C = 38 Ω (kondensator)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_B, napięcie U_BC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 380 · e^(j120°) V | −190 + j329,1 V |
| 1. Napięcia międzyfazowe | U_BC | 380 V | 380 V |
| 1. Napięcia międzyfazowe | U_CA | 380 · e^(−j120°) V | −190 − j329,1 V |
| 3. Impedancje | Z_AB | 38 · e^(j90°) Ω | j38 Ω |
| 3. Impedancje | Z_BC | 38 Ω | 38 Ω |
| 3. Impedancje | Z_CA | 38 · e^(−j90°) Ω | −j38 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 · e^(j30°) A | 8,66 + j5 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 A | 10 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(−j30°) A | 8,66 − j5 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 10 · e^(j90°) A | j10 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 5,176 · e^(−j75°) A | 1,34 − j5 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 5,176 · e^(−j105°) A | −1,34 − j5 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_A| = **10 A**
- **Watomierz:** φ_U = 0°, φ_I = −75°, ψ = 75°  
  P = |U_BC| · |I_B| · cos ψ = 380 · 5,176 · 0,259 = **509,1 W**

### T3. Kąt −210° – jak go poprawić?

_Drugie zadanie z tablicy. Przy prądzie I_CA wychodzi kąt −210° – pokażemy, jak zamienić go na zwykły kąt. Watomierz mierzy U_AC (indeksy „pod prąd”)._

**Dane**

- U_AB = 380·e^(j120°) V (napięcie międzyfazowe)
- gałąź AB: R = 100 Ω (rezystor)
- gałąź BC: X_C = 100 Ω (kondensator)
- gałąź CA: X_L = 100 Ω (cewka)
- amperomierz: przewód C (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 380 · e^(j120°) V | −190 + j329,1 V |
| 1. Napięcia międzyfazowe | U_BC | 380 V | 380 V |
| 1. Napięcia międzyfazowe | U_CA | 380 · e^(−j120°) V | −190 − j329,1 V |
| 3. Impedancje | Z_AB | 100 Ω | 100 Ω |
| 3. Impedancje | Z_BC | 100 · e^(−j90°) Ω | −j100 Ω |
| 3. Impedancje | Z_CA | 100 · e^(j90°) Ω | j100 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 3,8 · e^(j120°) A | −1,9 + j3,291 A |
| 4. Prądy fazowe I = U/Z | I_BC | 3,8 · e^(j90°) A | j3,8 A |
| 4. Prądy fazowe I = U/Z | I_CA | 3,8 · e^(j150°) A | −3,291 + j1,9 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 1,967 · e^(j45°) A | 1,391 + j1,391 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 1,967 · e^(j15°) A | 1,9 + j0,5091 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 3,8 · e^(−j150°) A | −3,291 − j1,9 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_AC = −U_CA | 380 · e^(j60°) V | 190 + j329,1 V |

- **Amperomierz:** (A) = |I_C| = **3,8 A**
- **Watomierz:** φ_U = 60°, φ_I = 45°, ψ = 15°  
  P = |U_AC| · |I_A| · cos ψ = 380 · 1,967 · 0,966 = **722 W**

### T4. Odbiornik symetryczny

_Trzy jednakowe impedancje 20·e^(j60°). Amperomierz stoi w gałęzi trójkąta (mierzy prąd fazowy), a prąd w przewodzie wychodzi √3 razy większy._

**Dane**

- U_AB = 400 V (napięcie międzyfazowe)
- gałąź AB: Z = 10 + j10√3 Ω (impedancja ogólna)
- gałąź BC: Z = 10 + j10√3 Ω (impedancja ogólna)
- gałąź CA: Z = 10 + j10√3 Ω (impedancja ogólna)
- amperomierz: gałąź BC (prąd fazowy)
- watomierz: prąd I_C, napięcie U_CB

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 V | 400 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j120°) V | −200 − j346,4 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j120°) V | −200 + j346,4 V |
| 3. Impedancje | Z_AB | 20 · e^(j60°) Ω | 10 + j17,32 Ω |
| 3. Impedancje | Z_BC | 20 · e^(j60°) Ω | 10 + j17,32 Ω |
| 3. Impedancje | Z_CA | 20 · e^(j60°) Ω | 10 + j17,32 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(−j60°) A | 10 − j17,32 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(j180°) A | −20 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(j60°) A | 10 + j17,32 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 34,64 · e^(−j90°) A | −j34,64 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 34,64 · e^(j150°) A | −30 + j17,32 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 34,64 · e^(j30°) A | 30 + j17,32 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_CB = −U_BC | 400 · e^(j60°) V | 200 + j346,4 V |

- **Amperomierz:** (A) = |I_BC| = **20 A**
- **Watomierz:** φ_U = 60°, φ_I = 30°, ψ = 30°  
  P = |U_CB| · |I_C| · cos ψ = 400 · 34,64 · 0,866 = **12000 W**

### T5. Minus przed j: U_AB = −j400

_Napięcie skierowane w dół (−90°). Przy dzieleniu wychodzą kąty −180°, −210°, −330° – każdy poprawiamy dodając 360°._

**Dane**

- U_AB = −j400 V (napięcie międzyfazowe)
- gałąź AB: X_L = 20 Ω (cewka)
- gałąź BC: R = 20 Ω (rezystor)
- gałąź CA: X_C = 20 Ω (kondensator)
- amperomierz: przewód B (prąd przewodowy)
- watomierz: prąd I_C, napięcie U_CA

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(−j90°) V | −j400 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(j150°) V | −346,4 + j200 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j30°) V | 346,4 + j200 V |
| 3. Impedancje | Z_AB | 20 · e^(j90°) Ω | j20 Ω |
| 3. Impedancje | Z_BC | 20 Ω | 20 Ω |
| 3. Impedancje | Z_CA | 20 · e^(−j90°) Ω | −j20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(j180°) A | −20 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(j150°) A | −17,32 + j10 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(j120°) A | −10 + j17,32 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 20 · e^(−j120°) A | −10 − j17,32 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 10,35 · e^(j75°) A | 2,679 + j10 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 10,35 · e^(j45°) A | 7,321 + j7,321 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_B| = **10,35 A**
- **Watomierz:** φ_U = 30°, φ_I = 45°, ψ = −15°  
  P = |U_CA| · |I_C| · cos ψ = 400 · 10,35 · 0,966 = **4000 W**

### T6. Podane U_BC zamiast U_AB

_Prowadząca może podać dowolne napięcie międzyfazowe. Tu dostajemy U_BC – pokażemy, jak z niego dostać U_AB i U_CA._

**Dane**

- U_BC = 400 V (napięcie międzyfazowe)
- gałąź AB: Z_AB = 16 + j12 Ω (impedancja ogólna)
- gałąź BC: R = 40 Ω (rezystor)
- gałąź CA: X_C = 20 Ω (kondensator)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AB

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(j120°) V | −200 + j346,4 V |
| 1. Napięcia międzyfazowe | U_BC | 400 V | 400 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(−j120°) V | −200 − j346,4 V |
| 3. Impedancje | Z_AB | 20 · e^(j36,9°) Ω | 16 + j12 Ω |
| 3. Impedancje | Z_BC | 40 Ω | 40 Ω |
| 3. Impedancje | Z_CA | 20 · e^(−j90°) Ω | −j20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(j83,1°) A | 2,392 + j19,86 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 A | 10 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(−j30°) A | 17,32 − j10 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 33,38 · e^(j116,6°) A | −14,93 + j29,86 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 21,26 · e^(−j69°) A | 7,608 − j19,86 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 12,39 · e^(−j53,8°) A | 7,321 − j10 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_A| = **33,38 A**
- **Watomierz:** φ_U = 120°, φ_I = 116,6°, ψ = 3,4°  
  P = |U_AB| · |I_A| · cos ψ = 400 · 33,38 · 0,998 = **13328,2 W**

### T7. Watomierz, który pokazuje zero

_Trzy rezystory, a watomierz pokazuje 0 W. Nie ma błędu – napięcie U_BC jest prostopadłe do prądu I_A. Amperomierz w gałęzi CA._

**Dane**

- U_AB = 200 V (napięcie międzyfazowe)
- gałąź AB: R = 20 Ω (rezystor)
- gałąź BC: R = 20 Ω (rezystor)
- gałąź CA: R = 20 Ω (rezystor)
- amperomierz: gałąź CA (prąd fazowy)
- watomierz: prąd I_A, napięcie U_BC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 200 V | 200 V |
| 1. Napięcia międzyfazowe | U_BC | 200 · e^(−j120°) V | −100 − j173,2 V |
| 1. Napięcia międzyfazowe | U_CA | 200 · e^(j120°) V | −100 + j173,2 V |
| 3. Impedancje | Z_AB | 20 Ω | 20 Ω |
| 3. Impedancje | Z_BC | 20 Ω | 20 Ω |
| 3. Impedancje | Z_CA | 20 Ω | 20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 A | 10 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(−j120°) A | −5 − j8,66 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(j120°) A | −5 + j8,66 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 17,32 · e^(−j30°) A | 15 − j8,66 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 17,32 · e^(−j150°) A | −15 − j8,66 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 17,32 · e^(j90°) A | j17,32 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_CA| = **10 A**
- **Watomierz:** φ_U = −120°, φ_I = −30°, ψ = −90°  
  P = |U_BC| · |I_A| · cos ψ = 200 · 17,32 · 0 = **0 W**

### T8. Watomierz pokazuje wartość ujemną

_Watomierz mierzy prąd I_A i napięcie U_AC. Kąt między nimi wychodzi większy niż 90°, więc cos jest ujemny – taki wynik też jest poprawny._

**Dane**

- U_AB = 300·e^(j30°) V (napięcie międzyfazowe)
- gałąź AB: X_C = 15 Ω (kondensator)
- gałąź BC: X_L = 30 Ω (cewka)
- gałąź CA: R = 30 Ω (rezystor)
- amperomierz: przewód C (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 300 · e^(j30°) V | 259,8 + j150 V |
| 1. Napięcia międzyfazowe | U_BC | 300 · e^(−j90°) V | −j300 V |
| 1. Napięcia międzyfazowe | U_CA | 300 · e^(j150°) V | −259,8 + j150 V |
| 3. Impedancje | Z_AB | 15 · e^(−j90°) Ω | −j15 Ω |
| 3. Impedancje | Z_BC | 30 · e^(j90°) Ω | j30 Ω |
| 3. Impedancje | Z_CA | 30 Ω | 30 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(j120°) A | −10 + j17,32 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(j180°) A | −10 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(j150°) A | −8,66 + j5 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 12,39 · e^(j96,2°) A | −1,34 + j12,32 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 17,32 · e^(−j90°) A | −j17,32 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 5,176 · e^(j75°) A | 1,34 + j5 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_AC = −U_CA | 300 · e^(−j30°) V | 259,8 − j150 V |

- **Amperomierz:** (A) = |I_C| = **5,176 A**
- **Watomierz:** φ_U = −30°, φ_I = 96,2°, ψ = −126,2°  
  P = |U_AC| · |I_A| · cos ψ = 300 · 12,39 · (−0,591) = **−2196,2 W**

### T9. Podane U_CA pod kątem −150°

_Z U_CA liczymy pozostałe napięcia. Po drodze wyjdzie −270° – zamienimy go na +90°. W gałęzi AB impedancja 10 − j10._

**Dane**

- U_CA = 400·e^(−j150°) V (napięcie międzyfazowe)
- gałąź AB: Z_AB = 10 − j10 Ω (impedancja ogólna)
- gałąź BC: X_L = 20 Ω (cewka)
- gałąź CA: R = 20 Ω (rezystor)
- amperomierz: przewód B (prąd przewodowy)
- watomierz: prąd I_C, napięcie U_CA

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(j90°) V | j400 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j30°) V | 346,4 − j200 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(−j150°) V | −346,4 − j200 V |
| 3. Impedancje | Z_AB | 14,14 · e^(−j45°) Ω | 10 − j10 Ω |
| 3. Impedancje | Z_BC | 20 · e^(j90°) Ω | j20 Ω |
| 3. Impedancje | Z_CA | 20 Ω | 20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 28,28 · e^(j135°) A | −20 + j20 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(−j120°) A | −10 − j17,32 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(−j150°) A | −17,32 − j10 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 30,12 · e^(j95,1°) A | −2,679 + j30 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 38,64 · e^(−j75°) A | 10 − j37,32 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 10,35 · e^(j135°) A | −7,321 + j7,321 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_B| = **38,64 A**
- **Watomierz:** φ_U = −150°, φ_I = 135°, ψ = 75°  
  P = |U_CA| · |I_C| · cos ψ = 400 · 10,35 · 0,259 = **1071,8 W**

### T10. Trzy impedancje R + jX

_W każdej gałęzi inna impedancja ogólna. Kąty „nieokrągłe”, ale droga ta sama. Watomierz: prąd I_A, napięcie U_AC._

**Dane**

- U_AB = 400·e^(j30°) V (napięcie międzyfazowe)
- gałąź AB: Z_AB = 12 + j16 Ω (impedancja ogólna)
- gałąź BC: Z_BC = 16 − j12 Ω (impedancja ogólna)
- gałąź CA: Z_CA = 20√3 + j20 Ω (impedancja ogólna)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(j30°) V | 346,4 + j200 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j90°) V | −j400 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j150°) V | −346,4 + j200 V |
| 3. Impedancje | Z_AB | 20 · e^(j53,1°) Ω | 12 + j16 Ω |
| 3. Impedancje | Z_BC | 20 · e^(−j36,9°) Ω | 16 − j12 Ω |
| 3. Impedancje | Z_CA | 40 · e^(j30°) Ω | 34,64 + j20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(−j23,1°) A | 18,39 − j7,856 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(−j53,1°) A | 12 − j16 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(j120°) A | −5 + j8,66 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 28,64 · e^(−j35,2°) A | 23,39 − j16,52 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 10,35 · e^(−j128,1°) A | −6,392 − j8,144 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 29,95 · e^(j124,6°) A | −17 + j24,66 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_AC = −U_CA | 400 · e^(−j30°) V | 346,4 − j200 V |

- **Amperomierz:** (A) = |I_A| = **28,64 A**
- **Watomierz:** φ_U = −30°, φ_I = −35,2°, ψ = 5,2°  
  P = |U_AC| · |I_A| · cos ψ = 400 · 28,64 · 0,996 = **11406,7 W**

## Część 2 – zadania do samodzielnego rozwiązania

### TP1. R, L, C po 40 Ω

**Dane**

- U_AB = 400 V (napięcie międzyfazowe)
- gałąź AB: R = 40 Ω (rezystor)
- gałąź BC: X_L = 40 Ω (cewka)
- gałąź CA: X_C = 40 Ω (kondensator)
- amperomierz: przewód B (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AB

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 V | 400 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j120°) V | −200 − j346,4 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j120°) V | −200 + j346,4 V |
| 3. Impedancje | Z_AB | 40 Ω | 40 Ω |
| 3. Impedancje | Z_BC | 40 · e^(j90°) Ω | j40 Ω |
| 3. Impedancje | Z_CA | 40 · e^(−j90°) Ω | −j40 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 A | 10 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(j150°) A | −8,66 + j5 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(−j150°) A | −8,66 − j5 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 19,32 · e^(j15°) A | 18,66 + j5 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 19,32 · e^(j165°) A | −18,66 + j5 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 10 · e^(−j90°) A | −j10 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_B| = **19,32 A**
- **Watomierz:** φ_U = 0°, φ_I = 15°, ψ = −15°  
  P = |U_AB| · |I_A| · cos ψ = 400 · 19,32 · 0,966 = **7464,1 W**

### TP2. Trzy rezystory, U_AB = j380

**Dane**

- U_AB = j380 V (napięcie międzyfazowe)
- gałąź AB: R = 38 Ω (rezystor)
- gałąź BC: R = 38 Ω (rezystor)
- gałąź CA: R = 38 Ω (rezystor)
- amperomierz: przewód C (prąd przewodowy)
- watomierz: prąd I_B, napięcie U_BC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 380 · e^(j90°) V | j380 V |
| 1. Napięcia międzyfazowe | U_BC | 380 · e^(−j30°) V | 329,1 − j190 V |
| 1. Napięcia międzyfazowe | U_CA | 380 · e^(−j150°) V | −329,1 − j190 V |
| 3. Impedancje | Z_AB | 38 Ω | 38 Ω |
| 3. Impedancje | Z_BC | 38 Ω | 38 Ω |
| 3. Impedancje | Z_CA | 38 Ω | 38 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 · e^(j90°) A | j10 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(−j30°) A | 8,66 − j5 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(−j150°) A | −8,66 − j5 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 17,32 · e^(j60°) A | 8,66 + j15 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 17,32 · e^(−j60°) A | 8,66 − j15 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 17,32 · e^(j180°) A | −17,32 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_C| = **17,32 A**
- **Watomierz:** φ_U = −30°, φ_I = −60°, ψ = 30°  
  P = |U_BC| · |I_B| · cos ψ = 380 · 17,32 · 0,866 = **5700 W**

### TP3. Amperomierz w gałęzi AB

**Dane**

- U_AB = 400·e^(j30°) V (napięcie międzyfazowe)
- gałąź AB: X_L = 20 Ω (cewka)
- gałąź BC: X_C = 20 Ω (kondensator)
- gałąź CA: R = 20 Ω (rezystor)
- amperomierz: gałąź AB (prąd fazowy)
- watomierz: prąd I_C, napięcie U_CA

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(j30°) V | 346,4 + j200 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j90°) V | −j400 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j150°) V | −346,4 + j200 V |
| 3. Impedancje | Z_AB | 20 · e^(j90°) Ω | j20 Ω |
| 3. Impedancje | Z_BC | 20 · e^(−j90°) Ω | −j20 Ω |
| 3. Impedancje | Z_CA | 20 Ω | 20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(−j60°) A | 10 − j17,32 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 A | 20 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(j150°) A | −17,32 + j10 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 38,64 · e^(−j45°) A | 27,32 − j27,32 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 20 · e^(j60°) A | 10 + j17,32 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 38,64 · e^(j165°) A | −37,32 + j10 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_AB| = **20 A**
- **Watomierz:** φ_U = 150°, φ_I = 165°, ψ = −15°  
  P = |U_CA| · |I_C| · cos ψ = 400 · 38,64 · 0,966 = **14928,2 W**

### TP4. Podane U_BC = −j400

**Dane**

- U_BC = −j400 V (napięcie międzyfazowe)
- gałąź AB: R = 40 Ω (rezystor)
- gałąź BC: R = 40 Ω (rezystor)
- gałąź CA: X_L = 40 Ω (cewka)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(j30°) V | 346,4 + j200 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j90°) V | −j400 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j150°) V | −346,4 + j200 V |
| 3. Impedancje | Z_AB | 40 Ω | 40 Ω |
| 3. Impedancje | Z_BC | 40 Ω | 40 Ω |
| 3. Impedancje | Z_CA | 40 · e^(j90°) Ω | j40 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 · e^(j30°) A | 8,66 + j5 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(−j90°) A | −j10 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(j60°) A | 5 + j8,66 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 5,176 · e^(−j45°) A | 3,66 − j3,66 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 17,32 · e^(−j120°) A | −8,66 − j15 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 19,32 · e^(j75°) A | 5 + j18,66 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_AC = −U_CA | 400 · e^(−j30°) V | 346,4 − j200 V |

- **Amperomierz:** (A) = |I_A| = **5,176 A**
- **Watomierz:** φ_U = −30°, φ_I = −45°, ψ = 15°  
  P = |U_AC| · |I_A| · cos ψ = 400 · 5,176 · 0,966 = **2000 W**

### TP5. U_AB = −400 V

**Dane**

- U_AB = −400 V (napięcie międzyfazowe)
- gałąź AB: X_C = 20 Ω (kondensator)
- gałąź BC: X_L = 20 Ω (cewka)
- gałąź CA: R = 20 Ω (rezystor)
- amperomierz: przewód C (prąd przewodowy)
- watomierz: prąd I_C, napięcie U_CB

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 · e^(j180°) V | −400 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(j60°) V | 200 + j346,4 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(−j60°) V | 200 − j346,4 V |
| 3. Impedancje | Z_AB | 20 · e^(−j90°) Ω | −j20 Ω |
| 3. Impedancje | Z_BC | 20 · e^(j90°) Ω | j20 Ω |
| 3. Impedancje | Z_CA | 20 Ω | 20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(−j90°) A | −j20 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(−j30°) A | 17,32 − j10 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(−j60°) A | 10 − j17,32 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 10,35 · e^(−j165°) A | −10 − j2,679 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 20 · e^(j30°) A | 17,32 + j10 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 10,35 · e^(−j135°) A | −7,321 − j7,321 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_CB = −U_BC | 400 · e^(−j120°) V | −200 − j346,4 V |

- **Amperomierz:** (A) = |I_C| = **10,35 A**
- **Watomierz:** φ_U = −120°, φ_I = −135°, ψ = 15°  
  P = |U_CB| · |I_C| · cos ψ = 400 · 10,35 · 0,966 = **4000 W**

### TP6. Symetryczny 30 + j40

**Dane**

- U_AB = 500 V (napięcie międzyfazowe)
- gałąź AB: Z = 30 + j40 Ω (impedancja ogólna)
- gałąź BC: Z = 30 + j40 Ω (impedancja ogólna)
- gałąź CA: Z = 30 + j40 Ω (impedancja ogólna)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_B, napięcie U_BA

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 500 V | 500 V |
| 1. Napięcia międzyfazowe | U_BC | 500 · e^(−j120°) V | −250 − j433 V |
| 1. Napięcia międzyfazowe | U_CA | 500 · e^(j120°) V | −250 + j433 V |
| 3. Impedancje | Z_AB | 50 · e^(j53,1°) Ω | 30 + j40 Ω |
| 3. Impedancje | Z_BC | 50 · e^(j53,1°) Ω | 30 + j40 Ω |
| 3. Impedancje | Z_CA | 50 · e^(j53,1°) Ω | 30 + j40 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 10 · e^(−j53,1°) A | 6 − j8 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(−j173,1°) A | −9,928 − j1,196 A |
| 4. Prądy fazowe I = U/Z | I_CA | 10 · e^(j66,9°) A | 3,928 + j9,196 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 17,32 · e^(−j83,1°) A | 2,072 − j17,2 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 17,32 · e^(j156,9°) A | −15,93 + j6,804 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 17,32 · e^(j36,9°) A | 13,86 + j10,39 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_BA = −U_AB | 500 · e^(j180°) V | −500 V |

- **Amperomierz:** (A) = |I_A| = **17,32 A**
- **Watomierz:** φ_U = 180°, φ_I = 156,9°, ψ = 23,1°  
  P = |U_BA| · |I_B| · cos ψ = 500 · 17,32 · 0,92 = **7964,1 W**

### TP7. Podane U_CA = 400·e^(j120°)

**Dane**

- U_CA = 400·e^(j120°) V (napięcie międzyfazowe)
- gałąź AB: Z_AB = 10 + j10 Ω (impedancja ogólna)
- gałąź BC: R = 20 Ω (rezystor)
- gałąź CA: X_C = 20 Ω (kondensator)
- amperomierz: przewód B (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AB

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 400 V | 400 V |
| 1. Napięcia międzyfazowe | U_BC | 400 · e^(−j120°) V | −200 − j346,4 V |
| 1. Napięcia międzyfazowe | U_CA | 400 · e^(j120°) V | −200 + j346,4 V |
| 3. Impedancje | Z_AB | 14,14 · e^(j45°) Ω | 10 + j10 Ω |
| 3. Impedancje | Z_BC | 20 Ω | 20 Ω |
| 3. Impedancje | Z_CA | 20 · e^(−j90°) Ω | −j20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 28,28 · e^(−j45°) A | 20 − j20 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(−j120°) A | −10 − j17,32 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(−j150°) A | −17,32 − j10 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 38,64 · e^(−j15°) A | 37,32 − j10 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 30,12 · e^(j174,9°) A | −30 + j2,679 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 10,35 · e^(j135°) A | −7,321 + j7,321 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_B| = **30,12 A**
- **Watomierz:** φ_U = 0°, φ_I = −15°, ψ = 15°  
  P = |U_AB| · |I_A| · cos ψ = 400 · 38,64 · 0,966 = **14928,2 W**

### TP8. Dwa kondensatory i ujemny kąt

**Dane**

- U_AB = 200·e^(−j60°) V (napięcie międzyfazowe)
- gałąź AB: R = 10 Ω (rezystor)
- gałąź BC: X_C = 10 Ω (kondensator)
- gałąź CA: X_C = 10 Ω (kondensator)
- amperomierz: gałąź CA (prąd fazowy)
- watomierz: prąd I_B, napięcie U_BC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 200 · e^(−j60°) V | 100 − j173,2 V |
| 1. Napięcia międzyfazowe | U_BC | 200 · e^(j180°) V | −200 V |
| 1. Napięcia międzyfazowe | U_CA | 200 · e^(j60°) V | 100 + j173,2 V |
| 3. Impedancje | Z_AB | 10 Ω | 10 Ω |
| 3. Impedancje | Z_BC | 10 · e^(−j90°) Ω | −j10 Ω |
| 3. Impedancje | Z_CA | 10 · e^(−j90°) Ω | −j10 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(−j60°) A | 10 − j17,32 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(−j90°) A | −j20 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(j150°) A | −17,32 + j10 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 38,64 · e^(−j45°) A | 27,32 − j27,32 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 10,35 · e^(−j165°) A | −10 − j2,679 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 34,64 · e^(j120°) A | −17,32 + j30 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_CA| = **20 A**
- **Watomierz:** φ_U = 180°, φ_I = −165°, ψ = −15°  
  P = |U_BC| · |I_B| · cos ψ = 200 · 10,35 · 0,966 = **2000 W**

### TP9. U_AB = 100 + j100√3

**Dane**

- U_AB = 100 + j100√3 V (napięcie międzyfazowe)
- gałąź AB: X_L = 10 Ω (cewka)
- gałąź BC: R = 10 Ω (rezystor)
- gałąź CA: X_L = 10 Ω (cewka)
- amperomierz: przewód A (prąd przewodowy)
- watomierz: prąd I_C, napięcie U_CA

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 200 · e^(j60°) V | 100 + j173,2 V |
| 1. Napięcia międzyfazowe | U_BC | 200 · e^(−j60°) V | 100 − j173,2 V |
| 1. Napięcia międzyfazowe | U_CA | 200 · e^(j180°) V | −200 V |
| 3. Impedancje | Z_AB | 10 · e^(j90°) Ω | j10 Ω |
| 3. Impedancje | Z_BC | 10 Ω | 10 Ω |
| 3. Impedancje | Z_CA | 10 · e^(j90°) Ω | j10 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 20 · e^(−j30°) A | 17,32 − j10 A |
| 4. Prądy fazowe I = U/Z | I_BC | 20 · e^(−j60°) A | 10 − j17,32 A |
| 4. Prądy fazowe I = U/Z | I_CA | 20 · e^(j90°) A | j20 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 34,64 · e^(−j60°) A | 17,32 − j30 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 10,35 · e^(−j135°) A | −7,321 − j7,321 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 38,64 · e^(j105°) A | −10 + j37,32 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |

- **Amperomierz:** (A) = |I_A| = **34,64 A**
- **Watomierz:** φ_U = 180°, φ_I = 105°, ψ = 75°  
  P = |U_CA| · |I_C| · cos ψ = 200 · 38,64 · 0,259 = **2000 W**

### TP10. U_AB = −200 + j200 – druga ćwiartka

**Dane**

- U_AB = −200 + j200 V (napięcie międzyfazowe)
- gałąź AB: R = 20 Ω (rezystor)
- gałąź BC: Z_BC = 20 − j20 Ω (impedancja ogólna)
- gałąź CA: X_L = 20 Ω (cewka)
- amperomierz: przewód C (prąd przewodowy)
- watomierz: prąd I_A, napięcie U_AC

**Rozwiązanie**

| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |
|---|---|---|---|
| 1. Napięcia międzyfazowe | U_AB | 282,8 · e^(j135°) V | −200 + j200 V |
| 1. Napięcia międzyfazowe | U_BC | 282,8 · e^(j15°) V | 273,2 + j73,21 V |
| 1. Napięcia międzyfazowe | U_CA | 282,8 · e^(−j105°) V | −73,21 − j273,2 V |
| 3. Impedancje | Z_AB | 20 Ω | 20 Ω |
| 3. Impedancje | Z_BC | 28,28 · e^(−j45°) Ω | 20 − j20 Ω |
| 3. Impedancje | Z_CA | 20 · e^(j90°) Ω | j20 Ω |
| 4. Prądy fazowe I = U/Z | I_AB | 14,14 · e^(j135°) A | −10 + j10 A |
| 4. Prądy fazowe I = U/Z | I_BC | 10 · e^(j60°) A | 5 + j8,66 A |
| 4. Prądy fazowe I = U/Z | I_CA | 14,14 · e^(j165°) A | −13,66 + j3,66 A |
| 5. Kirchhoff: I_A = I_AB − I_CA | I_A | 7,321 · e^(j60°) A | 3,66 + j6,34 A |
| 5. Kirchhoff: I_B = I_BC − I_AB | I_B | 15,06 · e^(−j5,1°) A | 15 − j1,34 A |
| 5. Kirchhoff: I_C = I_CA − I_BC | I_C | 19,32 · e^(−j165°) A | −18,66 − j5 A |
| 6. Sprawdzenie | I_A + I_B + I_C | 0 A | 0 A |
| 7. Napięcie watomierza | U_AC = −U_CA | 282,8 · e^(j75°) V | 73,21 + j273,2 V |

- **Amperomierz:** (A) = |I_C| = **19,32 A**
- **Watomierz:** φ_U = 75°, φ_I = 60°, ψ = 15°  
  P = |U_AC| · |I_A| · cos ψ = 282,8 · 7,321 · 0,966 = **2000 W**
