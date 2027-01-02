// Test ABCD – laboratorium z elektrotechniki (Z1, Z5, Z6). Drugie pole = numer pytania z listy.
// Poprawna odpowiedź zawsze pierwsza (kolejność miesza AbcdTest).
const r = String.raw

export default {
  key: 'labelektro',
  topics: [
    ['z1-1', 'Z1.1 Twierdzenie Thevenina'],
    ['z1-2', 'Z1.2 Twierdzenie Nortona'],
    ['z1-3', 'Z1.3 Rezystancja zastępcza'],
    ['z1-4', 'Z1.4 Charakterystyka I = f(U)'],
    ['z5-1', 'Z5.1 Przebiegi: cewka i kondensator'],
    ['z5-2', 'Z5.2 Wykres wskazowy RLC'],
    ['z5-3', 'Z5.3 Moduł impedancji'],
    ['z5-4', 'Z5.4 Układ pomiarowy RLC'],
    ['z6-1', 'Z6.1 Kiedy wystąpi rezonans'],
    ['z6-2', 'Z6.2 Pulsacja rezonansowa'],
    ['z6-3', 'Z6.3 Charakterystyki i wskazy'],
    ['z6-4', 'Z6.4 Układ do krzywej rezonansowej'],
  ],
  Q: [
    ['z1-1', 'z1-1', 'Czym według Thevenina można zastąpić obwód widziany z zacisków A-B?', [r`Źródłem napięcia E_0 połączonym szeregowo z R_w`, r`Źródłem napięcia E_0 połączonym równolegle z R_w`, r`Źródłem prądu J_z połączonym szeregowo z R_w`, r`Samą rezystancją R_w`], 'Thevenin to napięcie i połączenie szeregowe. Źródło prądu równolegle z rezystorem to Norton.'],
    ['z1-1', 'z1-1', 'Dla jakich obwodów działa twierdzenie Thevenina?', ['Dla liniowych', 'Dla wszystkich, także z diodami', 'Tylko dla obwodów bez źródeł', 'Tylko dla obwodów z jednym oczkiem'], 'Słowo „liniowy” powinno paść w odpowiedzi na kolokwium.'],
    ['z1-1', 'z1-1', r`Co to jest E_0?`, ['Napięcie na zaciskach A-B w stanie jałowym', 'Napięcie na zaciskach A-B w stanie zwarcia', 'Napięcie na odbiorniku podczas pracy', 'Suma wszystkich napięć źródłowych w obwodzie'], 'Stan jałowy to rozwarte zaciski: prąd nie płynie, więc na R_w nie ma spadku napięcia.'],
    ['z1-1', 'z1-1', r`Wzór na prąd odbiornika R_0 według Thevenina:`, [r`$I = \dfrac{E_0}{R_w + R_0}$`, r`$I = \dfrac{E_0}{R_0}$`, r`$I = \dfrac{E_0}{R_w}$`, r`$I = E_0(R_w + R_0)$`], 'Zostaje jedno oczko: źródło i dwa rezystory szeregowo.'],
    ['z1-1', 'z1-1', r`E_0 = 6 V, R_w = 150 Ω, R_0 = 250 Ω. Prąd odbiornika:`, ['15 mA', '24 mA', '40 mA', '60 mA'], '6/(150 + 250) = 0,015 A = 15 mA. Wynik 24 mA to pominięcie R_w.'],

    ['z1-2', 'z1-2', 'Jak wygląda układ zastępczy Nortona?', [r`Źródło prądu J_z równolegle z R_w`, r`Źródło prądu J_z szeregowo z R_w`, r`Źródło napięcia E_0 równolegle z R_w`, r`Źródło napięcia E_0 szeregowo z R_w`], 'Norton to prąd i połączenie równoległe.'],
    ['z1-2', 'z1-2', r`Co to jest J_z?`, ['Prąd płynący przez zwarte zaciski A-B', 'Prąd przy rozwartych zaciskach A-B', 'Prąd odbiornika podczas normalnej pracy', 'Prąd płynący przez R_w w stanie zwarcia'], 'W stanie zwarcia U = 0, więc przez R_w prąd nie płynie i całe J_z idzie przez zwarcie.'],
    ['z1-2', 'z1-2', r`Jak ma się R_w z Nortona do R_w z Thevenina?`, ['Jest taka sama', 'Jest odwrotnością', 'Jest dwa razy większa', r`Jest mniejsza o R_0`], 'Zmienia się tylko sposób połączenia, a nie wartość.'],
    ['z1-2', 'z1-2', 'Wzór na prąd odbiornika w układzie Nortona:', [r`$I = J_z\dfrac{R_w}{R_w + R_0}$`, r`$I = J_z\dfrac{R_0}{R_w + R_0}$`, r`$I = J_z(R_w + R_0)$`, r`$I = \dfrac{J_z}{R_0}$`], 'To dzielnik prądu: w liczniku jest rezystancja drugiej gałęzi, czyli R_w.'],
    ['z1-2', 'z1-2', r`E_0 = 6 V, R_w = 150 Ω. Ile wynosi J_z?`, ['40 mA', '15 mA', '25 mA', '900 mA'], r`$J_z = E_0/R_w = 6/150 = 0{,}04$ A = 40 mA.`],

    ['z1-3', 'z1-3', r`Wzór na rezystancję zastępczą:`, [r`$R_w = \dfrac{E_0}{J_z}$`, r`$R_w = \dfrac{J_z}{E_0}$`, r`$R_w = E_0J_z$`, r`$R_w = \dfrac{E_0}{I}$, gdzie I to prąd odbiornika`], 'Napięcie stanu jałowego przez prąd zwarcia.'],
    ['z1-3', 'z1-3', 'Co robi się ze źródłami przy obliczaniu R_w?', ['Napięciowe zwiera się, prądowe rozwiera', 'Napięciowe rozwiera się, prądowe zwiera', 'Wszystkie się zwiera', 'Wszystkie zostawia się bez zmian'], 'Zerowe napięcie to zwarcie, a zerowy prąd to przerwa.'],
    ['z1-3', 'z1-3', r`Woltomierz na rozwartych zaciskach: 6 V. Amperomierz po zwarciu: 40 mA. R_w wynosi:`, ['150 Ω', '0,15 Ω', '240 Ω', '6,7 Ω'], '6/0,04 = 150 Ω. Trzeba zamienić mA na A.'],
    ['z1-3', 'z1-3', r`Mostek R_1–R_4 po zwarciu źródła (od strony A-B) ma rezystancję:`, [r`$(R_1 \parallel R_2) + (R_3 \parallel R_4)$`, r`$R_1 + R_2 + R_3 + R_4$`, r`$(R_1 + R_2) \parallel (R_3 + R_4)$`, r`$R_1 \parallel R_2 \parallel R_3 \parallel R_4$`], 'Po zwarciu źródła R_1 jest równolegle z R_2, R_3 równolegle z R_4, a obie pary są szeregowo.'],
    ['z1-3', 'z1-3', r`R_1 = R_4 = 100 Ω, R_2 = R_3 = 300 Ω. R_w mostka wynosi:`, ['150 Ω', '200 Ω', '800 Ω', '75 Ω'], r`$\frac{100\cdot300}{400} + \frac{300\cdot100}{400} = 75 + 75 = 150$ Ω.`],

    ['z1-4', 'z1-4', 'Jak wygląda charakterystyka I = f(U) dwójnika zastępczego?', ['Opadająca prosta', 'Rosnąca prosta przez zero', 'Hiperbola', 'Parabola'], 'Im większe napięcie na zaciskach, tym mniejszy prąd, a zależność jest liniowa.'],
    ['z1-4', 'z1-4', 'Równanie tej charakterystyki to:', [r`$I = \dfrac{E_0 - U}{R_w}$`, r`$I = \dfrac{U}{R_w}$`, r`$I = \dfrac{E_0 + U}{R_w}$`, r`$I = E_0 - \dfrac{U}{R_w}$`], 'Na R_w zostaje różnica E_0 i U.'],
    ['z1-4', 'z1-4', 'Gdzie prosta przecina oś napięcia?', [r`W punkcie E_0 (stan jałowy)`, r`W punkcie J_z (stan zwarcia)`, 'W zerze', r`W punkcie E_0/2`], 'Na osi napięcia prąd jest zerem, czyli zaciski są rozwarte.'],
    ['z1-4', 'z1-4', 'Gdzie prosta przecina oś prądu?', [r`W punkcie $J_z = E_0/R_w$ (stan zwarcia)`, r`W punkcie E_0 (stan jałowy)`, r`W punkcie $E_0/R_0$`, 'Nigdzie'], 'Na osi prądu U = 0, czyli zaciski są zwarte.'],
    ['z1-4', 'z1-4', r`Nachylenie prostej wynosi $-1/R_w$. Co oznacza małe R_w?`, ['Prostą stromą', 'Prostą płaską', 'Prostą poziomą', 'Mniejsze E_0'], 'Mała rezystancja wewnętrzna to „mocne” źródło: napięcie prawie nie spada, gdy rośnie prąd.'],

    ['z5-1', 'z5-1', 'Jak przesunięte są napięcie i prąd w idealnej cewce?', ['Napięcie wyprzedza prąd o 90°', 'Napięcie opóźnia się względem prądu o 90°', 'Są w fazie', 'Są w przeciwfazie (180°)'], r`$u_L = L\,di/dt$. Napięcie jest największe, gdy prąd najszybciej się zmienia, czyli przy przejściu przez zero.`],
    ['z5-1', 'z5-1', 'Jak przesunięte są napięcie i prąd w idealnym kondensatorze?', ['Napięcie opóźnia się względem prądu o 90°', 'Napięcie wyprzedza prąd o 90°', 'Są w fazie', 'Napięcie opóźnia się o 45°'], 'Najpierw płynie prąd ładowania, a dopiero potem rośnie napięcie.'],
    ['z5-1', 'z5-1', 'Rysujesz prąd jako sinusoidę od zera w górę. Skąd startuje napięcie na cewce?', ['Ze szczytu', 'Z dołka', 'Od zera w górę', 'Od zera w dół'], 'Wyprzedzenie o 90° oznacza, że dla t = 0 napięcie ma już maksimum. Kondensator startuje z dołka.'],
    ['z5-1', 'z5-1', 'Ile czasu odpowiada 90° przy częstotliwości 50 Hz?', ['5 ms', '20 ms', '10 ms', '2,5 ms'], 'Okres to 20 ms, a 90° to ćwierć okresu.'],
    ['z5-1', 'z5-1', 'Jak zależą reaktancje od częstotliwości?', [r`$X_L$ rośnie, $X_C$ maleje`, r`$X_L$ maleje, $X_C$ rośnie`, 'Obie rosną', 'Obie są stałe'], r`$X_L = \omega L$, $X_C = 1/(\omega C)$.`],

    ['z5-2', 'z5-2', 'Co jest wskazem odniesienia (poziomo) w szeregowym RLC?', ['Prąd I, bo jest wspólny', 'Napięcie U, bo jest wspólne', r`Napięcie U_L`, r`Prąd I_C`], 'W szeregu przez wszystkie elementy płynie ten sam prąd. W układzie równoległym wspólne jest napięcie.'],
    ['z5-2', 'z5-2', r`Szeregowy RLC, prąd poziomo. Jak rysuje się U_L i U_C?`, [r`U_L w górę, U_C w dół`, r`U_L w dół, U_C w górę`, 'Oba w górę', 'Oba poziomo'], 'U_L wyprzedza prąd o 90°, a U_C się opóźnia.'],
    ['z5-2', 'z5-2', r`Równoległy RLC, napięcie poziomo. Jak rysuje się I_C i I_L?`, [r`I_C w górę, I_L w dół`, r`I_C w dół, I_L w górę`, 'Oba w dół', 'Oba poziomo'], 'Prąd kondensatora wyprzedza napięcie, a prąd cewki się opóźnia, więc jest odwrotnie niż w szeregu.'],
    ['z5-2', 'z5-2', r`Szereg: U_R = 30 V, U_L = 70 V, U_C = 30 V. Napięcie zasilania U:`, ['50 V', '130 V', '70 V', '104 V'], r`$\sqrt{30^2 + (70-30)^2} = 50$ V. Zwykłe dodawanie (130 V) jest błędem, bo to wskazy w różnych kierunkach.`],
    ['z5-2', 'z5-2', r`Szeregowy RLC z $X_L > X_C$ ma charakter:`, ['indukcyjny (φ > 0)', 'pojemnościowy (φ < 0)', 'rezystancyjny (φ = 0)', 'zależny od napięcia'], 'Przeważa cewka, więc napięcie wyprzedza prąd.'],
    ['z5-2', 'z5-2', r`Wzór na prąd całkowity w równoległym RLC:`, [r`$I = \sqrt{I_R^2 + (I_C - I_L)^2}$`, r`$I = I_R + I_L + I_C$`, r`$I = \sqrt{I_R^2 + I_C^2 + I_L^2}$`, r`$I = \sqrt{I_R^2 - (I_C - I_L)^2}$`], 'I_C i I_L mają przeciwne zwroty, więc się odejmują, a I_R jest do nich prostopadły.'],

    ['z5-3', 'z5-3', 'Moduł impedancji szeregowego RLC:', [r`$Z = \sqrt{R^2 + (X_L - X_C)^2}$`, r`$Z = R + X_L + X_C$`, r`$Z = \sqrt{R^2 + (X_L + X_C)^2}$`, r`$Z = \dfrac{1}{\sqrt{R^2 + (X_L - X_C)^2}}$`], 'Twierdzenie Pitagorasa dla trójkąta impedancji.'],
    ['z5-3', 'z5-3', 'Moduł impedancji równoległego RLC:', [r`$Z = \dfrac{1}{\sqrt{G^2 + (B_C - B_L)^2}}$`, r`$Z = \sqrt{G^2 + (B_C - B_L)^2}$`, r`$Z = \sqrt{R^2 + (X_L - X_C)^2}$`, r`$Z = \dfrac{1}{G + B_C + B_L}$`], 'Sam pierwiastek daje admitancję Y, a impedancja to jej odwrotność.'],
    ['z5-3', 'z5-3', r`Co oznacza $B_C = \omega C$ i jaka jest jednostka?`, ['Susceptancja pojemnościowa, simens [S]', 'Reaktancja pojemnościowa, om [Ω]', 'Konduktancja, simens [S]', 'Pojemność, farad [F]'], 'Susceptancja to odwrotność reaktancji, dlatego ma jednostkę S.'],
    ['z5-3', 'z5-3', r`R = 100 Ω, X_L = 157 Ω, X_C = 80 Ω szeregowo. Z wynosi około:`, ['126 Ω', '337 Ω', '177 Ω', '85 Ω'], r`$\sqrt{100^2 + 77^2} \approx 126$ Ω. Wynik 85 Ω jest dla połączenia równoległego.`],
    ['z5-3', 'z5-3', 'Która wielkość ma jednostkę rad/s?', ['Pulsacja ω', 'Częstotliwość f', r`Reaktancja X_L`, 'Kąt φ'], r`$\omega = 2\pi f$.`],

    ['z5-4', 'z5-4', 'Z czego zasila się układ w ćwiczeniu Z5?', ['Z sieci 50 Hz przez autotransformator', 'Z generatora o regulowanej częstotliwości', 'Z zasilacza napięcia stałego', 'Z akumulatora'], 'Generator jest dopiero w Z6, gdzie trzeba zmieniać częstotliwość.'],
    ['z5-4', 'z5-4', 'Do czego służy autotransformator?', ['Do regulacji napięcia zasilania', 'Do zmiany częstotliwości', 'Do pomiaru mocy', 'Do zamiany prądu przemiennego na stały'], 'To regulator wartości napięcia, częstotliwość zostaje 50 Hz.'],
    ['z5-4', 'z5-4', 'Jak włącza się watomierz?', ['Cewkę prądową szeregowo, napięciową równolegle', 'Cewkę prądową równolegle, napięciową szeregowo', 'Obie cewki szeregowo', 'Obie cewki równolegle'], 'Cewka prądowa działa jak amperomierz, a napięciowa jak woltomierz. Zaciski z gwiazdką łączy się razem.'],
    ['z5-4', 'z5-4', 'Jak z pomiarów policzyć rezystancję R?', [r`$R = \dfrac{P}{I^2}$`, r`$R = \dfrac{U}{I}$`, r`$R = \dfrac{P}{U}$`, r`$R = UI$`], r`U/I daje moduł impedancji Z. Rezystancję „widzi” tylko watomierz, bo $P = I^2R$.`],
    ['z5-4', 'z5-4', r`U = 100 V, I = 0,70 A, P = 58,8 W. Ile wynoszą Z i R?`, ['143 Ω i 120 Ω', '120 Ω i 143 Ω', '143 Ω i 84 Ω', '70 Ω i 59 Ω'], r`$Z = 100/0{,}7 \approx 143$ Ω, $R = 58{,}8/0{,}49 = 120$ Ω.`],

    ['z6-1', 'z6-1', 'Warunek rezonansu w obwodzie szeregowym:', [r`$X_L = X_C$`, r`$X_L = R$`, r`$X_L = X_C = 0$`, r`$R = 0$`], 'Reaktancje się znoszą i reaktancja wypadkowa jest zerem.'],
    ['z6-1', 'z6-1', 'Jaka jest impedancja szeregowego obwodu w rezonansie?', ['Najmniejsza, równa R', 'Największa', 'Równa zeru', r`Równa $X_L + X_C$`], 'Zostaje sama rezystancja.'],
    ['z6-1', 'z6-1', 'Jaki jest prąd w rezonansie szeregowym (stałe U)?', ['Największy, U/R', 'Najmniejszy', 'Równy zeru', 'Nie zmienia się'], 'Najmniejsza impedancja daje największy prąd.'],
    ['z6-1', 'z6-1', 'Dlaczego rezonans szeregowy nazywa się rezonansem napięć?', ['Bo napięcia na L i C są równe i mogą być dużo większe od zasilania', 'Bo napięcie zasilania rośnie', 'Bo napięcie na rezystorze jest zerem', 'Bo prądy w L i C się znoszą'], r`$U_L = U_C = QU$. Znoszenie się prądów to rezonans równoległy.`],
    ['z6-1', 'z6-1', 'Jaki jest kąt między napięciem zasilania a prądem w rezonansie?', ['0°', '90°', '−90°', '45°'], 'Obwód zachowuje się jak sam rezystor.'],
    ['z6-1', 'z6-1', 'Jakie elementy muszą być w obwodzie, żeby mógł wystąpić rezonans?', ['Co najmniej jedna cewka i jeden kondensator', 'Dwie cewki', 'Rezystor i kondensator', 'Same rezystory'], 'Energia musi się „bujać” między polem cewki a polem kondensatora.'],

    ['z6-2', 'z6-2', 'Wzór na pulsację rezonansową:', [r`$\omega_0 = \dfrac{1}{\sqrt{LC}}$`, r`$\omega_0 = \sqrt{LC}$`, r`$\omega_0 = \dfrac{1}{LC}$`, r`$\omega_0 = \dfrac{1}{2\pi\sqrt{LC}}$`], r`Wzór z $2\pi$ w mianowniku daje częstotliwość $f_0$ w Hz.`],
    ['z6-2', 'z6-2', 'Jak rezystancja R wpływa na pulsację rezonansową?', ['Nie wpływa – zmienia tylko dobroć', 'Większa R zwiększa pulsację', 'Większa R zmniejsza pulsację', 'Pulsacja jest równa 1/R'], 'We wzorze nie ma R. Rezystancja decyduje o ostrości szczytu.'],
    ['z6-2', 'z6-2', 'Pojemność C wzrosła 4 razy. Częstotliwość rezonansowa:', ['spadła 2 razy', 'spadła 4 razy', 'wzrosła 2 razy', 'nie zmieniła się'], 'C jest pod pierwiastkiem, w mianowniku.'],
    ['z6-2', 'z6-2', r`L = 0,1 H, C = 1 μF. Ile wynoszą $\omega_0$ i $f_0$?`, ['ok. 3162 rad/s i 503 Hz', 'ok. 503 rad/s i 3162 Hz', 'ok. 316 rad/s i 50 Hz', 'ok. 3162 rad/s i 3162 Hz'], r`$1/\sqrt{10^{-7}} \approx 3162$ rad/s, a po podzieleniu przez $2\pi$ wychodzi 503 Hz.`],
    ['z6-2', 'z6-2', r`Jaki charakter ma obwód szeregowy dla $\omega < \omega_0$?`, ['Pojemnościowy', 'Indukcyjny', 'Rezystancyjny', 'Nie da się określić'], r`Przy małej częstotliwości przeważa $X_C = 1/(\omega C)$. Powyżej $\omega_0$ obwód jest indukcyjny.`],

    ['z6-3', 'z6-3', 'Jak wygląda wykres prądu od pulsacji w szeregowym RLC?', [r`Górka ze szczytem w $\omega_0$`, r`Dołek z minimum w $\omega_0$`, 'Prosta rosnąca', 'Linia pozioma'], 'W rezonansie impedancja jest najmniejsza, więc prąd największy.'],
    ['z6-3', 'z6-3', 'W jakiej kolejności (od lewej) leżą szczyty?', [r`U_C, I, U_L`, r`U_L, I, U_C`, r`I, U_C, U_L`, r`Wszystkie w $\omega_0$`], r`Szczyt U_C jest nieco poniżej, a U_L nieco powyżej $\omega_0$.`],
    ['z6-3', 'z6-3', r`Co dzieje się z U_C i U_L dokładnie w $\omega_0$?`, ['Są równe – krzywe się przecinają', 'Oba mają maksimum', 'Oba są zerowe', r`U_L = 0, a U_C = U`], r`$U_L = U_C = QU$. Maksimum w $\omega_0$ ma tylko prąd.`],
    ['z6-3', 'z6-3', r`Ile wynosi U_C, gdy $\omega \to 0$?`, ['U (napięcie zasilania)', '0', 'nieskończoność', 'QU'], 'Kondensator staje się przerwą i przejmuje całe napięcie.'],
    ['z6-3', 'z6-3', 'Na jakim poziomie prądu wyznacza się pasmo przepuszczania?', [r`$I_{max}/\sqrt2 \approx 0{,}707\,I_{max}$`, r`$I_{max}/2$`, r`$0{,}9\,I_{max}$`, r`$I_{max}/Q$`], r`Szerokość pasma: $f_2 - f_1 = f_0/Q$.`],
    ['z6-3', 'z6-3', 'Jak wygląda wykres wskazowy w rezonansie?', [r`U_L i U_C równej długości, przeciwnie skierowane, a U leży na I`, r`U_L dłuższe od U_C, a U nad I`, r`U_L i U_C w tę samą stronę`, r`U prostopadłe do I`], 'U_L i U_C się znoszą, zostaje U = U_R w fazie z prądem.'],

    ['z6-4', 'z6-4', 'Czym zasila się układ do wyznaczania krzywej rezonansowej?', ['Generatorem o regulowanej częstotliwości', 'Siecią 50 Hz przez autotransformator', 'Zasilaczem stałym', 'Baterią 9 V'], 'Trzeba zmieniać częstotliwość, a sieć ma stałe 50 Hz.'],
    ['z6-4', 'z6-4', 'Jak w tym układzie mierzy się prąd?', [r`Woltomierzem na rezystorze R: $I = U_R/R$`, r`Woltomierzem na cewce: $I = U_L/R$`, 'Watomierzem', r`Woltomierzem na generatorze: $I = U/R$`], 'Rezystor ma znaną wartość, więc prąd wynika z prawa Ohma.'],
    ['z6-4', 'z6-4', 'Co trzeba utrzymywać stałe podczas pomiaru?', ['Napięcie zasilania U', 'Częstotliwość', 'Prąd', r`Napięcie U_R`], 'Wtedy zmiany prądu wynikają tylko ze zmiany częstotliwości.'],
    ['z6-4', 'z6-4', r`Skąd wiadomo, że ustawiona częstotliwość to f_0?`, [r`Woltomierz V_R pokazuje maksimum`, r`Woltomierz V_R pokazuje zero`, 'Napięcie generatora spada do zera', r`V_R pokazuje 0,707 maksimum`], 'Maksimum U_R to maksimum prądu. Poziom 0,707 wyznacza granice pasma.'],
    ['z6-4', 'z6-4', r`f_0 = 500 Hz, f_1 = 400 Hz, f_2 = 600 Hz. Dobroć Q wynosi:`, ['2,5', '0,4', '5', '1,5'], r`$Q = f_0/(f_2 - f_1) = 500/200 = 2{,}5$.`],
    ['z6-4', 'z6-4', r`Dlaczego w szczycie woltomierz na R pokazuje mniej niż U?`, [r`Bo część napięcia zostaje na rezystancji cewki R_L`, 'Bo część napięcia zostaje na kondensatorze', 'Bo generator ma złą częstotliwość', 'Bo prąd jest wtedy najmniejszy'], 'W rezonansie U_L i U_C się znoszą, ale rezystancja uzwojenia cewki nadal zabiera część napięcia.'],
  ],
}
