/**
 * "Pasywny Trener" Interactive Comic Logic
 */

// --- 1. CONFIGURATION & DATA STRUCTURES ---

const BADGES_INFO = [
  { name: "Cierpliwość", color: "#f87171", glow: "rgba(248, 113, 113, 0.4)", desc: "Umiejętność czekania na rezultaty bez nerwowych ruchów. Procent składany potrzebuje czasu, aby urosnąć do gigantycznych rozmiarów.", icon: "M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 13V2a6 6 0 1 1 0 12z" },
  { name: "Konsekwencja", color: "#fb923c", glow: "rgba(251, 146, 60, 0.4)", desc: "Systematyczne dopłacanie (DCA) niezależnie od tego, czy na rynku panuje hossa, czy bessa. Buduje nawyk finansowy.", icon: "M10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm3.5-3.5a5 5 0 1 1-7 0 5 5 0 0 1 7 0z" },
  { name: "Anty-FOMO", color: "#fbbf24", glow: "rgba(251, 191, 36, 0.4)", desc: "Odporność na owczy pęd i 'gorące okazje'. Pasywny inwestor nie kupuje aktywów tylko dlatego, że wszyscy o nich mówią.", icon: "M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0z" },
  { name: "Spokój w bessie", color: "#34d399", glow: "rgba(52, 211, 153, 0.4)", desc: "Zrozumienie, że spadki są naturalną częścią rynków. Zamiast panikować i sprzedawać ze stratą, trzymasz się planu.", icon: "M2.5 12h11M1 8h14M4 4h8" },
  { name: "Pokora", color: "#2dd4bf", glow: "rgba(45, 212, 191, 0.4)", desc: "Świadomość, że nikt nie potrafi przewidzieć przyszłości rynków. Rezygnujesz z aktywnego wybierania spółek na rzecz szerokiego rynku.", icon: "M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
  { name: "Dyscyplina", color: "#60a5fa", glow: "rgba(96, 165, 250, 0.4)", desc: "Trzymanie się raz przyjętej alokacji aktywów. Regularny rebalancing i unikanie spekulacyjnych pokus.", icon: "M4 1v14h8V1H4zm1 1h6v12H5V2z" },
  { name: "Dywersyfikacja", color: "#818cf8", glow: "rgba(129, 140, 248, 0.4)", desc: "Rozproszenie ryzyka na tysiące firm na całym świecie. Pasywny inwestor nie wkłada wszystkich jaj do jednego koszyka.", icon: "M8 0L0 4l8 4 8-4-8-4zM0 6v4l8 4 8-4V6L8 10 0 6z" },
  { name: "Niezależność", color: "#a78bfa", glow: "rgba(167, 139, 250, 0.4)", desc: "Budowanie kapitału na własnych warunkach, bez polegania na obietnicach polityków i systemach emerytalnych państwa.", icon: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0-1A6 6 0 1 0 8 2a6 6 0 0 0 0 12z" }
];

const EVOLUTIONS_DATA = {
  pikachu: {
    type: "STARTER PASYWNY",
    stages: [
      { key: "pikachu", name: "Pikachu (Pasywność)", label: "FAZA 1 (Pikachu)", desc: "Starter pasywny. Proste, tanie i długofalowe inwestowanie na własną rękę bez pośredników i ukrytych prowizji. Pikachu nie generuje prowizji dla bankierów, stąd jego siła.", stats: [70, 80, 50, 90] }
    ]
  },
  magikarp: {
    type: "ETF AKCYJNY",
    stages: [
      { key: "magikarp", name: "Magikarp (Początki ETF)", label: "FAZA 1 (Magikarp)", desc: "Pasywny ETF akcyjny na start. Niewielki kapitał początkowy. Rybka tylko bezproduktywnie pluska w wodzie, a zyski są prawie niewidoczne. Budujesz jednak nawyk i fundament pod przyszłą potęgę.", stats: [30, 95, 10, 20] },
      { key: "gyarados", name: "Gyarados (ETF DCA)", label: "FAZA 2 (Gyarados)", desc: "Potężny smok morski powstały z Magikarpa. Reprezentuje moc procentu składanego po dekadach regularnego, automatycznego inwestowania (DCA). Portfel staje się odporny na rynkowe sztormy.", stats: [85, 95, 80, 80] },
      { key: "gyarados_red", name: "Czerwony Gyarados (Rentier)", label: "FAZA 3 (Rentier)", desc: "Legendarna odmiana o czerwonej barwie. Twój portfel osiąga fazę rentierską (FIRE). Generowane zyski pasywne są tak duże, że możesz swobodnie utrzymać się z samych odsetek.", stats: [98, 95, 95, 90] }
    ]
  },
  geodude: {
    type: "OBLIGACJE",
    stages: [
      { key: "geodude", name: "Geodude (Obligacje COI)", label: "FAZA 1 (Geodude)", desc: "Detaliczne obligacje skarbowe na start (indeksowane inflacją). Twardy mały kamyczek, który nie da spektakularnych zysków, ale chroni siłę nabywczą oszczędności.", stats: [15, 20, 30, 85] },
      { key: "graveler", name: "Graveler (Rebalancing)", label: "FAZA 2 (Graveler)", desc: "Górski stwór o czterech rękach. Średnio- i długoterminowe obligacje państwowe stabilizujące portfel i ułatwiające dokonywanie zakupów przecenionych akcji w bessie.", stats: [25, 20, 45, 92] },
      { key: "golem", name: "Golem (Emerytura)", label: "FAZA 3 (Golem)", desc: "Kamienny olbrzym nie do poruszenia. Ostateczny, bezpieczny bastion obligacyjny chroniący kapitał emerytalny w końcowej fazie wypłat środków.", stats: [40, 20, 60, 98] }
    ]
  },
  machop: {
    type: "NIERUCHOMOŚCI",
    stages: [
      { key: "machop", name: "Machop (Wkład Własny)", label: "FAZA 1 (Machop)", desc: "Oszczędzanie na wkład własny lub inwestowanie w ułamkowe udziały (REIT-y). Chudy, ale niezwykle zmotywowany budowniczy na początku drogi.", stats: [40, 60, 45, 50] },
      { key: "machoke", name: "Machoke (Bezpieczny Kredyt)", label: "FAZA 2 (Machoke)", desc: "Silny zapaśnik z pasem mistrzowskim. Reprezentuje zakup pierwszego mieszkania pod wynajem wspieranego bezpieczną, kontrolowaną dźwignią finansową (kredytem hipotecznym).", stats: [60, 70, 60, 65] },
      { key: "machamp", name: "Machamp (Dochód Pasywny)", label: "FAZA 3 (Machamp)", desc: "Czteroręki czempion. W pełni spłacone portfolio mieszkań na wynajem dające stabilny cashflow. Cztery silne ramiona sprawnie zarządzają najmem bez Twojego zaangażowania.", stats: [80, 80, 75, 75] }
    ]
  },
  dratini: {
    type: "ZŁOTO",
    stages: [
      { key: "dratini", name: "Dratini (Małe Sztabki)", label: "FAZA 1 (Dratini)", desc: "Początki akumulacji kruszcu fizycznego. Pojedyncze monety lub malutkie sztabki złota w szufladzie jako ostateczne ubezpieczenie w razie systemowych resetów.", stats: [20, 90, 15, 60] },
      { key: "dragonair", name: "Dragonair (Bezpieczny Sejf)", label: "FAZA 2 (Dragonair)", desc: "Pokaźny zbiór fizycznych monet bulionowych zmagazynowany w bezpiecznym skarbcu. Złoto chroni portfel przed destabilizacją geopolityczną.", stats: [45, 90, 40, 80] },
      { key: "dragonite", name: "Dragonite (Złota Tarcza)", label: "FAZA 3 (Dragonite)", desc: "Dragonite w całej okazałości. Złota tarcza portfela chroniąca majątek przed hiperinflacją, krachami walutowymi i nagłymi wstrząsami rynkowymi.", stats: [90, 90, 85, 80] }
    ]
  },
  ponyta: {
    type: "GOTÓWKA",
    stages: [
      { key: "ponyta", name: "Ponyta (Szybka Rezerwa)", label: "FAZA 1 (Ponyta)", desc: "Poduszka finansowa (1-3 miesiące wydatków) na koncie oszczędnościowym. Szybki, lekki źrebak gotowy do natychmiastowego gaszenia drobnych problemów płynnościowych.", stats: [50, 10, 80, 20] },
      { key: "rapidash", name: "Rapidash (Fundusz Awaryjny)", label: "FAZA 2 (Rapidash)", desc: "Kompletny fundusz awaryjny (6-12 miesięcy wydatków) ulokowany bezpiecznie. Daje poczucie spokoju i wolności przy okresowych tąpnięciach giełdowych.", stats: [80, 10, 95, 30] },
      { key: "rapidash_shiny", name: "Shiny Rapidash (Kapitał Okazji)", label: "FAZA 3 (Okazje)", desc: "Rzadki jednorożec o fioletowym ogniu. Gotówka trzymana intencjonalnie na rynku w celu błyskawicznego odkupowania przecenionych aktywów w trakcie głębokich kryzysów giełdowych.", stats: [95, 20, 98, 40] }
    ]
  },
  lapras: {
    type: "IKE / VANGUARD",
    stages: [
      { key: "lapras", name: "Lapras (LifeStrategy w IKE)", label: "FAZA 1 (Lapras)", desc: "Zdobyty za przejście Silph Co. i ignorowanie kasyna. Pasywny fundusz Vanguard LifeStrategy w IKE. Cichy bohater eliminujący podatek Belki i automatycznie dbający o dywersyfikację.", stats: [85, 75, 80, 90] }
    ]
  },
  unown: {
    type: "KRYPTOWALUTY",
    stages: [
      { key: "unown", name: "Unown (Spekulacja Crypto)", label: "FAZA 1 (Unown)", desc: "Spekulacyjny satelita portfela (Bitcoin / Ethereum). Tajemniczy stworek zmieniający kształty i wykazujący skrajną zmienność. Trzymany w BOX PC poza główną drużyną.", stats: [95, 50, 98, 10] }
    ]
  }
};

// Map database key to display data & SVG backgrounds
// --- Helper to build pixel art SVGs ---
function generatePixelArtSvg(rows, palette, size = 32) {
  let svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${size} ${size}' shape-rendering='crispEdges'>`;
  rows.forEach((row, y) => {
    const chars = row.replace(/\s+/g, '').split('');
    chars.forEach((char, x) => {
      if (char !== '.' && palette[char]) {
        svg += `<rect x='${x}' y='${y}' width='1' height='1' fill='${palette[char].replace('#', '%23')}'/>`;
      }
    });
  });
  svg += `</svg>`;
  return `background-image: url("data:image/svg+xml;utf8,${svg}")`;
}

// Detailed grids for pixel art sprites
const LAPRAS_GRID = [
  "......................y.........",
  "......................yy........",
  "...................y..yyy.......",
  "...................yyyyd........",
  "...................bbbbbb.......",
  "..................bbbbbbbb......",
  ".................bbbbbbbwkb.....",
  ".................bbbbbbbbkkb....",
  "..................bbbyyyyb......",
  "...................bbbbbb.......",
  "...................bbbbb........",
  "...................bbbb.........",
  "............sssss..bbbbb........",
  "...........sggggggs.bbbb........",
  "..........sgsggsgggsbbbbb.......",
  ".........sggggggggggsbbbb.......",
  "........sgsggsggsgggsbbbb.......",
  ".......sggggggggggggsbbbb.......",
  ".......sgsggsggsgggsbbbbb.......",
  ".......sggggggggggssbbbbb.......",
  "........ssggggggssddbbbbbb......",
  ".......ddsssssssddddbbbbbbb.....",
  "......ddddddddddddddbbbbbbbb....",
  ".....ddddddddddddddbbbbbbbbbb...",
  "ddddbbbbbbbbbbbbbbbbbbbbbbbbb...",
  "ddbbbbbbbbbbbbbbbbbbbbbbbbbbbb..",
  "dbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.",
  "..bbbbbbbbbbbbbbbbbbbbbbbbbbbb..",
  "...bbbbbbbbbb.....bbbbbbbbbbbb..",
  "....bbbbbbbb.......bbbbbbbbbbb..",
  "......bbbb...........bbbbbbb...."
];

const GENGAR_GRID = [
  ".v..........................v..",
  ".vv........................vv..",
  ".vvv......................vvv..",
  ".vvvv....................vvvv..",
  "..vvvvvvvvvvvvvvvvvvvvvvvvvv...",
  "..vvvvvvvvvvvvvvvvvvvvvvvvvv...",
  ".vvvvvvvvvvvvvvvvvvvvvvvvvvvv..",
  ".vvvvvvvvvvvvvvvvvvvvvvvvvvvv..",
  "vvvvvvvvvvvvvvvvvvvvvvvvvvvvvv.",
  "vvvvvvvvvvvvvvvvvvvvvvvvvvvvvv.",
  "vvvrrrvvvvvvvvvvvvvvvvvvrrrvvv.",
  "vvvrrrrvvvvvvvvvvvvvvvvvrrrrvv.",
  "vvvrkwrvvvvvvvvvvvvvvvvvrkwrvv.",
  "vvvrrrrvvvvvvvvvvvvvvvvvrrrrvv.",
  ".vvvvvvvvvvvvvvvvvvvvvvvvvvvv..",
  ".vvvvvvvvvvvvvvvvvvvvvvvvvvvv..",
  "..vvvvvvvvvvvvvvvvvvvvvvvvvv...",
  "..vvvvvvvvvvvvvvvvvvvvvvvvvv...",
  "..vvvvvwwwwwwwwwwwwwwwwvvvvv...",
  "..vvvvvkwkwkwkwkwkwkwkwkvvvv...",
  "...vvvkkkkkkkkkkkkkkkkkkvvv....",
  "...vvvvvvvvvvvvvvvvvvvvvvvv....",
  "..vvvvvvvvvvvvvvvvvvvvvvvvvv...",
  ".vvvvvvvvvvvvvvvvvvvvvvvvvvvv..",
  "vvvvvvvvvvvvvvvvvvvvvvvvvvvvvv.",
  "vvvvvvvvvvvvvvvvvvvvvvvvvvvvvv.",
  "vv.vvvvvvvvvvvvvvvvvvvvvvvv.vv.",
  "v...vvvvvvvvvvvvvvvvvvvvvv...v.",
  "....vvvvvvvvvvvvvvvvvvvvvv.....",
  ".....vvv................vvv....",
  "......vv................vv......",
  "......v..................v......"
];

const PIKACHU_GRID = [
  "k...........k...",
  "ky.........yk...",
  ".yy.......yy....",
  ".yyy.....yyy....",
  "..yyyyyyyy......",
  "..yyyyyyyy......",
  ".yykwyykwyy.....",
  ".yykkyykkyy.....",
  ".yryyyyyyry.....",
  ".yryykyyyry.....",
  "..yyyyyyyy......",
  "..yyyyyyyy......",
  "..yyyyyyyy......",
  ".yyyyyyyyyy.....",
  ".yyyyyyyyyy.....",
  ".yy.yyyy.yy....."
];

// Magikarp - red carp, yellow fins, white belly
const MAGIKARP_GRID = [
  "................",
  "......yyyy......",
  ".....yyrryyy....",
  "....rrrrryyy....",
  "...rrrrrrrrr....",
  "..rrwrrrrrrrr...",
  ".yrwkrrrrrdrrr..",
  ".yrrrrrrrddrrr..",
  ".yrrrrrrrrrrr...",
  "..rrrrrrrrrr....",
  "...rrrrrrrr.....",
  "....rrrryyy.....",
  "....yyyy.yy.....",
  "...yy....y......",
  "..y.............",
  "................"
];

// Gyarados - blue serpent dragon, white teeth, antennas
const GYARADOS_GRID = [
  "..w........w....",
  "..w........w....",
  "..bb......bb....",
  "..bbbbbbbbbb....",
  ".bbdbbbbbbbdb...",
  ".bywwbbbbwwyb...",
  ".bywkbbbbwkyb...",
  ".bbbbbbbbbbbb...",
  "..bbbbbbbbbb....",
  "...bbbbbbbb.....",
  "....bdwwwd......",
  "....bdwwwd......",
  ".....bddd.......",
  "......bd........",
  "................",
  "................"
];

// Geodude - gray rock with eyes and two muscular arms
const GEODUDE_GRID = [
  "................",
  "................",
  "....ddggdd......",
  "...dgggggggd....",
  "..ggggggggggd...",
  ".dgggggggggggd..",
  ".dwwggggggwwgd..",
  ".dwkggggggwkgd..",
  "..gggggggggggd..",
  "..gggdkkkdggg...",
  "ddggggggggggdd..",
  "ddgggggggggggdd.",
  ".ddgggggggggdd..",
  "...dddgggddd....",
  ".....dddddd.....",
  "................"
];

// Graveler - bigger rock with 4 arms and rocky outcrops
const GRAVELER_GRID = [
  "................",
  "....bb..bb......",
  "...dggggggd.....",
  "..ddggggggdd....",
  ".dggwwggwwggd...",
  ".dggwkggwkggd...",
  ".ddggggggggdd...",
  ".dgggkkkkgggd...",
  "ddggggggggggdd..",
  "ddggggggggggdd..",
  ".dgggggggggdd...",
  "..ddggggggdd....",
  "...dd....dd.....",
  "..ddw....wdd....",
  "................",
  "................"
];

// Golem - turtle-like with hexagonal shell pattern
const GOLEM_GRID = [
  "................",
  ".....oooooo.....",
  "....ootyyytoo...",
  "...oyydtttyyo...",
  "..oyytwwtwwytyo.",
  "..oyytwktwkytyo.",
  ".oyttyyyyyyttyo.",
  ".oyttdyyyydttyo.",
  ".oyttyddddyttyo.",
  "..ooyytttttyyoo.",
  "..ddooyyyyyoodd.",
  ".ddd.oodddoo.ddd",
  "......odddod....",
  "......odddod....",
  ".....dd...dd....",
  "................"
];

// Machop - gray fighter with red headcrest, simple build
const MACHOP_GRID = [
  "................",
  "....rrrrrr......",
  "....rrrrrr......",
  "....rrrrrr......",
  "...gggggggg.....",
  "..ggwwggwwgg....",
  "..ggwkggwkgg....",
  "...gggggggg.....",
  "...gggggggg.....",
  "..gssssssssg....",
  ".gsssssssssg....",
  "gsssssssssssg...",
  ".gssssssssg.....",
  "..gss..ssg......",
  "..gs....sg......",
  "..g......g......"
];

// Machoke - muscular gray fighter with red trunks/belt
const MACHOKE_GRID = [
  "....rrrrrr......",
  "....rrrrrr......",
  "....rrrrrr......",
  "...gggggggg.....",
  "..ggwwggwwgg....",
  "..ggwkggwkgg....",
  "...gggggggg.....",
  "..gggggggggg....",
  ".gsggggggggsg...",
  "gsggggggggggsg..",
  ".gssyyyyyyssg...",
  ".gsssyyyyssgs...",
  "..gggggggggg....",
  "..gg......gg....",
  "..gg......gg....",
  ".sgg......sgs..."
];

// Machamp - 4-armed muscular fighter
const MACHAMP_GRID = [
  "................",
  "....gggggg......",
  "...ggggggggg....",
  "..ggwwggggwwgg..",
  "..ggwkggggwkgg..",
  "...gggggggggg...",
  "..sggggggggggs..",
  ".sggggggggggggs.",
  "sggggggggggggggs",
  ".sggggggggggggs.",
  ".gggggggggggggs.",
  ".gggdddgggggggs.",
  "..gggggggggg....",
  "..gg......gg....",
  "..gg......gg....",
  ".sgg......sgs..."
];

// Dratini - small purple serpent
const DRATINI_GRID = [
  "................",
  "................",
  "....pppppp......",
  "...pdpppppd.....",
  "..pdwwppppwwdp..",
  "..pdwkppppwkdp..",
  "...ppppppppp....",
  ".pppppppppp.....",
  "ppppppppppp.....",
  "..ppppppppp.....",
  "...pppppppppp...",
  ".....pppppppp...",
  ".......pppppp...",
  "........pppp....",
  "................",
  "................"
];

// Dragonair - blue serpent with horn and orb
const DRAGONAIR_GRID = [
  "....f...........",
  "....f...........",
  "...bbbb.........",
  "..bbdbbbb.......",
  ".bbwkbbbbb......",
  ".bbwwbbbbbb.....",
  "..bbbbbbbbbb....",
  "...bbbbbbbbb....",
  "....bbbbbbbb....",
  ".....fbbbbb.....",
  "....fwbbbbb.....",
  ".....fbbbbbb....",
  "......bbbbbbb...",
  ".......bbbbbbb..",
  "........bbbbbb..",
  ".........bbbb.."
];

// Dragonite - orange dragon, antennas, white belly
const DRAGONITE_GRID = [
  "....yy....yy....",
  "....yy....yy....",
  "...oyyooooyyo...",
  "..oywwooooowwyo.",
  "..oywkooooowkyo.",
  "..oooooooooooo..",
  ".oyyyyyooyyyyyo.",
  ".oyyyywwwwyyyyo.",
  ".oyywwwwwwwwyyo.",
  "..oyywwwwwwyyo..",
  "..oyyyooooyyyo..",
  "...oyo....oyo...",
  "...oyo....oyo...",
  "..oyyo....oyyo..",
  ".oyyo......oyyo.",
  "................"
];

// Ponyta - cream horse with fire mane
const PONYTA_GRID = [
  "................",
  "......rro.......",
  ".....rryro......",
  "....ryyyrro.....",
  "....wwwooo......",
  "...wkwwoo.......",
  "...wwwwoor......",
  "..oywwwwwoor....",
  ".oyywwwwwwoo....",
  ".ooywwwwwwwo....",
  "..wwwwwwwwww....",
  "..ww.....ww.....",
  "..wd......wd....",
  "..ww......ww....",
  "...d.......d....",
  "................"
];

// Rapidash - cream/white unicorn with bigger flames
const RAPIDASH_GRID = [
  "....r...........",
  "...rrro.........",
  "..rryroo........",
  ".oyrrryo........",
  ".wwoooor........",
  ".wkw.ooro.......",
  ".wwwooooo.......",
  "oywwwwwoo.......",
  "yywwwwwwooo.....",
  "ywwwwwwwwwoor...",
  ".wwwwwwwwwwoor..",
  ".wwo...wwo......",
  "..ww....ww......",
  "..ww....ww......",
  "..wd.....wd.....",
  "................"
];

// Rapidash Shiny - purple flames
const RAPIDASH_SHINY_GRID = [
  "....v...........",
  "...vvvm.........",
  "..vvmvmm........",
  ".myvvvym........",
  ".wwmmmmv........",
  ".wkw.mmvm.......",
  ".wwwmmmmm.......",
  "myww wwmm.......",
  "yywwwwwwmmm.....",
  "ywwwwwwwwwmmv...",
  ".wwwwwwwwwwmmv..",
  ".wwm...wwm......",
  "..ww....ww......",
  "..ww....ww......",
  "..wd.....wd.....",
  "................"
];

// Unown - mysterious dark letter with single eye
const UNOWN_GRID = [
  "................",
  "................",
  "....kkkkkkk.....",
  "...kkkkkkkkk....",
  "..kkddddddkk....",
  "..kdwwwwwwdk....",
  "..kdwykkywdk....",
  "..kdwykkywdk....",
  "..kdwwwwwwdk....",
  "..kkddddddkk....",
  "...kkkkkkkkk....",
  "....kkkkkkkk....",
  ".....kkkkkk.....",
  ".....k...k......",
  ".....k...k......",
  "................"
];

const PKM_GRAPHICS = {
  pikachu:        generatePixelArtSvg(PIKACHU_GRID,        { y: '#facc15', k: '#000000', r: '#ef4444', w: '#ffffff', p: '#fb7185' }, 16),
  magikarp:       generatePixelArtSvg(MAGIKARP_GRID,       { r: '#f97316', d: '#c2410c', y: '#facc15', w: '#ffffff', k: '#000000' }, 16),
  gyarados:       generatePixelArtSvg(GYARADOS_GRID,       { b: '#1d4ed8', d: '#1e3a8a', w: '#ffffff', k: '#000000', y: '#fbbf24' }, 16),
  gyarados_red:   generatePixelArtSvg(GYARADOS_GRID,       { b: '#dc2626', d: '#7f1d1d', w: '#ffffff', k: '#000000', y: '#fbbf24' }, 16),
  geodude:        generatePixelArtSvg(GEODUDE_GRID,        { g: '#94a3b8', d: '#475569', w: '#ffffff', k: '#000000' }, 16),
  graveler:       generatePixelArtSvg(GRAVELER_GRID,       { g: '#a1a1aa', d: '#52525b', w: '#ffffff', k: '#000000', b: '#78350f' }, 16),
  golem:          generatePixelArtSvg(GOLEM_GRID,          { o: '#7c2d12', y: '#92400e', t: '#a16207', d: '#451a03', w: '#ffffff', k: '#000000' }, 16),
  machop:         generatePixelArtSvg(MACHOP_GRID,         { g: '#94a3b8', s: '#64748b', d: '#334155', w: '#ffffff', k: '#000000', r: '#ef4444' }, 16),
  machoke:        generatePixelArtSvg(MACHOKE_GRID,        { g: '#94a3b8', s: '#64748b', d: '#334155', w: '#ffffff', k: '#000000', r: '#ef4444', y: '#facc15' }, 16),
  machamp:        generatePixelArtSvg(MACHAMP_GRID,        { g: '#94a3b8', s: '#64748b', d: '#334155', w: '#ffffff', k: '#000000' }, 16),
  dratini:        generatePixelArtSvg(DRATINI_GRID,        { p: '#a78bfa', d: '#6d28d9', w: '#ffffff', k: '#000000' }, 16),
  dragonair:      generatePixelArtSvg(DRAGONAIR_GRID,      { b: '#60a5fa', d: '#2563eb', w: '#ffffff', k: '#000000', f: '#fb7185' }, 16),
  dragonite:      generatePixelArtSvg(DRAGONITE_GRID,      { y: '#fb923c', o: '#c2410c', d: '#7c2d12', w: '#fef3c7', k: '#000000' }, 16),
  ponyta:         generatePixelArtSvg(PONYTA_GRID,         { w: '#fef3c7', d: '#fde68a', o: '#fb923c', r: '#dc2626', y: '#facc15', k: '#000000' }, 16),
  rapidash:       generatePixelArtSvg(RAPIDASH_GRID,       { w: '#fef9c3', d: '#fde68a', o: '#fb923c', r: '#dc2626', y: '#facc15', k: '#000000' }, 16),
  rapidash_shiny: generatePixelArtSvg(RAPIDASH_SHINY_GRID, { w: '#fef9c3', d: '#fde68a', v: '#a855f7', m: '#7c3aed', y: '#d8b4fe', k: '#000000' }, 16),
  lapras:         generatePixelArtSvg(LAPRAS_GRID,         { b: '#38bdf8', d: '#0284c7', y: '#facc15', w: '#ffffff', k: '#000000', g: '#94a3b8', s: '#475569' }, 32),
  gengar:         generatePixelArtSvg(GENGAR_GRID,         { v: '#6d28d9', d: '#4c1d95', r: '#ef4444', w: '#ffffff', k: '#000000' }, 32),
  unown:          generatePixelArtSvg(UNOWN_GRID,          { k: '#0f172a', d: '#1e293b', w: '#e0e7ff', y: '#fbbf24' }, 16)
};

// Battle metadata for FireRed-style party display (level + type badges).
const PKM_META = {
  pikachu:        { lvl: 50, type: 'ELECTRIC' },
  magikarp:       { lvl: 7,  type: 'WATER'    },
  gyarados:       { lvl: 76, type: 'WATER'    },
  gyarados_red:   { lvl: 99, type: 'WATER'    },
  geodude:        { lvl: 10, type: 'ROCK'     },
  graveler:       { lvl: 35, type: 'ROCK'     },
  golem:          { lvl: 74, type: 'ROCK'     },
  machop:         { lvl: 15, type: 'FIGHTING' },
  machoke:        { lvl: 40, type: 'FIGHTING' },
  machamp:        { lvl: 75, type: 'FIGHTING' },
  dratini:        { lvl: 20, type: 'DRAGON'   },
  dragonair:      { lvl: 45, type: 'DRAGON'   },
  dragonite:      { lvl: 77, type: 'DRAGON'   },
  ponyta:         { lvl: 18, type: 'FIRE'     },
  rapidash:       { lvl: 73, type: 'FIRE'     },
  rapidash_shiny: { lvl: 99, type: 'FIRE'     },
  lapras:         { lvl: 74, type: 'ICE'      },
  gengar:         { lvl: 62, type: 'GHOST'    },
  unown:          { lvl: 25, type: 'PSYCHIC'  }
};


// Panel content and UI bindings
const PANELS = [
  {
    image: "images/panel1.png",
    text: [
      "Profesor: „Świat inwestycji jest pełen dzikich zagrożeń! Bez własnego Pokémona nie przetrwasz.”",
      "W trawie czają się inflacja, koszty i Widmo Emerytury…"
    ],
    status: "Route 1",
    unlockedBadges: 0,
    team: []
  },
  {
    image: "images/panel2.png",
    text: [
      "Omijasz kuszące startery: ofensywne akcje, drogie fundusze, ryzykowne CFD.",
      "Trener: „Inwestowanie pasywne… Pikachu, wybieram cię!”"
    ],
    status: "Laboratorium Oaka",
    unlockedBadges: 0,
    team: ["pikachu"]
  },
  {
    image: "images/panel3.png",
    text: [
      "Łapiesz drużynę: Magikarp (ETF), Geodude (obligacje), Machop (nieruchomości)…",
      "…Dratini (złoto) i Ponyta (gotówka). Szósty slot wciąż czeka."
    ],
    status: "Route 2 (Początki)",
    unlockedBadges: 2,
    team: ["pikachu", "magikarp", "geodude", "machop", "dratini", "ponyta"]
  },
  {
    image: "images/panel4.png",
    text: [
      "Czas i konsekwencja robią swoje. Pokémony ewoluowały w potężne formy!",
      "Gyarados, Golem, Machamp, Dragonite i Rapidash. Drużyna gotowa na Ligę."
    ],
    status: "Ewolucja Portfela",
    unlockedBadges: 4,
    team: ["pikachu", "gyarados", "golem", "machamp", "dragonite", "rapidash"]
  },
  {
    image: "images/panel5.png",
    text: [
      "Zdobywasz 8 odznak psychologii inwestora: cierpliwość, spokój w bessie, dywersyfikacja…",
      "Każda odznaka to zwycięstwo nad samym sobą."
    ],
    status: "Gym Liderzy pokonani",
    unlockedBadges: 8,
    team: ["pikachu", "gyarados", "golem", "machamp", "dragonite", "rapidash"]
  },
  {
    image: "images/panel6.png",
    text: [
      "Kasyno w Celadon. Automaty kuszą: daytrading, dźwignia, szybkie zyski.",
      "Trener: „Nie! To tylko hazard!”"
    ],
    status: "Celadon Game Corner",
    unlockedBadges: 8,
    team: ["pikachu", "gyarados", "golem", "machamp", "dragonite", "rapidash"]
  },
  {
    image: "images/panel7.png",
    text: [
      "Baza Team Rocket! Czekają drapieżcy finansowi – naciągacze z drogimi funduszami.",
      "Pokonujesz ich dyscypliną i wiedzą!"
    ],
    status: "Baza Team Rocket",
    unlockedBadges: 8,
    team: ["pikachu", "gyarados", "golem", "machamp", "dragonite", "rapidash"]
  },
  {
    image: "images/panel8.png",
    text: [
      "Labirynt strzałek! Skomplikowane produkty z długim blokowaniem kapitału.",
      "Unikasz pułapek dzięki cierpliwości."
    ],
    status: "Labirynt Bazy Rocket",
    unlockedBadges: 8,
    team: ["pikachu", "gyarados", "golem", "machamp", "dragonite", "rapidash"]
  },
  {
    image: "images/panel9.png",
    text: [
      "Pokonujesz Giovanniego! Nagrodą jest Lapras – Vanguard LifeStrategy w IKE.",
      "Pikachu odchodzi do BOX PC. Jego filozofia pasywności zostaje z drużyną."
    ],
    status: "Giovanni pokonany!",
    unlockedBadges: 8,
    team: ["gyarados", "golem", "machamp", "dragonite", "rapidash", "lapras"]
  },
  {
    image: "images/panel10.png",
    text: [
      "Elitarna Czwórka pokonana! Poduszka finansowa, procent składany, IKE/IKZE, ETF akumulujący.",
      "Brama do mistrzostwa stoi otworem."
    ],
    status: "Indigo Plateau",
    unlockedBadges: 8,
    team: ["gyarados", "golem", "machamp", "dragonite", "rapidash", "lapras"]
  },
  {
    image: "images/panel11.png",
    text: [
      "Finałowa walka z Rywalem! Gengar Lv99 – Widmo Głodowej Emerytury z ZUS.",
      "Lapras, do boju! Naciśnij A, by użyć WATER PULSE!"
    ],
    status: "Finałowa Walka",
    unlockedBadges: 8,
    team: ["gyarados", "golem", "machamp", "dragonite", "rapidash", "lapras"]
  }
];

// --- 2. AUDIO SYNTHESIS ENGINE (8-BIT SOUNDS) ---

class RetroAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, type, duration, volume = 0.1, delay = 0) {
    if (this.muted) return;
    this.init();
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    
    gain.gain.setValueAtTime(volume, this.ctx.currentTime + delay);
    // Exponential decay
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration);
  }

  playBip() {
    // Vintage dialog print tick sound
    this.playTone(880, 'square', 0.05, 0.02);
  }

  playPress() {
    // D-pad or button click
    this.playTone(220, 'triangle', 0.1, 0.08);
  }

  playPageChange() {
    // Sliding swoosh sound
    this.playTone(440, 'sine', 0.15, 0.05);
    this.playTone(660, 'sine', 0.2, 0.05, 0.05);
  }

  playLevelUp() {
    // Quick level up fanfare arpeggio
    const now = 0;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    notes.forEach((f, idx) => {
      this.playTone(f, 'square', 0.25, 0.05, idx * 0.07);
    });
  }

  playWaterPulse() {
    // Bubbling attack sound for Lapras
    if (this.muted) return;
    this.init();
    const duration = 0.8;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    
    // Bubble frequency modulation
    for (let i = 0; i < duration * 20; i++) {
      osc.frequency.setValueAtTime(150 + Math.random() * 600, this.ctx.currentTime + (i * 0.04));
    }
    
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playVictoryTheme() {
    // Retro victory fanfare arpeggio + simple melody
    if (this.muted) return;
    this.init();
    
    const melody = [
      { f: 523.25, d: 0.15 }, { f: 587.33, d: 0.15 }, { f: 659.25, d: 0.15 }, { f: 698.46, d: 0.15 },
      { f: 783.99, d: 0.3 },  { f: 783.99, d: 0.15 }, { f: 880.00, d: 0.15 }, { f: 987.77, d: 0.4 }
    ];
    
    let time = 0;
    melody.forEach(note => {
      this.playTone(note.f, 'square', note.d * 1.5, 0.06, time);
      time += note.d;
    });
  }
}

