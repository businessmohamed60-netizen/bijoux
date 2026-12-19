import { memo, useMemo } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   DIAMANT FACETTÉ — rendu « vraie pierre », vu de dessus.

   • 8 formes avec leur vrai contour (ronde, ovale, coussin, poire, marquise,
     émeraude, princesse, radiant) et leur vraie architecture de facettes :
     taille brillant (table + étoiles + cerfs-volants + facettes de ceinture),
     taille en gradins (émeraude), chevrons (princesse).
   • Chaque facette reçoit sa lumière : blanc incandescent, gris acier, quasi noir.
   • Feu : reflets arc-en-ciel (dispersion) qui s'allument et s'éteignent facette par facette.
   • Éclats en étoile à 4 branches + reflet qui balaie la pierre.
   Les animations (opacité uniquement) sont définies dans refonte.css (.gf .gw .gs .gsw).
   ───────────────────────────────────────────────────────────────────────────── */

type P = [number, number];
type Kind = 'table' | 'inner' | 'star' | 'kite' | 'girdle' | 'band';
type Facet = { pts: P[]; kind: Kind; base: number; cx: number; cy: number };
type Geo = { outline: P[]; facets: Facet[]; c: P };

const TAU = Math.PI * 2;
const r1 = (n: number) => Math.round(n * 10) / 10;
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Lumière venant du haut à gauche : 1 face à la lumière, −1 dos à la lumière. */
const facing = (ang: number) => Math.cos(ang + (3 * Math.PI) / 4);

