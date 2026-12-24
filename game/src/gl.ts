// Small WebGL2 renderer: a batched sprite pass, a "living painting" layer pass, and full-screen atmosphere.
// All textures are premultiplied, so a sprite with alpha 0 in its tint draws additively.
export type Tex = { t: WebGLTexture; w: number; h: number };
const VS = `#version 300 es
layout(location=0) in vec2 p; layout(location=1) in vec2 u; layout(location=2) in vec4 c; layout(location=3) in vec4 f;
uniform vec2 R; out vec2 v; out vec4 k; out vec4 x;
void main(){ v=u; k=c; x=f; gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0,1); }`;
const NOISE = `
float h(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17; }`;
// f = flash rgb amount, dissolve amount, seed
const FS_SPR = `#version 300 es
precision highp float; in vec2 v; in vec4 k; in vec4 x; uniform sampler2D T; out vec4 o; ${NOISE}
void main(){ vec4 c=texture(T,v)*k; if(x.y>0.){ float d=fb(v*90.+x.z); float e=x.y*1.15; if(d<e-.12) discard; float g=smoothstep(e,e-.12,d); c.rgb=mix(c.rgb,vec3(.55,.85,1.)*c.a*1.6,g); }
 c.rgb=mix(c.rgb,vec3(1.,.95,.85)*c.a,x.x); o=c; }`;
// x = mask uv (xy) and world px (zw)
const FS_LAY = `#version 300 es
precision highp float; in vec2 v; in vec4 k; in vec4 x; uniform sampler2D T,M; uniform float t,A; uniform vec2 S; out vec4 o; ${NOISE}
void main(){ vec4 m=texture(M,x.xy); vec2 w=x.zw; float gust=.55+.9*n(vec2(w.x*.0016-t*.45,3.));
 vec2 d=m.r*A*gust*vec2(sin(t*1.7+w.x*.012+w.y*.02)+.5*sin(t*4.1+w.x*.047+w.y*.05),.45*cos(t*2.3+w.x*.031+w.y*.027));
 d+=m.g*vec2(sin(w.y*.22+t*2.1)*3.,sin(w.x*.045+w.y*.3-t*1.7)*2.);
 vec4 c=texture(T,v+d/S); if(m.g>.01){ float s=n(vec2(w.x*.05+t*.5,w.y*.33-t*1.1)); c.rgb+=m.g*c.a*vec3(1.,.72,.45)*pow(s,7.)*.9; } o=c*k; }`;
const FS_AIR = `#version 300 es
precision highp float; in vec2 v; in vec4 k; in vec4 x; uniform float t; uniform vec2 R; out vec4 o; ${NOISE}
void main(){ if(x.x<.5){ // drifting ground mist; x.y world offset, x.z centre, x.w thickness
   float f=fb(vec2((v.x*R.x+x.y)*.0022+t*.035,v.y*4.2-t*.012))*fb(vec2((v.x*R.x+x.y)*.0051-t*.05,v.y*7.+9.));
   float a=smoothstep(.12,.52,f)*exp(-pow((v.y-x.z)/x.w,2.)); o=vec4(k.rgb*a,a*.35*k.a);
 } else { // light shafts from the upper right
   vec2 s=vec2(1.12+x.y*-.00006,-.25); vec2 d=v-s; d.x*=1.9; float a=atan(d.y,-d.x); float b=n(vec2(a*13.,t*.10))*.6+n(vec2(a*31.,4.-t*.13))*.4;
   float r=smoothstep(.46,.86,b)*smoothstep(1.75,.2,length(d))*smoothstep(0.,.25,length(d)); o=vec4(k.rgb*r,0.); } }`;
