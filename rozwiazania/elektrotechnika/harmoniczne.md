# Wyższe harmoniczne – metoda superpozycji: zadania i rozwiązania

> Plik wygenerowany automatycznie poleceniem `npm run solutions` z silnika aplikacji
> (`src/lib/harm/solver.js`, dane w `src/data/harmoniczne.js`). Nie edytuj ręcznie.

## Metoda superpozycji w skrócie

1. Napięcie u(t) rozbijamy na składowe: stałą i każdą sinusoidę osobno (k = numer harmonicznej, liczba przed ωt).
2. Wskaz każdej harmonicznej: E⁽ᵏ⁾ = Uₘ/√2 · e^(jφ) – liczba przed sinusem to amplituda, dzielimy przez √2. cos x = sin(x + 90°).
3. Prąd stały (k = 0): cewka = zwarcie, kondensator = przerwa.
4. Harmoniczna k: X_L⁽ᵏ⁾ = k·X_L, X_C⁽ᵏ⁾ = X_C/k. L i C szeregowo przy X_L = X_C → zwarcie; równolegle → przerwa (I = 0).
5. I⁽ᵏ⁾ = E⁽ᵏ⁾ / Z⁽ᵏ⁾, a i(t) składamy z przebiegów czasowych (wskazów różnych harmonicznych NIE dodajemy).
6. Amperomierz i woltomierz: pierwiastek z sumy kwadratów wartości skutecznych składowych.

## Spis

| Nr | Zadanie | (A) | (V) |
|---|---|---|---|
| H1 | Z tablicy: e(t) = 200 + 80 sin ωt + 60√2 sin 2ωt | 10,48 A | 216,3 V |
| H2 | Z tablicy: u(t) = 120 + 50√2 sin(ωt + 45°) + 300 sin 3ωt | 6,403 A | 248,8 V |
| H3 | Zadanie 2 w wersji drugiej grupy: 300 sin(3ωt + 90°) | 6,403 A | 248,8 V |
| H4 | Pierwszy krok: szeregowo R i L | 12,25 A | 141,4 V |
| H5 | Kondensator nie przepuszcza prądu stałego | 2,128 A | 115,8 V |
| H6 | Rezonans napięć w gałęzi – zwarcie dla 3. harmonicznej | 8,859 A | 190 V |
| H7 | Cosinus w treści i rezonans prądów dla 3. harmonicznej | 4,762 A | 137,5 V |
| H8 | Piąta harmoniczna i brak składowej stałej | 2,252 A | 102 V |
| HP1 | R i L szeregowo, 60 V stałego | 2,236 A | 78,1 V |
| HP2 | R i C szeregowo z 3. harmoniczną | 4,743 A | 150 V |
| HP3 | Jak na tablicy: R + L_1, potem C ∥ L_2 | 4,677 A | 177,2 V |
| HP4 | Jak na tablicy: R, potem (L_1 + C) ∥ L_2 | 4,554 A | 148,5 V |
| HP5 | Cosinus w napięciu | 4,09 A | 111,8 V |
| HP6 | Rezystor równolegle z gałęzią L–C | 6,06 A | 140,4 V |
| HP7 | Szeregowe RLC i 5. harmoniczna | 4,202 A | 206,2 V |
| HP8 | Ujemna składowa stała | 3,972 A | 108,6 V |

## Część 1 – zadania z opracowaniem (z krasnalem), w tym dwa z tablicy

### H1. Z tablicy: e(t) = 200 + 80 sin ωt + 60√2 sin 2ωt

_Pierwsze zadanie z zajęć. Składowa stała, 1. i 2. harmoniczna. Dla 2. harmonicznej gałąź L_1–C wpada w rezonans napięć i zwiera cewkę L_2._

**Dane**