/* ── Couleurs ───────────────────────────────────────────────────────────── */
const okHex = (h: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h);
const hex2rgb = (h: string): [number, number, number] => {
  let s = h.replace('#', '');
  if (s.length === 3) s = s.split('').map(c => c + c).join('');
  const n = parseInt(s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: string, b: string, t: number) => {
  const A = hex2rgb(a), B = hex2rgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
/** Spectre de la dispersion (le « feu » d'un diamant). */
const SPECTRUM = ['#ff2d75', '#ff9a1f', '#ffe14a', '#3dffa8', '#27c8ff', '#7a5cff', '#d24dff'];

/* ── Géométrie ──────────────────────────────────────────────────────────── */
/** Point où un rayon issu de c, dans la direction ang, coupe le contour. */
function ray(poly: P[], c: P, ang: number): P {
  const dx = Math.cos(ang), dy = Math.sin(ang);
  let best = Infinity, hit: P = c;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const wx = a[0] - c[0], wy = a[1] - c[1];
    const t = (wx * ey - wy * ex) / den;
    const u = (wx * dy - wy * dx) / den;
    if (t > 0 && u >= 0 && u <= 1 && t < best) { best = t; hit = [c[0] + dx * t, c[1] + dy * t]; }
  }
  return hit;
}

const mk = (pts: P[], kind: Kind, base: number): Facet => {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return { pts, kind, base, cx, cy };
};

/** Taille brillant : table, étoiles, cerfs-volants (bezels) et facettes de ceinture. */
function brilliant(outline: P[], c: P, N: number, kt: number, ks: number): Facet[] {
  const step = TAU / N, a0 = -Math.PI / 2;
  const U: P[] = [], B: P[] = [], T: P[] = [], S: P[] = [], I: P[] = [];
  for (let i = 0; i < N; i++) {
    const au = a0 + i * step;
    const u = ray(outline, c, au), b = ray(outline, c, au + step / 2);
    U.push(u); B.push(b);
    T.push(lerp(c, b, kt)); S.push(lerp(c, u, ks)); I.push(lerp(c, u, kt * 0.46));
  }
  const m = (i: number) => (i + N) % N;
  const f: Facet[] = [];
  for (let i = 0; i < N; i++) {
    const alt = i % 2 ? 1 : -1;
    const ctr = (pts: P[]) => Math.atan2(pts.reduce((s, p) => s + p[1], 0) / pts.length - c[1], pts.reduce((s, p) => s + p[0], 0) / pts.length - c[0]);
    // reflets de la table (les facettes du pavillon vues à travers)
    f.push(mk([c, I[i], I[m(i + 1)]], 'table', 0.66 + alt * 0.2));
    f.push(mk([I[i], T[i], I[m(i + 1)]], 'inner', 0.56 - alt * 0.22));
    f.push(mk([T[m(i - 1)], T[i], I[i]], 'inner', 0.62 + alt * 0.2));
    // étoiles
    const st = [T[m(i - 1)], S[i], T[i]];
    f.push(mk(st, 'star', 0.78 + 0.18 * facing(ctr(st))));
    // cerfs-volants
    const ki = [T[i], S[i], B[i], S[m(i + 1)]];
    f.push(mk(ki, 'kite', 0.5 + 0.36 * facing(ctr(ki)) + alt * 0.14));
    // facettes de ceinture
    const g1 = [S[i], B[m(i - 1)], U[i]], g2 = [S[i], U[i], B[i]];
    f.push(mk(g1, 'girdle', 0.62 + 0.2 * facing(ctr(g1)) - 0.24));
    f.push(mk(g2, 'girdle', 0.62 + 0.2 * facing(ctr(g2)) + 0.24));
  }
  return f;
}

/** Taille en gradins (émeraude) : anneaux concentriques façon escalier de verre. */
function stepCut(poly: P[], c: P, scales: number[]): Facet[] {
  const n = poly.length;
  const rings = scales.map(s => poly.map(p => lerp(c, p, s)));
  const f: Facet[] = [];
  for (let k = 0; k < rings.length - 1; k++) {
    for (let j = 0; j < n; j++) {
      const a = rings[k][j], b = rings[k][(j + 1) % n], d = rings[k + 1][j], e = rings[k + 1][(j + 1) % n];
      const mm = mid(a, b);
      const nang = Math.atan2(mm[1] - c[1], mm[0] - c[0]);
      f.push(mk([a, b, e, d], 'band', 0.5 + 0.42 * facing(nang) + (k % 2 ? -0.16 : 0.16)));
    }
  }
  const last = rings[rings.length - 1];
  for (let j = 0; j < n; j++) f.push(mk([c, last[j], last[(j + 1) % n]], 'table', 0.64 + (j % 2 ? 0.3 : -0.3)));
  return f;
}

/** Princesse : chevrons coupés en deux, comme les vraies facettes en « X ». */
function princessCut(poly: P[], c: P, scales: number[]): Facet[] {
  const n = poly.length;
  const rings = scales.map(s => poly.map(p => lerp(c, p, s)));
  const f: Facet[] = [];
  for (let k = 0; k < rings.length - 1; k++) {
    for (let j = 0; j < n; j++) {
      const a = rings[k][j], b = rings[k][(j + 1) % n], d = rings[k + 1][j], e = rings[k + 1][(j + 1) % n];
      const mo = mid(a, b), mi = mid(d, e);
      const nang = Math.atan2(mo[1] - c[1], mo[0] - c[0]);
      const fa = 0.5 + 0.4 * facing(nang) + (k % 2 ? -0.14 : 0.14);
      f.push(mk([a, mo, mi, d], 'kite', fa - 0.2));
      f.push(mk([mo, b, e, mi], 'kite', fa + 0.2));
    }
  }
  const last = rings[rings.length - 1];
  for (let j = 0; j < n; j++) f.push(mk([c, last[j], last[(j + 1) % n]], 'table', 0.64 + (j % 2 ? 0.3 : -0.3)));
  return f;
}

/* ── Contours réels ─────────────────────────────────────────────────────── */
const sample = (n: number, fn: (t: number) => P): P[] => Array.from({ length: n }, (_, i) => fn((i / n) * TAU));
const octagon = (x0: number, y0: number, x1: number, y1: number, ch: number): P[] =>
  [[x0 + ch, y0], [x1 - ch, y0], [x1, y0 + ch], [x1, y1 - ch], [x1 - ch, y1], [x0 + ch, y1], [x0, y1 - ch], [x0, y0 + ch]];

function pearOutline(): P[] {
  const A: P = [50, 7], C: P = [50, 67], R = 27;
  const d = C[1] - A[1], L = Math.sqrt(d * d - R * R), al = Math.asin(R / d);
  const tr: P = [A[0] + L * Math.sin(al), A[1] + L * Math.cos(al)];
  const tl: P = [A[0] - L * Math.sin(al), A[1] + L * Math.cos(al)];
  const pts: P[] = [A];
  // flanc droit, légèrement bombé
  for (let s = 1; s <= 14; s++) {
    const t = s / 14, x = A[0] + (tr[0] - A[0]) * t, y = A[1] + (tr[1] - A[1]) * t;
    pts.push([x + 2.4 * Math.sin(Math.PI * t), y]);
  }
  const a1 = -al, a2 = Math.PI + al; // arc par le bas
  for (let s = 1; s <= 40; s++) { const a = a1 + (a2 - a1) * (s / 40); pts.push([C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]); }
  for (let s = 13; s >= 1; s--) {
    const t = s / 14, x = A[0] + (tl[0] - A[0]) * t, y = A[1] + (tl[1] - A[1]) * t;
    pts.push([x - 2.4 * Math.sin(Math.PI * t), y]);
  }
  return pts;
}

function marquiseOutline(): P[] {
  const h = 44, wmax = 25, R = (h * h + wmax * wmax) / (2 * wmax);
  const w = (y: number) => Math.sqrt(Math.max(0, R * R - y * y)) - (R - wmax);
  const right: P[] = [], left: P[] = [];
  for (let s = 0; s <= 44; s++) { const y = -h + (2 * h * s) / 44; right.push([50 + w(y), 50 + y]); left.push([50 - w(y), 50 + y]); }
  return [...right, ...left.reverse().slice(1, -1)];
}

const GEO_CACHE: Record<string, Geo> = {};
function getGeo(shape: string): Geo {
  if (GEO_CACHE[shape]) return GEO_CACHE[shape];
  let g: Geo;
  switch (shape) {
    case 'Ovale': {
      const o = sample(72, t => [50 + 29 * Math.cos(t), 50 + 41 * Math.sin(t)]);
      g = { outline: o, c: [50, 50], facets: brilliant(o, [50, 50], 8, 0.52, 0.74) }; break;
    }
    case 'Coussin': {
      const e = 2 / 3.4, sg = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), e);
      const o = sample(80, t => [50 + 37 * sg(Math.cos(t)), 50 + 37 * sg(Math.sin(t))]);
      g = { outline: o, c: [50, 50], facets: brilliant(o, [50, 50], 8, 0.54, 0.76) }; break;
    }
    case 'Poire': {
      const o = pearOutline(), c: P = [50, 57];
      g = { outline: o, c, facets: brilliant(o, c, 8, 0.5, 0.72) }; break;
    }
    case 'Marquise': {
      const o = marquiseOutline();
      g = { outline: o, c: [50, 50], facets: brilliant(o, [50, 50], 8, 0.5, 0.72) }; break;
    }
    case 'Émeraude': {
      const o = octagon(24, 13, 76, 87, 11);
      g = { outline: o, c: [50, 50], facets: stepCut(o, [50, 50], [1, 0.82, 0.65, 0.49, 0.33]) }; break;
    }
    case 'Princesse': {
      const o: P[] = [[19, 19], [81, 19], [81, 81], [19, 81]];
      g = { outline: o, c: [50, 50], facets: princessCut(o, [50, 50], [1, 0.74, 0.5, 0.27]) }; break;
    }
    case 'Radiant': {
      const o = octagon(21, 14, 79, 86, 9);
      g = { outline: o, c: [50, 50], facets: brilliant(o, [50, 50], 8, 0.5, 0.74) }; break;
    }
    default: {
      const o = sample(96, t => [50 + 40 * Math.cos(t), 50 + 40 * Math.sin(t)]);
      g = { outline: o, c: [50, 50], facets: brilliant(o, [50, 50], 8, 0.54, 0.74) };
    }
  }
  return (GEO_CACHE[shape] = g);
}

