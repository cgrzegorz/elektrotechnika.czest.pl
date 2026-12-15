// Technika Mikroprocesorowa – opracowanie pytań z pliku mikrokontrolery/ZaliczenieTM.doc.
// Każde pytanie ma dwie wersje odpowiedzi:
//   short – domyślna, 2 zdania,
//   long  – rozszerzona, 3–4 zdania.
// Opcjonalnie: code (listing asemblera), table ({ head, rows }), fig ('ram' | 'timer' | 'seg'), note.
// W tekście działa **pogrubienie** i `kod`.
//
// Fakty DSM-51 (adresy urządzeń, podprogramy systemowe) sprawdzone 2026-12-14 w tabeli
// „Urządzenia zewnętrzne systemu DSM-51” z dokumentacji asemblera DSM51ASS (MicroMade)
// oraz w skrypcie dr. Chudzika (mikrokontrolery/*.docx).

export const GROUPS = [
  { id: 'I', name: 'Architektura mikrokontrolera', short: 'Architektura 8051' },
  { id: 'II', name: 'Architektura DSM-51', short: 'DSM-51' },
  { id: 'III', name: 'Zadania (z listą rozkazów 8051)', short: 'Zadania' },
  { id: 'IV', name: 'Znajomość dokumentacji technicznej – pokaż na schemacie ideowym', short: 'Schemat' },
]

// Adresy urządzeń DSM-51: P2 = FFH (stan po RESET), więc pełny adres = FF00H + młodszy bajt.
const DEFS = `WSK     EQU 0FF30H     ;CSDS – bufor wyboru wskaźnika
DANE    EQU 0FF38H     ;CSDB – bufor danych wskaźnika`