const audio = new RetroAudioEngine();

// --- 3. STATE AND DOM HANDLERS ---

let currentPanelIndex = 0;
let isTyping = false;
let typingTimer = null;
let panelCompleted = false;
let currentTextPage = 0;



// DOM Elements
const domImage = document.getElementById("comicImage");
const domSpriteOverlay = document.getElementById("spriteOverlayContainer");
const domText = document.getElementById("dialogText");
const domArrow = document.getElementById("dialogArrow");
const domStatus = document.getElementById("trainerStateVal");
const domTeamGrid = document.getElementById("teamGrid");
const domBadgesGrid = document.getElementById("badgesGrid");
const domPower = document.getElementById("powerIndicator");
const domBattleHud = document.getElementById("battleHud");
const domEnemyHp = document.getElementById("enemyHpFill");
const domPlayerHp = document.getElementById("playerHpFill");
const domConsole = document.getElementById("gbaConsole");

// Modal Elements
const domModal = document.getElementById("detailModal");
const domModalClose = document.getElementById("modalClose");
const domModalName = document.getElementById("modalName");
const domModalType = document.getElementById("modalType");
const domModalDesc = document.getElementById("modalDescription");
const domModalSprite = document.getElementById("modalSprite");
const domStatLiq = document.getElementById("statLiquidity");
const domStatHor = document.getElementById("statHorizon");
const domStatGro = document.getElementById("statGrowth");
const domStatSaf = document.getElementById("statSafety");

