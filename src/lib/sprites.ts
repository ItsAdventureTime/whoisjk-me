/** Original pixel art for the first screen. One character is one pixel; "." is empty. */
export const palette: Record<string, string> = {
  W: "#fcfcfc", K: "#1c1410", R: "#e4322b", O: "#f08a24", Y: "#fcd116", C: "#3aa7ff", B: "#2a4bd8",
  S: "#f6b98a", H: "#7a3d16", N: "#a8541c", P: "#b06cf0", D: "#4b3a86",
};

export const sprites = {
  tank: ["....YY....", "....YY....", "HH..YY..HH", "YY.YYYY.YY", "HH.YOOY.HH", "YY.YOOY.YY", "HH.YYYY.HH", "YY.YYYY.YY", "HH.YYYY.HH", "YY......YY"],
  chompOpen: ["...YYYY...", ".YYYYYYYY.", ".YYYYYYY..", "YYYYYY....", "YYYY......", "YYYYYY....", ".YYYYYYY..", ".YYYYYYYY.", "...YYYY..."],
  chompShut: ["...YYYY...", ".YYYYYYYY.", ".YYYYYYYY.", "YYYYYYYYYY", "YYYYYYYYYY", "YYYYYYYYYY", ".YYYYYYYY.", ".YYYYYYYY.", "...YYYY..."],
  bug: [".R......R.", "..R....R..", "..RRRRRR..", ".RWWRRWWR.", ".RWKRRWKR.", "RRRRRRRRRR", "R.RRRRRR.R", "..R.RR.R..", ".R..RR..R."],
  ship: [".....W.....", ".....W.....", "....WWW....", "R...WRW...R", "W..WWRWW..W", "W..WCWCW..W", "WWWWWWWWWWW", "WWWRWWWRWWW", "W..R.W.R..W"],
  moth: ["C.........C", "CC..Y.Y..CC", "CCC..R..CCC", ".CCCRRRCCC.", "..CCYRYCC..", ".CCCRRRCCC.", "CC...R...CC"],
  wasp: ["..Y.....Y..", "...Y...Y...", "P..RRRRR..P", "PPRRYRYRRPP", "PPPRRRRRPPP", ".PP.RRR.PP.", "P....R....P"],
  run1: ["...CCCCC..", "..CCCCCCC.", "..HHSSKS..", ".HSHSSSSS.", "..HSSSS...", "..YYBYY...", ".YYYBBYYY.", "SSYBBBBYSS", "..BBBBBB..", ".BBB..BBB.", "HHH....HH.", "HH........"],
  run2: ["...CCCCC..", "..CCCCCCC.", "..HHSSKS..", ".HSHSSSSS.", "..HSSSS...", "..YYBYY...", "..YYBBYY..", "..SBBBBS..", "...BBBB...", "...BBBB...", "...HHHH...", "...HHHHH.."],
  rider: [".....RR........", "....RRRR.......", "....SKSR.......", "....SSSS.......", "...WCCCCW......", "...SCCCCS......", "....CCCC..NNN..", "....CCWW.NNNNN.", "N..OOOOOOONOKO.", ".N.OOOOOOONOOOK", "..OOOOOOOONNOO.", "..OO.OO.OO.NN..", "..O...O..OO...."],
  stand: ["...KKK....", "..KKKKK...", "..KSSS....", "...SSS....", "..WWWWW...", ".WWWWWWWSS", ".WW.WWW...", ".SS.WWW...", "....RRR...", "...WWWWW..", "...WW.WW..", "..WW...WW.", "..SS...SSS"],
  kick: ["..KKK......", ".KKKKK.....", ".KSSS......", "..SSS......", ".WWWWW.....", "WWWWWWW....", "SS.WWWWWWSS", "...RRRWWWSS", "...WWW.....", "...WWW.....", "...WW......", "...WW......", "...SSS....."],
  rival: ["....KKK...", "...KKKKK..", "....SSSK..", "....SSS...", "...PPPPP..", "SSPPPPPPP.", "...PPP.PP.", "...PPP.SS.", "...KKK....", "..PPPPP...", "..PP.PP...", ".PP...PP..", "SSS...SS.."],
  chapel: [".....W......", "....WWW.....", ".....W......", ".....D......", "....DDD.....", "...DDDDD....", "...DDDDD....", "...DDDDDDDDD", "...DYDYDDYDD", "...DDDDDDDDD", "...DDHDDDDDD", "...DDHDDDDDD"],
  computer: [".DDDDDDDDD.", ".DCCCCCCCD.", ".DCWWCCCCD.", ".DCWCWWCCD.", ".DCCCCCCCD.", ".DDDDDDDDD.", "....DDD....", ".DDDDDDDDD.", "DWDWDWDWDWD"],
  tv: ["...D...D....", "....D.D.....", ".DDDDDDDDDD.", ".DYYCCRRDDD.", ".DYYCCRRDWD.", ".DYYCCRRDDD.", ".DYYCCRRDWD.", ".DDDDDDDDDD.", "..D......D.."],
  stage: ["DDDDDDDDDDDD", "D..........D", "D.C..C...C.D", "D..CC.C.C..D", "D......C...D", "DDDDDDDDDDDD", ".....SS.....", ".....CC.....", "....DDDD....", "....DDDD...."],
  book: ["DDDDD.DDDDD", "DWWWWDWWWWD", "DWDDWDWDDWD", "DWWWWDWWWWD", "DWDDWDWDDWD", "DWWWWDWWWWD", "DDDDDDDDDDD"],
} as const;

export type Sprite = keyof typeof sprites;

/** A tiny alphabet, three pixels wide and five high, for the names in the picture. */
export const letters: Record<string, string> = {
  "A": ".#.#.#####.##.#",
  "B": "##.#.###.#.###.",
  "C": ".###..#..#...##",
  "E": "####..##.#..###",
  "G": ".###..#.##.#.##",
  "H": "#.##.#####.##.#",
  "I": "###.#..#..#.###",
  "K": "#.##.###.#.##.#",
  "L": "#..#..#..#..###",
  "M": "#.#####.##.##.#",
  "N": "##.#.##.##.##.#",
  "O": ".#.#.##.##.#.#.",
  "P": "##.#.###.#..#..",
  "R": "##.#.###.#.##.#",
  "S": ".###...#...###.",
  "T": "###.#..#..#..#.",
  "U": "#.##.##.##.####",
  "Y": "#.##.#.#..#..#.",
  "-": "......###......",
  " ": "...............",
};
