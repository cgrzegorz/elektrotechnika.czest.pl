# Metrologia – treść slajdów (spisana ze zdjęć), stan 2026-12-14

Przeczytane: wszystkie zdjęcia od 20261011_111121 do 20261213_112852.
Wszystkie zdjęcia przeczytane.
Brak wykładów z listopada (pomiary mocy!) – a pytania z zeszłego roku pytają o moc czynną/bierną 3f i moc DC.

## Zeszły rok (zeszly_Rok_chyba.png) – „Zaliczenie wykładu z Metrologii”
Grupa 1: 1. Układ jednostek SI. 2. Opisz ogólnie zasadę działania woltomierza cyfrowego. 3. Rozszerzanie zakresu woltomierzy.
4. Metoda pośrednia i bezpośrednia pomiaru prądu amperomierzem. 5. Pomiary mocy biernej w układach 3-fazowych.
6. Pomiary mocy prądu stałego – metody, układy i błędy pomiarowe.
Grupa 2: 1. Metrologia i jej rola w dzisiejszym świecie. 2. Elektroniczne woltomierze napięcia stałego – analogowe i cyfrowe.
3. Metody rozszerzania zakresu pomiarowego amperomierzy. 4. Klasyfikacja błędów pomiarowych.
5. Pomiary mocy czynnej w układach 3-fazowych. 6. Opisać metody pomiaru temperatury za pomocą przetworników metalowych.
Format: 6 pytań opisowych na grupę.

