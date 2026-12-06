// Allt som skiljer riktning H (historisk) från F (fantasi) ska ligga här, så att bytet blir billigt.
export interface Theme {
  name: string;
  grassLush: number; grassDry: number; grassOlive: number; earth: number; sand: number; wetSand: number;
  rock: number; rockDark: number; path: number;
  wall: number; wallShade: number; roofClay: number; timber: number; timberDark: number; stone: number; bronze: number; cloth: number;
  teamA: number; teamB: number;
  treeCypress: number[]; treeOlive: number[]; treePine: number[];
  waterShallow: number; waterDeep: number; foam: number;
}
export const H: Theme = {
  name: 'H: Havsfolkens tid',
  grassLush: 0x6f9440, grassDry: 0xb3a35a, grassOlive: 0x66863f, earth: 0x9a7a50, sand: 0xe2d29f, wetSand: 0xb7a477,
  rock: 0x9b9285, rockDark: 0x5f5a52, path: 0xb08f5f,
  wall: 0xe0c590, wallShade: 0xb89560, roofClay: 0xb4562f, timber: 0x7a4f2c, timberDark: 0x4a2f1b, stone: 0xcfc6b2, bronze: 0xb5803a, cloth: 0xe8dcc0,
  teamA: 0x2f6fe4, teamB: 0xf28c1b,
  treeCypress: [0x45683a, 0x527a40, 0x3a5a30], treeOlive: [0x7d8f58, 0x93a36c, 0x6b7d4b], treePine: [0x4f8040, 0x5f9448, 0x467a38],
  waterShallow: 0x59c9c0, waterDeep: 0x0f4f7a, foam: 0xf4fbff,
};
export const theme: Theme = H;
