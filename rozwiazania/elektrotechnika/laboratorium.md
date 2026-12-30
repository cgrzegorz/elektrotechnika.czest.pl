# Elektrotechnika – laboratorium: kolokwium Z1, Z5, Z6

> Plik wygenerowany automatycznie poleceniem `npm run solutions` z `src/data/labelektro/kolokwium.js`.
> Każda odpowiedź mieści się w 5 minutach pisania. Rysunki są w aplikacji.

## Z1 – Twierdzenia Thevenina i Nortona

### Z1.1 Twierdzenie Thevenina

_Wyjaśnij słownie i przedstaw graficznie twierdzenie Thevenina._

$$I=\frac{E_0}{R_w+R_0}$$

- Działanie dowolnego **liniowego, aktywnego** obwodu na gałąź A-B można zastąpić **idealnym źródłem napięcia E_0** połączonym **szeregowo** z rezystorem **R_w**.
- E_0 – napięcie na zaciskach A-B w **stanie jałowym** (gałąź rozwarta).
- R_w – rezystancja obwodu widziana z zacisków A-B przy **zwartych** źródłach napięcia i **rozwartych** źródłach prądu.

**Została minuta?** Obwód ≡ E_0 **szeregowo** z R_w. Narysuj samo to i dopisz: E_0 – napięcie jałowe.

### Z1.2 Twierdzenie Nortona

_Wyjaśnij słownie i przedstaw graficznie twierdzenie Nortona._

$$I=J_z\,\frac{R_w}{R_w+R_0}$$

$$E_0=R_wJ_z$$

- Działanie dowolnego **liniowego, aktywnego** obwodu na gałąź A-B można zastąpić **idealnym źródłem prądu J_z** połączonym **równolegle** z rezystorem **R_w**.
- J_z – prąd płynący przez gałąź A-B w **stanie zwarcia**.
- R_w – rezystancja widziana z zacisków A-B przy zwartych źródłach napięcia i rozwartych źródłach prądu, **taka sama jak u Thevenina**.

**Została minuta?** Obwód ≡ J_z **równolegle** z R_w. Dopisz: J_z – prąd zwarcia, R_w jak u Thevenina.

### Z1.3 Rezystancja zastępcza

_Podaj i wyjaśnij wzór na rezystancję dwójnika zastępczego wynikający z twierdzenia Thevenina._

$$R_w=\frac{E_0}{J_z}\ [\Omega]$$

- E_0 – napięcie między zaciskami A-B w **stanie jałowym** [V], mierzone **woltomierzem**.
- J_z – prąd w gałęzi A-B w **stanie zwarcia** [A], mierzony **amperomierzem**.
- Wzór wynika z prawa Ohma: po zwarciu zacisków dwójnika Thevenina $J_z=E_0/R_w$.
- Teoretycznie: rezystancja widziana z zacisków A-B przy **zwartych** źródłach napięcia i **rozwartych** źródłach prądu.

**Została minuta?** $R_w=E_0/J_z$, napięcie jałowe przez prąd zwarcia, w omach.

### Z1.4 Charakterystyka I = f(U)

_Przedstaw charakterystykę prądowo-napięciową dla dwójnika zastępczego wynikającą z twierdzenia Thevenina._

$$E_0=R_wI+U\ \Rightarrow\ I=\frac{E_0-U}{R_w}$$

- Charakterystyka jest **linią prostą opadającą** o nachyleniu $-1/R_w$.
- **Stan jałowy:** I = 0, U = E_0.
- **Stan zwarcia:** U = 0, $I=J_z=E_0/R_w$.
- Punkty E_0 i J_z odczytuje się, przedłużając prostą z pomiarów do osi (linia przerywana).

**Została minuta?** Osie U (poziomo) i I (pionowo), prosta z J_z do E_0, podpisy: zwarcie, stan jałowy.

## Z5 – Obwody RLC przy wymuszeniach sinusoidalnych

### Z5.1 Przebiegi: idealna cewka

_Narysuj przebiegi czasowe napięcia i prądu dla idealnej cewki przy zasilaniu sinusoidalnie zmiennym w czasie._

$$i_L=I_m\sin\omega t$$

$$u_L=L\frac{di_L}{dt}=X_LI_m\sin(\omega t+90^\circ)$$

$$X_L=\omega L$$

- Napięcie na idealnej cewce **wyprzedza prąd o 90°** (π/2, ćwierć okresu).
- X_L – reaktancja indukcyjna [Ω]; wartości skuteczne: $U_L=X_LI_L$.

**Została minuta?** Prąd od zera, napięcie **od szczytu**. Podpis: u_L wyprzedza i_L o 90°.

