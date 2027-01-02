// Rejestr przedmiotów i działów. Nowy dział = nowy wpis tutaj + komponent w src/sections/.
// Adresy: #/<przedmiot>/<dział>/<strona>/<id-zadania>
export const SUBJECTS = [
  {
    id: 'elektrotechnika',
    name: 'Elektrotechnika',
    short: 'Elektrotechnika',
    icon: '⚡',
    desc: 'Obwody prądu przemiennego, liczby zespolone, układy trójfazowe.',
    sections: [
      {
        id: 'gwiazda',
        name: 'Układy trójfazowe gwiazda–gwiazda',
        desc: 'Generator i odbiornik w gwiazdę, U_N = 0. Prądy, I_N, amperomierz, watomierz i wykres wskazowy.',
        ready: true,
      },
      {
        id: 'trojkat',
        name: 'Układy trójfazowe – odbiornik w trójkąt',
        desc: 'Dane napięcie międzyfazowe, prądy fazowe i przewodowe (Kirchhoff), amperomierz, watomierz i rysowanie wykresu wskazowego. Zadanie wzorcowe z kolokwium.',
        ready: true,
      },
      {
        id: 'harmoniczne',
        name: 'Wyższe harmoniczne – metoda superpozycji',
        desc: 'Napięcie odkształcone: składowa stała + harmoniczne. Każdą składową liczysz osobno, rezonanse, i(t), amperomierz i woltomierz. Zadania z tablicy.',
        ready: true,
      },
      {
        id: 'egzamin',
        name: 'Egzamin z wykładu – 30 pytań × 1 min',
        desc: 'Cała teoria z prezentacji (sprzężenia, trójfazowe, pomiary mocy, składowe symetryczne, harmoniczne) z żółtymi „must have”, trening, mini-zadania i egzamin próbny na czas.',
        ready: true,
      },
      {
        id: 'laboratorium',
        name: 'Laboratorium – kolokwium Z1, Z5, Z6 (5 min na pytanie)',
        desc: 'Thevenin i Norton, obwody RLC, rezonans szeregowy. 12 pytań z listy: nauka (także w Trybie Idioty), gotowe kartki na 5 minut i próba na czas.',
        ready: true,
      },
    ],
  },
  {
    id: 'elektronika',
    name: 'Podstawy elektroniki',
    short: 'Elektronika',
    icon: '🔌',
    desc: 'Diody, tranzystory bipolarne i MOSFET, wzmacniacze różnicowe i operacyjne, stabilizatory – wykład i laboratorium.',
    sections: [
      {
        id: 'diody-tranzystory',
        name: 'Diody, tranzystory i wzmacniacze operacyjne (zaliczenie wykładu)',
        desc: 'Dioda, Zener, fotodioda, tranzystor bipolarny (stany pracy!), MOSFET, klucz MOS, wzmacniacz operacyjny i CMRR. Teoria z notatek, pytania testowe i zadania obliczeniowe.',
        ready: true,
      },
      {
        id: 'laboratorium',
        name: 'Laboratorium – kolokwium zaliczeniowe',
        desc: 'Zakres od prowadzącego laboratorium: dioda, tranzystor bipolarny i MOS (charakterystyki, schematy pomiarowe, stany pracy), wzmacniacz różnicowy, wzmacniacz operacyjny (konfiguracje i wzory), stabilizator ciągły. Pytania opisowe „narysuj i opisz”, test, zadania, ściąga.',
        ready: true,
      },
    ],
  },
  {
    id: 'mikro',
    name: 'Technika mikroprocesorowa',
    short: 'Mikroprocesory',
    icon: '🖥️',
    desc: 'Mikrokontroler 8051 i system dydaktyczny DSM-51 – pytania na zaliczenie z odpowiedziami, listingi w asemblerze, fiszki.',
    sections: [
      {
        id: 'zaliczenie',
        name: 'Zaliczenie wykładu – pytania z listy prowadzącego',
        desc: 'Wszystkie pytania z ZaliczenieTM: architektura 8051, DSM-51, zadania w asemblerze i schemat ideowy. Odpowiedź krótka (2 zdania) lub rozszerzona (3–4 zdania), fiszki i ściąga.',
        ready: true,
      },
    ],
  },
  {
    id: 'metrologia',
    name: 'Metrologia',
    short: 'Metrologia',
    icon: '📏',
    desc: 'Pomiary elektryczne: jednostki SI, błędy, prąd i napięcie, moc i energia, mostki, przepływ – pytania opisowe na zaliczenie.',
    sections: [
      {
        id: 'zaliczenie',
        name: 'Zaliczenie wykładu – pytania opisowe',
        desc: 'Pytania w stylu zeszłorocznego zaliczenia z odpowiedziami ze slajdów (plan + pełna odpowiedź), zakładka „Zeszły rok”, próbny zestaw 6 pytań, fiszki i wzory.',
        ready: true,
      },
      {
        id: 'laboratorium',
        name: 'Laboratorium – pytania z instrukcji',
        desc: 'Pytania sprawdzające z instrukcji do ćwiczeń 1a, 1b, 2, 3, 4 i 5: napięcia, prądy, moc i energia. Odpowiedź krótka i długa, zadania policzone krok po kroku, schematy i fiszki.',
        ready: true,
      },
    ],
  },
]

export const subjectById = (id) => SUBJECTS.find((s) => s.id === id)
export const sectionById = (subject, id) => subject?.sections.find((s) => s.id === id && s.ready)
