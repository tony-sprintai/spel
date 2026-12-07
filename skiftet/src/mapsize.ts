/** Kartstorlek. 0 = Medel (160 x 160 rutor, standard), 1 = Stor (208 x 208). Väljs före inläsning via ?map=1 (index.html sätter globalThis.__MAP). */
export const MAP_SIZE: number = ((globalThis as any).__MAP | 0) === 1 ? 1 : 0;
export const HALF = MAP_SIZE ? 104 : 80;          // rutnätet täcker -HALF..HALF
export const GRID_N = HALF * 2;
export const PLAY_R = MAP_SIZE ? 98 : 70;         // kameran och minikartan
export const SCATTER_R = MAP_SIZE ? 112 : 95;     // träd och stenar sprids inom +-SCATTER_R
export const SCATTER_TRIES = MAP_SIZE ? 21000 : 14000;
