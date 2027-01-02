// Test ABCD – odbiornik w trójkąt. Poprawna odpowiedź zawsze pierwsza (kolejność miesza AbcdTest).
const r = String.raw

export default {
  key: 'trojkat',
  topics: [
    ['nap', 'Schemat i napięcia'],
    ['faz', 'Prądy fazowe'],
    ['przew', 'Prądy przewodowe (Kirchhoff)'],
    ['przyrz', 'Amperomierz i watomierz'],
    ['sym', 'Trójkąt symetryczny i wykres'],
  ],
  Q: [
    ['nap', '', 'Jakie napięcie ma każda gałąź odbiornika połączonego w trójkąt?', ['Międzyfazowe', 'Fazowe źródła', r`Fazowe podzielone przez $\sqrt3$`, 'Połowę międzyfazowego'], 'Gałąź trójkąta jest włączona między dwa przewody, więc dostaje pełne napięcie międzyfazowe.'],
    ['nap', '', r`$U_{AB} = j200$ V. Ile wynosi $U_{BC}$ (kolejność zgodna)?`, [r`$200\,e^{-j30^\circ}$ V`, r`$200\,e^{j210^\circ}$ V`, r`$200\,e^{-j120^\circ}$ V`, r`$200\,e^{j30^\circ}$ V`], '90° − 120° = −30°.'],
    ['nap', '', r`$U_{AB} = j200$ V. Ile wynosi kąt $U_{CA}$?`, ['−150° (czyli 210°)', '−30°', '120°', '−90°'], '90° + 120° = 210°, a 210° − 360° = −150°.'],
    ['nap', '', r`Ile wynosi suma $U_{AB} + U_{BC} + U_{CA}$?`, ['Zawsze zero', r`$3U_{AB}$`, 'Zero tylko przy odbiorniku symetrycznym', r`$\sqrt3\,U_{AB}$`], r`To II prawo Kirchhoffa: $(U_A-U_B)+(U_B-U_C)+(U_C-U_A) = 0$.`],
    ['nap', '', r`W zadaniu podano $U_{BC}$. Jak policzyć $U_{AB}$?`, [r`$U_{AB} = U_{BC}\,e^{j120^\circ}$`, r`$U_{AB} = U_{BC}\,e^{-j120^\circ}$`, r`$U_{AB} = -U_{BC}$`, r`$U_{AB} = \sqrt3\,U_{BC}$`], r`$U_{BC}$ spóźnia się za $U_{AB}$ o 120°, więc żeby wrócić, dodajemy 120°.`],
    ['nap', '', 'Ile przewodów ma typowy odbiornik w trójkąt?', ['Trzy – nie ma przewodu neutralnego', 'Cztery – z neutralnym', 'Dwa', 'Sześć'], 'Trójkąt nie ma punktu wspólnego, do którego można by podłączyć przewód neutralny.'],

    ['faz', '', r`Jak liczy się prąd w gałęzi AB trójkąta?`, [r`$I_{AB} = \dfrac{U_{AB}}{Z_{AB}}$`, r`$I_{AB} = \dfrac{U_A}{Z_{AB}}$`, r`$I_{AB} = I_A - I_B$`, r`$I_{AB} = \dfrac{U_{AB}}{\sqrt3\,Z_{AB}}$`], 'Zwykłe prawo Ohma: napięcie tej gałęzi przez jej impedancję.'],
    ['faz', '', r`$U_{AB} = j200$ V, $R = 20\ \Omega$. Prąd $I_{AB}$:`, [r`$10\,e^{j90^\circ}$ A`, r`$10$ A`, r`$10\,e^{-j90^\circ}$ A`, r`$4000\,e^{j90^\circ}$ A`], 'Rezystor nie zmienia kąta: 200/20 = 10 A pod kątem 90°.'],
    ['faz', '', r`$U_{BC} = 200\,e^{-j30^\circ}$ V, $X_C = 20\ \Omega$. Prąd $I_{BC}$:`, [r`$10\,e^{j60^\circ}$ A`, r`$10\,e^{-j120^\circ}$ A`, r`$10\,e^{-j30^\circ}$ A`, r`$10\,e^{j30^\circ}$ A`], 'Kąt impedancji kondensatora to −90°, więc −30° − (−90°) = 60°.'],
    ['faz', '', r`$U_{CA} = 200\,e^{j210^\circ}$ V, $X_L = 20\ \Omega$. Prąd $I_{CA}$:`, [r`$10\,e^{j120^\circ}$ A`, r`$10\,e^{j300^\circ}$ A`, r`$10\,e^{j210^\circ}$ A`, r`$10\,e^{-j120^\circ}$ A`], 'Kąt cewki to +90°, więc 210° − 90° = 120°.'],
    ['faz', '', 'W obliczeniach wyszedł kąt −210°. Jaki to zwykły kąt?', ['150°', '−150°', '210°', '30°'], 'Dodajemy 360°: −210° + 360° = 150°.'],
    ['faz', '', 'W obliczeniach wyszedł kąt 240°. Jaki to kąt z zakresu od −180° do 180°?', ['−120°', '120°', '−60°', '60°'], 'Odejmujemy 360°: 240° − 360° = −120°.'],

    ['przew', '', r`Wzór na prąd przewodowy $I_A$ w trójkącie to:`, [r`$I_A = I_{AB} - I_{CA}$`, r`$I_A = I_{AB} + I_{CA}$`, r`$I_A = I_{AB} - I_{BC}$`, r`$I_A = I_{CA} - I_{AB}$`], r`Z węzła A wypływa $I_{AB}$, a wpływa do niego $I_{CA}$.`],
    ['przew', '', r`Wzór na $I_B$ to:`, [r`$I_B = I_{BC} - I_{AB}$`, r`$I_B = I_{AB} - I_{BC}$`, r`$I_B = I_{BC} + I_{AB}$`, r`$I_B = I_{CA} - I_{BC}$`], r`Pierwszy jest prąd, który z węzła B wychodzi ($I_{BC}$), odejmujemy ten, który wchodzi ($I_{AB}$).`],
    ['przew', '', r`Wzór na $I_C$ to:`, [r`$I_C = I_{CA} - I_{BC}$`, r`$I_C = I_{BC} - I_{CA}$`, r`$I_C = I_{CA} - I_{AB}$`, r`$I_C = I_{CA} + I_{BC}$`], r`Z węzła C wypływa $I_{CA}$, a wpływa $I_{BC}$.`],
    ['przew', '', 'Jak sprawdzić, czy prądy przewodowe są dobrze policzone?', [r`$I_A + I_B + I_C = 0$`, r`$|I_A| = |I_B| = |I_C|$`, r`$I_A + I_B + I_C = I_N$ i jest różne od zera`, r`$I_{AB} + I_{BC} + I_{CA} = 0$`], 'Nie ma przewodu neutralnego, więc suma prądów przewodowych zawsze jest zerem, także przy obciążeniu niesymetrycznym.'],
    ['przew', '', r`$I_{AB} = j10$ A, $I_{CA} = -5 + j8{,}66$ A. Ile wynosi $I_A$?`, [r`$5 + j1{,}34$ A`, r`$-5 + j18{,}66$ A`, r`$-5 - j1{,}34$ A`, r`$5 - j1{,}34$ A`], r`$j10 - (-5 + j8{,}66) = 5 + j1{,}34$ A. Uwaga na minus przed nawiasem.`],
    ['przew', '', 'W jakiej postaci odejmuje się prądy fazowe?', [r`Algebraicznej $x + jy$`, r`Wykładniczej – odejmuje się moduły`, r`Wykładniczej – odejmuje się kąty`, 'Wystarczą same moduły'], 'Dodawanie i odejmowanie robimy na częściach rzeczywistych i urojonych.'],

    ['przyrz', '', 'Amperomierz stoi w przewodzie A. Co mierzy?', [r`Moduł prądu przewodowego $|I_A|$`, r`Moduł prądu fazowego $|I_{AB}|$`, r`Sumę $|I_{AB}| + |I_{CA}|$`, 'Prąd neutralny'], 'W przewodzie płynie prąd przewodowy, a w gałęzi trójkąta fazowy.'],
    ['przyrz', '', r`$I_A = 5 + j1{,}34$ A. Amperomierz w przewodzie A pokaże:`, ['5,18 A', '6,34 A', '3,66 A', '5,00 A'], r`$\sqrt{5^2 + 1{,}34^2} \approx 5{,}18$ A.`],
    ['przyrz', '', r`Amperomierz stoi w gałęzi BC. Co mierzy?`, [r`$|I_{BC}|$`, r`$|I_B|$`, r`$|I_B - I_C|$`, r`$|I_C|$`], 'W gałęzi płynie prąd fazowy tej gałęzi.'],
    ['przyrz', '', r`Watomierz: prąd $I_B = 5{,}18\,e^{-j15^\circ}$ A, napięcie $U_{BC} = 200\,e^{-j30^\circ}$ V. Wskazanie:`, ['ok. 1000 W', 'ok. 1036 W', 'ok. 733 W', 'ok. 268 W'], r`Kąt: −30° − (−15°) = −15°. $200\cdot5{,}18\cdot\cos15^\circ \approx 1000$ W.`],
    ['przyrz', '', r`Watomierz mierzy napięcie $U_{AC}$, a znasz $U_{CA}$. Co robisz?`, [r`$U_{AC} = -U_{CA}$, czyli zmieniam kąt o 180°`, r`$U_{AC} = U_{CA}$, nic nie zmieniam`, r`Zmieniam kąt o 120°`, r`Dzielę przez $\sqrt3$`], 'Zamiana kolejności indeksów to zmiana znaku, czyli obrót o 180°. Moduł zostaje ten sam.'],
    ['przyrz', '', 'Który zacisk cewki napięciowej watomierza podaje pierwszy indeks napięcia?', ['Zacisk z gwiazdką', 'Zacisk bez gwiazdki', 'Zawsze zacisk przewodu A', 'Nie ma to znaczenia'], 'Napięcie czytamy od gwiazdki do drugiego zacisku. Odwrotnie wyjdzie zły znak mocy.'],

    ['sym', '', 'W symetrycznym trójkącie prąd przewodowy jest:', [r`$\sqrt3$ razy większy od fazowego`, 'równy fazowemu', r`$\sqrt3$ razy mniejszy od fazowego`, '3 razy większy od fazowego'], r`$I_p = \sqrt3\,I_f$. W gwieździe odwrotnie: to napięcia różnią się $\sqrt3$ razy, a prądy są równe.`],
    ['sym', '', r`W symetrycznym trójkącie (kolejność zgodna) prąd $I_A$ względem $I_{AB}$:`, ['opóźnia się o 30°', 'wyprzedza o 30°', 'jest w fazie', 'opóźnia się o 120°'], r`$I_A = \sqrt3\,I_{AB}\,e^{-j30^\circ}$.`],
    ['sym', '', r`Symetryczny trójkąt: $U = 400$ V, $R = 40\ \Omega$ w każdej gałęzi. Prąd przewodowy:`, ['17,3 A', '10 A', '5,8 A', '30 A'], r`Fazowy: 400/40 = 10 A, przewodowy: $10\sqrt3 \approx 17{,}3$ A.`],
    ['sym', '', r`Od czego zaczyna się wykres wskazowy dla trójkąta?`, [r`Od napięć $U_{AB}$, $U_{BC}$, $U_{CA}$`, r`Od prądów przewodowych $I_A$, $I_B$, $I_C$`, 'Od prądu neutralnego', 'Od wskazania watomierza'], 'Najpierw napięcia, potem prądy fazowe, a z ich różnic prądy przewodowe.'],
    ['sym', '', r`Jak narysować $I_A = I_{AB} - I_{CA}$ na wykresie?`, [r`Strzałka od końca $I_{CA}$ do końca $I_{AB}$`, r`Strzałka od końca $I_{AB}$ do końca $I_{CA}$`, r`Strzałka w połowie między $I_{AB}$ a $I_{CA}$`, r`Dokładam $I_{CA}$ na koniec $I_{AB}$`], 'Różnica wskazów idzie od końca tego, który odejmujemy, do końca tego, od którego odejmujemy.'],
  ],
}