## W1 (11.10) Wstęp
- Cechy pomiaru: wiarygodność, dokładność, jednolitość w skali krajowej i międzynarodowej. Cel pomiaru: zdobycie informacji o świecie materialnym umożliwiających przekształcenie go wg programu (model–energia–informacja).
- Obserwacja – przyjmowanie przez obserwatora sygnałów ze źródła zjawiska (pole zjawiskowe → szumy → pole informacyjne). Wyniki obserwacji: subiektywne, niejednoznaczne, niekompletne, jakościowe, pośrednie. Pomiar = obserwacja + pamięć wzorca + porównanie (komparacja).
- Schemat procesu: wytworzenie wielkości → przejęcie sygnału A → porównanie A/B=C z zapamiętanym wzorcem B → zapamiętanie i nadanie → przejęcie wyniku. Pola: zjawiskowe, sygnałowe, informacyjne; energia.
- Mierzalne (istnieje wzorzec i jednostka) vs niemierzalne. Wielkość mierzalna – cecha zjawiska/ciała/substancji wyróżnialna jakościowo i wyznaczalna ilościowo.
- Rola metrologii: podstawa infrastruktury; sukces przemysłu zależny od jakości produktów; zdrowie i bezpieczeństwo (diagnostyka); ochrona środowiska; poznanie/weryfikacja praw fizyki – pomiary najwyższej dokładności.
- Zadania procesu pomiarowego: wyznaczenie wartości (handlowe, techniczne), śledzenie zmian (automatyka, sterowanie), identyfikacja wielkości i zjawisk (proces poznawczy).
## W2 (18.10) Wielkości, SI, błędy
- Definicje: wielkość, wielkość mierzona, jednostka miary, wartość wielkości mierzonej, układ wielkości. X = {X}·[X]. Wzorzec: fizyczne ujęcie wielkości / jednostka; cechy: niezmienność w czasie, łatwość odtwarzania, łatwość stosowania, niezbędna dokładność.
- Spójny układ: grupowanie w klasy, wspólny model, redukcja liczby wzorców prawami fizyki, jednostki z kilku umownych podstawowych, podstawowe wzajemnie niezależne. X = k_s·A^a·B^b…; spójny gdy k_s = 1.
- SI (1960), 7 jednostek ze slajdów (definicje starsze): metr (światło w próżni w 1/299792458 s), kilogram (wzorzec w Sèvres), sekunda (9 192 631 770 okresów Cs-133), amper (2 przewody, 1 m, 2·10⁻⁷ N/m), kelwin (1/273,16 temp. punktu potrójnego wody), kandela (540·10¹² Hz, 1/683 W/sr), mol (tyle cząstek co atomów w 0,012 kg C-12). Pomocnicze: radian, steradian. Pochodne: N=kg·m·s⁻², J, W=kg·m²·s⁻³, V=kg·m²·s⁻³·A⁻¹; poza SI: kG, cal=4,19 J, KM=75 kGm/s. Przedrostki deka…jotta / decy…jokto. Anglosaskie: lb 0,45359 kg, oz, yd 0,9144 m, in 0,0254, ft 0,3048, mila 1609,347 / morska 1852, °F=9/5·°C+32, hp=745,7 W, psi.
- Błędy: źródła (niedokładność przyrządów, zmysłów, warunki). ΔX = X − X_r (bezwzględny, w jednostkach; przykład 200 V±1 V vs 5 V±1 V). δ = ΔX/X_np ≈ ε/X, niemianowany, w %. Błąd graniczny; X_r = X ± ε_xg, przedział niepewności, niepewność = połowa przedziału; poziom ufności (np. 70%, 95%). Zapis 200±1 V lub 200 V±0,5%. Zaokrąglanie niepewności do 2 cyfr: g = 9,82±0,02 m/s².
- Klasyfikacja: systematyczne (stałe przy powtarzaniu; przesunięcie skali, błąd wzorca, wpływ temperatury, pominięcie rezystancji przewodów / wewn. źródła; usuwane poprawką), przypadkowe (wiele czynników, zmienne z pomiaru na pomiar; statystyka), grube (pomyłki: zła skala, mnożnik, jednostki, przecinek, zwarcie/rozwarcie; źródło – nieuwaga).
- Przypadkowe: histogram n_i/(nΔX), rozkład graniczny, Gauss p(x)=1/(σ√2π)·e^{−(x−x̄)²/2σ²}, 2 parametry x̄ i σ; ±σ → 68,2%; estymator – średnia arytmetyczna, → x̄ gdy n→∞.
## W3 (25.10) Prąd, napięcie
- Magnetoelektryczny: cewka ruchoma w polu magnesu trwałego, prąd stały (cewka, magnes, oś, wskazówka, łożyska, sprężynki; wersja z magnesem wewnętrznym: magnes, cewka, nabiegunniki, pierścień).
- Stała amperomierza C_I = I_n/α_max [A/dz], I_x = α_x·C_I; δI = ±kl·I_n/I_x; ΔI = ±kl/100·I_n. Cyfrowy: δI = kl% + ΔI_d/I_x·100% (ΔI_d – dyskretyzacja); więcej cyfr = dokładniej.
- Amperomierz elektroniczny DC: bocznik → wzmacniacz → miernik ME.
- Rozszerzanie zakresu: bocznik równolegle; I_we = I_A(R_A+R_b)/R_b; R_b = R_A/(n−1), n = I_we/I_A; C_r = n·C_A = I_we/α_max; δR_k = ΣKl_i R_i/ΣR_i; δI_we = δR_k + δI_A. Wielozakresowy – bocznik Ayrtona.
- Metoda pośrednia: woltomierz mierzy ΔU_w na rezystorze wzorcowym R_w, I = ΔU_w/R_w; δI = δR_w + δU.
- Prąd przemienny: wartość chwilowa, średnia (2/π·I_m≈0,637), skuteczna (I_m/√2≈0,71), k_k = I/I_śr, k_od = I₁/I, THD = √(I₂²+…)/I₁. Skuteczne zwykle bezpośrednio miernikami.
- Amperomierze elektroniczne AC: przetwornik prąd→napięcie ze wzmacniaczem op. (W₂ zmienia impedancję wejściową), U_x = R_b·I_x, bocznik nastawny wielozakresowy (stały spadek napięcia).
- Przekładnik prądowy (P1P2/S1S2, dawniej K L/k l): zadania – transformacja dużych prądów/napięć, izolacja od WN, odległe umieszczenie mierników. Pracuje ~zwarcie, z₁I₁ ≈ z₂I₂, I₁ = (z₂/z₁)I₂, k_In = I_1n/I_2n, błąd prądowy ΔI = k_In·I₂ − I₁, δI = …/I₁·100%, oraz błąd kątowy.
- Napięcie: 1 V = 1 W/1 A. Wzorce: ogniwo Westona (mod. Clarka), układy z diodami Zenera, złącze Josephsona. Źródło Zenera (S = ΔU_wy/ΔU_we · U_we/U_wy = 0,005÷0,0005), ze wzm. op.: U_wy = (R₂+R₃)/R₂·U_z, S≈10⁻⁵. Kalibratory (0÷1000 V w 4 podzakresach, błąd ±0,008%; struktura BN→C/A→komparator→Reg→W, błąd ±0,02%+0,005% w 12 mies.). Josephson: 2 nadprzewodniki + dielektryk 1÷2 nm, ciekły hel, prąd tunelowy, w polu 1 mT prąd przemienny o f zależnej od U; schodkowa charakterystyka I-U.
- Woltomierze elektroniczne DC: 1 µV–kilka kV, też wskaźniki zera; dzielnik + wzmacniacz DC + miernik ME. Z przetwarzaniem (modulator/demodulator, generator fali prostokątnej, prostownik fazoczuły, integrator) – mały dryft, podzakres 0÷1 µV. Elektrometryczne 10¹²÷10¹⁵ Ω (wzm. op.).
- Cyfrowe: zalety – wysoka dokładność, brak paralaksy, automatyczny zakres i polaryzacja, drukarka/komputer, telemetria; schemat: układ wejściowy → przetwornik A/C → dekoder → wskaźnik + układ sterujący (zerowanie, przełączanie zakresów).
- Rozszerzanie woltomierza: R_d szeregowo, R_d = R_V(m−1); C_Vp = C_Vn·m; dla m≥100 R_d ≈ R_V·m.
- AC elektroniczne z przetwornikami prostownikowymi wartości średniej/skutecznej (mała f) / szczytowej (szerokopasmowe); wzorcowane w wartościach skutecznych sinusa → błąd dla odkształconych. Struktury a) bez wzmacniacza, b) prostownik + wzm DC, c) dzielnik + wzm AC + prostownik.
- Elektromagnetyczne: uzwojenie, rdzeń ruchomy i nieruchomy, tłumik powietrzny, korektor zera; AC i DC; rezystor manganin/konstantan szeregowo; pobór kilka W; 6–600 V, wyżej przez przekładniki napięciowe.
## W4 (6.12) Liczniki energii
- E = U·I·t = P·t [kWh]; E = ∫p dt; licznik mierzy moc i całkuje w czasie; liczniki czynnej, biernej, pozornej; przetworniki elektrodynamiczne, indukcyjne, elektroniczne (hallotronowe, magnetorezystancyjne).
- Indukcyjny: M_n = k·U·I·cosφ = k·P (strumienie przesunięte o ~90°); moment hamujący (magnes trwały, tarcza), moment tarcia → moment kompensujący. Stała C_n = obroty na 1 kWh; E = n/C_n; C_n = 3,6·10⁶·n/(P·t); C_p = 3600·10³·n/(P·t_p). Obwód napięciowy ≤3 W/12 VA (kl. 0,5 i 1), 2 W/10 VA (kl. 2).
- 3f: 3 organy napędowe (4-przew.), 2 organy (3-przew. niesym., jak 2 watomierze); pośredni przez przekładniki w WN. Taryfy, liczniki dwu/trójtaryfowe (6–22 dzień), energii biernej (napięcie przesunięte o 90°: UI cos(90°−φ) = UI sinφ = Q), maksymalne (średnia moc max w 15 min).
- Elektroniczne: mnożenie u·i + całkowanie; przetwornik mocy = mnożnik szerokości impulsów (multiwibrator RC, ~5 kHz) + modulator amplitudy; T_a = T/2 + k₁u, T_b = T/2 − k₁u, (T_a−T_b)/(T_a+T_b)=k₃u; U_p ~ moc; blok: 1 PWM, 2 modulator, 3 filtr DP, 4 przetwornik U/f, 5 licznik impulsów. Badanie: oględziny (obudowa, połączenia, plomby), wstępne (prąd rozruchu ≤0,5% I_n przy cosφ=1, ≥2 impulsy; bieg jałowy ≥60000/k min, 110% U_n, obwody prądowe otwarte, ≤1 impuls), ostateczne (przekładnia/stała – błąd ≤1,5% przy 10 A; dokładność przy 20% I_N, 100% I_N, I_max – kl. 1: ±1%; t_n = 3600·10³·N/(C·P)). 3f elektroniczny = 3 ustroje. Funkcje: 4 strefy czasowe, moc max 15/30/60 min, profil mocy, zamykanie okresu, zegar RTC, rejestracja zdarzeń (pokrywa, pole magnetyczne, zanik napięcia).
## W5 (13.12) Mostki (część)
- Wheatstone (R_x ≥ 1 Ω): równowaga R_x·R₄ = R_p·R₃, R_x = R_p·R₃/R₄; wzory na I_g (źródło napięciowe/prądowe); mostki zrównoważone vs niezrównoważone (tensometria, temperatura).
- Thomson (podwójny, 6-ramienny, R_x < 1 Ω, eliminuje rezystancje przewodów ~dziesiątki mΩ i styków ~mΩ; zaciski prądowe i napięciowe; R₃′=R₃, R₄′=R₄ sprzężone): R_x = R_p·R₃/R₄.
- Techniczne (~1%, 0,1 Ω–100 kΩ, bateria 4,5 V, zastępowane przez multimetry) vs laboratoryjne (<0,1%, 20°C, wilgotność ≤80%, rezystory 0,05–0,01%, manganin, nikrotal, izabelin). Kirchhoff (drut ślizgowy 0,5–1 m, R_x = R_p·l₃/l₄, ~2%), Mance (rez. wewn. ogniwa R_w = R₃/R₄·R_p), Kelvin (rez. wewn. galwanometru R_g = R₃/R₄·R_p), procentowe, tensometryczne, termometry mostkowe.
- AC: wskaźnik – galwanometr wibracyjny / słuchawka / elektroniczne wskaźniki zera. Maxwell (L bez rdzenia): L_x = R₃/R₄·L_w, R_x = R₃/R₄·R_w, L_x/R_x = L_w/R_w. Maxwell-Wien: L_x = R_w·R₃·C₄, R_x = R₃/R₄·R_w (do ~10 H, 0,1–0,2%). Wien (C i tgδ): C_x = R₄/R₃·C_w, R_x = R₃/R₄·(R_wc+R₂). Inne: Schering, rezonansowe, transformatorowe, mostki RLC cyfrowe.
- Źródła błędów mostków DC: niedokładność rezystorów, niedostateczna czułość, rezystancja przewodów i styków przełączników, czynniki zewnętrzne zmieniające rezystory, siły termoelektryczne, upływność izolacji. AC (dokładność zwykle mniejsza): niedokładność elementów i ich zależność od f, czułość, sprzężenia rezystancyjne (upływność), indukcyjne (pola EM), pojemnościowe (pojemności pasożytnicze).
## W5 cd. (13.12) Pomiary przepływu
- Przepływ – przemieszczanie płynów (cieczy, gazów, par) w rurociągach, kanałach, dyszach. Re = W·L/υ. Laminarny (uwarstwiony) Re ≤ 2320, w_śr = 0,5 w_max; burzliwy (turbulentny) Re > 3000, w_śr ≈ 0,8–0,85 w_max; profil prędkości.
- Tabela: zwężkowe (gazy, ciecze; kl. 1–2,5; ~35%), turbinkowe (0,1–5; ~25%), pływakowe (1–2,5; ~15%), indukcyjne (ciecze; 0,5–1,5; ~15%), ultradźwiękowe (1–2,5; ~2%), wirowe (0,5–2,5; ~3%), LDA, kalorymetryczne, termoanemometry konwekcyjne i falowe (~10% razem).
- Manometryczne: zwężkowe (kryza / dysza Venturiego + manometr różnicowy, przewody impulsowe), z krzywizną („kolano”, siła odśrodkowa), spiętrzające (rurka Pitota-Prandtla: statyczna + dynamiczna). Grawimetryczne (napór równoważony ciężarem: rotametry, anemometry klapowe). Dynamometryczne (napór równoważony sprężyną). Turbinowe (prędkość obrotowa ~ strumień objętości; skrzydełkowe – wodomierze, dystrybutory paliwa).
- Termoanemometryczne: zmiana rezystancji sensora chłodzonego strumieniem; kalorymetryczne (różnica temperatur przed/za grzejnikiem), termoanemometryczne (rezystancja włókna), falowe (znacznikowe). Niezrównoważony mostek Wheatstone'a: CCA – stałoprądowy (I=const, R=f(w) maleje), CTA – stałotemperaturowy (R_d=const, mierzy się prąd I=f(w), rośnie); charakterystyki nieliniowe. Sensor: włókno metalowe 1–100 µm, długość 0,2–20 mm, na 2 wspornikach. Falowy: impulsowe grzanie, czas przelotu znaczników termicznych Δt na odcinku Δl, W_G = Δl/Δt.