- e(t) = 200 + 80 sin ωt + 60√2 sin 2ωt V
- R = 20 Ω, X_L1 = ωL1 = 10 Ω, X_C = 1/(ωC) = 40 Ω, X_L2 = ωL2 = 20 Ω (dla 1. harmonicznej)
- układ: szeregowo R, potem równolegle: (L1 + C) ∥ (L2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 200 V | L → zwarcie, C → przerwa | 20 Ω | 10 A |
| 1 | 56,57 V | X_L1 = 10, X_C = 40, X_L2 = 20 Ω | 20 + j60 = 63,25 · e^(j71,6°) Ω | 0,8944 · e^(−j71,6°) A |
| 2 | 60 V | X_L1 = 20, X_C = 20, X_L2 = 40 Ω | 20 = 20 Ω | 3 A |

- **i(t)** = 10 + 0,8944√2 sin(ωt − 71,6°) + 3√2 sin(2ωt) A
- **Amperomierz:** (A) = √(10² + 0,8944² + 3²) = **10,48 A**
- **Woltomierz:** (V) = √(200² + 56,57² + 60²) = **216,3 V**
- moc czynna (dodatkowo): P = 2196 W

### H2. Z tablicy: u(t) = 120 + 50√2 sin(ωt + 45°) + 300 sin 3ωt

_Drugie zadanie z zajęć. Dla 1. harmonicznej C i L_2 wpadają w rezonans prądów (rezonans równoległy) – prąd tej harmonicznej jest równy zeru._

**Dane**

- u(t) = 120 + 50√2 sin(ωt + 45°) + 300 sin 3ωt V
- R = 30 Ω, X_L1 = ωL1 = 5 Ω, X_C = 1/(ωC) = 120 Ω, X_L2 = ωL2 = 120 Ω (dla 1. harmonicznej)
- układ: szeregowo R + L1, potem równolegle: (C) ∥ (L2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 120 V | L → zwarcie, C → przerwa | 30 Ω | 4 A |
| 1 | 50 · e^(j45°) V | X_L1 = 5, X_C = 120, X_L2 = 120 Ω | ∞ (rezonans prądów) | 0 A |
| 3 | 212,1 V | X_L1 = 15, X_C = 40, X_L2 = 360 Ω | 30 − j30 = 42,43 · e^(−j45°) Ω | 5 · e^(j45°) A |

- **i(t)** = 4 + 5√2 sin(3ωt + 45°) A
- **Amperomierz:** (A) = √(4² + 0² + 5²) = **6,403 A**
- **Woltomierz:** (V) = √(120² + 50² + 212,1²) = **248,8 V**
- moc czynna (dodatkowo): P = 1230 W

### H3. Zadanie 2 w wersji drugiej grupy: 300 sin(3ωt + 90°)

_Ten sam obwód co w zadaniu 2, ale 3. harmoniczna ma fazę 90°. Na tablicy tej grupy wyszło Z‴ = 45·e^(−j48°) i I‴ = 4,7 A – to pomyłka rachunkowa. Policzymy dokładnie i zobaczymy, gdzie._

**Dane**

- u(t) = 120 + 50√2 sin ωt + 300 sin(3ωt + 90°) V
- R = 30 Ω, X_L1 = ωL1 = 5 Ω, X_C = 1/(ωC) = 120 Ω, X_L2 = ωL2 = 120 Ω (dla 1. harmonicznej)
- układ: szeregowo R + L1, potem równolegle: (C) ∥ (L2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 120 V | L → zwarcie, C → przerwa | 30 Ω | 4 A |
| 1 | 50 V | X_L1 = 5, X_C = 120, X_L2 = 120 Ω | ∞ (rezonans prądów) | 0 A |
| 3 | 212,1 · e^(j90°) V | X_L1 = 15, X_C = 40, X_L2 = 360 Ω | 30 − j30 = 42,43 · e^(−j45°) Ω | 5 · e^(j135°) A |

- **i(t)** = 4 + 5√2 sin(3ωt + 135°) A
- **Amperomierz:** (A) = √(4² + 0² + 5²) = **6,403 A**
- **Woltomierz:** (V) = √(120² + 50² + 212,1²) = **248,8 V**
- moc czynna (dodatkowo): P = 1230 W

> **Uwaga do tablicy:** Na tablicy drugiej grupy zapisano Z^{(3)} = 45 e^(-j48°) Ω, a dalej I^{(3)} = 4,7 e^(j138°) A i amperomierz 6,17 A. Poprawnie: 30 + j15 - j45 = 30 - j30, czyli |Z| = 30√2 ≈ 42,43 Ω i kąt −45°. Wtedy I^{(3)} = 5 e^(j135°) A, a amperomierz – tak jak w zadaniu 2 – 6,40 A.

### H4. Pierwszy krok: szeregowo R i L

_Najprostszy obwód: rezystor i cewka szeregowo, napięcie = składowa stała + jedna sinusoida. Idealne, żeby zrozumieć, o co chodzi w superpozycji._

**Dane**

- u(t) = 100 + 100√2 sin ωt V
- R = 10 Ω, X_L = ωL = 10 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + L; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 100 V | L → zwarcie, C → przerwa | 10 Ω | 10 A |
| 1 | 100 V | X_L = 10 Ω | 10 + j10 = 14,14 · e^(j45°) Ω | 7,071 · e^(−j45°) A |

- **i(t)** = 10 + 7,071√2 sin(ωt − 45°) A
- **Amperomierz:** (A) = √(10² + 7,071²) = **12,25 A**
- **Woltomierz:** (V) = √(100² + 100²) = **141,4 V**
- moc czynna (dodatkowo): P = 1500 W

### H5. Kondensator nie przepuszcza prądu stałego

_Rezystor i kondensator szeregowo. Składowa stała jest w napięciu, ale prądu stałego nie ma – kondensator to dla niej przerwa._

**Dane**

- u(t) = 50 + 100√2 sin ωt + 30√2 sin 3ωt V
- R = 40 Ω, X_C = 1/(ωC) = 30 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + C; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 50 V | L → zwarcie, C → przerwa | ∞ (przerwa) | 0 A |
| 1 | 100 V | X_C = 30 Ω | 40 − j30 = 50 · e^(−j36,9°) Ω | 2 · e^(j36,9°) A |
| 3 | 30 V | X_C = 10 Ω | 40 − j10 = 41,23 · e^(−j14°) Ω | 0,7276 · e^(j14°) A |

- **i(t)** = 2√2 sin(ωt + 36,9°) + 0,7276√2 sin(3ωt + 14°) A
- **Amperomierz:** (A) = √(0² + 2² + 0,7276²) = **2,128 A**
- **Woltomierz:** (V) = √(50² + 100² + 30²) = **115,8 V**
- moc czynna (dodatkowo): P = 181,2 W

### H6. Rezonans napięć w gałęzi – zwarcie dla 3. harmonicznej

_Gałąź L–C ma dla 3. harmonicznej X_L = X_C, więc jej impedancja to zero – zwiera rezystor R_2. Dla prądu stałego ta sama gałąź jest przerwą (kondensator)._

**Dane**

- u(t) = 150 + 100√2 sin ωt + 60√2 sin(3ωt − 30°) V
- R = 10 Ω, X_L = ωL = 3 Ω, X_C = 1/(ωC) = 27 Ω, R2 = 20 Ω (dla 1. harmonicznej)
- układ: szeregowo R, potem równolegle: (L + C) ∥ (R2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 150 V | L → zwarcie, C → przerwa | 30 Ω | 5 A |
| 1 | 100 V | X_L = 3, X_C = 27 Ω | 21,8 − j9,836 = 23,92 · e^(−j24,3°) Ω | 4,181 · e^(j24,3°) A |
| 3 | 60 · e^(−j30°) V | X_L = 9, X_C = 9 Ω | 10 = 10 Ω | 6 · e^(−j30°) A |

- **i(t)** = 5 + 4,181√2 sin(ωt + 24,3°) + 6√2 sin(3ωt − 30°) A
- **Amperomierz:** (A) = √(5² + 4,181² + 6²) = **8,859 A**
- **Woltomierz:** (V) = √(150² + 100² + 60²) = **190 V**
- moc czynna (dodatkowo): P = 1491,1 W

### H7. Cosinus w treści i rezonans prądów dla 3. harmonicznej

_Pierwsza harmoniczna jest zapisana cosinusem – zamieniamy ją na sinus (+90°). Cewka i kondensator równolegle: dla 3. harmonicznej wpadają w rezonans prądów i prąd tej harmonicznej znika._

**Dane**

- u(t) = 60 + 120 cos ωt + 90√2 sin 3ωt V
- R = 20 Ω, X_L = ωL = 10 Ω, X_C = 1/(ωC) = 90 Ω (dla 1. harmonicznej)
- układ: szeregowo R, potem równolegle: (L) ∥ (C); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 60 V | L → zwarcie, C → przerwa | 20 Ω | 3 A |
| 1 | 84,85 · e^(j90°) V (cos → sin: faza 90°) | X_L = 10, X_C = 90 Ω | 20 + j11,25 = 22,95 · e^(j29,4°) Ω | 3,698 · e^(j60,6°) A |
| 3 | 90 V | X_L = 30, X_C = 30 Ω | ∞ (rezonans prądów) | 0 A |

- **i(t)** = 3 + 3,698√2 sin(ωt + 60,6°) A
- **Amperomierz:** (A) = √(3² + 3,698² + 0²) = **4,762 A**
- **Woltomierz:** (V) = √(60² + 84,85² + 90²) = **137,5 V**
- moc czynna (dodatkowo): P = 453,5 W

### H8. Piąta harmoniczna i brak składowej stałej

_Szeregowe R, L, C. Nie ma składowej stałej, a dla 5. harmonicznej X_L = X_C – obwód zachowuje się jak sam rezystor._

**Dane**

- u(t) = 100√2 sin ωt + 20√2 sin(5ωt + 60°) V
- R = 10 Ω, X_L = ωL = 4 Ω, X_C = 1/(ωC) = 100 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + L + C; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 1 | 100 V | X_L = 4, X_C = 100 Ω | 10 − j96 = 96,52 · e^(−j84,1°) Ω | 1,036 · e^(j84,1°) A |
| 5 | 20 · e^(j60°) V | X_L = 20, X_C = 20 Ω | 10 = 10 Ω | 2 · e^(j60°) A |

- **i(t)** = 1,036√2 sin(ωt + 84,1°) + 2√2 sin(5ωt + 60°) A
- **Amperomierz:** (A) = √(1,036² + 2²) = **2,252 A**
- **Woltomierz:** (V) = √(100² + 20²) = **102 V**
- moc czynna (dodatkowo): P = 50,73 W

## Część 2 – zadania do samodzielnego rozwiązania

### HP1. R i L szeregowo, 60 V stałego

**Dane**

- u(t) = 60 + 50√2 sin ωt V
- R = 30 Ω, X_L = ωL = 40 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + L; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 60 V | L → zwarcie, C → przerwa | 30 Ω | 2 A |
| 1 | 50 V | X_L = 40 Ω | 30 + j40 = 50 · e^(j53,1°) Ω | 1 · e^(−j53,1°) A |

- **i(t)** = 2 + 1√2 sin(ωt − 53,1°) A
- **Amperomierz:** (A) = √(2² + 1²) = **2,236 A**
- **Woltomierz:** (V) = √(60² + 50²) = **78,1 V**
- moc czynna (dodatkowo): P = 150 W

### HP2. R i C szeregowo z 3. harmoniczną

**Dane**

- u(t) = 100 + 100√2 sin ωt + 50√2 sin 3ωt V
- R = 10 Ω, X_C = 1/(ωC) = 30 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + C; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 100 V | L → zwarcie, C → przerwa | ∞ (przerwa) | 0 A |
| 1 | 100 V | X_C = 30 Ω | 10 − j30 = 31,62 · e^(−j71,6°) Ω | 3,162 · e^(j71,6°) A |
| 3 | 50 V | X_C = 10 Ω | 10 − j10 = 14,14 · e^(−j45°) Ω | 3,536 · e^(j45°) A |

- **i(t)** = 3,162√2 sin(ωt + 71,6°) + 3,536√2 sin(3ωt + 45°) A
- **Amperomierz:** (A) = √(0² + 3,162² + 3,536²) = **4,743 A**
- **Woltomierz:** (V) = √(100² + 100² + 50²) = **150 V**
- moc czynna (dodatkowo): P = 225 W

### HP3. Jak na tablicy: R + L_1, potem C ∥ L_2

**Dane**

- u(t) = 80 + 100 sin ωt + 200 sin 3ωt V
- R = 20 Ω, X_L1 = ωL1 = 10 Ω, X_C = 1/(ωC) = 90 Ω, X_L2 = ωL2 = 10 Ω (dla 1. harmonicznej)
- układ: szeregowo R + L1, potem równolegle: (C) ∥ (L2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 80 V | L → zwarcie, C → przerwa | 20 Ω | 4 A |
| 1 | 70,71 V | X_L1 = 10, X_C = 90, X_L2 = 10 Ω | 20 + j21,25 = 29,18 · e^(j46,7°) Ω | 2,423 · e^(−j46,7°) A |
| 3 | 141,4 V | X_L1 = 30, X_C = 30, X_L2 = 30 Ω | ∞ (rezonans prądów) | 0 A |

- **i(t)** = 4 + 2,423√2 sin(ωt − 46,7°) A
- **Amperomierz:** (A) = √(4² + 2,423² + 0²) = **4,677 A**
- **Woltomierz:** (V) = √(80² + 70,71² + 141,4²) = **177,2 V**
- moc czynna (dodatkowo): P = 437,4 W

### HP4. Jak na tablicy: R, potem (L_1 + C) ∥ L_2

**Dane**

- e(t) = 120 + 60√2 sin(ωt + 30°) + 90 sin 2ωt V
- R = 30 Ω, X_L1 = ωL1 = 20 Ω, X_C = 1/(ωC) = 80 Ω, X_L2 = ωL2 = 40 Ω (dla 1. harmonicznej)
- układ: szeregowo R, potem równolegle: (L1 + C) ∥ (L2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 120 V | L → zwarcie, C → przerwa | 30 Ω | 4 A |
| 1 | 60 · e^(j30°) V | X_L1 = 20, X_C = 80, X_L2 = 40 Ω | 30 + j120 = 123,7 · e^(j76°) Ω | 0,4851 · e^(−j46°) A |
| 2 | 63,64 V | X_L1 = 40, X_C = 40, X_L2 = 80 Ω | 30 = 30 Ω | 2,121 A |

- **i(t)** = 4 + 0,4851√2 sin(ωt − 46°) + 2,121√2 sin(2ωt) A
- **Amperomierz:** (A) = √(4² + 0,4851² + 2,121²) = **4,554 A**
- **Woltomierz:** (V) = √(120² + 60² + 63,64²) = **148,5 V**
- moc czynna (dodatkowo): P = 622,1 W

### HP5. Cosinus w napięciu

**Dane**

- u(t) = 40 + 100√2 cos ωt + 30√2 sin 3ωt V
- R = 20 Ω, X_L = ωL = 20 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + L; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 40 V | L → zwarcie, C → przerwa | 20 Ω | 2 A |
| 1 | 100 · e^(j90°) V (cos → sin: faza 90°) | X_L = 20 Ω | 20 + j20 = 28,28 · e^(j45°) Ω | 3,536 · e^(j45°) A |
| 3 | 30 V | X_L = 60 Ω | 20 + j60 = 63,25 · e^(j71,6°) Ω | 0,4743 · e^(−j71,6°) A |

- **i(t)** = 2 + 3,536√2 sin(ωt + 45°) + 0,4743√2 sin(3ωt − 71,6°) A
- **Amperomierz:** (A) = √(2² + 3,536² + 0,4743²) = **4,09 A**
- **Woltomierz:** (V) = √(40² + 100² + 30²) = **111,8 V**
- moc czynna (dodatkowo): P = 334,5 W

### HP6. Rezystor równolegle z gałęzią L–C

**Dane**

- u(t) = 90 + 100√2 sin(ωt − 45°) + 40√2 sin 3ωt V
- R = 10 Ω, R2 = 20 Ω, X_L = ωL = 10 Ω, X_C = 1/(ωC) = 90 Ω (dla 1. harmonicznej)
- układ: szeregowo R, potem równolegle: (R2) ∥ (L + C); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | 90 V | L → zwarcie, C → przerwa | 30 Ω | 3 A |
| 1 | 100 · e^(−j45°) V | X_L = 10, X_C = 90 Ω | 28,82 − j4,706 = 29,21 · e^(−j9,3°) Ω | 3,424 · e^(−j35,7°) A |
| 3 | 40 V | X_L = 30, X_C = 30 Ω | 10 = 10 Ω | 4 A |

- **i(t)** = 3 + 3,424√2 sin(ωt − 35,7°) + 4√2 sin(3ωt) A
- **Amperomierz:** (A) = √(3² + 3,424² + 4²) = **6,06 A**
- **Woltomierz:** (V) = √(90² + 100² + 40²) = **140,4 V**
- moc czynna (dodatkowo): P = 767,9 W

### HP7. Szeregowe RLC i 5. harmoniczna

**Dane**

- u(t) = 200√2 sin ωt + 50√2 sin 5ωt V
- R = 25 Ω, X_L = ωL = 2 Ω, X_C = 1/(ωC) = 50 Ω (dla 1. harmonicznej)
- układ: szeregowo: R + L + C; amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 1 | 200 V | X_L = 2, X_C = 50 Ω | 25 − j48 = 54,12 · e^(−j62,5°) Ω | 3,695 · e^(j62,5°) A |
| 5 | 50 V | X_L = 10, X_C = 10 Ω | 25 = 25 Ω | 2 A |

- **i(t)** = 3,695√2 sin(ωt + 62,5°) + 2√2 sin(5ωt) A
- **Amperomierz:** (A) = √(3,695² + 2²) = **4,202 A**
- **Woltomierz:** (V) = √(200² + 50²) = **206,2 V**
- moc czynna (dodatkowo): P = 441,4 W

### HP8. Ujemna składowa stała

**Dane**

- u(t) = −60 + 80√2 sin(ωt + 90°) + 60 sin 2ωt V
- R = 20 Ω, X_L1 = ωL1 = 10 Ω, X_C = 1/(ωC) = 40 Ω, X_L2 = ωL2 = 10 Ω (dla 1. harmonicznej)
- układ: szeregowo R + L1, potem równolegle: (C) ∥ (L2); amperomierz w przewodzie, woltomierz na zaciskach źródła

**Rozwiązanie metodą superpozycji**

| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |
|---|---|---|---|---|
| 0 | −60 V | L → zwarcie, C → przerwa | 20 Ω | −3 A |
| 1 | 80 · e^(j90°) V | X_L1 = 10, X_C = 40, X_L2 = 10 Ω | 20 + j23,33 = 30,73 · e^(j49,4°) Ω | 2,603 · e^(j40,6°) A |
| 2 | 42,43 V | X_L1 = 20, X_C = 20, X_L2 = 20 Ω | ∞ (rezonans prądów) | 0 A |

- **i(t)** = −3 + 2,603√2 sin(ωt + 40,6°) A
- **Amperomierz:** (A) = √(−3² + 2,603² + 0²) = **3,972 A**
- **Woltomierz:** (V) = √(−60² + 80² + 42,43²) = **108,6 V**
- moc czynna (dodatkowo): P = 315,5 W
