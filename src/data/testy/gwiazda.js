// Test ABCD – układy trójfazowe gwiazda–gwiazda. Poprawna odpowiedź zawsze pierwsza (kolejność miesza AbcdTest).
const r = String.raw

export default {
  key: 'gwiazda',
  topics: [
    ['zesp', 'Liczby zespolone'],
    ['zrodla', 'Źródła i punkt neutralny'],
    ['prady', 'Impedancje i prądy fazowe'],
    ['neutr', 'Prąd neutralny i amperomierz'],
    ['wat', 'Napięcia międzyfazowe i watomierz'],
  ],
  Q: [
    ['zesp', '', r`Ile wynosi $j$ w postaci wykładniczej?`, [r`$e^{j90^\circ}$`, r`$e^{j180^\circ}$`, r`$e^{-j90^\circ}$`, r`$e^{j0^\circ}$`], r`Liczba $j$ leży na osi urojonej w górę, czyli pod kątem 90°.`],
    ['zesp', '', r`Napięcie $-j230$ V to w postaci wykładniczej:`, [r`$230\,e^{-j90^\circ}$`, r`$230\,e^{j90^\circ}$`, r`$230\,e^{j180^\circ}$`, r`$-230\,e^{-j90^\circ}$`], r`Minus przed $j$ oznacza kierunek „w dół”, czyli −90°. Moduł jest zawsze dodatni.`],
    ['zesp', '', r`Ile wynosi kąt liczby $-127$?`, ['180°', '0°', '−90°', '90°'], 'Liczba rzeczywista ujemna leży na osi poziomej po lewej stronie, czyli pod kątem 180°.'],
    ['zesp', '', r`Zamień $-110 + j110\sqrt3$ na postać wykładniczą.`, [r`$220\,e^{j120^\circ}$`, r`$220\,e^{-j60^\circ}$`, r`$220\,e^{j60^\circ}$`, r`$110\,e^{j120^\circ}$`], r`Moduł: $\sqrt{110^2 + 3\cdot110^2} = 220$. Kalkulator z arctg da −60°, ale punkt leży w II ćwiartce, więc trzeba dodać 180°.`],
    ['zesp', '', 'Jak najwygodniej dzieli się liczby zespolone?', ['W postaci wykładniczej: moduły dzielimy, kąty odejmujemy', 'W postaci wykładniczej: moduły dzielimy, kąty dodajemy', 'W postaci algebraicznej: osobno części rzeczywiste i urojone', 'W postaci wykładniczej: moduły odejmujemy, kąty dzielimy'], 'Przy dzieleniu moduły się dzieli, a kąty odejmuje. Przy mnożeniu: moduły mnożymy, kąty dodajemy.'],
    ['zesp', '', 'W jakiej postaci dodaje się liczby zespolone na kartce?', [r`W algebraicznej $x + jy$`, r`W wykładniczej $Ae^{j\varphi}$`, 'W dowolnej – wystarczy dodać moduły', 'W wykładniczej, dodając moduły i kąty'], 'Dodajemy osobno części rzeczywiste i osobno urojone. Modułów liczb o różnych kątach dodawać nie wolno.'],
    ['zesp', '', r`Ile wynosi moduł i kąt liczby $30 + j40$?`, [r`$50$ i ok. 53°`, r`$70$ i ok. 53°`, r`$50$ i ok. 37°`, r`$10$ i 45°`], r`$\sqrt{30^2+40^2} = 50$, a $\operatorname{arctg}(40/30) \approx 53^\circ$.`],

    ['zrodla', '', r`W układzie symetrycznym o kolejności zgodnej $E_A = 220$ V. Ile wynosi $E_B$?`, [r`$220\,e^{-j120^\circ}$ V`, r`$220\,e^{j120^\circ}$ V`, r`$220\,e^{-j90^\circ}$ V`, r`$-220$ V`], r`Faza B opóźnia się za fazą A o 120°: $E_B = E_A e^{-j120^\circ}$.`],
    ['zrodla', '', r`$E_C = E_A e^{-j240^\circ}$ to to samo co:`, [r`$E_A e^{j120^\circ}$`, r`$E_A e^{-j120^\circ}$`, r`$E_A e^{j240^\circ}$`, r`$-E_A$`], 'Do kąta można dodać 360°: −240° + 360° = 120°.'],
    ['zrodla', '', r`$E_A = j220$ V. Pod jakim kątem leży $E_B$?`, ['−30°', '−120°', '210°', '30°'], r`$E_A$ ma kąt 90°, więc $E_B$: 90° − 120° = −30°.`],
    ['zrodla', '', r`$E_A = 200\,e^{-j30^\circ}$ V. Kąt $E_C$ wynosi:`, ['90°', '−150°', '120°', '150°'], '−30° + 120° = 90° (albo −30° − 240° = −270°, czyli to samo).'],
    ['zrodla', '', 'Ile wynosi suma trzech napięć źródłowych w układzie symetrycznym?', ['Zero', r`$3E_A$`, r`$\sqrt3\,E_A$`, r`$E_A$`], 'Trzy jednakowe wskazy co 120° tworzą zamknięty trójkąt, więc ich suma jest zerem.'],
    ['zrodla', '', r`Kiedy napięcie między punktami neutralnymi $U_N = 0$ przy niesymetrycznym odbiorniku?`, ['Gdy jest przewód neutralny bez impedancji', 'Gdy przewód neutralny jest przerwany', 'Zawsze', 'Nigdy'], 'Idealny przewód N zwiera oba punkty neutralne, więc nie ma między nimi napięcia.'],
    ['zrodla', '', r`Kiedy $U_N = 0$ nawet bez przewodu neutralnego?`, ['Gdy odbiornik jest symetryczny', 'Gdy w każdej fazie jest inny element', 'Gdy odbiornik ma same kondensatory o różnej pojemności', 'Gdy jedna faza jest przerwana'], 'Przy jednakowych impedancjach prądy sumują się do zera, więc przewód N nie jest potrzebny.'],
    ['zrodla', '', r`Co wynika z $U_N = 0$ dla napięć na odbiorniku?`, [r`$U_A = E_A$, $U_B = E_B$, $U_C = E_C$`, r`$U_A = U_B = U_C = 0$`, r`$U_A = \sqrt3\,E_A$`, 'Napięcia na fazach odbiornika zależą od impedancji'], r`$U_A = E_A - U_N$, więc przy $U_N = 0$ każda faza odbiornika dostaje pełne napięcie swojego źródła.`],

    ['prady', '', r`Jaki kąt ma impedancja idealnej cewki?`, ['+90°', '−90°', '0°', '180°'], r`$Z_L = jX_L$, a $j$ to kąt +90°.`],
    ['prady', '', r`Impedancja kondensatora o $X_C = 22\ \Omega$ to:`, [r`$-j22\ \Omega$`, r`$j22\ \Omega$`, r`$22\ \Omega$`, r`$-22\ \Omega$`], r`$Z_C = -jX_C$, czyli kąt −90°.`],
    ['prady', '', 'W której fazie prąd WYPRZEDZA napięcie o 90°?', ['W fazie z kondensatorem', 'W fazie z cewką', 'W fazie z rezystorem', 'W żadnej'], 'W kondensatorze prąd wyprzedza napięcie, w cewce się opóźnia, a w rezystorze jest w fazie.'],
    ['prady', '', r`$U_A = 220$ V, $Z_A = j22\ \Omega$. Prąd $I_A$ wynosi:`, [r`$10\,e^{-j90^\circ}$ A`, r`$10\,e^{j90^\circ}$ A`, r`$10$ A`, r`$4840\,e^{j90^\circ}$ A`], '220/22 = 10, a kąt: 0° − 90° = −90°. Prąd cewki spóźnia się za napięciem.'],
    ['prady', '', r`$U_B = 220\,e^{-j120^\circ}$ V, $Z_B = j22\ \Omega$. Kąt prądu $I_B$ to:`, ['150°', '−30°', '−120°', '30°'], '−120° − 90° = −210°, a po dodaniu 360° wychodzi 150°.'],
    ['prady', '', r`$U_C = 220\,e^{j120^\circ}$ V, $Z_C = -j22\ \Omega$. Prąd $I_C$ wynosi:`, [r`$10\,e^{-j150^\circ}$ A`, r`$10\,e^{j30^\circ}$ A`, r`$10\,e^{-j30^\circ}$ A`, r`$10\,e^{j150^\circ}$ A`], '120° − (−90°) = 210°, czyli −150°. Odejmowanie minusa daje plus.'],
    ['prady', '', r`Odbiornik symetryczny $Z = 30 + j40\ \Omega$, $E = 400$ V. Moduł prądu fazowego:`, ['8 A', '5,7 A', '13,3 A', '10 A'], r`$|Z| = 50\ \Omega$, więc $I = 400/50 = 8$ A.`],
    ['prady', '', r`Impedancja $20 - j20\ \Omega$ ma charakter:`, ['rezystancyjno-pojemnościowy, kąt −45°', 'rezystancyjno-indukcyjny, kąt +45°', 'czysto pojemnościowy, kąt −90°', 'czysto rezystancyjny, kąt 0°'], r`Ujemna część urojona oznacza kondensator. Kąt: $\operatorname{arctg}(-20/20) = -45^\circ$.`],

    ['neutr', '', r`Jak liczy się prąd w przewodzie neutralnym?`, [r`$I_N = I_A + I_B + I_C$ (suma wskazów)`, r`$I_N = |I_A| + |I_B| + |I_C|$`, r`$I_N = I_A - I_B - I_C$`, r`$I_N = \sqrt3\,I_A$`], 'To I prawo Kirchhoffa dla punktu neutralnego. Dodajemy liczby zespolone, a nie moduły.'],
    ['neutr', '', 'Odbiornik jest symetryczny. Prąd w przewodzie neutralnym:', ['wynosi zero', 'jest równy prądowi fazowemu', 'jest 3 razy większy od fazowego', r`jest $\sqrt3$ razy większy od fazowego`], 'Trzy jednakowe prądy przesunięte co 120° sumują się do zera.'],
    ['neutr', '', r`$I_A = 10$ A, $I_B = 10\,e^{j150^\circ}$ A, $I_C = 10\,e^{-j150^\circ}$ A. Ile wynosi $|I_N|$?`, ['7,32 A', '30 A', '0 A', '27,3 A'], r`$I_B + I_C = 2\cdot10\cos150^\circ = -17{,}32$, więc $I_N = 10 - 17{,}32 = -7{,}32$ A, a moduł to 7,32 A.`],
    ['neutr', '', r`Prąd wynosi $I_C = 10\,e^{-j150^\circ}$ A. Co pokaże amperomierz w fazie C?`, ['10 A', '−10 A', '−8,66 A', r`$10\,e^{-j150^\circ}$ A`], 'Amperomierz pokazuje moduł (wartość skuteczną). Nie zna kąta i nie pokazuje minusa.'],
    ['neutr', '', r`Amperomierz jest włączony w przewód neutralny. Co trzeba policzyć?`, [r`$|I_A + I_B + I_C|$`, r`$|I_A| + |I_B| + |I_C|$`, r`$|I_A|$`, r`$|U_N|/3$`], 'Najpierw suma zespolona, a dopiero na końcu moduł.'],
    ['neutr', '', r`Prąd neutralny wyszedł $3 - j4$ A. Amperomierz pokaże:`, ['5 A', '7 A', '−1 A', '3 A'], r`$\sqrt{3^2 + 4^2} = 5$ A.`],

    ['wat', '', r`Napięcie międzyfazowe $U_{AB}$ to:`, [r`$U_A - U_B$`, r`$U_A + U_B$`, r`$U_B - U_A$`, r`$3U_A$`], 'Pierwszy indeks minus drugi.'],
    ['wat', '', 'Ile razy napięcie międzyfazowe jest większe od fazowego w układzie symetrycznym?', [r`$\sqrt3$ razy`, r`$\sqrt2$ razy`, '3 razy', 'Są równe'], r`Np. fazowe 230 V daje międzyfazowe $230\sqrt3 \approx 400$ V.`],
    ['wat', '', r`$U_A$ ma kąt 0°. Jaki kąt ma $U_{AB}$?`, ['30°', '−30°', '60°', '120°'], 'Dla kolejności AB, BC, CA dodajemy 30° do kąta pierwszej fazy.'],
    ['wat', '', r`$U_A$ ma kąt 0°. Jaki kąt ma $U_{AC}$?`, ['−30°', '30°', '−60°', '150°'], 'Indeksy „pod prąd” (BA, CB, AC): od kąta pierwszej fazy odejmujemy 30°.'],
    ['wat', '', 'Wzór na wskazanie watomierza to:', [r`$P = |U||I|\cos(\varphi_U - \varphi_I)$`, r`$P = |U||I|\sin(\varphi_U - \varphi_I)$`, r`$P = |U||I|$`, r`$P = |U||I|\cos(\varphi_U + \varphi_I)$`], 'Liczy się kąt między napięciem cewki napięciowej a prądem cewki prądowej.'],
    ['wat', '', r`Watomierz mierzy $I_A = 10$ A (kąt 0°) i $U_{AB} = 381\,e^{j30^\circ}$ V. Pokaże:`, ['3300 W', '3810 W', '1905 W', '2200 W'], r`$381\cdot10\cdot\cos30^\circ \approx 3300$ W.`],
    ['wat', '', 'W fazie A jest idealna cewka, a watomierz mierzy jej prąd i napięcie fazowe. Wskazanie:', ['0 W', 'U · I', 'wartość ujemna', 'U · I / 2'], r`Kąt wynosi 90°, a $\cos90^\circ = 0$. Cewka nie pobiera mocy czynnej, więc to poprawny wynik.`],
    ['wat', '', 'Kiedy watomierz wskaże wartość ujemną?', ['Gdy kąt między napięciem a prądem jest większy niż 90°', 'Gdy prąd opóźnia się za napięciem o 30°', 'Gdy napięcie jest międzyfazowe', 'Nigdy – oznacza to błąd rachunkowy'], 'Dla kątów powyżej 90° cosinus jest ujemny. Nie znaczy to, że w obliczeniach jest błąd.'],
    ['wat', '', 'Cewka napięciowa watomierza jest włączona między przewód A i przewód neutralny. Jakie napięcie mierzy?', [r`Fazowe $U_A$`, r`Międzyfazowe $U_{AB}$`, r`Międzyfazowe $U_{AC}$`, 'Zero'], 'Przewód–neutralny to napięcie fazowe, a przewód–przewód to międzyfazowe.'],
    ['wat', '', r`$I_A = 10\,e^{j90^\circ}$ A, $U_{AC} = 173\,e^{-j30^\circ}$ V. Watomierz pokaże około:`, ['−866 W', '866 W', '−1500 W', '0 W'], r`Kąt: −30° − 90° = −120°, a $\cos120^\circ = -0{,}5$. Stąd $173\cdot10\cdot(-0{,}5) \approx -866$ W.`],
  ],
}
