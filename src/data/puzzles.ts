import type { Puzzle, SlotRuleKind, Suit, TileCard } from '../types/game';

export const SUIT_META: Record<
  Suit,
  { symbol: string; name: string; colorClass: string; inkHex: string }
> = {
  diamond: {
    symbol: '◆',
    name: 'Mosiądz',
    colorClass: 'text-[#B37412]',
    inkHex: '#B37412',
  },
  circle: {
    symbol: '●',
    name: 'Kobalt',
    colorClass: 'text-[#1D4ED8]',
    inkHex: '#1D4ED8',
  },
  triangle: {
    symbol: '▲',
    name: 'Szałwia',
    colorClass: 'text-[#15803D]',
    inkHex: '#15803D',
  },
  square: {
    symbol: '■',
    name: 'Lak',
    colorClass: 'text-[#B91C1C]',
    inkHex: '#B91C1C',
  },
};

export const PUZZLES: Puzzle[] = [
  {
    id: 'p01',
    title: 'Kawiarniany szlak',
    difficulty: 'Standardowy',
    startAnchor: 'CZARNA',
    endAnchor: 'GÓRA',
    closingLinkPhrase: 'ZIELONA GÓRA',
    solution: [
      { id: 'p01-s1', word: 'KAWA', suit: 'diamond' },
      { id: 'p01-s2', word: 'MROŻONA', suit: 'circle' },
      { id: 'p01-s3', word: 'HERBATA', suit: 'triangle' },
      { id: 'p01-s4', word: 'ZIELONA', suit: 'square' },
    ],
    decoys: [
      { id: 'p01-d1', word: 'DZIURA', suit: 'diamond' },
      { id: 'p01-d2', word: 'MLECZNA', suit: 'circle' },
      { id: 'p01-d3', word: 'CYTRYNA', suit: 'triangle' },
      { id: 'p01-d4', word: 'WYSPA', suit: 'square' },
    ],
    slots: [
      {
        rule: { type: 'suitAndLength', suit: 'diamond', length: 4 },
        label: '◆ Mosiądz · 4 litery',
        bridgeClue: 'Aromatyczny napar parzony o poranku bez dodatku mleka.',
        linkPhrase: 'CZARNA KAWA',
      },
      {
        rule: { type: 'endsWith', letter: 'A' },
        label: 'Kończy się na A',
        bridgeClue: 'Letni napój kawiarniany podawany z kostkami lodu.',
        linkPhrase: 'KAWA MROŻONA',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Orzeźwiający chłodny napar owocowy lub liściasty.',
        linkPhrase: 'MROŻONA HERBATA',
      },
      {
        rule: { type: 'length', length: 7 },
        label: '7 liter',
        bridgeClue: 'Delikatny, niefermentowany napar ceniony za bogactwo antyoksydantów.',
        linkPhrase: 'HERBATA ZIELONA',
      },
    ],
  },
  {
    id: 'p02',
    title: 'Domowe archiwum',
    difficulty: 'Standardowy',
    startAnchor: 'BIAŁY',
    endAnchor: 'KLUB',
    closingLinkPhrase: 'MUZYCZNY KLUB',
    solution: [
      { id: 'p02-s1', word: 'DOM', suit: 'circle' },
      { id: 'p02-s2', word: 'RODZINNY', suit: 'triangle' },
      { id: 'p02-s3', word: 'ALBUM', suit: 'diamond' },
      { id: 'p02-s4', word: 'MUZYCZNY', suit: 'square' },
    ],
    decoys: [
      { id: 'p02-d1', word: 'KRUK', suit: 'circle' },
      { id: 'p02-d2', word: 'DREWNIANY', suit: 'triangle' },
      { id: 'p02-d3', word: 'PAPIER', suit: 'diamond' },
      { id: 'p02-d4', word: 'TEATRALNY', suit: 'square' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 3 },
        label: '3 litery',
        bridgeClue: 'Oficjalna waszyngtońska siedziba prezydenta USA.',
        linkPhrase: 'BIAŁY DOM',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Miejsce dzieciństwa, do którego wraca się we wspomnieniach.',
        linkPhrase: 'DOM RODZINNY',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Gruba księga pełna starych fotografii bliskich.',
        linkPhrase: 'RODZINNY ALBUM',
      },
      {
        rule: { type: 'length', length: 8 },
        label: '8 liter',
        bridgeClue: 'Długogrająca płyta z zestawem utworów jednego wykonawcy.',
        linkPhrase: 'ALBUM MUZYCZNY',
      },
    ],
  },
  {
    id: 'p03',
    title: 'Gwiezdna słodycz',
    difficulty: 'Standardowy',
    startAnchor: 'DROGA',
    endAnchor: 'ŻYCIOWA',
    closingLinkPhrase: 'PRAWDA ŻYCIOWA',
    solution: [
      { id: 'p03-s1', word: 'MLECZNA', suit: 'diamond' },
      { id: 'p03-s2', word: 'CZEKOLADA', suit: 'square' },
      { id: 'p03-s3', word: 'GORZKA', suit: 'triangle' },
      { id: 'p03-s4', word: 'PRAWDA', suit: 'circle' },
    ],
    decoys: [
      { id: 'p03-d1', word: 'KRZYŻOWA', suit: 'diamond' },
      { id: 'p03-d2', word: 'KAWIARNIA', suit: 'square' },
      { id: 'p03-d3', word: 'SŁODKA', suit: 'triangle' },
      { id: 'p03-d4', word: 'HISTORIA', suit: 'circle' },
    ],
    slots: [
      {
        rule: { type: 'suitAndLength', suit: 'diamond', length: 7 },
        label: '◆ Mosiądz · 7 liter',
        bridgeClue: 'Nasza spiralna galaktyka widoczna jako jasna smuga na nocnym niebie.',
        linkPhrase: 'DROGA MLECZNA',
      },
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Łagodna w smaku tabliczka uwielbiana przez dzieci.',
        linkPhrase: 'MLECZNA CZEKOLADA',
      },
      {
        rule: { type: 'startsWith', letter: 'G' },
        label: 'Zaczyna się na G',
        bridgeClue: 'Ciemna tabliczka o wysokiej zawartości kakao.',
        linkPhrase: 'CZEKOLADA GORZKA',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Niewygodny fakt, który trudno zaakceptować bez mrugnięcia okiem.',
        linkPhrase: 'GORZKA PRAWDA',
      },
    ],
  },
  {
    id: 'p04',
    title: 'Morski kurs',
    difficulty: 'Sprytny',
    startAnchor: 'ŚWIEŻA',
    endAnchor: 'PRACA',
    closingLinkPhrase: 'ZAWODOWA PRACA',
    solution: [
      { id: 'p04-s1', word: 'RYBA', suit: 'circle' },
      { id: 'p04-s2', word: 'MORSKA', suit: 'square' },
      { id: 'p04-s3', word: 'CHOROBA', suit: 'triangle' },
      { id: 'p04-s4', word: 'ZAWODOWA', suit: 'diamond' },
    ],
    decoys: [
      { id: 'p04-d1', word: 'WODA', suit: 'circle' },
      { id: 'p04-d2', word: 'SOLNA', suit: 'square' },
      { id: 'p04-d3', word: 'PODRÓŻ', suit: 'triangle' },
      { id: 'p04-d4', word: 'BIUROWA', suit: 'diamond' },
    ],
    slots: [
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Prosto z kutra w nadmorskiej smażalni.',
        linkPhrase: 'ŚWIEŻA RYBA',
      },
      {
        rule: { type: 'suitAndLength', suit: 'square', length: 6 },
        label: '■ Lak · 6 liter',
        bridgeClue: 'Dorsz, śledź lub flądra żyjąca w słonych akwenach.',
        linkPhrase: 'RYBA MORSKA',
      },
      {
        rule: { type: 'length', length: 7 },
        label: '7 liter',
        bridgeClue: 'Dolegliwość dopadająca żeglarzy na rozkołysanym pokładzie.',
        linkPhrase: 'MORSKA CHOROBA',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Schorzenie wywołane szkodliwymi warunkami w miejscu zatrudnienia.',
        linkPhrase: 'CHOROBA ZAWODOWA',
      },
    ],
  },
  {
    id: 'p05',
    title: 'Kamienny most',
    difficulty: 'Standardowy',
    startAnchor: 'STARY',
    endAnchor: 'SEN',
    closingLinkPhrase: 'ZIMOWY SEN',
    solution: [
      { id: 'p05-s1', word: 'MOST', suit: 'diamond' },
      { id: 'p05-s2', word: 'WISZĄCY', suit: 'circle' },
      { id: 'p05-s3', word: 'OGRÓD', suit: 'triangle' },
      { id: 'p05-s4', word: 'ZIMOWY', suit: 'square' },
    ],
    decoys: [
      { id: 'p05-d1', word: 'ZAMEK', suit: 'diamond' },
      { id: 'p05-d2', word: 'KAMIENNY', suit: 'circle' },
      { id: 'p05-d3', word: 'TARAS', suit: 'triangle' },
      { id: 'p05-d4', word: 'WODNY', suit: 'square' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 4 },
        label: '4 litery',
        bridgeClue: 'Zabytkowa przeprawa spinająca dwa brzegi rzeki.',
        linkPhrase: 'STARY MOST',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Konstrukcja podtrzymywana przez stalowe liny rozpięte na pylonach.',
        linkPhrase: 'MOST WISZĄCY',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Słynny starożytny cud z Babilonu pełen tarasowej zieleni.',
        linkPhrase: 'WISZĄCY OGRÓD',
      },
      {
        rule: { type: 'endsWith', letter: 'Y' },
        label: 'Kończy się na Y',
        bridgeClue: 'Przeszklona oranżeria przy domu, w której rośliny kwitną mimo mrozu.',
        linkPhrase: 'OGRÓD ZIMOWY',
      },
    ],
  },
  {
    id: 'p06',
    title: 'Linia frontu',
    difficulty: 'Sprytny',
    startAnchor: 'ZIMNA',
    endAnchor: 'TORBA',
    closingLinkPhrase: 'PODRÓŻNA TORBA',
    solution: [
      { id: 'p06-s1', word: 'WOJNA', suit: 'square' },
      { id: 'p06-s2', word: 'DOMOWA', suit: 'diamond' },
      { id: 'p06-s3', word: 'APTECZKA', suit: 'circle' },
      { id: 'p06-s4', word: 'PODRÓŻNA', suit: 'triangle' },
    ],
    decoys: [
      { id: 'p06-d1', word: 'KREW', suit: 'square' },
      { id: 'p06-d2', word: 'POLOWA', suit: 'diamond' },
      { id: 'p06-d3', word: 'SZUFLADA', suit: 'circle' },
      { id: 'p06-d4', word: 'WALIZKA', suit: 'triangle' },
    ],
    slots: [
      {
        rule: { type: 'suitAndLength', suit: 'square', length: 5 },
        label: '■ Lak · 5 liter',
        bridgeClue: 'Wieloletni stan napięcia między mocarstwami po 1945 roku.',
        linkPhrase: 'ZIMNA WOJNA',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Konflikt zbrojny rozgrywający się wewnątrz jednego państwa.',
        linkPhrase: 'WOJNA DOMOWA',
      },
      {
        rule: { type: 'startsWith', letter: 'A' },
        label: 'Zaczyna się na A',
        bridgeClue: 'Szafka lub pudełko z plastrami, bandażem i podstawowymi lekami.',
        linkPhrase: 'DOMOWA APTECZKA',
      },
      {
        rule: { type: 'length', length: 8 },
        label: '8 liter',
        bridgeClue: 'Kompaktowy zestaw pierwszej pomocy zabierany na wakacyjny wyjazd.',
        linkPhrase: 'APTECZKA PODRÓŻNA',
      },
    ],
  },
  {
    id: 'p07',
    title: 'Pierwszy dzwonek',
    difficulty: 'Standardowy',
    startAnchor: 'PIERWSZA',
    endAnchor: 'ALEJKA',
    closingLinkPhrase: 'PARKOWA ALEJKA',
    solution: [
      { id: 'p07-s1', word: 'KLASA', suit: 'circle' },
      { id: 'p07-s2', word: 'SZKOLNA', suit: 'triangle' },
      { id: 'p07-s3', word: 'ŁAWKA', suit: 'square' },
      { id: 'p07-s4', word: 'PARKOWA', suit: 'diamond' },
    ],
    decoys: [
      { id: 'p07-d1', word: 'POMOC', suit: 'circle' },
      { id: 'p07-d2', word: 'BIZNES', suit: 'triangle' },
      { id: 'p07-d3', word: 'TABLICA', suit: 'square' },
      { id: 'p07-d4', word: 'LEŚNA', suit: 'diamond' },
    ],
    slots: [
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Najwyższy standard podróży — albo początek nauki w podstawówce.',
        linkPhrase: 'PIERWSZA KLASA',
      },
      {
        rule: { type: 'suitAndLength', suit: 'triangle', length: 7 },
        label: '▲ Szałwia · 7 liter',
        bridgeClue: 'Grupa uczniów uczęszczających razem na lekcje.',
        linkPhrase: 'KLASA SZKOLNA',
      },
      {
        rule: { type: 'length', length: 5 },
        label: '5 liter',
        bridgeClue: 'Drewniany stolik w sali lekcyjnej, przy którym siadają uczniowie.',
        linkPhrase: 'SZKOLNA ŁAWKA',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Siedzisko ustawione w cieniu drzew przy miejskim deptaku.',
        linkPhrase: 'ŁAWKA PARKOWA',
      },
    ],
  },
  {
    id: 'p08',
    title: 'Poranny ekspres',
    difficulty: 'Standardowy',
    startAnchor: 'SZYBKI',
    endAnchor: 'SAMOCHÓD',
    closingLinkPhrase: 'OSOBOWY SAMOCHÓD',
    solution: [
      { id: 'p08-s1', word: 'POCIĄG', suit: 'diamond' },
      { id: 'p08-s2', word: 'TOWAROWY', suit: 'circle' },
      { id: 'p08-s3', word: 'WAGON', suit: 'square' },
      { id: 'p08-s4', word: 'OSOBOWY', suit: 'triangle' },
    ],
    decoys: [
      { id: 'p08-d1', word: 'BILET', suit: 'diamond' },
      { id: 'p08-d2', word: 'NOCNY', suit: 'circle' },
      { id: 'p08-d3', word: 'PERON', suit: 'square' },
      { id: 'p08-d4', word: 'SPORTOWY', suit: 'triangle' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 6 },
        label: '6 liter',
        bridgeClue: 'Ekspres kolejowy łączący duże miasta w krótkim czasie.',
        linkPhrase: 'SZYBKI POCIĄG',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Długi skład przewożący węgiel, kontenery lub drewno.',
        linkPhrase: 'POCIĄG TOWAROWY',
      },
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Pojedyncza platforma lub węglarka doczepiona za lokomotywą.',
        linkPhrase: 'TOWAROWY WAGON',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Przedziałowy lub bezprzedziałowy moduł przeznaczony dla pasażerów.',
        linkPhrase: 'WAGON OSOBOWY',
      },
    ],
  },
  {
    id: 'p09',
    title: 'Trasa widokowa',
    difficulty: 'Sprytny',
    startAnchor: 'NOWY',
    endAnchor: 'SZLAK',
    closingLinkPhrase: 'ROWEROWY SZLAK',
    solution: [
      { id: 'p09-s1', word: 'ROK', suit: 'circle' },
      { id: 'p09-s2', word: 'SZKOLNY', suit: 'square' },
      { id: 'p09-s3', word: 'DZWONEK', suit: 'diamond' },
      { id: 'p09-s4', word: 'ROWEROWY', suit: 'triangle' },
    ],
    decoys: [
      { id: 'p09-d1', word: 'DOM', suit: 'circle' },
      { id: 'p09-d2', word: 'ŚWIĘTY', suit: 'square' },
      { id: 'p09-d3', word: 'PLECAK', suit: 'diamond' },
      { id: 'p09-d4', word: 'GÓRSKI', suit: 'triangle' },
    ],
    slots: [
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Święto witane o północy w noc sylwestrową.',
        linkPhrase: 'NOWY ROK',
      },
      {
        rule: { type: 'length', length: 7 },
        label: '7 liter',
        bridgeClue: 'Okres nauki trwający od września aż do końca czerwca.',
        linkPhrase: 'ROK SZKOLNY',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Głośny sygnał oznajmiający początek lub koniec przerwy na korytarzu.',
        linkPhrase: 'SZKOLNY DZWONEK',
      },
      {
        rule: { type: 'suitAndLength', suit: 'triangle', length: 8 },
        label: '▲ Szałwia · 8 liter',
        bridgeClue: 'Metalowy sygnał ostrzegawczy zamontowany przy kierownicy jednośladu.',
        linkPhrase: 'DZWONEK ROWEROWY',
      },
    ],
  },
  {
    id: 'p10',
    title: 'Gorączka złota',
    difficulty: 'Standardowy',
    startAnchor: 'ZŁOTY',
    endAnchor: 'POKAZ',
    closingLinkPhrase: 'SPECJALNY POKAZ',
    solution: [
      { id: 'p10-s1', word: 'MEDAL', suit: 'diamond' },
      { id: 'p10-s2', word: 'HONOROWY', suit: 'triangle' },
      { id: 'p10-s3', word: 'GOŚĆ', suit: 'circle' },
      { id: 'p10-s4', word: 'SPECJALNY', suit: 'square' },
    ],
    decoys: [
      { id: 'p10-d1', word: 'PIERŚCIEŃ', suit: 'diamond' },
      { id: 'p10-d2', word: 'BRĄZOWY', suit: 'triangle' },
      { id: 'p10-d3', word: 'KRÓL', suit: 'circle' },
      { id: 'p10-d4', word: 'TAJNY', suit: 'square' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 5 },
        label: '5 liter',
        bridgeClue: 'Najcenniejsze trofeum zawieszane na szyi mistrza zawodów.',
        linkPhrase: 'ZŁOTY MEDAL',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Odznaczenie przyznawane za szczególne zasługi publiczne.',
        linkPhrase: 'MEDAL HONOROWY',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Wyróżniona osoba zaproszona na najważniejsze miejsce podczas gali.',
        linkPhrase: 'HONOROWY GOŚĆ',
      },
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Zapowiedziana gwiazda wieczoru na koncercie lub w programie na żywo.',
        linkPhrase: 'GOŚĆ SPECJALNY',
      },
    ],
  },
  {
    id: 'p11',
    title: 'Dawna melodia',
    difficulty: 'Sprytny',
    startAnchor: 'STARA',
    endAnchor: 'GWIAZDA',
    closingLinkPhrase: 'FILMOWA GWIAZDA',
    solution: [
      { id: 'p11-s1', word: 'BAŚŃ', suit: 'circle' },
      { id: 'p11-s2', word: 'LUDOWA', suit: 'diamond' },
      { id: 'p11-s3', word: 'MUZYKA', suit: 'square' },
      { id: 'p11-s4', word: 'FILMOWA', suit: 'triangle' },
    ],
    decoys: [
      { id: 'p11-d1', word: 'DROGA', suit: 'circle' },
      { id: 'p11-d2', word: 'DAWNA', suit: 'diamond' },
      { id: 'p11-d3', word: 'PIEŚŃ', suit: 'square' },
      { id: 'p11-d4', word: 'NOCNA', suit: 'triangle' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 4 },
        label: '4 litery',
        bridgeClue: 'Słynna powieść historyczna Józefa Ignacego Kraszewskiego.',
        linkPhrase: 'STARA BAŚŃ',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Opowieść przekazywana ustnie z pokolenia na pokolenie.',
        linkPhrase: 'BAŚŃ LUDOWA',
      },
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Tradycyjne oberki, mazurki i melodie grane przez wiejskie kapele.',
        linkPhrase: 'LUDOWA MUZYKA',
      },
      {
        rule: { type: 'length', length: 7 },
        label: '7 liter',
        bridgeClue: 'Orkiestrowa ścieżka dźwiękowa budująca napięcie na ekranie kina.',
        linkPhrase: 'MUZYKA FILMOWA',
      },
    ],
  },
  {
    id: 'p12',
    title: 'Blask dnia',
    difficulty: 'Standardowy',
    startAnchor: 'JASNY',
    endAnchor: 'DZIEŃ',
    closingLinkPhrase: 'SŁONECZNY DZIEŃ',
    solution: [
      { id: 'p12-s1', word: 'PUNKT', suit: 'diamond' },
      { id: 'p12-s2', word: 'WIDOKOWY', suit: 'circle' },
      { id: 'p12-s3', word: 'TARAS', suit: 'triangle' },
      { id: 'p12-s4', word: 'SŁONECZNY', suit: 'square' },
    ],
    decoys: [
      { id: 'p12-d1', word: 'PROMIEŃ', suit: 'diamond' },
      { id: 'p12-d2', word: 'ZWROTNY', suit: 'circle' },
      { id: 'p12-d3', word: 'BALKON', suit: 'triangle' },
      { id: 'p12-d4', word: 'PORANNY', suit: 'square' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 5 },
        label: '5 liter',
        bridgeClue: 'Optymistyczny akcent pośród trudnych wydarzeń.',
        linkPhrase: 'JASNY PUNKT',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Miejsce na szczycie wzgórza, z którego roztacza się panorama okolicy.',
        linkPhrase: 'PUNKT WIDOKOWY',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Otwarta platforma na dachu wieżowca lub lotniska dla turystów.',
        linkPhrase: 'WIDOKOWY TARAS',
      },
      {
        rule: { type: 'suitAndLength', suit: 'square', length: 9 },
        label: '■ Lak · 9 liter',
        bridgeClue: 'Górny pokład statku lub patio pełne leżaków w ciepłym świetle.',
        linkPhrase: 'TARAS SŁONECZNY',
      },
    ],
  },
  {
    id: 'p13',
    title: 'Żelazna kurtyna',
    difficulty: 'Mistrzowski',
    startAnchor: 'ŻELAZNA',
    endAnchor: 'DROGA',
    closingLinkPhrase: 'POLNA DROGA',
    solution: [
      { id: 'p13-s1', word: 'KURTYNA', suit: 'square' },
      { id: 'p13-s2', word: 'WODNA', suit: 'circle' },
      { id: 'p13-s3', word: 'LILIA', suit: 'diamond' },
      { id: 'p13-s4', word: 'POLNA', suit: 'triangle' },
    ],
    decoys: [
      { id: 'p13-d1', word: 'ZASADA', suit: 'square' },
      { id: 'p13-d2', word: 'LEŚNA', suit: 'circle' },
      { id: 'p13-d3', word: 'ROŚLINA', suit: 'diamond' },
      { id: 'p13-d4', word: 'GÓRSKA', suit: 'triangle' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 7 },
        label: '7 liter',
        bridgeClue: 'Historyczna metafora podziału Europy na Wschód i Zachód.',
        linkPhrase: 'ŻELAZNA KURTYNA',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Rozpylona mgiełka ustawiana na rynkach miast w upalne dni.',
        linkPhrase: 'KURTYNA WODNA',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Biały kwiat unoszący się na spokojnej tafli stawu, uwieczniony przez Moneta.',
        linkPhrase: 'WODNA LILIA',
      },
      {
        rule: { type: 'suitAndLength', suit: 'triangle', length: 5 },
        label: '▲ Szałwia · 5 liter',
        bridgeClue: 'Dziko rosnący kwiat z biblijnej przypowieści o skromności.',
        linkPhrase: 'LILIA POLNA',
      },
    ],
  },
  {
    id: 'p14',
    title: 'Szklany żywioł',
    difficulty: 'Sprytny',
    startAnchor: 'SZKLANA',
    endAnchor: 'KĄPIEL',
    closingLinkPhrase: 'BŁOTNA KĄPIEL',
    solution: [
      { id: 'p14-s1', word: 'KULA', suit: 'triangle' },
      { id: 'p14-s2', word: 'ŚNIEŻNA', suit: 'diamond' },
      { id: 'p14-s3', word: 'LAWINA', suit: 'square' },
      { id: 'p14-s4', word: 'BŁOTNA', suit: 'circle' },
    ],
    decoys: [
      { id: 'p14-d1', word: 'SZYBA', suit: 'triangle' },
      { id: 'p14-d2', word: 'KRYSZTAŁ', suit: 'diamond' },
      { id: 'p14-d3', word: 'BURZA', suit: 'square' },
      { id: 'p14-d4', word: 'GORĄCA', suit: 'circle' },
    ],
    slots: [
      {
        rule: { type: 'length', length: 4 },
        label: '4 litery',
        bridgeClue: 'Atrybut wróżki pozwalający rzekomo zajrzeć w przyszłość.',
        linkPhrase: 'SZKLANA KULA',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Świąteczna pamiątka, w której po potrząśnięciu wirują białe płatki.',
        linkPhrase: 'KULA ŚNIEŻNA',
      },
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Groźne osuwisko białego puchu pędzące ze stromego stoku w górach.',
        linkPhrase: 'ŚNIEŻNA LAWINA',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Spływ nasiąkniętej deszczem ziemi i kamieni po gwałtownej ulewie.',
        linkPhrase: 'LAWINA BŁOTNA',
      },
    ],
  },
  {
    id: 'p15',
    title: 'Miejski trakt',
    difficulty: 'Mistrzowski',
    startAnchor: 'WIELKA',
    endAnchor: 'GALERIA',
    closingLinkPhrase: 'HANDLOWA GALERIA',
    solution: [
      { id: 'p15-s1', word: 'PŁYTA', suit: 'circle' },
      { id: 'p15-s2', word: 'GŁÓWNA', suit: 'diamond' },
      { id: 'p15-s3', word: 'ULICA', suit: 'square' },
      { id: 'p15-s4', word: 'HANDLOWA', suit: 'triangle' },
    ],
    decoys: [
      { id: 'p15-d1', word: 'SZANSA', suit: 'circle' },
      { id: 'p15-d2', word: 'BOCZNA', suit: 'diamond' },
      { id: 'p15-d3', word: 'ALEJA', suit: 'square' },
      { id: 'p15-d4', word: 'MIEJSKA', suit: 'triangle' },
    ],
    slots: [
      {
        rule: { type: 'suitAndLength', suit: 'circle', length: 5 },
        label: '● Kobalt · 5 liter',
        bridgeClue: 'Prefabrykowana technologia budowy osiedli bloków z drugiej połowy XX wieku.',
        linkPhrase: 'WIELKA PŁYTA',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Centralny obwód drukowany wewnątrz komputera łączący procesor i pamięć.',
        linkPhrase: 'PŁYTA GŁÓWNA',
      },
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Najważniejsza, reprezentacyjna arteria prowadząca przez centrum miasta.',
        linkPhrase: 'GŁÓWNA ULICA',
      },
      {
        rule: { type: 'length', length: 8 },
        label: '8 liter',
        bridgeClue: 'Gwarny deptak pełen witryn sklepowych, kawiarni i butików.',
        linkPhrase: 'ULICA HANDLOWA',
      },
    ],
  },
  {
    id: 'p16',
    title: 'Serce miasta',
    difficulty: 'Standardowy',
    startAnchor: 'WOLNY',
    endAnchor: 'STADION',
    closingLinkPhrase: 'NARODOWY STADION',
    solution: [
      { id: 'p16-s1', word: 'RYNEK', suit: 'triangle' },
      { id: 'p16-s2', word: 'GŁÓWNY', suit: 'square' },
      { id: 'p16-s3', word: 'BOHATER', suit: 'diamond' },
      { id: 'p16-s4', word: 'NARODOWY', suit: 'circle' },
    ],
    decoys: [
      { id: 'p16-d1', word: 'DZIEŃ', suit: 'triangle' },
      { id: 'p16-d2', word: 'STARY', suit: 'square' },
      { id: 'p16-d3', word: 'AKTORKA', suit: 'diamond' },
      { id: 'p16-d4', word: 'LOKALNY', suit: 'circle' },
    ],
    slots: [
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'System gospodarczy, w którym ceny regulują popyt i podaż.',
        linkPhrase: 'WOLNY RYNEK',
      },
      {
        rule: { type: 'suitAndLength', suit: 'square', length: 6 },
        label: '■ Lak · 6 liter',
        bridgeClue: 'Słynny krakowski plac z Sukiennicami i bazyliką Mariacką.',
        linkPhrase: 'RYNEK GŁÓWNY',
      },
      {
        rule: { type: 'startsWith', letter: 'B' },
        label: 'Zaczyna się na B',
        bridgeClue: 'Pierwszoplanowa postać powieści, spektaklu lub filmu.',
        linkPhrase: 'GŁÓWNY BOHATER',
      },
      {
        rule: { type: 'suit', suit: 'circle' },
        label: '● Kobalt',
        bridgeClue: 'Postać historyczna zapisana złotymi zgłoskami w dziejach kraju.',
        linkPhrase: 'BOHATER NARODOWY',
      },
    ],
  },
  {
    id: 'p17',
    title: 'Sportowy trop',
    difficulty: 'Sprytny',
    startAnchor: 'KRÓTKA',
    endAnchor: 'ŚCIEŻKA',
    closingLinkPhrase: 'ROWEROWA ŚCIEŻKA',
    solution: [
      { id: 'p17-s1', word: 'PIŁKA', suit: 'diamond' },
      { id: 'p17-s2', word: 'NOŻNA', suit: 'circle' },
      { id: 'p17-s3', word: 'POMPKA', suit: 'triangle' },
      { id: 'p17-s4', word: 'ROWEROWA', suit: 'square' },
    ],
    decoys: [
      { id: 'p17-d1', word: 'DROGA', suit: 'diamond' },
      { id: 'p17-d2', word: 'RĘCZNA', suit: 'circle' },
      { id: 'p17-d3', word: 'KLATKA', suit: 'triangle' },
      { id: 'p17-d4', word: 'GÓRSKA', suit: 'square' },
    ],
    slots: [
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Potoczne określenie szybkiej, konkretnej decyzji bez zbędnego wahania.',
        linkPhrase: 'KRÓTKA PIŁKA',
      },
      {
        rule: { type: 'suitAndLength', suit: 'circle', length: 5 },
        label: '● Kobalt · 5 liter',
        bridgeClue: 'Najpopularniejszy sport zespołowy świata rozgrywany na murawie.',
        linkPhrase: 'PIŁKA NOŻNA',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Urządzenie do dopompowywania materacy i kół naciskane stopą.',
        linkPhrase: 'NOŻNA POMPKA',
      },
      {
        rule: { type: 'length', length: 8 },
        label: '8 liter',
        bridgeClue: 'Poręczne akcesorium mocowane przy ramie jednośladu na wypadek kapcia.',
        linkPhrase: 'POMPKA ROWEROWA',
      },
    ],
  },
  {
    id: 'p18',
    title: 'Srebrny ekran',
    difficulty: 'Mistrzowski',
    startAnchor: 'SREBRNY',
    endAnchor: 'ZEGAR',
    closingLinkPhrase: 'SŁONECZNY ZEGAR',
    solution: [
      { id: 'p18-s1', word: 'EKRAN', suit: 'square' },
      { id: 'p18-s2', word: 'DOTYKOWY', suit: 'circle' },
      { id: 'p18-s3', word: 'PANEL', suit: 'triangle' },
      { id: 'p18-s4', word: 'SŁONECZNY', suit: 'diamond' },
    ],
    decoys: [
      { id: 'p18-d1', word: 'MEDAL', suit: 'square' },
      { id: 'p18-d2', word: 'KINOWY', suit: 'circle' },
      { id: 'p18-d3', word: 'PRZYCISK', suit: 'triangle' },
      { id: 'p18-d4', word: 'ŚCIENNY', suit: 'diamond' },
    ],
    slots: [
      {
        rule: { type: 'suit', suit: 'square' },
        label: '■ Lak',
        bridgeClue: 'Klasyczne określenie kina i magii wielkich produkcji filmowych.',
        linkPhrase: 'SREBRNY EKRAN',
      },
      {
        rule: { type: 'suitAndLength', suit: 'circle', length: 8 },
        label: '● Kobalt · 8 liter',
        bridgeClue: 'Wyświetlacz w smartfonie lub tablecie reagujący na ruch palca.',
        linkPhrase: 'EKRAN DOTYKOWY',
      },
      {
        rule: { type: 'suit', suit: 'triangle' },
        label: '▲ Szałwia',
        bridgeClue: 'Płaski interfejs sterowania w nowoczesnych urządzeniach i autach.',
        linkPhrase: 'DOTYKOWY PANEL',
      },
      {
        rule: { type: 'suit', suit: 'diamond' },
        label: '◆ Mosiądz',
        bridgeClue: 'Moduł fotowoltaiczny zamieniający promienie dzienne w prąd.',
        linkPhrase: 'PANEL SŁONECZNY',
      },
    ],
  },
];

