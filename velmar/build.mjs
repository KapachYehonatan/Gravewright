import { build } from 'esbuild'; import { cpSync, mkdirSync, rmSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/f', { recursive: true }); await build({ entryPoints: ['src/main.ts'], bundle: true, minify: true, /* the list of places to jump to is for playtests: node build.mjs final leaves it out */ define: { TEST: String(process.argv[2] !== 'final') }, outfile: 'dist/game.js', target: 'es2020', format: 'iife' });
for (const f of ['index.html', 'style.css']) cpSync(f, 'dist/' + f); cpSync('public', 'dist/a', { recursive: true }); cpSync('fonts', 'dist/f', { recursive: true });
// The recorded notes travel as one script, so that they load the same way on a web page and inside the Android app.
writeFileSync('dist/sound.js', 'SND=' + JSON.stringify(Object.fromEntries(readdirSync('samples').filter(f => f.endsWith('.mp3')).map(f => [f.slice(0, -4), readFileSync('samples/' + f, 'base64')]))));
