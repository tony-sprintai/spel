import { build } from 'esbuild';
await build({ entryPoints: ['src/sim/index.ts'], bundle: true, format: 'esm', platform: 'node', outfile: 'test/.sim.mjs', logLevel: 'error' });