export function evaluateSlotRule(tile: TileCard, rule: SlotRuleKind): boolean {
  switch (rule.type) {
    case 'suit':
      return tile.suit === rule.suit;
    case 'notSuit':
      return tile.suit !== rule.suit;
    case 'length':
      return tile.word.length === rule.length;
    case 'minLength':
      return tile.word.length >= rule.min;
    case 'startsWith':
      return tile.word.startsWith(rule.letter);
    case 'endsWith':
      return tile.word.endsWith(rule.letter);
    case 'contains':
      return tile.word.includes(rule.letter);
    case 'suitAndLength':
      return tile.suit === rule.suit && tile.word.length === rule.length;
  }
}

export function getAllTiles(puzzle: Puzzle): TileCard[] {
  return [...puzzle.solution, ...puzzle.decoys];
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDailyPuzzleInfo(date: Date = new Date()): {
  dateKey: string;
  dailyNumber: number;
  puzzle: Puzzle;
  formattedDate: string;
} {
  const dateKey = getLocalDateKey(date);
  const epoch = new Date(2026, 0, 1);
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.max(0, Math.round((current.getTime() - epoch.getTime()) / 86_400_000));
  const dailyNumber = diffDays + 1;
  const puzzle = PUZZLES[diffDays % PUZZLES.length];
  const formattedDate = current.toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return { dateKey, dailyNumber, puzzle, formattedDate };
}

export function getPuzzleById(id: string): Puzzle {
  return PUZZLES.find((p) => p.id === id) ?? PUZZLES[0];
}

/** Deterministic seeded Fisher-Yates shuffle so the 8-card tray order stays consistent per puzzle key */
export function getDeterministicTrayOrder(puzzle: Puzzle, seedString: string): string[] {
  const ids = getAllTiles(puzzle).map((t) => t.id);
  let hash = 2166136261;
  for (let i = 0; i < seedString.length; i++) {
    hash ^= seedString.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextRand = () => {
    hash += 0x6d2b79f5;
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