export const QUESTIONS = [
  // =========================================================================
  // I. ARCHITEKTURA MIKROKONTROLERA
  // =========================================================================
  {
    id: 'I-1', g: 'I', n: 1,
    q: 'Z jakich elementów składa się prosty system mikroprocesorowy? (patrz rysunek – wykład)',
    short:
      'Prosty system mikroprocesorowy składa się z **procesora (CPU)**, **pamięci** – ROM/EPROM na program i RAM na dane – oraz **układów wejścia/wyjścia**, które łączą go z otoczeniem. Elementy te są połączone trzema szynami: **adresową, danych i sterującą**, a pracę całości taktuje **generator zegara** (rezonator kwarcowy).',
    long:
      'Sercem systemu jest **procesor (CPU)**, który pobiera z pamięci kolejne rozkazy i je wykonuje. Pamięć dzieli się na **pamięć programu ROM/EPROM** (tylko odczyt, nieulotna) i **pamięć danych RAM** (zapis i odczyt), a **układy wejścia/wyjścia** (porty, wyświetlacze, klawiatury, łącze szeregowe) pozwalają wymieniać informacje z otoczeniem. Wszystkie bloki łączy **szyna adresowa** (procesor wskazuje komórkę lub urządzenie), **szyna danych** (przesyłanie bajtów w obie strony) i **szyna sterująca** (sygnały `RD`, `WR`, `ALE`, `PSEN`, przerwania). Uzupełniają to **generator zegara**, **układ zerowania RESET** i **dekoder adresów**, który wybiera, który układ ma w danej chwili odpowiadać na szynie.',
  },
  {
    id: 'I-2', g: 'I', n: 2,
    q: 'Jakie podstawowe elementy wchodzą w skład budowy procesora?',
    short:
      'Procesor składa się z **jednostki arytmetyczno-logicznej ALU**, **zestawu rejestrów** (akumulator A, rejestr stanu PSW, rejestry robocze, licznik rozkazów PC, wskaźnik stosu SP) oraz **układu sterowania z dekoderem rozkazów**. Części te łączy **wewnętrzna szyna**, a pracę synchronizuje **zegar**.',
    long:
      '**ALU** wykonuje operacje arytmetyczne i logiczne – wynik trafia zwykle do akumulatora, a flagi wyniku (przeniesienie, nadmiar, parzystość) do rejestru stanu **PSW**. **Rejestry** przechowują dane i adresy: robocze R0–R7, akumulator A, rejestr B, licznik rozkazów **PC** (adres następnego rozkazu), wskaźnik stosu **SP** i wskaźnik danych **DPTR**. **Układ sterowania** (rejestr rozkazów + dekoder rozkazów) pobiera rozkaz z pamięci, dekoduje go i wytwarza sygnały sterujące dla pozostałych bloków. Całość łączy wewnętrzna szyna, a tempo pracy wyznacza **generator taktu** – w 8051 jeden cykl maszynowy to 12 okresów zegara.',
  },
  {
    id: 'I-3', g: 'I', n: 3,
    q: 'Do czego jest wykorzystywana pamięć w systemie mikroprocesorowym?',
    short:
      'Pamięć przechowuje **program**, który procesor wykonuje (pamięć programu ROM/EPROM – tylko do odczytu), oraz **dane, zmienne i wyniki pośrednie** (pamięć danych RAM – zapis i odczyt). W pamięci RAM znajduje się też **stos**, na którym zapamiętywane są adresy powrotu z podprogramów i przerwań.',
    long:
      'Pamięć programu **ROM/EPROM** zawiera rozkazy programu i stałe (np. tablice kodów, teksty) – procesor może ją tylko czytać, a jej zawartość nie znika po wyłączeniu zasilania. Pamięć danych **RAM** służy do przechowywania zmiennych, wyników obliczeń i buforów danych – można ją zapisywać i odczytywać, ale jest ulotna. W RAM-ie organizuje się też **stos**, na którym zapisywane są adresy powrotu z podprogramów i przerwań oraz chwilowo przechowywane rejestry. Każda komórka ma swój **adres**, a procesor wybiera ją, podając ten adres na szynę adresową.',
  },
  {
    id: 'I-4', g: 'I', n: 4,
    q: 'Do czego wykorzystywane są urządzenia wejścia/wyjścia, wymień przykładowe urządzenia peryferyjne w systemie DSM-51?',
    short:
      'Urządzenia wejścia/wyjścia pozwalają systemowi **odbierać informacje z otoczenia** (klawiatury, czujniki, przetwornik A/C) i **oddziaływać na nie** (wyświetlacze, diody, buzzer, przetwornik C/A). W DSM-51 są to m.in.: **dioda TEST (P1.7), buzzer (P1.5), 6-cyfrowy wyświetlacz 7-segmentowy z klawiaturą sekwencyjną, klawiatura matrycowa, wyświetlacz LCD, łącza szeregowe RS232 (COM1, COM2), układ 8255, przetworniki C/A i A/C** oraz sterownik przerwań.',
    long:
      'Urządzenia wejścia/wyjścia (peryferia) są „zmysłami i rękami” systemu: przez wejścia odbiera on informacje (klawisze, czujniki, przetwornik A/C, odbiornik transmisji szeregowej), a przez wyjścia steruje otoczeniem (wyświetlacze, diody, buzzer, przekaźniki, przetwornik C/A). W DSM-51 część urządzeń jest podłączona bezpośrednio do linii portów – **dioda TEST do P1.7, buzzer do P1.5, linia klawiatury sekwencyjnej do P3.5** – a część jest widoczna w zewnętrznej przestrzeni adresowej i obsługiwana rozkazem `MOVX`. Do tej drugiej grupy należą: **wyświetlacz 7-segmentowy** (bufory CSDS i CSDB), **klawiatura matrycowa** (CSKB0, CSKB1), **wyświetlacz LCD** ze sterownikiem HD44780, **układ 8255** (transmisja równoległa), **przetworniki C/A i A/C z multiplekserem analogowym** oraz **sterownik przerwań**. Dodatkowo system ma dwa łącza szeregowe RS232: **COM1** (komunikacja z PC i ładowanie programów) i **COM2**.',
  },
  {
    id: 'I-5', g: 'I', n: 5,
    q: 'Wymień rodzaje pamięci, z jakich może korzystać 8051, podaj ich wielkość oraz przykładowe rozkazy odnoszące się do tych przestrzeni pamięci.',
    short:
      '8051 ma **pamięć programu** do 64 kB (w samym 8051 – 4 kB ROM; odczyt danych z niej rozkazem `MOVC A,@A+DPTR`), **wewnętrzną pamięć danych RAM** 128 B + obszar rejestrów SFR 80H–FFH (rozkazy `MOV`, np. `MOV A,30H`, `MOV @R0,A`) oraz **zewnętrzną pamięć danych** do 64 kB (rozkazy `MOVX A,@DPTR` i `MOVX @DPTR,A`). Wyróżnia się też **obszar adresowany bitowo** – 128 bitów w RAM 20H–2FH plus bity części SFR – obsługiwany rozkazami `SETB`, `CLR`, `CPL`, `MOV C,bit`.',
    long:
      '**Pamięć programu** (do 64 kB, bo PC jest 16-bitowy) zawiera rozkazy; wewnątrz 8051 jest 4 kB ROM, resztę dołącza się z zewnątrz (w DSM-51: 32 kB EPROM), a stałe z niej odczytuje się rozkazem `MOVC A,@A+DPTR` lub `MOVC A,@A+PC`. **Wewnętrzna pamięć danych** ma 128 B RAM (00H–7FH) i obszar **SFR** (80H–FFH); obsługują ją rozkazy `MOV` w adresowaniu rejestrowym (`MOV A,R5`), bezpośrednim (`MOV A,30H`) i pośrednim (`MOV A,@R1`), a także `PUSH`/`POP`. **Zewnętrzna pamięć danych** (do 64 kB, w DSM-51: 32 kB RAM i urządzenia wejścia/wyjścia) jest dostępna tylko rozkazem `MOVX` z adresem w DPTR (`MOVX A,@DPTR`) lub w R0/R1 (`MOVX @R0,A`, starszy bajt adresu daje wtedy port P2). Osobną przestrzenią jest **pamięć bitowa** – 128 bitów pod adresami RAM 20H–2FH oraz bity rejestrów SFR o adresach podzielnych przez 8 – obsługiwana rozkazami `SETB P1.7`, `CLR C`, `CPL bit`, `JB bit,etykieta`.',
    table: {
      head: ['Przestrzeń', 'Wielkość', 'Przykładowe rozkazy'],
      rows: [
        ['Pamięć programu (ROM/EPROM)', 'do 64 kB (8051: 4 kB wewnątrz; DSM-51: 32 kB EPROM)', '`MOVC A,@A+DPTR`, `MOVC A,@A+PC`'],
        ['Wewnętrzny RAM', '128 B (00H–7FH)', '`MOV A,30H`, `MOV @R0,A`, `MOV R2,#5`, `PUSH`, `POP`'],
        ['Rejestry specjalne SFR', '80H–FFH (tylko adres. bezpośrednie)', '`MOV P1,#0FFH`, `MOV SP,#60H`'],
        ['Obszar bitowy', '128 bitów w 20H–2FH + bity SFR', '`SETB 20H.0`, `CLR P1.7`, `MOV C,P3.5`'],
        ['Zewnętrzna pamięć danych', 'do 64 kB (DSM-51: 32 kB RAM + urządzenia I/O)', '`MOVX A,@DPTR`, `MOVX @DPTR,A`, `MOVX @R0,A`'],
      ],
    },
  },
  {
    id: 'I-6', g: 'I', n: 6,
    q: 'Narysuj mapę wewnętrznej pamięci RAM 8051, zaznacz charakterystyczne obszary.',
    short:
      'Wewnętrzny RAM 8051 ma 128 bajtów: **00H–1FH – 4 banki rejestrów R0–R7**, **20H–2FH – obszar adresowany bitowo** (16 B = 128 bitów, adresy bitów 00H–7FH), **30H–7FH – RAM ogólnego przeznaczenia** (zmienne, stos). Nad nim, pod adresami **80H–FFH, leżą rejestry specjalne SFR** (A, B, PSW, SP, DPTR, P0–P3, timery, SCON, IE, IP), dostępne tylko adresowaniem bezpośrednim.',
    long:
      'Dolne 32 bajty (**00H–1FH**) to **cztery banki po 8 rejestrów R0–R7** (bank 0: 00H–07H, bank 1: 08H–0FH, bank 2: 10H–17H, bank 3: 18H–1FH), a aktywny bank wybierają bity **RS1, RS0 w PSW**. Obszar **20H–2FH** można adresować zarówno bajtami, jak i pojedynczymi bitami (128 bitów o adresach 00H–7FH), więc przechowuje się tam flagi programu. Obszar **30H–7FH** to zwykły RAM na zmienne, bufory i **stos** – po RESET SP = 07H, więc stos zaczyna się od 08H (na banku 1) i zwykle przestawia się go rozkazem `MOV SP,#60H`. Pod adresami **80H–FFH** leżą **rejestry SFR** dostępne tylko adresowaniem bezpośrednim; te o adresach podzielnych przez 8 (P0, TCON, P1, SCON, P2, IE, P3, IP, PSW, ACC, B) są też adresowane bitowo.',
    fig: 'ram',
  },
  {
    id: 'I-7', g: 'I', n: 7,
    q: 'Gdzie znajdują się rejestry uniwersalne i specjalne, jakie jest ich przeznaczenie?',
    short:
      '**Rejestry uniwersalne R0–R7** leżą w wewnętrznym RAM pod adresami **00H–1FH** (4 banki po 8, bank wybierają RS1, RS0 w PSW) i służą do przechowywania danych roboczych, liczników pętli oraz – R0 i R1 – adresów w adresowaniu pośrednim. **Rejestry specjalne SFR** leżą pod adresami **80H–FFH** i sterują pracą procesora i peryferiów: A, B, PSW, SP, DPTR, porty P0–P3, timery (TMOD, TCON, TH/TL), port szeregowy (SCON, SBUF), przerwania (IE, IP).',
    long:
      'Rejestry uniwersalne **R0–R7** znajdują się w dolnej części wewnętrznego RAM (00H–1FH) w czterech bankach; aktywny bank wybierają bity **RS1, RS0** rejestru PSW, co pozwala np. przeznaczyć osobny bank dla obsługi przerwania. Służą do szybkiego przechowywania danych i liczników (rozkazy z Rn są krótkie – np. `DJNZ R2,PETLA`), a **R0 i R1 mogą wskazywać adres** w adresowaniu pośrednim (`MOV @R0,A`, `MOVX A,@R1`). Rejestry specjalne **SFR** zajmują obszar 80H–FFH, są dostępne tylko adresowaniem bezpośrednim (asembler zna ich nazwy), a każdy steruje konkretną funkcją: **A, B, PSW** – obliczenia, **SP** – stos, **DPTR** – adres 16-bitowy, **P0–P3** – porty, **TMOD/TCON/THx/TLx** – timery, **SCON/SBUF/PCON** – transmisja szeregowa, **IE/IP** – przerwania. SFR o adresach podzielnych przez 8 są dodatkowo **adresowane bitowo** (np. `SETB TR0`, `CLR P1.7`).',
  },
  {
    id: 'I-8', g: 'I', n: 8,
    q: 'Do czego służy jednostka arytmetyczno-logiczna, wymień operacje (arytmetyczne i logiczne), jakie może wykonywać?',
    short:
      '**ALU** wykonuje na danych 8-bitowych operacje **arytmetyczne**: dodawanie (`ADD`, `ADDC`), odejmowanie z pożyczką (`SUBB`), mnożenie (`MUL AB`), dzielenie (`DIV AB`), zwiększanie/zmniejszanie (`INC`, `DEC`) i korekcję dziesiętną (`DA A`). Wykonuje też operacje **logiczne**: iloczyn `ANL`, sumę `ORL`, różnicę symetryczną `XRL`, negację `CPL`, zerowanie `CLR`, obroty/przesunięcia (`RL`, `RR`, `RLC`, `RRC`), zamianę połówek `SWAP` oraz operacje na pojedynczych bitach.',
    long:
      'Jednostka arytmetyczno-logiczna to „kalkulator” procesora: wykonuje obliczenia na liczbach jednobajtowych, przy czym jeden argument i wynik są zwykle w **akumulatorze**, a skutki operacji opisują flagi **CY, AC, OV, P** w rejestrze PSW. Operacje **arytmetyczne** to `ADD`/`ADDC` (dodawanie bez/z przeniesieniem), `SUBB` (odejmowanie z pożyczką), `INC`/`DEC`, `MUL AB` (wynik 16-bitowy w B:A) i `DIV AB` (iloraz w A, reszta w B) oraz `DA A` (korekcja dla liczb BCD). Operacje **logiczne** to `ANL`, `ORL`, `XRL` (AND, OR, XOR – np. do maskowania i zmiany wybranych bitów), `CPL` i `CLR`, obroty `RL`, `RR`, `RLC`, `RRC` oraz `SWAP A`. ALU ma też **procesor bitowy** – wykonuje `ANL C,bit`, `ORL C,bit`, `SETB`, `CLR`, `CPL` na pojedynczych bitach, z flagą C jako „bitowym akumulatorem”.',
  },
  {
    id: 'I-9', g: 'I', n: 9,
    q: 'Oblicz: 12hex + 15dec = ?, 34hex + 10001bin = ?, BFhex − 4Bhex = ?, 10001 and 10101 = ? (bitowo)',
    short:
      'Najprościej zamienić liczby na dziesiętne, policzyć i zamienić wynik z powrotem: **12H + 15 = 18 + 15 = 33 = 21H**, **34H + 10001B = 52 + 17 = 69 = 45H**, **BFH − 4BH = 191 − 75 = 116 = 74H**. Iloczyn bitowy daje 1 tylko tam, gdzie oba bity są 1: **10001 AND 10101 = 10001**.',
    long:
      'Przy dodawaniu liczb w różnych systemach trzeba sprowadzić je do jednego systemu: 12H = 1·16 + 2 = 18, więc **12H + 15 = 33 = 21H** (0010 0001B). 34H = 3·16 + 4 = 52, a 10001B = 16 + 1 = 17, więc **34H + 10001B = 69 = 45H** (0100 0101B). Odejmowanie można zrobić od razu w hex, pożyczając 16: F − B = 15 − 11 = 4 i B − 4 = 7, więc **BFH − 4BH = 74H** (= 191 − 75 = 116). Operacja **AND** daje 1 tylko na pozycjach, gdzie oba bity są równe 1, dlatego **10001 AND 10101 = 10001** (w 8051 rozkaz `ANL`).',
    table: {
      head: ['Działanie', 'Dziesiętnie', 'Wynik'],
      rows: [
        ['12H + 15', '18 + 15 = 33', '**21H** = 0010 0001B'],
        ['34H + 10001B', '52 + 17 = 69', '**45H** = 0100 0101B'],
        ['BFH − 4BH', '191 − 75 = 116', '**74H** = 0111 0100B'],
        ['10001 AND 10101', '17 AND 21', '**10001** (= 17)'],
      ],
    },
  },
  {
    id: 'I-10', g: 'I', n: 10,
    q: '11100 or 11000 = ?, 110011 xor 011001 = ?',
    short:
      'Suma bitowa **OR** daje 1, gdy choć jeden z bitów jest 1: **11100 OR 11000 = 11100**. Różnica symetryczna **XOR** daje 1, gdy bity są różne: **110011 XOR 011001 = 101010**.',
    long:
      'Działania logiczne wykonuje się **osobno dla każdej pary bitów** na tej samej pozycji, bez przeniesień. **OR** (w 8051 rozkaz `ORL`) daje 1, gdy przynajmniej jeden bit jest 1: 11100 OR 11000 = **11100** (= 28). **XOR** (rozkaz `XRL`) daje 1 tylko wtedy, gdy bity są różne: 110011 XOR 011001 = **101010** (51 XOR 25 = 42). W praktyce OR służy do ustawiania wybranych bitów, AND do ich zerowania (maskowania), a XOR do ich negowania.',
    table: {
      head: ['', 'OR', 'XOR'],
      rows: [
        ['A', '1 1 1 0 0', '1 1 0 0 1 1'],
        ['B', '1 1 0 0 0', '0 1 1 0 0 1'],
        ['wynik', '**1 1 1 0 0**', '**1 0 1 0 1 0**'],
      ],
    },
  },
  {
    id: 'I-11', g: 'I', n: 11,
    q: 'Co to jest akumulator A i do czego jest wykorzystywany?',
    short:
      '**Akumulator A** to główny 8-bitowy rejestr roboczy procesora (rejestr SFR pod adresem E0H), w którym jest jeden z argumentów i zapisywany jest wynik większości operacji arytmetycznych i logicznych. Przez akumulator przechodzą też dane przy dostępie do pamięci zewnętrznej (`MOVX`), pamięci programu (`MOVC`) i przy skokach warunkowych `JZ`/`JNZ`.',
    long:
      'Akumulator to najważniejszy rejestr 8051 – leży w obszarze SFR pod adresem **E0H** i bierze udział w większości rozkazów: `ADD`, `SUBB`, `ANL`, `ORL`, `RL`, `SWAP`, `MUL AB`, `DIV AB`. Wiele rozkazów odnosi się do niego **domyślnie** (adresowanie rejestrowe – w kodzie nie ma jego adresu), dlatego np. `MOV A,#10` zajmuje 2 bajty, a równoważne `MOV ACC,#10` – 3 bajty i trwa dwa razy dłużej. Tylko przez akumulator można przesyłać dane do/z **pamięci zewnętrznej** (`MOVX`) i czytać stałe z **pamięci programu** (`MOVC A,@A+DPTR`). Akumulator jest też adresowany bitowo (ACC.0–ACC.7), a bit **P** w PSW stale pokazuje parzystość liczby jedynek w A.',
  },
  {
    id: 'I-12', g: 'I', n: 12,
    q: 'Do czego służy rejestr stanu PSW, jakie informacje zawiera, wymień najważniejsze flagi rejestru.',
    short:
      'Rejestr stanu **PSW** (adres D0H) zawiera **flagi opisujące wynik ostatniej operacji ALU** oraz **bity wyboru banku rejestrów**, na podstawie których działają skoki warunkowe. Najważniejsze flagi to: **CY** (przeniesienie/pożyczka, bit 7), **AC** (przeniesienie pomocnicze z bitu 3, dla BCD), **F0** (flaga użytkownika), **RS1, RS0** (wybór banku R0–R7), **OV** (nadmiar w arytmetyce ze znakiem) i **P** (parzystość liczby jedynek w A).',
    long:
      'PSW (Program Status Word) leży w SFR pod adresem **D0H** i jest adresowany bitowo: `CY AC F0 RS1 RS0 OV – P` (od bitu 7 do 0). **CY** ustawia się przy przeniesieniu z bitu 7 (dodawanie) lub pożyczce (odejmowanie, `CJNE`), jest używany przez `ADDC`, `SUBB`, `RLC`, `JC`/`JNC` i pełni rolę akumulatora dla operacji bitowych; **AC** to przeniesienie z bitu 3 do 4 potrzebne do korekcji `DA A`. **OV** sygnalizuje przekroczenie zakresu −128…+127 w liczbach ze znakiem (oraz wynik >255 przy `MUL`, dzielenie przez 0 przy `DIV`), **P** to parzystość akumulatora, a **F0** to wolny bit użytkownika. Bity **RS1, RS0** wybierają aktywny bank rejestrów (00 – bank 0 … 11 – bank 3), dlatego w obsłudze przerwań zawsze zachowuje się PSW na stosie (`PUSH PSW` … `POP PSW`).',
    table: {
      head: ['bit 7', 'bit 6', 'bit 5', 'bit 4', 'bit 3', 'bit 2', 'bit 1', 'bit 0'],
      rows: [['CY', 'AC', 'F0', 'RS1', 'RS0', 'OV', '–', 'P']],
    },
  },
  {
    id: 'I-13', g: 'I', n: 13,
    q: 'Co to jest licznik rozkazów PC, do czego służy, co wskazuje, ile bitów ma PC w 8051 i z czego to wynika?',
    short:
      '**Licznik rozkazów PC** to rejestr, który zawsze **wskazuje adres następnego rozkazu** do pobrania z pamięci programu i automatycznie zwiększa się po pobraniu każdego bajtu rozkazu. W 8051 PC ma **16 bitów**, bo pamięć programu ma **64 kB = 2¹⁶ adresów** (0000H–FFFFH).',
    long:
      'PC (Program Counter) steruje kolejnością wykonywania programu – procesor wystawia jego zawartość na szynę adresową, pobiera bajt rozkazu i zwiększa PC o 1. Po sygnale **RESET PC = 0000H**, dlatego tam musi zaczynać się program (zwykle `LJMP START`). Zawartość PC zmieniają **skoki** (`LJMP`, `SJMP`, `JZ`…), **wywołania podprogramów** (`LCALL` zapisuje PC na stos i wpisuje nowy adres), **powroty** (`RET`, `RETI` odtwarzają PC ze stosu) oraz przyjęcie przerwania. PC ma **16 bitów**, ponieważ pamięć programu 8051 ma 64 kB, a 2¹⁶ = 65 536 adresów; poza PC jedynym 16-bitowym rejestrem jest DPTR.',
  },
  {
    id: 'I-14', g: 'I', n: 14,
    q: 'Czym jest stos, a czym wskaźnik stosu SP, do czego służą?',
    short:
      '**Stos** to obszar wewnętrznej pamięci RAM działający na zasadzie **LIFO** (ostatni położony – pierwszy zdjęty), służący do zapamiętywania **adresów powrotu** z podprogramów i przerwań oraz do chwilowego przechowania rejestrów (`PUSH`/`POP`). **Wskaźnik stosu SP** to 8-bitowy rejestr SFR (81H), który zawsze **wskazuje wierzchołek stosu**, czyli adres ostatnio zapisanego bajtu.',
    long:
      'Stos to ciągły obszar RAM, do którego dane zapisuje się i odczytuje w **odwrotnej kolejności** – jak książki ułożone w stos. Używają go automatycznie `LCALL`/`RET` i przerwania (adres powrotu), a programista rozkazami `PUSH` i `POP` (np. przechowanie A i PSW w przerwaniu). **SP** wskazuje ostatnio położony bajt: w 8051 stos rośnie w górę – `PUSH` najpierw zwiększa SP o 1, potem zapisuje bajt, a `POP` najpierw odczytuje, potem zmniejsza SP. Po RESET **SP = 07H** (stos od 08H, na banku 1), więc zwykle przestawia się go np. `MOV SP,#60H`, a zasada jest prosta: każdemu `PUSH` musi odpowiadać `POP`, a każdemu `LCALL` – `RET`.',
  },
  {
    id: 'I-15', g: 'I', n: 15,
    q: 'Jakie operacje wykonuje procesor z chwilą wywołania rozkazu LCALL (co dzieje się z zawartością rejestrów PC i SP oraz ze stosem)?',
    short:
      'Po pobraniu 3-bajtowego rozkazu `LCALL` licznik **PC = PC + 3** wskazuje rozkaz następny (adres powrotu), który zostaje zapisany na stos: **SP ← SP+1, (SP) ← młodszy bajt PC, SP ← SP+1, (SP) ← starszy bajt PC**. Następnie **PC ← adres podprogramu**, więc SP rośnie o 2, a na stosie leżą 2 bajty adresu powrotu, które później zdejmie rozkaz `RET`.',
    long:
      '`LCALL addr16` zajmuje w pamięci 3 bajty, więc po jego pobraniu **PC jest już zwiększony o 3** i wskazuje rozkaz stojący za `LCALL` – to będzie adres powrotu. Procesor **zwiększa SP o 1 i zapisuje młodszy bajt PC (PC7–0)**, potem **znowu zwiększa SP i zapisuje starszy bajt (PC15–8)**. Na koniec **wpisuje do PC adres podprogramu**, więc kolejny rozkaz pobierany jest już z podprogramu (SP jest większy o 2). Rozkaz `RET` robi to odwrotnie: zdejmuje starszy, potem młodszy bajt do PC i zmniejsza SP o 2 – dlatego podprogram musi zostawić stos w takim stanie, w jakim go zastał.',
    code: `; LCALL addr16 – co robi procesor
PC   <- PC + 3          ; pobranie 3 bajtów rozkazu
SP   <- SP + 1
(SP) <- PC7..0          ; młodszy bajt adresu powrotu
SP   <- SP + 1
(SP) <- PC15..8         ; starszy bajt adresu powrotu
PC   <- addr16          ; skok do podprogramu`,
  },
  {
    id: 'I-16', g: 'I', n: 16,
    q: 'Wymień wszystkie tryby adresowania w 8051, podaj po jednym przykładzie, wskaż różnice.',
    short:
      'Tryby adresowania 8051: **natychmiastowy** (stała w rozkazie: `MOV A,#25H`), **rejestrowy** (`MOV A,R3`), **bezpośredni** (adres komórki w rozkazie: `MOV A,30H`), **pośredni** (adres w R0/R1 lub DPTR: `MOV A,@R0`, `MOVX A,@DPTR`), **indeksowy** (`MOVC A,@A+DPTR`) i **bitowy** (`SETB P1.7`). Różnią się tym, **skąd procesor bierze argument**: z samego rozkazu, z rejestru, spod adresu zapisanego w rozkazie, spod adresu zapisanego w rejestrze lub spod adresu bazowego powiększonego o przesunięcie z A.',
    long:
      'W adresowaniu **natychmiastowym** argument jest stałą zapisaną w kodzie rozkazu (`MOV A,#25H` – znak `#`), a w **rejestrowym** argumentem jest rejestr R0–R7, A lub B (`MOV A,R3` – rozkazy najkrótsze i najszybsze). W **bezpośrednim** rozkaz zawiera adres komórki RAM lub rejestru SFR (`MOV A,30H`, `MOV P1,A`) – to jedyny sposób dostępu do SFR; w **pośrednim** adres komórki jest w R0/R1 lub DPTR (`MOV @R0,A`, `MOVX @DPTR,A`), co pozwala w pętli przechodzić po kolejnych komórkach. **Indeksowy** (`MOVC A,@A+DPTR`, `JMP @A+DPTR`) sumuje adres bazowy z zawartością A – służy do czytania tablic (np. kodów 7-seg) z pamięci programu. Do tego dochodzi adresowanie **bitowe** (`CLR P1.7`, `JB P3.5,etykieta`), **domyślne/implikowane** (`CPL A`, `RL A`) i **względne** w skokach (`SJMP`, `DJNZ` – przesunięcie −128…+127 względem PC).',
    table: {
      head: ['Tryb', 'Przykład', 'Skąd argument'],
      rows: [
        ['natychmiastowy', '`MOV A,#25H`', 'stała w kodzie rozkazu'],
        ['rejestrowy', '`MOV A,R3`', 'z rejestru R0–R7 (A, B)'],
        ['bezpośredni', '`MOV A,30H`', 'z komórki o adresie podanym w rozkazie (RAM 00–7FH lub SFR)'],
        ['pośredni', '`MOV A,@R0`, `MOVX A,@DPTR`', 'z komórki, której adres jest w R0/R1 lub DPTR'],
        ['indeksowy', '`MOVC A,@A+DPTR`', 'z pamięci programu: adres = DPTR (PC) + A'],
        ['bitowy', '`SETB P1.7`', 'pojedynczy bit o podanym adresie'],
        ['względny (skoki)', '`SJMP PETLA`', 'PC + przesunięcie −128…+127'],
      ],
    },
  },
  {
    id: 'I-17', g: 'I', n: 17,
    q: 'Co to jest przerwanie i do czego jest wykorzystywane w systemach mikroprocesorowych (co ułatwia)?',
    short:
      '**Przerwanie** to sygnał (z zewnątrz lub od wewnętrznego układu – timera, portu szeregowego), który powoduje **wstrzymanie bieżącego programu, wykonanie podprogramu obsługi przerwania i powrót** do przerwanego miejsca. Ułatwia **szybką reakcję na zdarzenia bez ciągłego sprawdzania (odpytywania) urządzeń**, dzięki czemu program główny może w tym czasie wykonywać inne zadania.',
    long:
      'Przerwanie to w 8051 w praktyce **sprzętowe wywołanie podprogramu (`LCALL`)** wstawione między dwa dowolne rozkazy programu w chwili zgłoszenia zdarzenia – skok następuje pod stały adres (**wektor**), np. 000BH dla Timera 0, a obsługa kończy się rozkazem `RETI`. Dzięki temu procesor **nie musi w pętli sprawdzać flag** (np. czy timer się przepełnił, czy przyszedł znak), tylko reaguje dopiero wtedy, gdy zdarzenie rzeczywiście nastąpi. Typowe zastosowania to **odmierzanie czasu timerem** (np. mruganie diody co 1 s), **odbiór i nadawanie znaków przez port szeregowy**, **reakcja na sygnał zewnętrzny** (INT0/INT1) oraz obsługa urządzeń „w tle”, np. multipleksowanie wyświetlacza 7-segmentowego. Program staje się prostszy, a reakcja na zdarzenia – szybka i przewidywalna.',
  },
  {
    id: 'I-18', g: 'I', n: 18,
    q: 'Wymień kolejno operacje wykonywane przez procesor związane z obsługą przerwania od chwili jego zgłoszenia.',
    short:
      'Po zgłoszeniu ustawiana jest **flaga przerwania**; procesor **kończy bieżący rozkaz**, sprawdza **zezwolenia (EA i bit w IE) oraz priorytet**, **zapisuje PC na stos** (jak `LCALL`) i **skacze pod wektor przerwania**, sprzętowo zerując flagę (dla timerów i przerwań zboczowych). Wykonuje się **program obsługi** (zwykle z `PUSH PSW`, `PUSH ACC` na początku i `POP` na końcu), a rozkaz **`RETI`** zdejmuje adres ze stosu do PC i przywraca poziom priorytetu, więc program wraca do przerwanego miejsca.',
    long:
      'Zdarzenie (np. przepełnienie Timera 0) **ustawia flagę** (TF0), a procesor sprawdza flagi w każdym cyklu i, jeśli przerwanie jest dozwolone (**EA = 1 i np. ET0 = 1**) i nie trwa obsługa przerwania o równym lub wyższym priorytecie, **kończy aktualnie wykonywany rozkaz**. Następnie sprzętowo wykonuje odpowiednik `LCALL`: **zapisuje na stos adres powrotu (PC), zapamiętuje w ukrytym rejestrze poziom priorytetu**, dla timerów i przerwań zewnętrznych zboczowych **zeruje flagę** (flag RI/TI portu szeregowego nie zeruje) i **wpisuje do PC adres wektora** (0003H, 000BH, 0013H, 001BH lub 0023H). Wykonuje się **program obsługi przerwania**: przechowuje na stosie używane rejestry (`PUSH PSW`, `PUSH ACC`, ewentualnie zmienia bank), robi swoje i odtwarza je (`POP` w odwrotnej kolejności). Na końcu **`RETI`** zdejmuje adres powrotu do PC, przywraca poprzedni poziom priorytetu (pozwala przyjąć kolejne przerwania) i program główny działa dalej od miejsca przerwania.',
    table: {
      head: ['Krok', 'Co się dzieje'],
      rows: [
        ['1', 'Zdarzenie ustawia flagę przerwania (TF0, TF1, IE0, IE1, RI/TI)'],
        ['2', 'Sprawdzenie zezwoleń (EA + bit w IE) i priorytetu (IP)'],
        ['3', 'Dokończenie bieżącego rozkazu'],
        ['4', 'PC → stos (2 bajty), SP += 2, zapamiętanie poziomu priorytetu'],
        ['5', 'Sprzętowe zerowanie flagi (timery, INTx zboczowe); RI/TI – programowo'],
        ['6', 'PC ← wektor przerwania (np. 000BH)'],
        ['7', 'Program obsługi: PUSH PSW/ACC … POP ACC/PSW'],
        ['8', 'RETI: PC ← stos, SP −= 2, przywrócenie poziomu priorytetu'],
      ],
    },
  },
  {
    id: 'I-19', g: 'I', n: 19,
    q: 'Jak wygląda kolejność obsługi przerwań w zależności od ich priorytetu i kolejności zgłoszenia?',
    short:
      'Przerwanie o **wyższym poziomie priorytetu** (bit = 1 w rejestrze **IP**) może przerwać obsługę przerwania o niższym poziomie, natomiast przerwanie o **tym samym lub niższym** poziomie musi czekać do zakończenia obsługi (`RETI`). Gdy kilka przerwań o tym samym poziomie zgłosi się **jednocześnie**, decyduje stała kolejność sprawdzania: **INT0, Timer 0, INT1, Timer 1, port szeregowy**.',
    long:
      '8051 ma **dwa poziomy priorytetu** ustawiane osobno dla każdego źródła w rejestrze **IP** (PX0, PT0, PX1, PT1, PS): poziom 1 jest wyższy od poziomu 0. Obsługę przerwania o poziomie 0 może przerwać tylko przerwanie o poziomie 1, a obsługi przerwania o poziomie 1 **nie przerwie już nic**. Przerwania zgłoszone w czasie obsługi przerwania o równym priorytecie **czekają** (ich flagi pozostają ustawione) i są obsługiwane po `RETI` – zgodnie z kolejnością zgłoszenia, a przy zgłoszeniu jednoczesnym według stałej kolejności: **INT0 → Timer 0 → INT1 → Timer 1 → port szeregowy**. Ta stała kolejność służy wyłącznie do rozstrzygania zgłoszeń jednoczesnych – nie daje prawa przerwania innej obsługi.',
  },
  {
    id: 'I-20', g: 'I', n: 20,
    q: 'Jak zorganizowany jest system przerwań w 8051, wymień przerwania i ich przeznaczenie?',
    short:
      '8051 ma **5 źródeł przerwań**: **INT0** – zewnętrzne (wektor 0003H), **Timer 0** – przepełnienie (000BH), **INT1** – zewnętrzne (0013H), **Timer 1** – przepełnienie (001BH) i **port szeregowy** – koniec odbioru RI lub nadawania TI (0023H). Zezwolenia ustawia rejestr **IE** (EA – zezwolenie ogólne, EX0, ET0, EX1, ET1, ES), priorytety (dwa poziomy) – rejestr **IP**, a sposób zgłaszania przerwań zewnętrznych (poziom niski/zbocze opadające) – bity **IT0, IT1** w TCON.',
    long:
      'Każde źródło ma swoją **flagę** (IE0, TF0, IE1, TF1, RI/TI), **bit zezwolenia** w IE i **bit priorytetu** w IP, a całość można zablokować jednym bitem **EA**. Przerwania **zewnętrzne INT0/INT1** (linie P3.2, P3.3) służą do reakcji na sygnały z otoczenia – wyzwalane poziomem niskim (ITx = 0) lub zboczem opadającym (ITx = 1); **przerwania timerów** służą do odmierzania czasu i zliczania impulsów; **przerwanie portu szeregowego** – do odbioru i nadawania znaków (w obsłudze sprawdza się, czy ustawiona jest flaga RI czy TI). Każde przerwanie skacze pod swój **wektor** (0003H, 000BH, 0013H, 001BH, 0023H), co 8 bajtów, dlatego zwykle umieszcza się tam skok `LJMP` do właściwej obsługi. W DSM-51 dodatkowo działa zewnętrzny **sterownik przerwań** (układ GAL, rejestr CSIC), który doprowadza do linii INT0/INT1 zgłoszenia od urządzeń systemu – np. przerwanie z łącza COM2 trafia na INT0.',
    table: {
      head: ['Źródło', 'Flaga', 'Zezwolenie (IE)', 'Priorytet (IP)', 'Wektor'],
      rows: [
        ['INT0 (P3.2)', 'IE0', 'EX0', 'PX0', '0003H'],
        ['Timer 0', 'TF0', 'ET0', 'PT0', '000BH'],
        ['INT1 (P3.3)', 'IE1', 'EX1', 'PX1', '0013H'],
        ['Timer 1', 'TF1', 'ET1', 'PT1', '001BH'],
        ['Port szeregowy', 'RI / TI', 'ES', 'PS', '0023H'],
      ],
    },
  },
  {
    id: 'I-21', g: 'I', n: 21,
    q: 'Narysuj schemat funkcjonalny układu czasowo-licznikowego w 8051, jakie jest jego przeznaczenie?',
    short:
      'Układ czasowo-licznikowy to **16-bitowy licznik THx:TLx** zwiększany o 1 albo impulsami **zegara f_osc/12** (praca jako timer, C/T = 0), albo **zboczami opadającymi z wejścia T0/T1** (praca jako licznik, C/T = 1); zliczanie włącza bit **TRx**, a przy **GATE = 1** dodatkowo stan wysoki linii **INTx**, natomiast przepełnienie ustawia flagę **TFx** i może zgłosić przerwanie. Służy do **odmierzania czasu**, generowania przebiegów i **prędkości transmisji szeregowej** oraz do **zliczania impulsów zewnętrznych**.',
    long:
      'Na wejściu jest **przełącznik C/T** (bit w TMOD): w pozycji „timer” licznik dostaje impulsy z oscylatora podzielone przez 12 (co cykl maszynowy, w DSM-51 co 12/11,0592 MHz ≈ 1,085 µs), w pozycji „licznik” – impulsy z linii **T0 (P3.4) lub T1 (P3.5)**. Za przełącznikiem jest **klucz sterujący**: impulsy przechodzą, gdy **TRx = 1 oraz (GATE = 0 lub INTx = 1)** – tryb z GATE pozwala mierzyć czas trwania stanu wysokiego na INTx. Impulsy zwiększają rejestry **TLx i THx** (w trybie ustalonym bitami M1, M0), a przejście z wartości maksymalnej na 0 ustawia flagę **TFx** w TCON, która może zgłosić **przerwanie**. Timer odciąża procesor od pętli opóźniających: odmierza równe odcinki czasu (np. 50 ms), zlicza zdarzenia i taktuje port szeregowy.',
    fig: 'timer',
  },
  {
    id: 'I-22', g: 'I', n: 22,
    q: 'Wymień i scharakteryzuj poszczególne tryby, w jakich mogą pracować układy czasowo-licznikowe.',
    short:
      '**Tryb 0** – licznik 13-bitowy (THx + 5 bitów TLx, zakres 8192), **tryb 1** – licznik 16-bitowy (zakres 65 536), **tryb 2** – licznik 8-bitowy TLx z **automatycznym przeładowaniem** wartością z THx po każdym przepełnieniu (np. generator prędkości transmisji). **Tryb 3** – Timer 0 dzieli się na **dwa niezależne liczniki 8-bitowe** (TL0 sterowany bitami Timera 0, TH0 – tylko jako timer, sterowany TR1 i ustawiający TF1), a Timer 1 w tym trybie jest zatrzymany.',
    long:
      'Tryb wybierają bity **M1, M0** w rejestrze **TMOD** (młodsza połowa – Timer 0, starsza – Timer 1, każda z bitami GATE, C/T, M1, M0). **Tryb 0** (M1M0 = 00) to licznik 13-bitowy – z TLx używane jest 5 bitów, przeniesienie idzie do THx, zakres 8192; **tryb 1** (01) to pełny licznik 16-bitowy, zakres 65 536 – stosowany do odmierzania czasu (np. 50 ms przy TH0 = 256 − 180, TL0 = 0 w DSM-51). **Tryb 2** (10) to licznik 8-bitowy TLx, który przy przepełnieniu sam się przeładowuje wartością z THx – daje równe odcinki czasu bez udziału programu i jest używany do taktowania portu szeregowego. **Tryb 3** (11) dotyczy Timera 0, który staje się dwoma licznikami 8-bitowymi: TL0 (z bitami TR0, TF0) i TH0 (tylko timer, z bitami TR1, TF1); Timer 1 może wtedy pracować dalej (np. dla portu szeregowego), ale nie da się go zatrzymać bitem TR1 i nie ustawia flagi TF1.',
    table: {
      head: ['M1 M0', 'Tryb', 'Opis', 'Zakres'],
      rows: [
        ['0 0', '0', 'licznik 13-bitowy (THx + 5 bitów TLx)', '8192'],
        ['0 1', '1', 'licznik 16-bitowy THx:TLx', '65 536'],
        ['1 0', '2', '8-bitowy TLx, przeładowanie z THx', '256'],
        ['1 1', '3', 'Timer 0 = dwa liczniki 8-bitowe, Timer 1 zatrzymany', '2 × 256'],
      ],
    },
  },
  {
    id: 'I-23', g: 'I', n: 23,
    q: 'Do czego służy port szeregowy, jak ustawiana jest prędkość transmisji, jak wygląda jego obsługa (w przerwaniach)?',
    short:
      '**Port szeregowy** (UART, linie RxD = P3.0, TxD = P3.1) przesyła dane **bit po bicie** do komputera lub innego systemu; tryb ustawia się w rejestrze **SCON**, a prędkość w trybach 1 i 3 wyznacza **częstotliwość przepełnień Timera 1** (zwykle w trybie 2, w DSM-51 przy SMOD = 1: **TH1 = 256 − 57600/V**). Nadawanie zaczyna **wpis bajtu do SBUF**, a zakończenie nadawania/odbioru sygnalizują flagi **TI/RI**, które zgłaszają wspólne przerwanie (**wektor 0023H**) – w obsłudze sprawdza się, która flaga jest ustawiona, **zeruje ją programowo** i odczytuje SBUF lub wysyła kolejny bajt.',
    long:
      'Port szeregowy służy do komunikacji z PC i innymi systemami przy użyciu tylko dwóch linii: **TxD** (nadawanie) i **RxD** (odbiór); w trybie 1 przesyłany jest bit startu (0), 8 bitów danych od najmłodszego i bit stopu (1). Rejestr **SCON** ustala tryb (SM0, SM1: 0 – synchroniczny, 1 – asynchroniczny 8-bitowy, 2 i 3 – 9-bitowe), zezwolenie na odbiór **REN** i zawiera flagi **TI, RI**; prędkość w trybach 1 i 3 daje **Timer 1 w trybie 2**: V = (2^SMOD / 32) · f_osc / (12 · (256 − TH1)), co dla kwarcu 11,0592 MHz i SMOD = 1 daje **TH1 = 256 − 57600/V** (np. 9600 bd → TH1 = 250). Nadawanie: wpis do **SBUF** → sterownik sam wysyła bity → ustawia **TI**; odbiór: po skompletowaniu bajtu sterownik wpisuje go do SBUF (osobnego bufora odbiorczego) i ustawia **RI**. W obsłudze przerwaniowej ustawia się **ES = 1 i EA = 1**, a procedura pod adresem **0023H** sprawdza RI (odczyt SBUF, `CLR RI`, zapis do bufora w RAM) i TI (`CLR TI`, wysłanie kolejnego bajtu z bufora nadawczego), bo **flag RI i TI sprzęt nie zeruje sam**.',
    code: `; inicjalizacja: 9600 bd, tryb 1, przerwania (kwarc 11,0592 MHz)
        MOV  SCON,#01010000B  ;tryb 1, REN=1
        MOV  TMOD,#00100000B  ;Timer 1 w trybie 2
        MOV  TH1,#250         ;256-57600/9600 (SMOD=1)
        ORL  PCON,#80H        ;SMOD=1
        SETB TR1
        SETB ES               ;zezwolenie od portu szeregowego
        SETB EA
; obsługa przerwania (pod 0023H: LJMP SER_INT)
SER_INT:
        PUSH PSW
        PUSH ACC
        JNB  RI,NADAW
        CLR  RI               ;flagi trzeba zerować programowo
        MOV  A,SBUF           ;odebrany znak
        ;...zapisz do bufora odbiorczego...
NADAW:  JNB  TI,KONIEC
        CLR  TI
        ;...wyślij następny bajt: MOV SBUF,A...
KONIEC: POP  ACC
        POP  PSW
        RETI`,
  },

  // =========================================================================
  // II. ARCHITEKTURA DSM-51
  // =========================================================================
  {
    id: 'II-1', g: 'II', n: 1,
    q: 'Jaka jest idea sterowania wyświetlaczem 7-segmentowym (wyświetlanie multipleksowane), jakie rejestry służą do jego sterowania?',
    short:
      'W danej chwili **świeci tylko jeden wskaźnik**: program cyklicznie wybiera kolejną cyfrę, wystawia jej kod segmentów i po krótkim czasie (ok. 1 ms) przechodzi do następnej, a **bezwładność oka** sprawia, że widać wszystkie cyfry naraz. Sterują nim dwa bufory (porty wyjściowe) na szynie: **CSDS (FF30H) – wybór wskaźnika** (kod 1 z 8: bit 0 – wskaźnik 1 … bit 6 – diody LED) i **CSDB (FF38H) – bufor danych**, czyli które segmenty świecą (bit 0 = a … bit 6 = g, bit 7 = kropka), a wyświetlacz włącza linia **P1.6 (0 = włączony)**.',
    long:
      'Wszystkie wskaźniki mają **wspólne linie segmentów**, więc gdyby świeciły jednocześnie, pokazywałyby to samo – dlatego stosuje się **multipleksowanie**: w każdej chwili aktywny jest tylko jeden wskaźnik, a program przełącza je po kolei na tyle szybko (ok. 1 ms na wskaźnik), że oko widzi obraz ciągły. Do sterowania służą dwa rejestry dołączone do szyny i zapisywane rozkazem `MOVX`: **bufor wyboru wskaźnika CSDS (adres FF30H)** – jedynka na bicie n zapala wskaźnik n+1 (bit 6 to zestaw diod świecących) – oraz **bufor danych wskaźnika CSDB (FF38H)** – jedynka na bicie zapala segment (bit 0 – a, bit 1 – b, … bit 6 – g, bit 7 – kropka). Pojedynczy krok to: **wygaś (`SETB P1.6`) → wpisz nowy wybór do CSDS → wpisz kod cyfry do CSDB → włącz (`CLR P1.6`) → odczekaj**, a wygaszanie przy przełączaniu zapobiega „duchom” na sąsiednich cyfrach. Kody cyfr trzyma się w RAM (np. od 30H), a samo przeglądanie najlepiej umieścić w **przerwaniu od timera**, żeby działało w tle.',
    fig: 'seg',
  },
  {
    id: 'II-2', g: 'II', n: 2,
    q: 'W jaki sposób w programie odczytuje się stan klawiatury przeglądanej sekwencyjnie?',
    short:
      'Sześć klawiszy (**Enter, Esc, →, ↑, ↓, ←**) jest podłączonych do wyjść **bufora wyboru wskaźnika CSDS**, a ich stan czyta się przez **jedną wspólną linię P3.5**: program wpisuje do CSDS jedynkę na bicie danego wskaźnika/klawisza i sprawdza P3.5 (**1 = klawisz wciśnięty**), np. `JB P3.5,WCISNIETY`. Odczyt wplata się w **pętlę multipleksowania wyświetlacza** – przy każdym kolejnym wskaźniku sprawdza się jeden klawisz – a drgania styków eliminuje się programowo (stan musi trwać np. 10 ms).',
    long:
      'Klawiatura nie ma własnego portu – korzysta z tego samego **bufora wyboru wskaźnika CSDS**, który steruje wyświetlaczem, i z jednej linii wejściowej **P3.5 (T1)**, co oszczędza 5 linii mikrokontrolera. Gdy w CSDS ustawiony jest bit 0 (świeci wskaźnik 1), na P3.5 pojawia się stan klawisza 1 [Enter], przy bicie 1 – klawisza 2 [Esc], przy bicie 2 – [→] itd.; **stan 1 na P3.5 oznacza klawisz wciśnięty**. Odczyt robi się rozkazem `MOV C,P3.5` (stan trafia do flagi C) lub skokami warunkowymi `JB P3.5,…` / `JNB P3.5,…`, a ponieważ w danej chwili widać tylko jeden klawisz, **rozpoznanie, który klawisz naciśnięto, wymaga przeglądania razem z wyświetlaczem** (numer aktualnego wskaźnika = numer klawisza). Dodatkowo stosuje się **programową eliminację drgań styków** – zmiana stanu jest uznawana dopiero, gdy utrzymuje się co najmniej ok. 10 ms (linia P3.5 musi być ustawiona na 1, żeby działała jako wejście – tak jest po RESET).',
  },
  {
    id: 'II-3', g: 'II', n: 3,
    q: 'W jaki sposób w programie koduje się wartość binarną z akumulatora na kod wyświetlacza 7-segmentowego? (pokaż w przykładzie)',
    short:
      'Używa się **tablicy kodów** zapisanej w pamięci programu: do **DPTR** wpisuje się adres tablicy, w **A** jest cyfra 0–9 (0–F), a rozkaz **`MOVC A,@A+DPTR`** zamienia ją na bajt segmentów, który wysyła się do bufora **CSDB**. Np. dla A = 3 z tablicy `DB 3FH,06H,5BH,4FH,…` dostajemy **4FH = 0100 1111B**, czyli zapalone segmenty a, b, c, d, g – cyfra „3”.',
    long:
      'Wartość binarna (np. 3) i obraz cyfry na wyświetlaczu (segmenty a, b, c, d, g) nie mają prostego związku arytmetycznego, dlatego zamianę robi się **tablicą przekodowania** (look-up table) umieszczoną w pamięci programu dyrektywą `DB`. Pozycja w tablicy odpowiada cyfrze: `MOV DPTR,#TABLICA` ustawia adres początku, akumulator zawiera numer pozycji (cyfrę), a **`MOVC A,@A+DPTR`** (adresowanie indeksowe) pobiera bajt spod adresu DPTR + A. Każdy bit kodu odpowiada jednemu segmentowi (bit 0 – a … bit 6 – g, bit 7 – kropka, **1 = świeci**), więc np. cyfra 3 → **4FH**, cyfra 8 → **7FH**. Otrzymany kod wpisuje się rozkazem `MOVX` do bufora danych wskaźnika CSDB, a liczbę dwucyfrową najpierw rozbija się na cyfry (`MOV B,#10` / `DIV AB` albo `SWAP A` + `ANL A,#0FH` dla hex).',
    code: `${DEFS}

        MOV  A,#3            ;wartość binarna do wyświetlenia
        MOV  DPTR,#KODY      ;adres tablicy kodów
        MOVC A,@A+DPTR       ;A = 4FH (segmenty a,b,c,d,g)
        MOV  DPTR,#DANE
        MOVX @DPTR,A         ;wyślij kod do bufora danych CSDB

;            0   1   2   3   4   5   6   7   8   9
KODY:   DB  3FH,06H,5BH,4FH,66H,6DH,7DH,07H,7FH,6FH
;            A   b   C   d   E   F
        DB  77H,7CH,39H,5EH,79H,71H`,
  },
  {
    id: 'II-4', g: 'II', n: 4,
    q: 'Czym różni się obsługa klawiatury matrycowej od klawiatury przeglądanej sekwencyjnie?',
    short:
      '**Klawiatura sekwencyjna** (6 klawiszy) jest odczytywana **po jednym klawiszu** – przez jedną linię P3.5, w rytm przeglądania wyświetlacza 7-segmentowego (wybór przez CSDS, 1 = wciśnięty). **Klawiatura matrycowa** jest czytana rozkazem `MOVX` jako **dwa porty wejściowe CSKB0 (FF21H, klawisze 0–7) i CSKB1 (FF22H, kolejne 8)** – jeden odczyt daje od razu **stan 8 klawiszy** (0 = wciśnięty), niezależnie od wyświetlacza.',
    long:
      'W klawiaturze **sekwencyjnej** procesor widzi w danej chwili tylko jeden klawisz – ten, którego bit jest ustawiony w buforze wyboru wskaźnika CSDS – i czyta go przez linię **P3.5** (stan 1 = wciśnięty), więc obsługa musi być **spleciona z multipleksowaniem wyświetlacza** i trwa cały cykl przeglądania. Klawiatura **matrycowa** to dwa **porty wejściowe na szynie** pod adresami **CSKB0 = FF21H** (klawisze 0–7) i **CSKB1 = FF22H** (klawisze 8–15) – wybór zestawu robią linie adresowe A0/A1 (0 aktywuje zestaw), a odczyt `MOVX A,@DPTR` (lub `MOVX A,@R0` przy P2 = FFH) daje **bajt ze stanem 8 klawiszy naraz**, przy czym **wciśnięty klawisz = bit 0**. Dlatego przy klawiaturze matrycowej trzeba jeszcze **przekodować kod „1 z 8” na numer klawisza** (zanegować bajt, szukać jedynki przesuwaniem), a przy sekwencyjnej numer klawisza wynika po prostu z numeru aktualnie wybranego wskaźnika. W obu przypadkach potrzebna jest programowa eliminacja drgań styków i czekanie na zwolnienie klawisza.',
  },
  {
    id: 'II-5', g: 'II', n: 5,
    q: 'Jak następuje przekodowanie wartości 1 z 8 odczytanej z klawiatury matrycowej na wartość binarną przypisaną danemu klawiszowi? (pokaż w przykładzie)',
    short:
      'Bajt odczytany z CSKB0 ma **0 na pozycji wciśniętego klawisza** (reszta to 1), więc najpierw się go **neguje (`CPL A`)**, a potem **przesuwa w prawo (`RRC A`) i liczy przesunięcia**, aż jedynka wypadnie do flagi C – liczba przesunięć przed jej wypadnięciem to numer klawisza. Np. wciśnięty klawisz 5: odczyt **1101 1111B → po CPL 0010 0000B** → jedynka wypada przy 6. przesunięciu, licznik = **5** (dla CSKB1 do wyniku dodaje się 8).',
    long:
      'Port klawiatury matrycowej daje kod „1 z 8” w logice ujemnej: zwolniony klawisz = 1, wciśnięty = 0, więc po odczycie `MOVX A,@DPTR` z adresu CSKB0 najpierw sprawdza się, czy cokolwiek jest wciśnięte (bajt ≠ FFH), a potem **neguje go rozkazem `CPL A`** – teraz jedyna jedynka wskazuje wciśnięty klawisz. Następnie w pętli **przesuwa się akumulator w prawo przez flagę C (`RRC A`)** i zwiększa licznik (np. R2) aż do chwili, gdy do C wypadnie jedynka (`JC`) – wartość licznika to binarny numer klawisza 0–7. Dla klawisza 5: 1101 1111B → `CPL` → 0010 0000B → po 5 przesunięciach licznik = 5, a szóste przesunięcie wysuwa jedynkę do C. Dla drugiego zestawu (CSKB1 = FF22H) postępuje się tak samo i **dodaje 8** do wyniku, a wynik można np. zamienić tablicą na kod 7-seg albo znak ASCII dla LCD.',
    code: `KB0     EQU 0FF21H        ;CSKB0 – klawisze 0..7

CZYTAJ: MOV  DPTR,#KB0
        MOVX A,@DPTR          ;np. 11011111B (wciśnięty klawisz 5)
        CJNE A,#0FFH,JEST     ;FFH = nic nie wciśnięte
        SJMP CZYTAJ
JEST:   CPL  A                ;00100000B – jedynka = wciśnięty
        MOV  R2,#0            ;licznik = numer klawisza
SZUKAJ: RRC  A                ;najmłodszy bit -> C
        JC   MAM              ;wypadła jedynka – koniec
        INC  R2
        SJMP SZUKAJ
MAM:    MOV  A,R2             ;A = 5 – binarny numer klawisza`,
  },
  {
    id: 'II-6', g: 'II', n: 6,
    q: 'Jak steruje się pracą wyświetlacza alfanumerycznego LCD: jak wyświetlić znaki na wyświetlaczu, jak ustawić tryby wyświetlania, jak definiuje się własne znaki? (patrz także dodatek F)',
    short:
      'Wyświetlacz LCD ma własny sterownik **HD44780**, do którego procesor wysyła rozkazem `MOVX` **instrukcje (adres FF80H)** i **kody ASCII znaków (FF81H)**, a przed każdym zapisem sprawdza **flagę zajętości BF** (bit 7 rejestru stanu czytanego spod FF82H). Tryby ustawia się instrukcjami (np. **01H** – czyszczenie, **38H** – 8 bitów/2 linie, **0CH** – włączenie bez kursora, **06H** – przesuw kursora w prawo, **80H + adres** – pozycja kursora), a **własny znak** definiuje się, wpisując instrukcję **40H + 8·n** (adres w pamięci CGRAM) i wysyłając **8 bajtów wzoru** (po 5 bitów na wiersz), po czym wyświetla się go kodem **n (0–7)**.',
    long:
      'LCD jest dołączony do szyny i zajmuje cztery adresy: **FF80H – zapis instrukcji, FF81H – zapis danych, FF82H – odczyt stanu, FF83H – odczyt danych**; sterownik HD44780 sam zamienia kody znaków na punkty matrycy 5×7, a procesor tylko wysyła mu polecenia. Ponieważ wykonanie polecenia zajmuje sterownikowi trochę czasu, przed każdym zapisem trzeba w pętli czytać rejestr stanu i czekać, aż **bit 7 (BF, busy flag) = 0**; potem znak (kod ASCII) wysyła się pod adres danych i trafia on na pozycję kursora (w DSM-51 można też użyć podprogramów systemowych `LCD_INIT`, `WRITE_DATA`, `WRITE_TEXT`, `WRITE_INSTR`). Tryby ustawiają **instrukcje**: `01H` – czyszczenie, `02H` – kursor na początek, `04H–07H` – kierunek przesuwu kursora/ekranu, `08H–0FH` – włączenie ekranu, kursora i migania (np. `0CH`), `10H–1FH` – przesunięcie kursora/ekranu, `38H` – interfejs 8-bitowy, 2 linie, `80H + adres` – ustawienie pozycji (druga linia od 40H, czyli `0C0H`). **Własny znak** (np. polską literę „ń”) definiuje się w pamięci **CGRAM**: instrukcją `40H + 8·n` wybiera się znak n (0–7), wysyła 8 bajtów, w których jedynki na bitach 4–0 tworzą kolejne wiersze obrazka, a potem przywraca adres DDRAM (`80H`) i wyświetla znak, wysyłając jako daną kod **n**.',
    code: `LCD_IN  EQU 0FF80H   ;zapis instrukcji
LCD_DA  EQU 0FF81H   ;zapis danych
LCD_ST  EQU 0FF82H   ;odczyt stanu (bit 7 = BF)

WYSLIJ_INSTR:            ;instrukcja w A
        PUSH ACC
CZEKAJ: MOV  DPTR,#LCD_ST
        MOVX A,@DPTR
        JB   ACC.7,CZEKAJ   ;BF=1 – sterownik zajęty
        POP  ACC
        MOV  DPTR,#LCD_IN
        MOVX @DPTR,A
        RET
; znak wysyła się tak samo, tylko pod adres LCD_DA, np.:
;   MOV A,#'A'  ->  zapis do LCD_DA

; własny znak nr 0 = "ń" w CGRAM:
;   MOV A,#40H  -> instrukcja (CGRAM, znak 0)
;   8 bajtów danych: 02H,04H,16H,19H,11H,11H,11H,00H
;   MOV A,#80H  -> instrukcja (powrót do DDRAM)
;   MOV A,#0    -> dana: wyświetl znak nr 0`,
  },

  // =========================================================================
  // III. ZADANIA
  // =========================================================================
  {
    id: 'III-1', g: 'III', n: 1,
    q: 'Napisz przykład prostej pętli, w której 10 razy zapala się dioda LED, a następnie 5 razy włącza się BUZZER.',
    short:
      'Dioda TEST jest na linii **P1.7**, a buzzer na **P1.5** – obie aktywne stanem **0** (`CLR` włącza, `SETB` wyłącza), więc wystarczą dwie pętle z licznikiem w rejestrze i rozkazem **`DJNZ`**. Pierwsza pętla 10 razy zapala i gasi diodę z opóźnieniem, druga 5 razy włącza i wyłącza buzzer.',
    long:
      'W DSM-51 **dioda TEST** jest podłączona do **P1.7**, a **buzzer** do **P1.5**; oba urządzenia włącza **stan niski** (po RESET porty są w stanie 1, więc są wyłączone). Licznik powtórzeń ładuje się do rejestru (np. `MOV R2,#10`), a pętlę zamyka rozkaz `DJNZ R2,etykieta`, który zmniejsza rejestr i skacze, dopóki nie osiągnie zera. Między zapaleniem a zgaszeniem potrzebne jest **opóźnienie**, inaczej oko nic nie zobaczy – można użyć podprogramu systemowego `DELAY_100MS` (czas = A × 100 ms) albo własnej pętli z `DJNZ`. Po 10 mignięciach diody ten sam schemat powtarza się 5 razy dla buzzera, a program kończy się pętlą `SJMP $`.',
    code: `        LJMP START
        ORG  100H
START:  MOV  R2,#10          ;10 razy dioda
LED:    CLR  P1.7            ;zapal diodę TEST
        MOV  A,#3
        LCALL DELAY_100MS    ;300 ms
        SETB P1.7            ;zgaś diodę
        MOV  A,#3
        LCALL DELAY_100MS
        DJNZ R2,LED          ;powtórz 10 razy

        MOV  R2,#5           ;5 razy buzzer
BUZ:    CLR  P1.5            ;włącz buzzer
        MOV  A,#3
        LCALL DELAY_100MS
        SETB P1.5            ;wyłącz buzzer
        MOV  A,#3
        LCALL DELAY_100MS
        DJNZ R2,BUZ          ;powtórz 5 razy

STOP:   SJMP STOP`,
    note: '`DELAY_100MS` to podprogram systemowy DSM-51 (adres 8112H, opóźnienie A × 100 ms) – asembler DSM51ASS zna jego nazwę. Jeśli prowadzący wymaga własnej pętli opóźniającej, zamiast niego wstaw np. `MOV R6,#200` / `L1: MOV R7,#250` / `DJNZ R7,$` / `DJNZ R6,L1` (≈ 110 ms).',
  },
  {
    id: 'III-2', g: 'III', n: 2,
    q: 'Napisz przykład prostej pętli, która wyzeruje komórki pamięci RAM od adresu 25hex do 43hex.',
    short:
      'Trzeba wyzerować **43H − 25H + 1 = 1FH = 31 komórek**, więc do **R0** wpisuje się adres początkowy 25H, do licznika R2 – 31, a w pętli zapisuje się zero **adresowaniem pośrednim `MOV @R0,A`**, zwiększa R0 i zamyka pętlę `DJNZ R2`. Zamiast licznika można też porównywać adres: `CJNE R0,#44H,PETLA`.',
    long:
      'Do kolejnych komórek najwygodniej odwoływać się **adresowaniem pośrednim** – adres komórki jest w rejestrze R0 (lub R1), więc ten sam rozkaz `MOV @R0,A` w każdym obiegu pętli trafia w inną komórkę. Liczba komórek to **43H − 25H + 1 = 1FH = 31** (trzeba pamiętać o „+1”, bo zerujemy obie komórki brzegowe). Akumulator zeruje się raz przed pętlą (`CLR A`), a w pętli: zapis zera, `INC R0` (następny adres) i `DJNZ R2,PETLA` (31 obiegów). Wariant z `CJNE R0,#44H,PETLA` kończy pętlę, gdy adres przekroczy 43H – oba rozwiązania są poprawne.',
    code: `        MOV  R0,#25H         ;adres pierwszej komórki
        MOV  R2,#1FH         ;43H-25H+1 = 31 komórek
        CLR  A               ;A = 0
PETLA:  MOV  @R0,A           ;zeruj komórkę wskazaną przez R0
        INC  R0              ;następny adres
        DJNZ R2,PETLA        ;powtórz 31 razy

; wariant bez licznika:
;       MOV  R0,#25H
;       CLR  A
;PETLA: MOV  @R0,A
;       INC  R0
;       CJNE R0,#44H,PETLA`,
  },
  {
    id: 'III-3', g: 'III', n: 3,
    q: 'Napisz, jakie wartości zostają zapisane na stosie oraz w SP i PC po rozkazie LCALL (na dowolnie wybranym przykładzie z rozkazem LCALL).',
    short:
      'Przykład: SP = 07H (stan po RESET), pod adresem **0120H** stoi rozkaz **`LCALL 0200H`** (3 bajty), więc adres powrotu to **0123H**. Po wykonaniu: **(08H) = 23H** (młodszy bajt), **(09H) = 01H** (starszy bajt), **SP = 09H**, **PC = 0200H**; po `RET` będzie znów PC = 0123H i SP = 07H.',
    long:
      'Weźmy SP = 07H i rozkaz `LCALL 0200H` umieszczony pod adresem **0120H**; zajmuje on 3 bajty (0120H–0122H), więc po jego pobraniu **PC = 0123H** – to adres powrotu. Procesor zwiększa SP do **08H** i zapisuje tam **23H** (młodszy bajt PC), potem zwiększa SP do **09H** i zapisuje tam **01H** (starszy bajt PC). Na koniec do PC trafia adres podprogramu, więc **PC = 0200H, SP = 09H**, a na stosie leżą bajty 23H, 01H. Rozkaz `RET` na końcu podprogramu zdejmuje 01H i 23H do PC (**PC = 0123H**) i zmniejsza SP z powrotem do **07H**.',
    table: {
      head: ['', 'przed LCALL', 'po LCALL', 'po RET'],
      rows: [
        ['PC', '0120H (LCALL)', '**0200H**', '0123H'],
        ['SP', '07H', '**09H**', '07H'],
        ['RAM 08H', '?', '**23H** (PC młodszy)', '23H (nieaktualne)'],
        ['RAM 09H', '?', '**01H** (PC starszy)', '01H (nieaktualne)'],
      ],
    },
    code: `        ORG  0120H
        LCALL PODPR          ;0120H: 12 02 00  (3 bajty)
        NOP                  ;0123H: tu wróci RET
        ...
        ORG  0200H
PODPR:  CPL  P1.7            ;treść podprogramu
        RET`,
  },
  {
    id: 'III-4', g: 'III', n: 4,
    q: 'W strukturę algorytmu opisującego przykład obsługi wyświetlacza 7-seg (str. 108) wpisz w miejsce opisu konkretne rozkazy z przykładu odpowiadające za działanie opisane w algorytmie (zamiast opisu i warunków wstawić: rozkazy, skoki, etykiety).',
    short:
      'Każdemu blokowi algorytmu odpowiadają rozkazy: **początek cyklu** – `MOV R1,#30H` i `MOV R2,#01H` (adres kodów i pierwszy wskaźnik), **wygaszenie** – `SETB P1.6`, **wybór wskaźnika** – `MOV A,R2` + `MOVX @DPTR,A` pod CSDS, **dane** – `MOV A,@R1` + `MOVX @DPTR,A` pod CSDB, **włączenie** – `CLR P1.6`, **odczekanie** – `LCALL` pętli opóźniającej. **Przejście do następnego wskaźnika** to `INC R1` i `RL A`, a **warunek „czy był ostatni wskaźnik?”** to skok `CJNE A,#40H,LOOP` (nie – kolejny wskaźnik, tak – `SJMP NOWY`, czyli od początku).',
    long:
      'Algorytm sekwencyjnego wyświetlania ma pętlę: ustaw wskaźnik początkowy → wygaś → wybierz wskaźnik → wyślij jego kod → włącz → czekaj → przejdź dalej → sprawdź, czy koniec. **Ustawienie początku** realizują `MOV R1,#30H` (kody cyfr w RAM od 30H) i `MOV R2,#00000001B` (wskaźnik 1) pod etykietą `NOWY`; **wygaszenie** to `SETB P1.6`, **wybór wskaźnika** – `MOV DPTR,#WSK`, `MOV A,R2`, `MOVX @DPTR,A`, a **wysłanie danych** – `MOV DPTR,#DANE`, `MOV A,@R1`, `MOVX @DPTR,A`. **Włączenie i świecenie** to `CLR P1.6` i `LCALL CZEKAJ` (ok. 1 ms), **przejście do następnego** to `INC R1` oraz obrót jedynki w lewo `MOV A,R2` / `RL A` / `MOV R2,A`. **Romb decyzyjny** zastępuje `CJNE A,#01000000B,LOOP` – dopóki jedynka nie dojdzie do bitu 6, skok na `LOOP` (kolejny wskaźnik), a po 6 wskaźnikach `SJMP NOWY` zaczyna cykl od nowa.',
    table: {
      head: ['Blok algorytmu', 'Rozkazy / etykiety'],
      rows: [
        ['START – adres kodów, wskaźnik 1', '`NOWY: MOV R1,#30H` · `MOV R2,#01H`'],
        ['Wygaś wyświetlacz', '`LOOP: SETB P1.6`'],
        ['Wpisz wybór wskaźnika (CSDS)', '`MOV DPTR,#WSK` · `MOV A,R2` · `MOVX @DPTR,A`'],
        ['Wpisz kod cyfry (CSDB)', '`MOV DPTR,#DANE` · `MOV A,@R1` · `MOVX @DPTR,A`'],
        ['Włącz wyświetlacz', '`CLR P1.6`'],
        ['Odczekaj ~1 ms', '`LCALL CZEKAJ`'],
        ['Następny kod i następny wskaźnik', '`INC R1` · `MOV A,R2` · `RL A` · `MOV R2,A`'],
        ['Czy był ostatni (6.) wskaźnik?', 'NIE: `CJNE A,#40H,LOOP` · TAK: `SJMP NOWY`'],
      ],
    },
    code: `${DEFS}

        LJMP START
        ORG  100H
START:  MOV  30H,#06H        ;kody cyfr 1..6 do RAM 30H..35H
        MOV  31H,#5BH
        MOV  32H,#4FH
        MOV  33H,#66H
        MOV  34H,#6DH
        MOV  35H,#7DH
NOWY:   MOV  R1,#30H         ;adres kodu pierwszej cyfry
        MOV  R2,#00000001B   ;wybór wskaźnika 1
LOOP:   SETB P1.6            ;wygaś wyświetlacz
        MOV  DPTR,#WSK
        MOV  A,R2
        MOVX @DPTR,A         ;wybierz wskaźnik
        MOV  DPTR,#DANE
        MOV  A,@R1
        MOVX @DPTR,A         ;wyślij kod cyfry
        CLR  P1.6            ;włącz wyświetlacz
        LCALL CZEKAJ         ;świeć ok. 1 ms
        INC  R1              ;następny kod
        MOV  A,R2
        RL   A               ;następny wskaźnik
        MOV  R2,A
        CJNE A,#01000000B,LOOP ;jeszcze nie 6 wskaźników
        SJMP NOWY            ;od początku

CZEKAJ: MOV  R7,#2           ;ok. 1 ms (11,0592 MHz)
C1:     MOV  R6,#229
        DJNZ R6,$
        DJNZ R7,C1
        RET`,
    note: 'Algorytmu ze str. 108 (książka P. Gałki) nie ma w materiałach w repozytorium – listing to poprawny program o tej samej strukturze (L06, przykład 3: kody w RAM od 30H, bufory CSDS/CSDB, P1.6). Przed zaliczeniem porównaj etykiety i kolejność bloków z rysunkiem w książce i ewentualnie przepisz nazwy etykiet z książki.',
  },
  {
    id: 'III-5', g: 'III', n: 5,
    q: 'Jak zadanie 4, tylko dla algorytmu ze str. 118 dla klawiatury przeglądanej sekwencyjnie.',
    short:
      'To ta sama pętla przeglądania wyświetlacza, w której **po włączeniu każdego wskaźnika i odczekaniu** dochodzi blok **„czy klawisz tego wskaźnika jest wciśnięty?”** – realizowany rozkazem **`JNB P3.5,DALEJ`** (nie wciśnięty – idź dalej) – oraz blok reakcji, np. `MOV KLAWISZ,R3` (zapamiętanie numeru klawisza) lub `CLR P1.5`. Pozostałe bloki są jak w zadaniu 4: `SETB P1.6`, wybór przez CSDS (`MOVX`), kod przez CSDB, `CLR P1.6`, `LCALL CZEKAJ`, przejście `RL A` i warunek końca `CJNE A,#40H,LOOP`.',
    long:
      'Algorytm obsługi klawiatury sekwencyjnej rozszerza przeglądanie wyświetlacza, bo ten sam bit w CSDS wybiera jednocześnie wskaźnik i klawisz. **Początek** to `NOWY: MOV R1,#30H`, `MOV R2,#01H` i `MOV R3,#1` (numer klawisza), a **wybór wskaźnika/klawisza, wysłanie kodu, włączenie i odczekanie** – jak w zadaniu 4 (`SETB P1.6`, `MOVX` do WSK i DANE, `CLR P1.6`, `LCALL CZEKAJ`). **Romb „czy klawisz wciśnięty?”** to rozkaz `JNB P3.5,DALEJ` (P3.5 = 0 – nie wciśnięty, pomiń reakcję), a **blok reakcji** to np. `MOV KLAWISZ,R3` – zapamiętanie numeru klawisza (1 – Enter, 2 – Esc, 3 – →, 4 – ↑, 5 – ↓, 6 – ←) i włączenie buzzera `CLR P1.5`. **Przejście dalej i warunek końca** to `DALEJ: INC R1`, `INC R3`, `RL A` i `CJNE A,#40H,LOOP`, a po pełnym cyklu `SJMP NOWY`; w pełnej wersji dodaje się jeszcze eliminację drgań (klawisz musi być wciśnięty przez kilka cykli, ok. 10 ms).',
    table: {
      head: ['Blok algorytmu', 'Rozkazy / etykiety'],
      rows: [
        ['START – pierwszy wskaźnik/klawisz', '`NOWY: MOV R1,#30H` · `MOV R2,#01H` · `MOV R3,#1`'],
        ['Wygaś, wybierz wskaźnik i klawisz', '`LOOP: SETB P1.6` · `MOV A,R2` · `MOVX @DPTR,A` (WSK)'],
        ['Wyślij kod, włącz, odczekaj', '`MOV A,@R1` · `MOVX @DPTR,A` (DANE) · `CLR P1.6` · `LCALL CZEKAJ`'],
        ['Czy klawisz wciśnięty (P3.5 = 1)?', 'NIE: `JNB P3.5,DALEJ`'],
        ['TAK – reakcja na klawisz', '`MOV KLAWISZ,R3` · `CLR P1.5`'],
        ['Następny wskaźnik/klawisz', '`DALEJ: INC R1` · `INC R3` · `MOV A,R2` · `RL A` · `MOV R2,A`'],
        ['Czy ostatni wskaźnik?', 'NIE: `CJNE A,#40H,LOOP` · TAK: `SJMP NOWY`'],
      ],
    },
    code: `${DEFS}
KLAWISZ EQU 40H              ;numer ostatnio wciśniętego klawisza

        LJMP START
        ORG  100H
START:  MOV  KLAWISZ,#0
        ;(kody cyfr wpisane do RAM 30H..35H – jak w zad. 4)
NOWY:   MOV  R1,#30H         ;adres kodu pierwszej cyfry
        MOV  R2,#00000001B   ;wskaźnik 1 = klawisz 1 (Enter)
        MOV  R3,#1           ;numer klawisza
LOOP:   SETB P1.6            ;wygaś
        MOV  DPTR,#WSK
        MOV  A,R2
        MOVX @DPTR,A         ;wybierz wskaźnik i klawisz
        MOV  DPTR,#DANE
        MOV  A,@R1
        MOVX @DPTR,A         ;kod cyfry
        CLR  P1.6            ;włącz
        LCALL CZEKAJ         ;ok. 1 ms
        JNB  P3.5,DALEJ      ;0 = klawisz nie wciśnięty
        MOV  KLAWISZ,R3      ;1 = wciśnięty: zapamiętaj numer
        CLR  P1.5            ;i włącz buzzer
DALEJ:  INC  R1
        INC  R3
        MOV  A,R2
        RL   A               ;następny wskaźnik/klawisz
        MOV  R2,A
        CJNE A,#01000000B,LOOP
        SETB P1.5            ;koniec cyklu – wyłącz buzzer
        SJMP NOWY

CZEKAJ: MOV  R7,#2
C1:     MOV  R6,#229
        DJNZ R6,$
        DJNZ R7,C1
        RET`,
    note: 'Algorytmu ze str. 118 (Gałka, L07 przykład 4) nie ma w materiałach w repozytorium – listing realizuje opisany w skrypcie mechanizm (wybór klawisza przez CSDS, odczyt P3.5, 1 = wciśnięty). Porównaj bloki z rysunkiem w książce; buzzer brzęczy, dopóki klawisz jest trzymany.',
  },

  // =========================================================================
  // IV. ZNAJOMOŚĆ DOKUMENTACJI TECHNICZNEJ
  // =========================================================================
  {
    id: 'IV-1', g: 'IV', n: 1,
    q: 'Pokaż na schemacie ideowym: 8051',
    short:
      'To największy układ na schemacie – mikrokontroler **80C51 w obudowie 40-nóżkowej**, z dołączonym **rezonatorem kwarcowym 11,0592 MHz** (wyprowadzenia XTAL1, XTAL2) i układem RESET. Rozpoznasz go po opisach wyprowadzeń **P0.0–P0.7 (AD0–AD7), P2.0–P2.7 (A8–A15), P1.x, P3.x (RxD, TxD, INT0, INT1, T0, T1, WR, RD) oraz ALE, PSEN, EA**.',
    long:
      'Mikrokontroler to układ **80C51 (40 wyprowadzeń)** – centrum schematu, od którego rozchodzą się wszystkie szyny. Obok niego jest **kwarc 11,0592 MHz** z dwoma kondensatorami (XTAL1, XTAL2) i obwód **RESET** (kondensator + rezystor/przycisk). **Port P0** pracuje jako multipleksowana szyna danych i młodszych adresów (AD0–AD7), **P2** daje starsze adresy A8–A15, linie **P3.6/P3.7** to sygnały WR i RD, a **PSEN** odczytuje pamięć programu; **EA** jest podłączone do masy, bo program wykonywany jest z zewnętrznej pamięci. Do linii portu P1 dochodzą bezpośrednio urządzenia DSM-51 – dioda TEST (P1.7), buzzer (P1.5), włączanie wyświetlacza (P1.6) – a do P3 łącze szeregowe (P3.0, P3.1) i linia klawiatury sekwencyjnej (P3.5).',
  },
  {
    id: 'IV-2', g: 'IV', n: 2,
    q: 'Pokaż na schemacie ideowym: RAM',
    short:
      'To **układ statycznej pamięci RAM 32 kB** (np. typu 62256) dołączony do **szyny danych D0–D7** i **szyny adresowej A0–A14**. Rozpoznasz go po wejściach **WE (zapis) połączonym z WR procesora, OE (odczyt) połączonym z RD** oraz wejściu wyboru **CS** sterowanym z dekodera adresów.',
    long:
      'Pamięć RAM w DSM-51 ma **32 kB** i jest układem statycznym (typowo 62256, 28 wyprowadzeń). Jej wyprowadzenia danych **D0–D7** idą do szyny danych (port P0), a adresowe **A0–A14** – młodsze z zatrzasku adresu, starsze z portu P2. Sygnały sterujące to **WE (write enable) ← WR (P3.6)** i **OE (output enable) ← RD (P3.7)** – w zależności od trybu pracy systemu może być też odczytywana sygnałem PSEN, bo do RAM ładuje się program z PC. Wejście **CS (chip select)** jest sterowane z **dekodera adresów**, który włącza RAM tylko dla jej zakresu adresów.',
  },
  {
    id: 'IV-3', g: 'IV', n: 3,
    q: 'Pokaż na schemacie ideowym: ROM',
    short:
      'To **pamięć EPROM 32 kB** (np. typu 27C256) zawierająca program monitora i podprogramy systemowe DSM-51, dołączona do **szyny danych D0–D7** i **adresowej A0–A14**. Rozpoznasz ją po tym, że jej wejście odczytu **OE jest sterowane sygnałem PSEN** (odczyt pamięci programu), a wybór **CE/CS – z dekodera adresów**.',
    long:
      'Pamięć programu to **EPROM 32 kB** (typowo 27C256, 28 wyprowadzeń, kasowana UV), w której jest zapisany program systemowy DSM-51 – m.in. ładowanie programów z PC i podprogramy `LCD_INIT`, `WRITE_DATA`, `DELAY_MS`, `WAIT_KEY` (adresy od 8100H). Wyprowadzenia **D0–D7** łączą się z szyną danych, a **A0–A14** z szyną adresową (młodsze adresy z zatrzasku, starsze z P2). W odróżnieniu od RAM-u nie ma wejścia zapisu, a jej wyjście włącza **PSEN** – sygnał odczytu pamięci programu z 8051. Wejście **CE (chip enable)** sterowane jest przez **dekoder adresów**.',
  },
  {
    id: 'IV-4', g: 'IV', n: 4,
    q: 'Pokaż na schemacie ideowym: dekoder adresów',
    short:
      'W DSM-51 dekoderem adresów jest **programowalny układ GAL 16V8**, do którego wejść dochodzą **starsze linie adresowe** (i sygnały RD, WR, PSEN), a z wyjść wychodzą **sygnały wyboru CS** dla pamięci i urządzeń. Rozpoznasz go po wyjściach opisanych nazwami urządzeń: **CSIC, CSDA, CSAD, CSMX, CSKB, CS55, CSDS, CSDB, CSLCD, CSX**.',
    long:
      'Dekoder adresów na podstawie adresu wystawionego przez procesor **wybiera, który układ ma odpowiadać na szynie** – tak, by w danej chwili tylko jeden układ wystawiał dane. W DSM-51 jest to **układ GAL 16V8**, któremu wejściami są starsze linie adresowe z P2 i zatrzasku oraz sygnały sterujące (RD, WR, PSEN), a wyjściami **sygnały CS (chip select)** pamięci RAM, EPROM i urządzeń wejścia/wyjścia. Urządzenia leżą w przestrzeni **FF00H–FFFFH** (P2 = FFH) i mają adresy: CSIC 00H, CSDA 08H, CSAD 10H, CSMX 18H, CSKB 20H, CS55 28H, CSDS 30H, CSDB 38H, CSMOD 40H, LCD 80H, CSX C0H. Dekoder ma też tryby pracy przełączane zapisem pod **CSMOD (FF40H)**.',
  },
  {
    id: 'IV-5', g: 'IV', n: 5,
    q: 'Pokaż na schemacie ideowym: sterownik przerwań',
    short:
      'Sterownik przerwań to drugi **układ GAL 16V8**, który zbiera zgłoszenia przerwań od urządzeń systemu (np. łącza COM2, magistrali zewnętrznej) i **podaje je na wejścia INT0 (P3.2) i INT1 (P3.3)** mikrokontrolera. Rozpoznasz go po połączeniu z tymi liniami i po sygnale wyboru **CSIC (adres FF00H)**, przez który procesor odczytuje i ustawia jego rejestr.',
    long:
      '8051 ma tylko dwa wejścia przerwań zewnętrznych, a w DSM-51 urządzeń mogących zgłosić przerwanie jest więcej – dlatego dodano **sterownik przerwań** zrealizowany w **układzie GAL 16V8**. Na jego wejścia dochodzą sygnały przerwań od urządzeń (np. łącza szeregowego **COM2**, złącza magistrali zewnętrznej), a jego wyjścia są połączone z liniami **INT0 i INT1** procesora (przy standardowym zaprogramowaniu wejście z COM2 jest praktycznie bezpośrednio podłączone do INT0). Procesor komunikuje się ze sterownikiem przez rejestr wybierany sygnałem **CSIC (FF00H)** – może odczytać, które urządzenie zgłosiło przerwanie, i skasować zgłoszenie. Na schemacie znajdziesz go więc po połączeniach do P3.2/P3.3 i po wejściu CSIC z dekodera adresów.',
  },
  {
    id: 'IV-6', g: 'IV', n: 6,
    q: 'Pokaż na schemacie ideowym: szynę adresową',
    short:
      'Szyna adresowa to **16 linii A0–A15**: młodsze **A0–A7** pochodzą z **zatrzasku (rejestru typu 573/373)**, który zapamiętuje adres z portu P0 w chwili impulsu **ALE**, a starsze **A8–A15** wychodzą wprost z **portu P2**. Na schemacie to linie (często narysowane jako gruba magistrala) opisane A0…A15, idące do pamięci, dekodera adresów i urządzeń.',
    long:
      'Szyna adresowa jest **jednokierunkowa** – adres wystawia tylko procesor – i ma **16 bitów**, co daje 64 kB przestrzeni. Ponieważ **port P0 przesyła na przemian adres i dane**, młodszy bajt adresu jest zatrzaskiwany w **rejestrze-zatrzasku (typowo 74HC573/373)** sterowanym sygnałem **ALE** z 8051 – na jego wyjściach są linie **A0–A7**. Starszy bajt **A8–A15** daje bezpośrednio **port P2**. Linie te idą do wejść adresowych RAM i EPROM, do dekodera adresów (wybór układu) oraz do urządzeń – np. A0/A1 wybierają zestaw klawiatury matrycowej i rejestry LCD.',
  },
  {
    id: 'IV-7', g: 'IV', n: 7,
    q: 'Pokaż na schemacie ideowym: szynę danych',
    short:
      'Szyna danych to **8 linii D0–D7**, wychodzących z **portu P0** mikrokontrolera (AD0–AD7) i dochodzących do pamięci RAM, EPROM, zatrzasku adresu oraz wszystkich urządzeń wejścia/wyjścia (bufory wyświetlacza, klawiatury, LCD, 8255, przetworniki). Jest **dwukierunkowa** – procesor przez nią zapisuje dane (sygnał WR) i je odczytuje (RD, PSEN).',
    long:
      'Szyna danych ma **8 bitów (D0–D7)**, bo 8051 jest procesorem 8-bitowym, i fizycznie są to linie **portu P0**, który w pierwszej fazie cyklu wystawia młodszy bajt adresu (zatrzaskiwany przez ALE), a w drugiej przesyła dane. Jest **dwukierunkowa**: przy zapisie (`MOVX @DPTR,A` – sygnał WR) dane płyną z procesora do układu, a przy odczycie (RD lub PSEN) z układu do procesora. Na schemacie poprowadzona jest do **wejść zatrzasku adresu, pamięci RAM i EPROM, buforów CSDS/CSDB, buforów klawiatury CSKB0/CSKB1, modułu LCD, układu 8255, przetworników C/A i A/C**. Układy, które tylko podają dane na szynę (np. bufory klawiatury), muszą mieć **wyjścia trójstanowe**, by nie zakłócać innych układów.',
  },
  {
    id: 'IV-8', g: 'IV', n: 8,
    q: 'Pokaż na schemacie ideowym: diodę LED TEST',
    short:
      '**Dioda TEST** jest podłączona do linii **P1.7** mikrokontrolera (przez rezystor ograniczający prąd / element sterujący) i świeci, gdy linia jest w **stanie 0**. Na schemacie szukaj diody świecącej opisanej **TEST**, połączonej z wyprowadzeniem P1.7 (nóżka 8 układu 80C51).',
    long:
      'Dioda TEST to najprostsze urządzenie wyjściowe DSM-51, sterowane **bezpośrednio linią portu P1.7**, bez udziału szyny. Jest włączona tak, że **stan 0 na P1.7 zapala diodę** (`CLR P1.7`), a stan 1 ją gasi – dlatego po RESET (porty w stanie 1) dioda nie świeci. Na schemacie znajdziesz ją jako diodę LED opisaną **TEST** z **rezystorem szeregowym** ograniczającym prąd, połączoną z wyprowadzeniem P1.7 (nóżka 8 w obudowie DIP40). Często służy do sprawdzania działania programu, np. mrugania w przerwaniu od timera.',
  },
  {
    id: 'IV-9', g: 'IV', n: 9,
    q: 'Pokaż na schemacie ideowym: buzzer',
    short:
      '**Buzzer** (brzęczyk) jest sterowany linią **P1.5** mikrokontrolera – zwykle przez tranzystor, bo sama linia portu nie da wystarczającego prądu – i włącza się **stanem 0** (`CLR P1.5`). Na schemacie szukaj elementu opisanego **BUZZER**, połączonego (przez tranzystor i rezystor bazy) z wyprowadzeniem P1.5 (nóżka 6 układu 80C51).',
    long:
      'Buzzer to sygnalizator dźwiękowy sterowany **bezpośrednio linią portu P1.5**. Podobnie jak dioda TEST, jest aktywny **stanem niskim**: `CLR P1.5` włącza dźwięk, `SETB P1.5` go wyłącza (po RESET jest cicho). Ponieważ pobiera większy prąd niż dioda, na schemacie zwykle jest **sterowany przez tranzystor** (klucz), a od strony procesora połączony z wyprowadzeniem **P1.5 (nóżka 6 w DIP40)**. Szukaj symbolu brzęczyka z opisem **BUZZER** lub **BZ** w pobliżu tranzystora i zasilania.',
  },
  {
    id: 'IV-10', g: 'IV', n: 10,
    q: 'Pokaż na schemacie ideowym: wyświetlacz 7-seg i dwa rejestry sterujące',
    short:
      'Wyświetlacz to **6 wskaźników 7-segmentowych + zestaw diod LED**, sterowany przez **dwa rejestry (zatrzaski) dołączone do szyny danych**: **CSDS (FF30H) – wybór wskaźnika** i **CSDB (FF38H) – dane segmentów**, z tranzystorowymi/scalonymi driverami prądu. Rejestry rozpoznasz po wejściach zapisu sterowanych sygnałami **CSDS i CSDB** z dekodera adresów, a całość włącza linia **P1.6**.',
    long:
      'Na schemacie wyświetlacz to **6 wskaźników 7-segmentowych** (plus diody świecące traktowane jako siódmy wskaźnik) połączonych tak, że **segmenty a–g i kropka są wspólne** dla wszystkich wskaźników, a każdy wskaźnik ma osobną linię wyboru. Sterują nim **dwa 8-bitowe rejestry wyjściowe (zatrzaski) zapisywane z szyny danych**: **CSDS (adres FF30H) – bufor wyboru wskaźnika**, którego bity przez drivery włączają kolejne wskaźniki, i **CSDB (FF38H) – bufor danych wskaźnika**, którego bity przez drivery zasilają segmenty. Wejścia zapisu tych rejestrów dostają sygnały **CSDS i CSDB z dekodera adresów** (aktywowane razem z WR przy rozkazie `MOVX`). Wyświetlanie zezwala linia **P1.6** (0 = włączony), a wyjścia rejestru CSDS służą też do wyboru klawiszy klawiatury sekwencyjnej.',
  },
  {
    id: 'IV-11', g: 'IV', n: 11,
    q: 'Pokaż na schemacie ideowym: klawiaturę przeglądaną sekwencyjnie',
    short:
      'Klawiatura sekwencyjna to **6 przycisków (Enter, Esc, →, ↑, ↓, ←)**, z których każdy jest jednym końcem dołączony do **wyjścia rejestru wyboru wskaźnika CSDS**, a drugim do **wspólnej linii wejściowej P3.5 (T1)** mikrokontrolera. Na schemacie szukaj więc przycisków połączonych z liniami wyboru wskaźników (wyjścia CSDS) i zbiegających się na jednej linii do P3.5.',
    long:
      'Ta klawiatura nie ma własnego rejestru – wykorzystuje **wyjścia bufora wyboru wskaźnika CSDS** wyświetlacza 7-segmentowego. Każdy z **6 klawiszy** łączy jedną linię wyboru wskaźnika (bit 0 – Enter, bit 1 – Esc, bit 2 – →, bit 3 – ↑, bit 4 – ↓, bit 5 – ←) ze **wspólną linią** doprowadzoną (przez elementy separujące/rezystor) do wejścia **P3.5 = T1** mikrokontrolera. Gdy program ustawi w CSDS bit danego wskaźnika i klawisz jest wciśnięty, na P3.5 pojawia się **stan 1**. Ponieważ linia P3.5 to także wejście licznika T1, wciskanie tych klawiszy może zwiększać stan Timera 1 w trybie licznika.',
  },
  {
    id: 'IV-12', g: 'IV', n: 12,
    q: 'Pokaż na schemacie ideowym: klawiaturę matrycową i jej rejestry',
    short:
      'Klawiatura matrycowa to **16 klawiszy** odczytywanych przez **dwa bufory wejściowe z wyjściami trójstanowymi**, dołączone do szyny danych i wybierane sygnałem **CSKB z dekodera adresów** oraz liniami adresowymi **A0/A1**: **CSKB0 (FF21H) – klawisze 0–7** i **CSKB1 (FF22H) – klawisze 8–15**. Na schemacie szukaj matrycy przycisków połączonej z buforami (typu 244/541), których wyjścia idą na D0–D7.',
    long:
      'Klawisze są połączone w **matrycę**: linie adresowe **A0 i A1** (stan 0 aktywuje zestaw) wybierają jedną z dwóch grup po 8 klawiszy, a stan wybranej grupy trafia przez **bufor trójstanowy** na **szynę danych D0–D7**. Rejestry (porty wejściowe) to **CSKB0 – adres FF21H (A1 = 0, A0 = 1), klawisze 0–7** i **CSKB1 – FF22H (A1 = 1, A0 = 0), klawisze 8–15**; włącza je sygnał **CSKB z dekodera adresów** razem z **RD** przy rozkazie `MOVX A,@DPTR`. Linie klawiszy mają **rezystory podciągające**, dlatego **klawisz zwolniony daje bit 1, a wciśnięty – 0**. Na schemacie rozpoznasz ją po przyciskach połączonych w wiersze/kolumny, rezystorach podciągających i układzie bufora podłączonym do szyny danych.',
  },
  {
    id: 'IV-13', g: 'IV', n: 13,
    q: 'Pokaż na schemacie ideowym: wyświetlacz LCD',
    short:
      'Wyświetlacz LCD to **moduł ze sterownikiem HD44780** dołączony przez złącze do **szyny danych D0–D7**, z wejściami **RS ← A0** (instrukcja/dana), **R/W ← A1** (zapis/odczyt) i **E** sterowanym z dekodera adresów (zakres **FF80H–FF83H**). Na schemacie szukaj złącza LCD z liniami D0–D7, RS, R/W, E, zasilaniem i **potencjometrem kontrastu** (wejście V0).',
    long:
      'LCD to gotowy **moduł alfanumeryczny ze sterownikiem HD44780**, który na schemacie zwykle jest narysowany jako **złącze** (14–16 styków), a nie jako pojedynczy układ. Jego 8 linii danych **D0–D7** jest dołączonych do szyny danych procesora, a linie sterujące wynikają z adresów: **FF80H – zapis instrukcji, FF81H – zapis danych, FF82H – odczyt stanu, FF83H – odczyt danych**, czyli linia adresowa **A0 steruje wejściem RS** (0 – instrukcja/stan, 1 – dane), a **A1 – wejściem R/W** (0 – zapis, 1 – odczyt). Wejście zezwolenia **E** dostaje impuls z **dekodera adresów** przy dostępie do zakresu FF80H–FF83H. Na złączu są też zasilanie (VDD, VSS) i **wejście kontrastu V0 z potencjometrem**, a często podświetlenie (A, K).',
  },
]

export const qById = (id) => QUESTIONS.find((x) => x.id === id)