// Power Light sequence
setTimeout(() => {
  domPower.classList.add("online");
}, 500);

// --- 4. ENGINE LOGIC ---

function setupBadges() {
  domBadgesGrid.innerHTML = "";
  BADGES_INFO.forEach((badge, idx) => {
    const item = document.createElement("div");
    item.className = "badge-item";
    item.dataset.index = idx;
    item.style.setProperty("--badge-color", badge.color);
    item.style.setProperty("--badge-color-glow", badge.glow);
    
    item.innerHTML = `
      <div class="badge-icon">
        <svg class="badge-svg" viewBox="0 0 16 16">
          <path d="${badge.icon}"></path>
        </svg>
      </div>
      <div class="badge-name">${badge.name}</div>
    `;
    
    item.addEventListener("click", () => {
      if (item.classList.contains("active")) {
        audio.playPress();
        showBadgeDetails(badge);
      }
    });
    
    domBadgesGrid.appendChild(item);
  });
}

function updateBadges(unlockedCount) {
  const items = domBadgesGrid.querySelectorAll(".badge-item");
  items.forEach((item, idx) => {
    if (idx < unlockedCount) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

function findFamilyAndStage(key) {
  for (const familyKey in EVOLUTIONS_DATA) {
    const family = EVOLUTIONS_DATA[familyKey];
    const stageIdx = family.stages.findIndex(s => s.key === key);
    if (stageIdx !== -1) {
      return { familyKey, family, stageIdx, stage: family.stages[stageIdx] };
    }
  }
  return null;
}

function updatePcBox() {
  const pcGrid = document.getElementById("pcGrid");
  if (!pcGrid) return;
  pcGrid.innerHTML = "";

  // Unown (crypto) always sits in the speculative reserve.
  // From panel 9 onward (index >= 8) Pikachu retires here: his passive
  // philosophy stays with the team even though he leaves the active 6.
  const pcItems = [{ key: 'unown', name: 'UNOWN', type: 'CRYPTO' }];
  if (currentPanelIndex >= 8) {
    pcItems.push({ key: 'pikachu', name: 'PIKACHU', type: 'FILOZOFIA' });
  }

  pcItems.forEach((item) => {
    const meta = PKM_META[item.key] || { lvl: 1, type: '' };
    const slot = document.createElement("div");
    slot.className = "team-slot party-slot pc-slot";
    slot.innerHTML = `
      <div class="party-pokeball"></div>
      <div class="party-sprite"></div>
      <div class="party-info">
        <div class="party-name">${item.name}</div>
        <div class="party-level">L.${meta.lvl}</div>
        <div class="party-type type-${meta.type.toLowerCase()}">${item.type}</div>
      </div>
    `;
    slot.querySelector(".party-sprite").style.cssText = PKM_GRAPHICS[item.key];

    slot.addEventListener("click", () => {
      audio.playPress();
      showPokemonDetails(item.key, 0);
    });

    pcGrid.appendChild(slot);
  });

  // Fill the remaining slots (PC box shows 3 slots total)
  for (let i = pcItems.length; i < 3; i++) {
    const emptySlot = document.createElement("div");
    emptySlot.className = "team-slot party-slot slot-empty pc-slot";
    emptySlot.innerHTML = `<div class="slot-empty-icon"></div>`;
    pcGrid.appendChild(emptySlot);
  }
}

function updateTeam(teamKeys) {
  domTeamGrid.innerHTML = "";

  // Always display 6 slots in FireRed-style party layout (2 columns x 3 rows)
  for (let i = 0; i < 6; i++) {
    const slot = document.createElement("div");

    if (i < teamKeys.length) {
      const key = teamKeys[i];
      const match = findFamilyAndStage(key);
      const meta = PKM_META[key] || { lvl: 1, type: '' };
      if (match) {
        slot.className = "team-slot party-slot";
        slot.innerHTML = `
          <div class="party-pokeball"></div>
          <div class="party-sprite"></div>
          <div class="party-info">
            <div class="party-name">${match.stage.name.split(" ")[0].toUpperCase()}</div>
            <div class="party-level">L.${meta.lvl}</div>
            <div class="party-hp">
              <span class="hp-label">HP</span>
              <div class="hp-track"><div class="hp-fill"></div></div>
            </div>
            <div class="party-type type-${meta.type.toLowerCase()}">${meta.type}</div>
          </div>
        `;
        slot.querySelector(".party-sprite").style.cssText = PKM_GRAPHICS[key];

        slot.addEventListener("click", () => {
          audio.playPress();
          showPokemonDetails(match.familyKey, match.stageIdx);
        });
      }
    } else {
      // Empty slot — dashed placeholder
      slot.className = "team-slot party-slot slot-empty";
      slot.innerHTML = `<div class="slot-empty-icon"></div>`;
    }

    domTeamGrid.appendChild(slot);
  }

  // Render PC Box items
  updatePcBox();
}

function showBadgeDetails(badge) {
  // Clear navigation tabs inside the modal
  document.getElementById("modalPhasesNav").innerHTML = "";
  
  domModalName.textContent = badge.name;
  domModalType.textContent = "ODZNAKA DOJRZAŁOŚCI";
  domModalDesc.textContent = badge.desc;
  domModalSprite.style.backgroundImage = "";
  domModalSprite.innerHTML = `
    <svg viewBox="0 0 16 16" style="width: 100%; height: 100%; fill: ${badge.color}">
      <path d="${badge.icon}"></path>
    </svg>
  `;
  
  // Set stat bars to a default conceptual shape for traits
  domStatLiq.style.width = "90%";
  domStatHor.style.width = "100%";
  domStatGro.style.width = "0%";
  domStatSaf.style.width = "100%";
  
  domModal.classList.add("open");
}

function showPokemonDetails(familyKey, activeStageIdx = 0) {
  const family = EVOLUTIONS_DATA[familyKey];
  const nav = document.getElementById("modalPhasesNav");
  nav.innerHTML = "";
  
  // Render tabs only if the Pokémon family has multiple stages
  if (family.stages.length > 1) {
    family.stages.forEach((stage, idx) => {
      const tab = document.createElement("button");
      tab.className = `phase-tab ${idx === activeStageIdx ? 'active' : ''}`;
      tab.textContent = stage.label;
      tab.addEventListener("click", () => {
        audio.playPress();
        // Update active tab class
        nav.querySelectorAll(".phase-tab").forEach((t, i) => {
          t.classList.toggle("active", i === idx);
        });
        // Render details of selected stage
        renderModalStageContent(family.type, stage);
      });
      nav.appendChild(tab);
    });
  }
  
  // Initial render of the active stage
  renderModalStageContent(family.type, family.stages[activeStageIdx]);
  domModal.classList.add("open");
}

function renderModalStageContent(type, stage) {
  domModalName.textContent = stage.name;
  domModalType.textContent = type;
  domModalDesc.textContent = stage.desc;
  domModalSprite.innerHTML = "";
  domModalSprite.style.cssText = PKM_GRAPHICS[stage.key];
  
  // Set detailed stat bars
  domStatLiq.style.width = `${stage.stats[0]}%`;
  domStatHor.style.width = `${stage.stats[1]}%`;
  domStatGro.style.width = `${stage.stats[2]}%`;
  domStatSaf.style.width = `${stage.stats[3]}%`;
}

// Modal Close logic
domModalClose.addEventListener("click", () => {
  audio.playPress();
  domModal.classList.remove("open");
});

domModal.addEventListener("click", (e) => {
  if (e.target === domModal) {
    audio.playPress();
    domModal.classList.remove("open");
  }
});

// Dialogue typing logic
function typeText(text, callback) {
  if (isTyping) {
    clearInterval(typingTimer);
  }
  
  isTyping = true;
  domArrow.style.display = "none";
  domText.textContent = "";
  
  let index = 0;
  const speed = 25; // ms per letter
  
  typingTimer = setInterval(() => {
    if (index < text.length) {
      domText.textContent += text.charAt(index);
      // Play tick sound every few letters to prevent clipping/noise overlap
      if (index % 2 === 0) {
        audio.playBip();
      }
      index++;
    } else {
      clearInterval(typingTimer);
      isTyping = false;
      domArrow.style.display = "block";
      if (callback) callback();
    }
  }, speed);
}

// Navigation and slide changes
function loadPanel(index, direct = false) {
  if (index < 0 || index >= PANELS.length) return;
  
  const oldIndex = currentPanelIndex;
  currentPanelIndex = index;
  const panel = PANELS[index];
  
  // Sounds & transitions
  if (!direct) {
    if (oldIndex === 2 && index === 3) {
      // Evolving transition from 3 to 4!
      audio.playEvolveSoundSequence();
    } else {
      audio.playPageChange();
    }
  }
  
  // Reset visual effects
  domConsole.classList.remove("evolve-flash");
  
  // Perform image transition
  domImage.style.opacity = 0;
  setTimeout(() => {
    domImage.src = panel.image;
    domImage.style.opacity = 1;
  }, 150);
  
  domStatus.textContent = panel.status;
  
  // Clear old overlays
  domSpriteOverlay.innerHTML = "";
  
  // Dialogue printing — paged text (like real GBA games)
  panelCompleted = false;
  currentTextPage = 0;
  const textPages = panel.text;
  typeText(textPages[0], () => {
    if (currentTextPage >= textPages.length - 1) {
      panelCompleted = true;
      if (index === 10) triggerFinalBattleSequence();
    }
  });
  
  // Apply panel-specific animations
  if (index === 0) {
    spawnFloatingGhostsAndTaxes();
  } else if (index === 1) {
    spawnStarterSparkles();
  } else if (index === 5) {
    spawnCasinoSparkles();
  } else if (index === 8) {
    audio.playLevelUp();
  } else if (index === 10) {
    setupBattleSceneSprites();
  }
  
  // Update sidebar components
  updateBadges(panel.unlockedBadges);
  
  // If moving panels, show evolution flash
  if ((oldIndex === 2 && index === 3) || (oldIndex === 8 && index === 9)) {
    domConsole.classList.add("evolve-flash");
  }
  
  updateTeam(panel.team);
  
  // Hide battle overlay if we are not in panel 11
  if (index !== 10) {
    domBattleHud.style.display = "none";
  }
}

// Animation helpers
function spawnFloatingGhostsAndTaxes() {
  for (let i = 0; i < 3; i++) {
    const ghost = document.createElement("div");
    ghost.className = "floating-ghost";
    ghost.style.left = `${Math.random() * 80 + 10}px`;
    ghost.style.animationDelay = `${i * 1.3}s`;
    domSpriteOverlay.appendChild(ghost);
  }
  for (let i = 0; i < 3; i++) {
    const status = document.createElement("div");
    status.className = Math.random() > 0.5 ? "floating-status-down" : "floating-status-poison";
    status.style.left = `${Math.random() * 80 + 200}px`;
    status.style.animationDelay = `${i * 1.1}s`;
    domSpriteOverlay.appendChild(status);
  }
}

function spawnStarterSparkles() {
  const coordinates = [
    { x: 95, y: 110 },  // Bulbasaur
    { x: 190, y: 110 }, // Charmander
    { x: 285, y: 110 }  // Squirtle
  ];
  coordinates.forEach((coord, ballIdx) => {
    for (let i = 0; i < 4; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.style.left = `${coord.x + (Math.random() * 20 - 10)}px`;
      sparkle.style.top = `${coord.y + (Math.random() * 20 - 10)}px`;
      sparkle.style.animationDelay = `${i * 0.2}s`;
      domSpriteOverlay.appendChild(sparkle);
    }
  });
}

function spawnCasinoSparkles() {
  const interval = setInterval(() => {
    if (currentPanelIndex !== 5) {
      clearInterval(interval);
      return;
    }
    const flash = document.createElement("div");
    flash.style.position = "absolute";
    flash.style.left = `${Math.random() * 140 + 10}px`;
    flash.style.top = `${Math.random() * 120 + 20}px`;
    flash.style.width = "4px";
    flash.style.height = "4px";
    flash.style.backgroundColor = Math.random() > 0.5 ? "#f43f5e" : "#fbbf24";
    domSpriteOverlay.appendChild(flash);
    setTimeout(() => flash.remove(), 1000);
  }, 200);
}

function spawnEliteFourOverlay() {
  domSpriteOverlay.innerHTML = "";
  const members = [
    { name: "LORELEI", type: "LÓD",   pillar: "Poduszka<br>finansowa" },
    { name: "BRUNO",   type: "WALKA", pillar: "Procent<br>składany" },
    { name: "AGATHA",  type: "DUCH",  pillar: "IKE / IKZE" },
    { name: "LANCE",   type: "SMOK",  pillar: "ETF<br>akumulujący" }
  ];
  const grid = document.createElement("div");
  grid.className = "elite-four-grid";
  members.forEach((m, i) => {
    const card = document.createElement("div");
    card.className = "elite-card";
    card.style.animationDelay = `${i * 0.15}s`;
    card.innerHTML = `
      <div class="e-name">${m.name}</div>
      <div class="e-type">${m.type}</div>
      <div class="e-pillar">${m.pillar}</div>
    `;
    grid.appendChild(card);
  });
  domSpriteOverlay.appendChild(grid);
}

function setupBattleSceneSprites() {
  domSpriteOverlay.innerHTML = "";

  // Player sprite — Lapras (bottom-left)
  const lapras = document.createElement("div");
  lapras.id = "battleLapras";
  lapras.className = "battle-sprite sprite-lapras";
  lapras.style.cssText = PKM_GRAPHICS['lapras'];
  domSpriteOverlay.appendChild(lapras);

  // Enemy sprite — Gengar (top-right, mirrored via CSS)
  const gengar = document.createElement("div");
  gengar.id = "battleGengar";
  gengar.className = "battle-sprite sprite-gengar";
  gengar.style.cssText = PKM_GRAPHICS['gengar'];
  domSpriteOverlay.appendChild(gengar);
}



// Custom sweep sequence for evolution screen change
RetroAudioEngine.prototype.playEvolveSoundSequence = function() {
  if (this.muted) return;
  this.init();
  
  // Sweeping tones
  const now = this.ctx.currentTime;
  for (let i = 0; i < 15; i++) {
    const freq = 300 + (i * 80);
    this.playTone(freq, 'square', 0.15, 0.05, i * 0.06);
  }
  setTimeout(() => {
    audio.playLevelUp();
  }, 1000);
};

// Panel 8 Battle Sequence
let battleTriggered = false;
function triggerFinalBattleSequence() {
  domBattleHud.style.display = "flex";
  domEnemyHp.style.width = "100%";
  domPlayerHp.style.width = "100%";
  battleTriggered = false;
}

function runBattleAttack() {
  if (battleTriggered) return;
  battleTriggered = true;
  
  const lapras = document.getElementById("battleLapras");
  const gengar = document.getElementById("battleGengar");
  
  typeText("LAPRAS używa WATER PULSE!", () => {
    // 1. Lapras lunge animation
    if (lapras) lapras.classList.add("lapras-attack");
    
    // 2. Play attack audio (water sweeping sound)
    audio.playWaterPulse();
    
    // 3. Generate sweeping bubbles from Lapras to Gengar
    for (let i = 0; i < 12; i++) {
      setTimeout(() => {
        if (currentPanelIndex !== 10) return;
        const bubble = document.createElement("div");
        bubble.className = "water-particle";
        bubble.style.top = `${140 - (i * 8) + (Math.random() * 16 - 8)}px`;
        bubble.style.left = `${60 + (i * 18) + (Math.random() * 16 - 8)}px`;
        domSpriteOverlay.appendChild(bubble);
        setTimeout(() => bubble.remove(), 800);
      }, i * 50);
    }
    
    // 4. Hit collision (after bubbles arrive)
    setTimeout(() => {
      if (currentPanelIndex !== 10) return;
      
      // Lapras finishes lunge
      if (lapras) lapras.classList.remove("lapras-attack");
      
      // Gengar starts hit animation
      if (gengar) gengar.classList.add("gengar-hit");
      
      // Play hit sound and drain HP
      audio.playTone(180, "sawtooth", 0.4, 0.08);
      domEnemyHp.style.width = "0%";
      
      // Screen flash/shake
      domConsole.classList.add("evolve-flash");
      
      // 5. Gengar faints
      setTimeout(() => {
        if (currentPanelIndex !== 10) return;
        domConsole.classList.remove("evolve-flash");
        
        if (gengar) {
          gengar.classList.remove("gengar-hit");
          gengar.classList.add("gengar-faint");
        }
        
        // 6. Print victory results
        setTimeout(() => {
          if (currentPanelIndex !== 10) return;
          typeText("ZUS dał Ci ułamek emerytury. Ty dobudowałeś resztę. Zostałeś Mistrzem własnej starości!", () => {
            audio.playVictoryTheme();
          });
        }, 800);
        
      }, 700);
      
    }, 700);
  });
}

// Next/Prev Buttons Logic
function handleNext() {
  const pages = PANELS[currentPanelIndex].text;

  // A) Still typing — skip animation, show full current page
  if (isTyping) {
    clearInterval(typingTimer);
    isTyping = false;
    domText.textContent = pages[currentTextPage];
    domArrow.style.display = "block";
    if (currentTextPage >= pages.length - 1) {
      panelCompleted = true;
      if (currentPanelIndex === 10) triggerFinalBattleSequence();
    }
    audio.playPress();
    return;
  }

  // B) More text pages remaining — advance to next page
  if (currentTextPage < pages.length - 1) {
    currentTextPage++;
    audio.playPress();
    typeText(pages[currentTextPage], () => {
      if (currentTextPage >= pages.length - 1) {
        panelCompleted = true;
        if (currentPanelIndex === 10) triggerFinalBattleSequence();
      }
    });
    return;
  }

  // C) Battle panel — trigger attack if not yet done
  if (currentPanelIndex === 10 && !battleTriggered) {
    runBattleAttack();
    return;
  }

  // D) Advance to next panel (or loop)
  if (currentPanelIndex < PANELS.length - 1) {
    loadPanel(currentPanelIndex + 1);
  } else {
    loadPanel(0);
  }
}

function handleBack() {
  audio.playPress();
  if (currentPanelIndex > 0) {
    loadPanel(currentPanelIndex - 1);
  }
}

// Keyboard binding listener
document.addEventListener("keydown", (e) => {
  if (domModal.classList.contains("open")) {
    if (e.key === "Escape") {
      domModal.classList.remove("open");
    }
    return;
  }
  
  if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleNext();
  } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
    e.preventDefault();
    handleBack();
  }
});

// GBA button event listeners
document.getElementById("btnA").addEventListener("click", () => {
  audio.playPress();
  handleNext();
});

document.getElementById("btnB").addEventListener("click", () => {
  handleBack();
});

document.getElementById("btnPrev").addEventListener("click", () => {
  handleBack();
});

document.getElementById("btnNext").addEventListener("click", () => {
  audio.playPress();
  handleNext();
});

// Volume toggler (SELECT Button)
const btnSelect = document.getElementById("btnSelect");
btnSelect.addEventListener("click", () => {
  const isMuted = audio.toggleMute();
  btnSelect.style.backgroundColor = isMuted ? "#ef4444" : "#64748b";
  audio.playPress();
});

// Restart button (START Button)
document.getElementById("btnStart").addEventListener("click", () => {
  audio.playLevelUp();
  loadPanel(0);
});

// Add click on Dialogue box to advance
document.getElementById("dialogBox").addEventListener("click", () => {
  handleNext();
});



// Initial bootup loading
setupBadges();
loadPanel(0, true);