export class GL {
  g: WebGL2RenderingContext; W = 1920; H = 1080; time = 0;
  private spr: WebGLProgram; private lay: WebGLProgram; private air: WebGLProgram;
  private buf = new Float32Array(12 * 6 * 3000); private n = 0; private cur: Tex | null = null; white!: Tex; dot!: Tex;
  constructor(public cv: HTMLCanvasElement) {
    const g = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    if (!g) throw new Error('This device does not support WebGL 2.');
    this.g = g; const P = (fs: string) => { const p = g.createProgram()!; for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]] as const) { const o = g.createShader(t)!; g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)!); g.attachShader(p, o); } g.linkProgram(p); return p; };
    this.spr = P(FS_SPR); this.lay = P(FS_LAY); this.air = P(FS_AIR);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, this.buf.byteLength, g.DYNAMIC_DRAW);
    [2, 2, 4, 4].reduce((o, s, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, s, g.FLOAT, false, 48, o * 4); return o + s; }, 0);
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!; const r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(.6, 'rgba(255,255,255,.14)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128);
    this.dot = this.tex(c); const w = document.createElement('canvas'); w.width = w.height = 4; const y = w.getContext('2d')!; y.fillStyle = '#fff'; y.fillRect(0, 0, 4, 4); this.white = this.tex(w);
  }
  tex(s: TexImageSource & { width: number; height: number }): Tex {
    const g = this.g, t = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, s);
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    this.cur = null; return { t, w: s.width, h: s.height };
  }
  begin(W: number) { this.W = W; const g = this.g; g.viewport(0, 0, this.cv.width, this.cv.height); g.clearColor(.09, .06, .05, 1); g.clear(g.COLOR_BUFFER_BIT); }
  private use(p: WebGLProgram) { const g = this.g; g.useProgram(p); g.uniform2f(g.getUniformLocation(p, 'R'), this.W, this.H); g.uniform1f(g.getUniformLocation(p, 't'), this.time); return p; }
  flush() { if (!this.n) return; const g = this.g; this.use(this.spr); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.cur!.t); this.send(); }
  private send() { const g = this.g; g.bufferSubData(g.ARRAY_BUFFER, 0, this.buf, 0, this.n * 12); g.drawArrays(g.TRIANGLES, 0, this.n); this.n = 0; }
  private quad(p: number[], u: number[], c: number[], f: number[][] | number[]) {
    const b = this.buf, per = Array.isArray(f[0]);
    for (const i of [0, 1, 2, 0, 2, 3]) { let o = this.n++ * 12; b[o++] = p[i * 2]; b[o++] = p[i * 2 + 1]; b[o++] = u[i * 2]; b[o++] = u[i * 2 + 1]; b[o++] = c[0]; b[o++] = c[1]; b[o++] = c[2]; b[o++] = c[3]; const q = (per ? f[i] : f) as number[]; b[o++] = q[0]; b[o++] = q[1]; b[o++] = q[2]; b[o] = q[3]; }
  }
  /** Sprite: destination rect plus source rect in texels. rot is about the rect centre. */
  sprite(t: Tex, x: number, y: number, w: number, h: number, c = [1, 1, 1, 1], s?: number[], rot = 0, fx = [0, 0, 0, 0]) {
    if (this.cur !== t || this.n > 17900) { this.flush(); this.cur = t; }
    const u = s ? [s[0] / t.w, s[1] / t.h, (s[0] + s[2]) / t.w, (s[1] + s[3]) / t.h] : [0, 0, 1, 1]; let p = [x, y, x + w, y, x + w, y + h, x, y + h];
    if (rot) { const cx = x + w / 2, cy = y + h / 2, C = Math.cos(rot), S = Math.sin(rot); p = p.map((_, i) => i % 2 ? cy + (p[i - 1] - cx) * S + (p[i] - cy) * C : cx + (p[i] - cx) * C - (p[i + 1] - cy) * S); }
    this.quad(p, [u[0], u[1], u[2], u[1], u[2], u[3], u[0], u[3]], c, fx);
  }
  poly(p: number[], c: number[]) { if (this.cur !== this.white) { this.flush(); this.cur = this.white; } this.quad(p, [.5, .5, .5, .5, .5, .5, .5, .5], c, [0, 0, 0, 0]); }
  /** One tile of a painted layer. src is in texels, wx/wy the world pixel of its corner, LW/LH the full layer size. */
  layer(t: Tex, mask: Tex, x: number, y: number, w: number, h: number, src: number[], wx: number, wy: number, LW: number, LH: number, amp: number, tint = [1, 1, 1, 1]) {
    this.flush(); const g = this.g, p = this.use(this.lay); g.uniform1i(g.getUniformLocation(p, 'M'), 1); g.uniform1f(g.getUniformLocation(p, 'A'), amp); g.uniform2f(g.getUniformLocation(p, 'S'), t.w, t.h);
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, mask.t); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t.t);
    const [a, b, sw, sh] = src, X2 = wx + sw, Y2 = wy + sh, f = [[wx, wy], [X2, wy], [X2, Y2], [wx, Y2]].map(([q, r]) => [q / LW, r / LH, q, r]);
    this.quad([x, y, x + w, y, x + w, y + h, x, y + h], [a / t.w, b / t.h, (a + sw) / t.w, b / t.h, (a + sw) / t.w, (b + sh) / t.h, a / t.w, (b + sh) / t.h], tint, f); this.send(); this.cur = null;
  }
  air_(kind: 'mist' | 'rays', col: number[], off: number, cy = .7, th = .15) { this.flush(); this.use(this.air); this.quad([0, 0, this.W, 0, this.W, this.H, 0, this.H], [0, 0, 1, 0, 1, 1, 0, 1], col, [kind === 'mist' ? 0 : 1, off, cy, th]); this.send(); this.cur = null; }
}
