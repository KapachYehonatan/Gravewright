// node dev/sharp.mjs <dist> <out> [port] [#place]: how sharp the picture is in a large window that starts small, and after the game has stuttered.
import http from 'http'; import fs from 'fs'; import path from 'path'; import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const [dist = 'dist', out = '/tmp/sharp', port = '8650', where = '#creatures'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sv = http.createServer((q, r) => { const f = path.join(dist, q.url === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.svg') ? 'image/svg+xml' : f.endsWith('.css') ? 'text/css' : 'text/html'); r.end(d); }); }).listen(+port);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 900, height: 500 }, screen: { width: 2560, height: 1440 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
const lines = () => p.evaluate(() => [document.querySelector('#cv').height, innerHeight]);
await p.goto(`http://localhost:${port}/${where}`); await p.waitForTimeout(4000); await p.click('#go').catch(() => {}); await p.waitForTimeout(9000); console.log('small window: lines drawn, lines on screen', await lines());
await p.setViewportSize({ width: 2560, height: 1340 }); await p.waitForTimeout(1500); console.log('made large', await lines()); await p.screenshot({ path: out + '/large.png' });
await p.evaluate(() => { window.lag = 50; const f = () => { const t = performance.now(); while (performance.now() - t < window.lag); requestAnimationFrame(f); }; f(); }); await p.waitForTimeout(3000); await p.evaluate(() => { window.lag = 0; }); await p.waitForTimeout(500); console.log('after 3 s of stutter', await lines());
await p.evaluate(() => { window.lag = 70; }); await p.waitForTimeout(25000); console.log('after 25 s of real slowness', await lines()); await p.screenshot({ path: out + '/slow.png' });
console.log('errors', errs.length, errs[0] ?? ''); await b.close(); sv.close(); process.exit(0);
