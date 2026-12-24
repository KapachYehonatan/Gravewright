import { build } from 'esbuild'; import { cpSync, mkdirSync, rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/f', { recursive: true }); await build({ entryPoints: ['src/main.ts'], bundle: true, minify: true, outfile: 'dist/game.js', target: 'es2020', format: 'iife' });
for (const f of ['index.html', 'style.css']) cpSync(f, 'dist/' + f); cpSync('public', 'dist/a', { recursive: true }); cpSync('fonts', 'dist/f', { recursive: true });