/* ── Hasard déterministe (chaque pierre a sa personnalité, stable d'un rendu à l'autre) ── */
function hashStr(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed: number) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Luminosité (0 noir → 1 blanc incandescent) → couleur de la pierre. */
function ramp(tint: string, tint2: string) {
  const stops: [number, string][] = [
    [0, mix(tint2, '#04101a', 0.78)], [0.28, mix(tint2, '#0b1b22', 0.38)], [0.56, tint],
    [0.82, mix(tint, '#ffffff', 0.74)], [1, '#ffffff'],
  ];
  return (l: number) => {
    for (let i = 1; i < stops.length; i++) if (l <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (l - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
    return '#ffffff';
  };
}

const starPath = (r: number) => `M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r}Z`;

type Props = { shape: string; tint?: string; tint2?: string; size?: number; uid?: string };

function GemImpl({ shape, tint = '#cfe4e2', tint2 = '#7fa5a8', size = 120, uid }: Props) {
  const t1 = okHex(tint) ? tint : '#cfe4e2', t2 = okHex(tint2) ? tint2 : '#7fa5a8';
  const id = uid || shape + tint;
  const gid = `g-${id.replace(/[^a-zA-Z0-9]/g, '')}`;

  const m = useMemo(() => {
    const geo = getGeo(shape);
    const rnd = rng(hashStr(shape + '|' + id));
    const col = ramp(t1, t2);
    const tier = size >= 96 ? 3 : size >= 60 ? 2 : size >= 36 ? 1 : 0;
    const facets = geo.facets.map(f => {
      // contraste « diamant » : des facettes blanches incandescentes et d'autres presque noires
      let l = clamp(f.base + (rnd() - 0.5) * 0.34);
      l = l < 0.5 ? 2 * l * l : 1 - 2 * (1 - l) * (1 - l);
      const fill = col(l);
      const ang = Math.atan2(f.cy - geo.c[1], f.cx - geo.c[0]);
      const spec = mix(SPECTRUM[Math.floor(((ang / TAU + 1.25 + rnd() * 0.18) % 1) * SPECTRUM.length)], t1, 0.18);
      return { ...f, l, fill, spec };
    });
    const idx = facets.map((_, i) => i);
    const shuffled = [...idx].sort(() => rnd() - 0.5);
    const nonTable = shuffled.filter(i => facets[i].kind !== 'table');
    const nFire = [0, 3, 7, 13][tier], nWhite = [2, 4, 7, 11][tier];
    const fire = new Set(nonTable.slice(0, nFire));
    const bright = shuffled.filter(i => facets[i].l > 0.5 && !fire.has(i));
    const white = new Set(bright.slice(0, nWhite));
    const statics = tier === 0 ? [] : idx.filter(i => facets[i].kind !== 'table' && rnd() < 0.17 && !fire.has(i));
    // éclats : le point le plus exposé à la lumière, puis les facettes les plus claires
    const spots: [number, number][] = [];
    const lead = ray(geo.outline, geo.c, (-3 * Math.PI) / 4);
    spots.push([geo.c[0] + (lead[0] - geo.c[0]) * 0.8, geo.c[1] + (lead[1] - geo.c[1]) * 0.8]);
    for (const i of [...idx].sort((a, b) => facets[b].l - facets[a].l)) {
      if (spots.length >= [1, 1, 2, 3][tier] + 1) break;
      const f = facets[i];
      if (f.kind === 'table') continue;
      if (spots.every(s => (s[0] - f.cx) ** 2 + (s[1] - f.cy) ** 2 > 20 * 20)) spots.push([f.cx, f.cy]);
    }
    const stars = spots.slice(0, [0, 1, 2, 3][tier]).map(([x, y], i) => ({ x, y, r: i === 0 ? 24 : 12 + rnd() * 4, t: 2.6 + rnd() * 2.4, d: -rnd() * 5 }));
    const anim = (n = 1) => ({ ['--t' as any]: `${(2 + rnd() * 2.8) / n}s`, ['--d' as any]: `${-rnd() * 5}s` } as React.CSSProperties);
    const edges = facets.map(f => 'M' + f.pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + 'Z').join('');
    const outlineD = 'M' + geo.outline.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + 'Z';
    return {
      facets, fire: [...fire].map(i => ({ i, s: anim() })), white: [...white].map(i => ({ i, s: anim(1.6) })), statics, stars, edges, outlineD,
      sweep: { ['--t' as any]: `${4.6 + rnd() * 2.4}s`, ['--d' as any]: `${-rnd() * 6}s` } as React.CSSProperties, tier,
      staticOp: statics.map(() => 0.16 + rnd() * 0.18),
    };
  }, [shape, id, t1, t2, size]);

  const poly = (pts: P[]) => pts.map(p => `${r1(p[0])},${r1(p[1])}`).join(' ');
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="gem-svg" aria-label={`Diamant ${shape}`}
      style={{ overflow: 'visible', filter: 'drop-shadow(0 0 7px rgba(255,255,255,.55)) drop-shadow(0 14px 20px rgba(7,27,18,.24))' }}>
      <defs>
        <clipPath id={`${gid}c`}><path d={m.outlineD} /></clipPath>
        <linearGradient id={`${gid}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".98" /><stop offset=".45" stopColor="#0d343c" stopOpacity=".3" /><stop offset="1" stopColor="#04141c" stopOpacity=".75" />
        </linearGradient>
        <radialGradient id={`${gid}h`}><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".35" stopColor="#fff" stopOpacity=".4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${gid}x`} cx=".32" cy=".28" r=".7"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".45" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${gid}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={m.outlineD} fill={t1} />
      {m.facets.map((f, i) => <polygon key={i} points={poly(f.pts)} fill={f.fill} stroke={f.fill} strokeWidth=".3" strokeLinejoin="round" />)}
      {m.statics.map((i, k) => <polygon key={'o' + i} points={poly(m.facets[i].pts)} fill={m.facets[i].spec} opacity={m.staticOp[k]} />)}
      {m.fire.map(({ i, s }) => <polygon key={'f' + i} className="gf" style={s} points={poly(m.facets[i].pts)} fill={m.facets[i].spec} />)}
      {m.white.map(({ i, s }) => <polygon key={'w' + i} className="gw" style={s} points={poly(m.facets[i].pts)} fill="#fff" />)}
      <path d={m.outlineD} fill={`url(#${gid}x)`} />
      <path d={m.edges} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth=".35" strokeLinejoin="round" />
      <path d={m.outlineD} fill="none" stroke={`url(#${gid}r)`} strokeWidth="1.3" strokeLinejoin="round" />
      {m.tier > 0 && (
        <g clipPath={`url(#${gid}c)`}><g transform="skewX(-22)"><rect className="gsw" style={m.sweep} x="-40" y="-12" width="28" height="124" fill={`url(#${gid}s)`} /></g></g>
      )}
      {m.stars.map((s, i) => (
        <g key={i} transform={`translate(${r1(s.x)} ${r1(s.y)})`}>
          <g className="gs" style={{ ['--t' as any]: `${s.t}s`, ['--d' as any]: `${s.d}s` }}>
            <circle r={s.r * 0.7} fill={`url(#${gid}h)`} />
            <path d={starPath(s.r)} fill="#fff" />
            <path d={starPath(s.r * 0.6)} fill="#fff" opacity=".85" transform="rotate(45)" />
          </g>
        </g>
      ))}
    </svg>
  );
}

const Gem = memo(GemImpl);
export default Gem;

/* ── Diamant de profil (la silhouette classique : couronne + pavillon) ──────────
   Utilisé pour les petits diamants qui flottent et scintillent dans le hero. */
const SIDE: { pts: P[]; l: number }[] = (() => {
  const A: P = [28, 8], Bm: P = [50, 8], D: P = [72, 8], H = [[4, 30], [27, 30], [50, 30], [73, 30], [96, 30]] as P[], C: P = [50, 84];
  return [
    { pts: [H[0], A, H[1]], l: 0.5 }, { pts: [A, H[1], H[2]], l: 0.92 }, { pts: [A, Bm, H[2]], l: 1 },
    { pts: [Bm, D, H[2]], l: 0.62 }, { pts: [D, H[2], H[3]], l: 0.78 }, { pts: [D, H[3], H[4]], l: 0.34 },
    { pts: [H[0], H[1], C], l: 0.3 }, { pts: [H[1], H[2], C], l: 0.7 }, { pts: [H[2], H[3], C], l: 0.45 }, { pts: [H[3], H[4], C], l: 0.18 },
  ];
})();

export const GemSide = memo(function GemSide({ size = 20, tint = '#e6f4f2', tint2 = '#7fa5a8', uid = 'side' }: { size?: number; tint?: string; tint2?: string; uid?: string }) {
  const col = useMemo(() => ramp(tint, tint2), [tint, tint2]);
  const gid = `s-${uid.replace(/[^a-zA-Z0-9]/g, '')}`;
  const poly = (pts: P[]) => pts.map(p => p.join(',')).join(' ');
  const seed = rng(hashStr(uid));
  const d = -seed() * 4, t = 2 + seed() * 2;
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 100 86" aria-hidden style={{ overflow: 'visible', filter: 'drop-shadow(0 0 5px rgba(255,255,255,.9))' }}>
      <defs><radialGradient id={`${gid}h`}><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      {SIDE.map((f, i) => <polygon key={i} points={poly(f.pts)} fill={col(f.l)} stroke={col(f.l)} strokeWidth="1" strokeLinejoin="round" />)}
      {SIDE.map((f, i) => i % 3 === 0 ? <polygon key={'w' + i} className="gw" style={{ ['--t' as any]: `${t}s`, ['--d' as any]: `${d - i * 0.4}s` }} points={poly(f.pts)} fill="#fff" /> : null)}
      <path d="M4 30L28 8H72L96 30L50 84Z M4 30H96 M28 8L50 30L72 8 M27 30L50 8 L73 30" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" strokeLinejoin="round" />
      <g transform="translate(30 14)"><g className="gs" style={{ ['--t' as any]: `${t}s`, ['--d' as any]: `${d}s` }}>
        <circle r="30" fill={`url(#${gid}h)`} /><path d={starPath(46)} fill="#fff" />
      </g></g>
    </svg>
  );
});