### Z5.1 Przebiegi: idealny kondensator

_Narysuj przebiegi czasowe napięcia i prądu dla idealnego kondensatora przy zasilaniu sinusoidalnie zmiennym w czasie._

$$i_C=I_m\sin\omega t$$

$$u_C=\frac1C\int i_C\,dt=X_CI_m\sin(\omega t-90^\circ)$$

$$X_C=\frac{1}{\omega C}$$

- Napięcie na idealnym kondensatorze **opóźnia się względem prądu o 90°** (π/2, ćwierć okresu), czyli prąd wyprzedza napięcie.
- X_C – reaktancja pojemnościowa [Ω]; wartości skuteczne: $U_C=X_CI_C$.

**Została minuta?** Prąd od zera, napięcie **od dołka**. Podpis: u_C opóźnia się za i_C o 90°.

### Z5.2 Wykres wskazowy: RLC szeregowy

_Narysuj wykres wskazowy (wektorowy) napięć i prądów dla układu dwójnika RLC szeregowego._

$$\underline U=\underline U_R+\underline U_L+\underline U_C$$

$$U=\sqrt{U_R^2+(U_L-U_C)^2}$$

- Prąd I jest **wspólny**, więc jest wskazem odniesienia.
- U_R jest **w fazie** z prądem, U_L **wyprzedza** prąd o 90°, U_C **opóźnia się** o 90°.
- Dla $X_L>X_C$ obwód ma charakter **indukcyjny** (φ > 0).

**Została minuta?** I poziomo, U_R na nim, U_L w górę, U_C w dół, U zamyka.

### Z5.2 Wykres wskazowy: RLC równoległy

_Narysuj wykres wskazowy (wektorowy) napięć i prądów dla układu dwójnika RLC równoległego._

$$\underline I=\underline I_R+\underline I_L+\underline I_C$$

$$I=\sqrt{I_R^2+(I_C-I_L)^2}$$

- Napięcie U jest **wspólne**, więc jest wskazem odniesienia.
- I_R jest **w fazie** z napięciem, I_C **wyprzedza** napięcie o 90°, I_L **opóźnia się** o 90°.
- Dla $B_C>B_L$ obwód ma charakter **pojemnościowy** (φ < 0).

**Została minuta?** U poziomo, I_R na nim, I_C w górę, I_L w dół, I zamyka.

### Z5.3 Moduł impedancji: szeregowy

_Podaj i wyjaśnij wielkości występujące we wzorze na moduł impedancji zastępczej obwodu dla dwójnika RLC szeregowego._

$$Z=\sqrt{R^2+(X_L-X_C)^2}$$

$$X_L=\omega L,\quad X_C=\frac{1}{\omega C},\quad \omega=2\pi f$$

- Z – moduł impedancji [Ω], Z = U/I.
- R – rezystancja [Ω].
- X_L – reaktancja indukcyjna [Ω], L – indukcyjność [H].
- X_C – reaktancja pojemnościowa [Ω], C – pojemność [F].
- ω – pulsacja [rad/s], f – częstotliwość [Hz].

**Została minuta?** Wzór i trzy podpisy: R rezystancja, X_L reaktancja cewki, X_C reaktancja kondensatora, wszystko w Ω.

### Z5.3 Moduł impedancji: równoległy

_Podaj i wyjaśnij wielkości występujące we wzorze na moduł impedancji zastępczej obwodu dla dwójnika RLC równoległego._

$$Z=\frac1Y=\frac{1}{\sqrt{G^2+(B_C-B_L)^2}}$$

$$G=\frac1R,\quad B_C=\omega C,\quad B_L=\frac{1}{\omega L},\quad \omega=2\pi f$$

- Z – moduł impedancji [Ω], Y – moduł admitancji [S].
- G – konduktancja [S], R – rezystancja [Ω].
- B_C – susceptancja pojemnościowa [S], C – pojemność [F].
- B_L – susceptancja indukcyjna [S], L – indukcyjność [H].
- ω – pulsacja [rad/s].

**Została minuta?** Wzór „jeden przez pierwiastek” i podpisy: G konduktancja, B_C i B_L susceptancje, wszystko w S.

### Z5.4 Układ pomiarowy: RLC szeregowy

_Przedstaw schemat układu pomiarowego obwodu RLC szeregowego oraz wyjaśnij elementy składowe układu._

$$Z=\frac UI,\quad R=\frac{P}{I^2},\quad X=\pm\sqrt{Z^2-R^2}$$

- Autotransformator – regulacja napięcia zasilania z sieci ~230 V, 50 Hz.
- V – woltomierz, napięcie skuteczne U.
- W – watomierz, moc czynna P (cewka prądowa szeregowo, napięciowa równolegle).
- A – amperomierz, prąd skuteczny I.
- R, L, C – badany obwód połączony **szeregowo**, przyłączony do zacisków A-B.

