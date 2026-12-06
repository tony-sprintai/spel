import { build } from 'esbuild';
const dev = process.argv.includes('--dev');
await build({ entryPoints:['src/main.ts'], bundle:true, minify:!dev, sourcemap:dev, target:'es2020', format:'iife', outfile:'game.js', logLevel:'info' });
