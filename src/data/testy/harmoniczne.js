// Test ABCD – wyższe harmoniczne. Poprawna odpowiedź zawsze pierwsza (kolejność miesza AbcdTest).
const r = String.raw

export default {
  key: 'harmoniczne',
  topics: [
    ['idea', 'Superpozycja i rozkład napięcia'],
    ['dc', 'Składowa stała'],
    ['x', 'Reaktancje harmonicznych'],
    ['rez', 'Rezonanse'],
    ['wynik', 'Przebieg i(t) i przyrządy'],
  ],
  Q: [
    ['idea', '', 'Na czym polega metoda superpozycji?', ['Liczę obwód osobno dla każdej składowej, a na końcu składam wyniki', 'Dodaję amplitudy wszystkich składowych i liczę obwód raz', 'Liczę tylko największą składową, resztę pomijam', 'Liczę obwód tylko dla składowej stałej'], 'Każdy kawałek napięcia traktujemy jak osobne źródło. Działa to w obwodach liniowych.'],
    ['idea', '', r`Z czego składa się $u(t) = 120 + 50\sqrt2\sin(\omega t + 45^\circ) + 300\sin3\omega t$?`, ['Składowa stała, 1. i 3. harmoniczna', 'Składowa stała, 1. i 2. harmoniczna', 'Trzy harmoniczne: 1., 2. i 3.', 'Tylko 1. i 3. harmoniczna'], r`120 to składowa stała, $\omega$ to 1. harmoniczna, a $3\omega$ to 3.`],
    ['idea', '', r`Wartość skuteczna składowej $300\sin3\omega t$ V wynosi:`, ['212 V', '300 V', '100 V', '424 V'], r`300 to amplituda, więc $300/\sqrt2 \approx 212$ V. Numer harmonicznej nic tu nie zmienia.`],
    ['idea', '', r`Wartość skuteczna składowej $50\sqrt2\sin(\omega t + 45^\circ)$ V wynosi:`, ['50 V', '70,7 V', '35,4 V', '25 V'], r`Amplituda to $50\sqrt2$, a po podzieleniu przez $\sqrt2$ zostaje 50 V.`],
    ['idea', '', r`Wskaz składowej $50\sqrt2\sin(\omega t + 45^\circ)$ to:`, [r`$50\,e^{j45^\circ}$`, r`$50\sqrt2\,e^{j45^\circ}$`, r`$50\,e^{-j45^\circ}$`, r`$50$`], 'Moduł wskazu to wartość skuteczna, a kąt to faza początkowa.'],
    ['idea', '', r`Jak zamienić $120\cos\omega t$ na sinus?`, [r`$120\sin(\omega t + 90^\circ)$`, r`$120\sin(\omega t - 90^\circ)$`, r`$-120\sin\omega t$`, r`$120\sin(\omega t + 180^\circ)$`], 'Cosinus wyprzedza sinus o 90°.'],

    ['dc', '', 'Czym jest cewka dla prądu stałego?', ['Zwarciem (przewodem)', 'Przerwą', r`Reaktancją $\omega L$`, r`Rezystorem o wartości $X_L$`], r`Dla składowej stałej $\omega = 0$, więc $X_L = 0$.`],
    ['dc', '', 'Czym jest kondensator dla prądu stałego?', ['Przerwą', 'Zwarciem', r`Rezystorem o wartości $X_C$`, 'Źródłem napięcia'], 'Naładowany kondensator nie przewodzi prądu stałego.'],
    ['dc', '', r`Rezystor i kondensator szeregowo, $u(t)$ ma składową stałą 50 V. Składowa stała prądu:`, ['0 A', '50/R', r`$50/\sqrt{R^2+X_C^2}$`, r`$50/X_C$`], 'Kondensator to przerwa, więc prąd stały nie popłynie. Całe 50 V zostaje na kondensatorze.'],
    ['dc', '', r`Szeregowo $R = 10\ \Omega$ i $X_L = 10\ \Omega$, składowa stała napięcia 100 V. Prąd $I^{(0)}$:`, ['10 A', '5 A', '7,07 A', '0 A'], 'Cewka jest zwarciem, więc zostaje tylko R: 100/10 = 10 A.'],
    ['dc', '', r`Zadanie z tablicy: $E^{(0)} = 200$ V, $R = 20\ \Omega$, dalej równolegle gałąź $L_1$–C i cewka $L_2$. Prąd stały:`, [r`10 A, płynie przez $L_2$`, '0 A, bo jest kondensator', r`10 A, płynie przez gałąź $L_1$–C`, '5 A, dzieli się po równo'], r`Gałąź z kondensatorem to przerwa, ale $L_2$ jest zwarciem, więc $I^{(0)} = 200/20 = 10$ A.`],

    ['x', '', r`Reaktancja cewki dla $k$-tej harmonicznej wynosi:`, [r`$kX_L$`, r`$X_L/k$`, r`$k^2X_L$`, r`$X_L$`], r`$X_L = \omega L$, a pulsacja jest $k$ razy większa.`],
    ['x', '', r`Reaktancja kondensatora dla $k$-tej harmonicznej wynosi:`, [r`$X_C/k$`, r`$kX_C$`, r`$X_C/k^2$`, r`$X_C$`], r`$X_C = 1/(\omega C)$, pulsacja jest w mianowniku, więc reaktancja maleje.`],
    ['x', '', r`$X_C = 120\ \Omega$ dla 1. harmonicznej. Ile wynosi dla 3.?`, [r`$40\ \Omega$`, r`$360\ \Omega$`, r`$120\ \Omega$`, r`$13{,}3\ \Omega$`], '120/3 = 40 Ω.'],
    ['x', '', r`$X_L = 5\ \Omega$ dla 1. harmonicznej. Ile wynosi dla 3.?`, [r`$15\ \Omega$`, r`$1{,}67\ \Omega$`, r`$5\ \Omega$`, r`$45\ \Omega$`], '3 · 5 = 15 Ω.'],
    ['x', '', 'Jak zmienia się rezystancja R dla wyższych harmonicznych (w zadaniach)?', ['Nie zmienia się', r`Rośnie $k$ razy`, r`Maleje $k$ razy`, 'Spada do zera'], 'Idealny rezystor nie zależy od częstotliwości.'],
    ['x', '', r`Szeregowo $R = 30\ \Omega$ i dla 3. harmonicznej $+j15$ oraz $-j45\ \Omega$. Impedancja:`, [r`$30 - j30\ \Omega$, moduł 42,4 Ω`, r`$30 + j60\ \Omega$, moduł 67 Ω`, r`$90\ \Omega$`, r`$30 + j30\ \Omega$, moduł 42,4 Ω`], r`$j15 - j45 = -j30$, a $\sqrt{30^2+30^2} \approx 42{,}4\ \Omega$.`],

    ['rez', '', 'Kiedy w gałęzi L–C połączonej szeregowo jest rezonans dla danej harmonicznej?', [r`Gdy $kX_L = X_C/k$`, r`Gdy $X_L = 0$`, r`Gdy $kX_L = kX_C$ dla każdego $k$`, r`Gdy $R = X_L$`], 'Reaktancje policzone dla tej harmonicznej muszą być równe.'],
    ['rez', '', 'Szeregowa gałąź L–C w rezonansie zachowuje się jak:', ['zwarcie', 'przerwa', 'rezystor 2R', 'źródło napięcia'], r`$jX - jX = 0$, czyli impedancja gałęzi jest zerowa (rezonans napięć).`],
    ['rez', '', 'Cewka i kondensator połączone RÓWNOLEGLE w rezonansie to dla tej harmonicznej:', ['przerwa – prąd z zasilania nie płynie', 'zwarcie – prąd jest największy', 'rezystor', 'nic się nie zmienia'], 'To rezonans prądów: impedancja układu dąży do nieskończoności.'],
    ['rez', '', r`$X_{L1} = 10\ \Omega$, $X_C = 40\ \Omega$ szeregowo. Dla której harmonicznej jest rezonans?`, ['2.', '4.', '1.', '3.'], r`Dla $k=2$: $2\cdot10 = 20$ i $40/2 = 20$. Ogólnie $k = \sqrt{X_C/X_L}$.`],
    ['rez', '', r`$X_L = 4\ \Omega$, $X_C = 100\ \Omega$. Rezonans będzie dla harmonicznej:`, ['5.', '25.', '4.', '10.'], r`$k = \sqrt{100/4} = 5$.`],
    ['rez', '', r`Równolegle $X_L = 120\ \Omega$ i $X_C = 120\ \Omega$ dla 1. harmonicznej, zasilane przez szeregowe R i $L_1$. Prąd 1. harmonicznej z zasilania:`, ['0 A', r`$U/R$`, r`$U/120$`, r`$U/240$`], 'Równe reaktancje połączone równolegle to rezonans prądów, czyli przerwa.'],
    ['rez', '', r`Gałąź L–C jest w rezonansie i równolegle do niej stoi $R_2$. Prąd tej harmonicznej w $R_2$:`, ['0 A, bo gałąź L–C go zwiera', 'jest największy', 'połowa prądu całkowitego', r`$U/R_2$`], 'Na zwarciu nie ma napięcia, więc przez rezystor równoległy prąd nie płynie.'],

    ['wynik', '', r`Jak składa się prąd $i(t)$ z poszczególnych składowych?`, ['Dodaje się przebiegi czasowe', 'Dodaje się wskazy (liczby zespolone)', 'Dodaje się wartości skuteczne', 'Bierze się największą składową'], 'Składowe mają różne częstotliwości, więc ich wskazy obracają się z różną prędkością i nie wolno ich dodawać.'],
    ['wynik', '', r`Prąd 3. harmonicznej ma wskaz $5\,e^{j45^\circ}$ A. W $i(t)$ zapisujemy go jako:`, [r`$5\sqrt2\sin(3\omega t + 45^\circ)$`, r`$5\sin(3\omega t + 45^\circ)$`, r`$5\sqrt2\sin(\omega t + 45^\circ)$`, r`$15\sin(3\omega t + 45^\circ)$`], r`Wracamy do amplitudy (razy $\sqrt2$) i piszemy właściwą pulsację $3\omega$.`],
    ['wynik', '', 'Wskazanie amperomierza (wartość skuteczna) przy prądzie odkształconym to:', [r`$\sqrt{I_0^2 + I_1^2 + I_2^2 + \dots}$`, r`$I_0 + I_1 + I_2 + \dots$`, r`$\sqrt{I_0 + I_1 + I_2 + \dots}$`, r`$I_0$`], 'Pierwiastek z sumy kwadratów wartości skutecznych, razem ze składową stałą.'],
    ['wynik', '', r`$I^{(0)} = 4$ A, $I^{(1)} = 0$, $I^{(3)} = 5$ A. Amperomierz pokaże:`, ['6,40 A', '9 A', '4,50 A', '5 A'], r`$\sqrt{4^2 + 5^2} = \sqrt{41} \approx 6{,}40$ A.`],
    ['wynik', '', r`$I^{(0)} = 10$ A, $I^{(1)} = 0{,}894$ A, $I^{(2)} = 3$ A. Amperomierz pokaże:`, ['10,48 A', '13,89 A', '10 A', '3,13 A'], r`$\sqrt{100 + 0{,}8 + 9} \approx 10{,}48$ A.`],
    ['wynik', '', 'Woltomierz mierzy wartość skuteczną. Składowe napięcia: 30 V stałe i 40 V skuteczne 1. harmonicznej. Pokaże:', ['50 V', '70 V', '40 V', '64 V'], r`$\sqrt{30^2 + 40^2} = 50$ V. Podane 40 V to już wartość skuteczna, więc nie dzielimy jej przez $\sqrt2$.`],
  ],
}
