import { build } from 'esbuild'; import { cpSync, mkdirSync, rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/f', { recursive: true });
await build({ entryPoints: ['src/main.ts'], bundle: true, outfile: 'dist/game.js', target: 'es2020', format: 'iife' });
for (const f of ['index.html', 'style.css']) cpSync(f, 'dist/' + f); cpSync('public/a', 'dist/a', { recursive: true });
const n = 'node_modules/@fontsource/'; for (const [a, b] of [['grenze-gotisch/files/grenze-gotisch-latin-600-normal', 'gg'], ['alegreya-sans/files/alegreya-sans-latin-400-normal', 'as4'], ['alegreya-sans/files/alegreya-sans-latin-700-normal', 'as7'], ['alegreya/files/alegreya-latin-400-normal', 'al']]) cpSync(`${n}${a}.woff2`, `dist/f/${b}.woff2`);
