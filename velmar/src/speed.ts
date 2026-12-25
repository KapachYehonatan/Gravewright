// A small line in the corner for playtests: how many pictures a second the game really shows, and what draws them.
const KEY = 'velmar_speed', off = () => { try { return !localStorage.getItem(KEY); } catch { return true; } }; let line: HTMLElement | null = null, chip = ''; const times: number[] = []; let cost = 0;
/** The name of the graphics chip. "SwiftShader" or "llvmpipe" means that the processor does the drawing. */
const graphics = () => { try { const g = document.createElement('canvas').getContext('webgl')!, e = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext(); return n.replace(/^ANGLE \((?:[^,]*, )?([^,(]*).*$/, '$1').trim(); } catch { return 'no graphics chip'; } };
export const showing = () => !off();
export function toggleSpeed() { try { if (off()) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch { /* nothing kept */ } line?.remove(); line = null; times.length = 0; }
/** `gap` is the time since the last picture and `own` the time the game itself needed for this one. */
export function measure(gap: number, own: number, lines: number) {
  if (off() || gap <= 0 || gap > 1000) return; times.push(gap); cost += own; if (times.length < 60) return; const q = [...times].sort((a, b) => a - b), all = times.reduce((a, b) => a + b, 0); chip ||= graphics();
  if (!line) { line = document.createElement('div'); line.style.cssText = 'position:fixed;left:max(8px,env(safe-area-inset-left));top:4px;z-index:50;font:14px/1.3 monospace;color:#fff;background:#1f1613;padding:2px 7px;pointer-events:none'; document.body.append(line); }
  line.textContent = `${Math.round(60000 / all)} fps, slowest ${Math.round(q[57])} ms, game ${(cost / 60).toFixed(1)} ms, ${lines} lines, ${chip}`; times.length = 0; cost = 0;
}