**Została minuta?** Atr → V → W → A → R, L, C w rządku. Przy każdym mierniku jedno słowo: napięcie, moc, prąd.

### Z5.4 Układ pomiarowy: RLC równoległy

_Przedstaw schemat układu pomiarowego obwodu RLC równoległego oraz wyjaśnij elementy składowe układu._

$$Z=\frac UI,\quad R=\frac{P}{I^2},\quad X=\pm\sqrt{Z^2-R^2}$$

- Autotransformator – regulacja napięcia zasilania z sieci ~230 V, 50 Hz.
- V – woltomierz, napięcie skuteczne U.
- W – watomierz, moc czynna P (cewka prądowa szeregowo, napięciowa równolegle).
- A – amperomierz, prąd skuteczny I pobierany przez cały obwód.
- R, L, C – badany obwód połączony **równolegle**, przyłączony do zacisków A-B.

**Została minuta?** Atr → V → W → A → R, L, C jak szczeble drabiny. Przy każdym mierniku jedno słowo: napięcie, moc, prąd.

## Z6 – Rezonans szeregowy

### Z6.1 Kiedy wystąpi rezonans

_Kiedy wystąpi rezonans w elektrycznym obwodzie szeregowym?_

$$X_L=X_C\ \Leftrightarrow\ \omega L=\frac{1}{\omega C}$$

- Rezonans (napięć) wystąpi, gdy **reaktancja indukcyjna zrówna się z pojemnościową**, czyli X = 0.
- Wtedy: φ = 0, impedancja jest **minimalna** ($Z=R$), a prąd **maksymalny** ($I=U/R$).
- U_L i U_C są równe i przeciwnie skierowane, więc się znoszą; mogą być większe od napięcia zasilania.
- Obwód musi zawierać **co najmniej jedną cewkę i jeden kondensator**.

**Została minuta?** $X_L=X_C$, φ = 0, Z = R minimalne, I maksymalne.

### Z6.2 Pulsacja rezonansowa

_Podaj i wyjaśnij wielkości występujące we wzorze na pulsację, przy której występuje rezonans._

$$\omega L=\frac{1}{\omega C}\ \Rightarrow\ \omega_0=\frac{1}{\sqrt{LC}}$$

$$f_0=\frac{\omega_0}{2\pi}=\frac{1}{2\pi\sqrt{LC}}$$

- $\omega_0$ – pulsacja rezonansowa [rad/s], f_0 – częstotliwość rezonansowa [Hz].
- L – indukcyjność cewki [H].
- C – pojemność kondensatora [F].
- Pulsacja rezonansowa zależy **tylko od L i C**; rezystancja na nią nie wpływa, zmienia jedynie dobroć obwodu.

**Została minuta?** $\omega_0=1/\sqrt{LC}$, L w henrach, C w faradach, wynik w rad/s.

### Z6.3 Charakterystyki i wskazy w rezonansie

_Narysuj charakterystyki częstotliwościowe i wykres wskazowy (wektorowy) dla rezonansu w szeregowej gałęzi RLC._

$$\omega_0=\frac{1}{\sqrt{LC}},\quad I_{max}=\frac{U}{R+R_L}$$

- Prąd ma maksimum dla $\omega=\omega_0$.
- U_C ma maksimum nieco **poniżej**, a U_L nieco **powyżej** $\omega_0$; w $\omega_0$ są równe: $U_L=U_C=QU$.
- W rezonansie U_L i U_C się znoszą, więc U = U_R i φ = 0.

**Została minuta?** Górka prądu ze szczytem w $\omega_0$. Pod spodem: I poziomo, U_L w górę i U_C w dół równej długości, U na I.

### Z6.4 Układ do krzywej rezonansowej

_Przedstaw schemat układu pomiarowego umożliwiający wyznaczenie krzywej rezonansowej prądu szeregowego obwodu RLC oraz wyjaśnij elementy składowe układu._

$$I=\frac{U_R}{R}$$

- Generator – napięcie sinusoidalne o **regulowanej częstotliwości**.
- V – woltomierz, kontroluje **stałe** napięcie zasilania U.
- C – kondensator; L, R_L – cewka z rezystancją uzwojenia.
- R – rezystor o znanej wartości; V_R – woltomierz cyfrowy mierzący U_R.
- Zmieniam f przy stałym U i obliczam prąd; maksimum prądu wyznacza f_0.

**Została minuta?** Generator → C → L → R w kółko, woltomierz na R, wzór $I=U_R/R$.
