# Skiftet (arbetsnamn), M0 stilprototyp

Realtidsstrategi i webbläsaren, för dator. M0 visar bara stilen: terräng, vatten, dygnsljus, byggnader, enheter och kamera. Inget spelbart än.

- Källkod: `src/` (TypeScript), bygg med `npm install && npm run build` (esbuild till `game.js`). `game.js` är incheckad så att GitHub Pages fungerar direkt.
- Styrning: WASD eller pilar, mushjul zoom, höger- eller mittenknapp dra, Q och E vrider, Home återställer, Esc öppnar inställningar.
- Inställningar har kvalitet (auto, låg, medel, hög), tid på dagen, ett slag med 400 enheter och en flytmätning på 10 sekunder.
- Settingen (riktning H) och färgerna ligger i `src/theme.ts`.
