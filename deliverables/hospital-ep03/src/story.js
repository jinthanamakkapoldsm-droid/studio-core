// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Money is the thread of this episode: one coin = one million baht when we talk about one bed (chapters a, f); ten stacks = the whole budget in chapters c-e.
import { at, end, chapter as C, TOTAL } from './timing.mjs';
export { TOTAL, at };
const G = .1, never = 1e9;
export const BED = [70, 0], SPLIT = [150, 0], BANK = [70, 90], ROOM = [70, -90], VS = [150, 90];       // boards of this episode: x, z of their centres
const cut = (a, b) => [a, .01, b, .01], drop = (a, b = never, d = .6) => [a, d, b, .45];
const mainOn = [cut(at.d2 - .1, C.e), cut(C.g, never)];
const sys = [at.d3 - .05, at.d3 + 1.0, at.d3 + 2.0];                                     // clean air, backup power, fire wall: said in this order
export const SHOW = {
  village: [], hut: [], nb: [], trip: [], town: [], home: [cut(C.g, never)], site: mainOn, city: mainOn, site__sign: [], site__signpost: [],
  plan: [], gas: [], access: [], back: [cut(C.g, never)], f1: mainOn, f2: mainOn, f3: mainOn, f4: mainOn, f5: mainOn, f6: mainOn, roof: mainOn,
  or: [cut(at.d2 - .1, C.e)], air: [drop(sys[0], C.e)], power: [drop(sys[1], C.e), cut(C.g, never)], fire: [drop(sys[2], C.e)],
  bed: [cut(-1, at.b2 - .1)], exam: [drop(at.b0 + 1.5, at.b2 - .1)], surg: [drop(at.b0 + 2.4, at.b2 - .1)], shell: [drop(at.b1 + .5, at.b2 - .1, .8)], plot: [drop(at.b1 + 2.0, at.b2 - .1)],
  split: [cut(at.b2 - .1, C.c)],
  bank: [cut(C.c, at.d2 - .1), cut(at.e2 - .1, C.f)], room: [cut(C.e, at.e2 - .1)], ct: [drop(at.e1 + .3, at.e2 - .1)], mon: [drop(at.e1 + .75, at.e2 - .1)], ultra: [drop(at.e1 + 1.2, at.e2 - .1)],
  vs: [cut(C.f, C.g)], vsB: [cut(C.f, C.g)],
};
for (let i = 0; i < 5; i++) SHOW['bank__m' + i] = [drop(at.d0 + .8 + i * .3, at.d2 - .1), cut(at.e2 - .1, C.f)];
for (const p of ['roof__podium', 'f2__band', 'f2__light0', 'f2__light1', 'f2__light2']) SHOW[p] = [cut(C.g, never)];   // floor 2 has no lid while we look in
const [bx, bz] = BANK, [rx, rz] = ROOM, [vx, vz] = VS, [sx, sz] = SPLIT, [dx, dz] = BED;
export const CAM = [
  [0, dx - .4, 2.3, dz + 2, 20, 15, 38], [end.a0, dx - .4, 2.4, dz + 2, 10, 17, 42], [at.a1 + .5, dx - .3, 1.4, dz + 2, 6, 24, 25], [at.a2, dx - .3, 1.4, dz + 2, 4, 24, 25], [at.a2 + 1.3, dx - .6, 1.6, dz + 2, 2, 22, 40], [end.a2 + .3, dx - .6, 1.6, dz + 2, 0, 22, 41],
  [at.b0 + 1.4, dx, 1, dz, 8, 36, 68], [at.b1, dx, 1.2, dz, 4, 36, 68], [end.b1, dx, 1.2, dz, -4, 36, 78], [at.b2 - .1, dx, 1.2, dz, -5, 36, 78],
  [at.b2 - .1, sx, .8, sz + 1, 10, 44, 66, 1], [at.b2 + 1.4, sx, .8, sz + 1, 6, 44, 65], [at.b3, sx, .8, sz + 1, 2, 44, 62], [at.b3 + 1.2, sx + .6, 1.1, sz + 4.7, 14, 26, 23], [C.c, sx + .6, 1.1, sz + 4.7, 11, 26, 22],
  [C.c, bx, .8, bz + 3, 6, 42, 74, 1], [end.c1, bx, .8, bz + 2, 3, 42, 72], [at.c2 + .6, bx, .8, bz + 2, 2, 42, 72], [end.c2 + .8, bx, .8, bz + 1, -1, 40, 72], [at.d1, bx, 1.4, bz - .5, -2, 36, 73], [at.d2 - .1, bx, 1.4, bz - .5, -4, 36, 72],
  [at.d2 - .1, 2.4, 3.2, 1, -14, 18, 64, 1], [sys[0], 2.4, 3.2, 1, -8, 18, 63], [C.e, 2.4, 3.2, 1, 4, 18, 60],
  [C.e, rx, 1.6, rz + 1, 8, 28, 66, 1], [end.e0, rx, 1.6, rz + 1, 4, 28, 63], [at.e2 - .1, rx, 1.6, rz + 1.5, -3, 28, 66],
  [at.e2 - .1, bx, 1.2, bz + 2, -3, 40, 74, 1], [C.f, bx, 1.2, bz + 2, 3, 40, 73],
  [C.f, vx, 2.6, vz, 6, 26, 74, 1], [at.f1, vx, 2.4, vz + 1, 3, 26, 73], [end.f1, vx, 2.4, vz + 1.5, 0, 26, 71], [C.g, vx, 2.6, vz + 1, -4, 27, 73],
  [C.g, 0, 3.2, 5, 18, 21, 66, 1], [end.g0, 0, 3.2, 5, 14, 21, 64], [end.g1 + .8, .5, 2.8, 6, 8, 20, 56], [end.g2, .5, 2.6, 7, 2, 20, 54], [at.g3 + .8, 0, 3, 8, -2, 22, 62], [TOTAL, 0, 3, 8, -7, 22, 64],
];
export const SUN = [[-1, ...BED], [at.b2 - .1, ...SPLIT], [C.c, ...BANK], [at.d2 - .1, 0, 0], [C.e, ...ROOM], [at.e2 - .1, ...BANK], [C.f, ...VS], [C.g, 0, 8]];
const w = (kind, t0, t1, t2, path, more) => ({ kind, t0, t1, t2, path, ...more });
const still = (kind, t0, t2, x, y, z, face = 0, more) => w(kind, t0, t0 + .01, t2, [[x, y, z], [x, y, z]], { face, ...more });
const lineOf = (n, f) => [...Array(n)].map((_, i) => f(i));
const pair = (t0, t1, t2, path, more) => [w('granny', t0, t1, t2, path, more), w('kid', t0, t1, t2, path.map(([x, y, z]) => [x + .62 * (more?.scale || 1), y, z + .1]), more)];
export const PEOPLE = [
  still('granny', -1, at.b0 + .4, dx - 3.3, .3, dz + 4.4, 35, { scale: 2 }), still('kid', -1, at.b0 + .4, dx - 4.5, .3, dz + 4.7, 35, { scale: 2 }),
  w('granny', at.b0 + .4, end.b0 + .6, at.b2 - .1, [[dx - 3.3, .3, dz + 4.4], [dx - 5.4, .3, dz + 1.4]], { scale: 2, turn: 180 }), w('kid', at.b0 + .4, end.b0 + .6, at.b2 - .1, [[dx - 4.5, .3, dz + 4.7], [dx - 6.8, .3, dz + 1.8]], { scale: 2, turn: 180 }),
  still('staff', at.b0 + 2.0, at.b2 - .1, dx - 7.6, .3, dz - 5.4, 20, { scale: 2 }), still('staff', at.b0 + 2.9, at.b2 - .1, dx + 7.9, .3, dz - 4.6, -90, { scale: 2 }),
  still('staff', C.e, at.e2 - .1, rx + 1.6, .3, rz - 1.4, 0, { scale: 2.2 }), still('granny', C.e, at.e2 - .1, rx - 1.6, .3, rz + 7.4, 150, { scale: 2.2 }), still('kid', C.e, at.e2 - .1, rx - 3.1, .3, rz + 7.7, 150, { scale: 2.2 }),
  ...pair(C.g, end.g0 + .6, TOTAL + 1, [[-3.4, G, 13.4], [-5.4, G, 10.0]], { scale: 1.5, turn: 0 }),
];
export const LAND = 8, BUILD = 22, EQUIP = 7;                                            // of 40 coins: 584 / 1,487.5 / 450 of 2,700 million baht, rounded to 0.25 of a tenth
export const ANCHORS = {
  stack: [dx + 3.4, 5.4, dz + 2.4], bed: [dx, 2.2, dz + 1], exam: [dx - 7, 3.4, dz - 4.6], surg: [dx + 7, 3.6, dz - 4.6], shell: [dx, 6.6, dz - 8], plot: [dx + 5, .6, dz + 12.4],
  per: [sx + 1.2, 1.75, sz + 5.6], heap: [sx, 3.2, sz + 13], ten: [bx, 2.6, bz + 8.6], land: [bx - 8.2, 2.7, bz + .6], build: [bx - .3, 2.9, bz + .6], tower: [bx, 8.6, bz - 9], equip: [bx + 7.6, 2.7, bz + .6], rest: [bx + 7.2, 2.0, bz + 12.6],
  air: [-4, 2.9, 1.2], gen: [10, 1.9, 3.5], barrier: [2, 5.6, 1.5], tools: [rx, 4.6, rz - 4], lo: [vx - 5.2, 2.8, vz + 8.4], hi: [vx + 5.4, 4.9, vz + 8.4], site: [vx + 6, .8, vz - 9.8], size: [vx + 5.4, 9.8, vz - 5], care: [vx + 9.2, 4.4, vz - 2],
  tower2: [2, 9.2, 0], money: [.9, 5.2, 8.3], door: [-4.5, 1.6, 6.4],
};

// ---- this episode's own props
export function extra({ T, scene, box, cyl, reg, paint, clamp, ease, lerp }) {
  const board = (g, [x, z], w, d, top = 'grass') => { box(g + '__soil', [x, -.9, z], [w, 1.8, d], 'soil', .25); box(g + '__soilband', [x, -1.55, z], [w + .05, .5, d + .05], 'soil2', .2); box(g + '__top', [x, .06, z], [w - .4, .12, d - .4], top, .04); };
  const tree = (g, k, x, z, s = 1) => { cyl(`${g}__t${k}`, [x, .1 + .45 * s, z], .12 * s, .9 * s, 'trunk'); reg(`${g}__l${k}`, new T.SphereGeometry(.75 * s, 20, 14).translate(x, .1 + 1.35 * s, z), paint(k % 2 ? 'leaf' : 'leaf2')); };
  const bedAt = (g, k, x, z, s = 1) => { box(`${g}__bed${k}`, [x, .3 + .55 * s, z], [1.7 * s, .26 * s, 3 * s], '#FFFFFF', .08); box(`${g}__frame${k}`, [x, .3 + .3 * s, z], [1.5 * s, .2 * s, 2.7 * s], 'steel'); for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(`${g}__leg${k}_${a}_${b}`, [x + a * .65 * s, .3 + .12 * s, z + b * 1.2 * s], .07 * s, .26 * s, 'steel'); box(`${g}__head${k}`, [x, .3 + .75 * s, z - 1.5 * s], [1.7 * s, .9 * s, .14 * s], 'teal', .05); box(`${g}__pillow${k}`, [x, .3 + .75 * s, z - 1.05 * s], [1.1 * s, .18 * s, .6 * s], '#DDE8EA', .08); box(`${g}__quilt${k}`, [x, .3 + .7 * s, z + .5 * s], [1.72 * s, .1 * s, 1.7 * s], 'teal2', .04); };
  const coin = c => { const m = new T.MeshStandardMaterial({ color: c, roughness: .42, metalness: .25 }), o = new T.Group(), a = new T.Mesh(coin.g ??= new T.CylinderGeometry(1, 1, 1, 40), m), b = new T.Mesh(coin.e ??= new T.TorusGeometry(.86, .06, 8, 40).rotateX(Math.PI / 2).translate(0, .5, 0), m); for (const q of [a, b]) { q.castShadow = q.receiveShadow = true; o.add(q); } o.userData.m = m; o.visible = false; scene.add(o); return o; };
  const GOLD = ['#F2B632', '#E09E1C'], put = (o, x, y, z, r, h) => { o.visible = true; o.position.set(x, y + h / 2, z); o.scale.set(r, h, r); };

  // ---- a, b: one bed, then everything it needs around it
  board('bed', BED, 25, 32); box('bed__floor', [dx, .2, dz - 1], [21, .2, 17], '#E9F1F0', .05); bedAt('bed', 0, dx, dz + 1.4, 1.35);
  const room = (g, x, z, w, d) => { box(g + '__back', [x, 1.5, z - d / 2], [w, 2.4, .2], 'white'); box(g + '__side', [x - w / 2, 1.5, z], [.2, 2.4, d], 'white'); box(g + '__trim', [x, 2.75, z - d / 2], [w + .15, .14, .34], 'teal', .04); };
  room('exam', dx - 6.6, dz - 5, 6, 6); box('exam__desk', [dx - 5.6, 1.0, dz - 4.8], [2.6, .16, 1.3], 'wood'); box('exam__deskleg', [dx - 5.6, .62, dz - 4.8], [2.2, .7, .9], 'wood2'); box('exam__screen', [dx - 5.3, 1.55, dz - 5], [1.0, .7, .1], 'dark'); 
  room('surg', dx + 6.4, dz - 5, 6, 6); box('surg__table', [dx + 6.2, 1.15, dz - 4.6], [1.2, .2, 2.8], 'teal2'); cyl('surg__leg', [dx + 6.2, .7, dz - 4.6], .25, .8, 'steel'); cyl('surg__arm', [dx + 6.2, 3.35, dz - 5.6], .06, 1.0, 'steel'); cyl('surg__lamp', [dx + 6.2, 2.85, dz - 5.0], .75, .16, 'white');
  for (const x of [-10.2, 0, 10.2]) for (const z of [-9.2, 7]) cyl(`shell__c${x}_${z}`, [dx + x, 2.9, dz + z], .22, 5.4, 'white');
  for (const z of [-9.2, 7]) box('shell__bx' + z, [dx, 5.7, dz + z], [21.2, .5, .6], 'white'); for (const x of [-10.2, 0, 10.2]) box('shell__bz' + x, [dx + x, 5.7, dz - 1.1], [.6, .5, 16.4], 'white'); box('shell__crown', [dx, 6.02, dz + 7], [21.4, .2, .7], 'teal');
  for (const s of [-1, 1]) { box('plot__a' + s, [dx + s * 11.6, .3, dz], [.35, .35, 30], '#FF8A3D'); box('plot__b' + s, [dx, .3, dz + s * 15], [23.5, .35, .35], '#FF8A3D'); }
  const aCoins = lineCoins(11);
  function lineCoins(n, c) { return [...Array(n)].map((_, i) => coin(c || GOLD[i % 2])); }

  // ---- b2: the whole budget shared out over the beds
  board('split', SPLIT, 24, 34); box('split__floor', [sx, .2, sz - 3], [21, .2, 23], '#E9F1F0', .05);
  const SB = [...Array(12)].map((_, i) => [sx - 7 + (i % 3) * 7, sz - 11.6 + Math.floor(i / 3) * 5.6]); SB.forEach(([x, z], i) => bedAt('split', i, x - .6, z, 1.05));
  const pool = lineCoins(36);

  // ---- c, d, e2: ten stacks of money and one plot of land
  board('bank', BANK, 25, 38, '#CFE6A8'); box('bank__plot', [bx, .16, bz - 9], [21, .1, 13], 'grass', .03); for (const s of [-1, 1]) { box('bank__e' + s, [bx + s * 10.5, .3, bz - 9], [.22, .3, 13], 'white'); box('bank__f' + s, [bx, .3, bz - 9 + s * 6.5], [21.2, .3, .22], 'white'); }
  box('bank__m0', [bx, .95, bz - 9], [13, 1.5, 7.5], 'white', .08); for (let i = 1; i < 4; i++) { box(`bank__m${i}`, [bx + 1, 1.0 + i * 1.6, bz - 9.6], [8.6, 1.5, 5.2], 'white', .08); } box('bank__m4', [bx + 1, 6.75, bz - 9.6], [8.9, .3, 5.5], 'teal', .05);
  for (let i = 0; i < 4; i++) { box('bank__w' + i, [bx + (i ? 1 : 0), 1.05 + i * 1.6, i ? bz - 6.98 : bz - 5.23], [i ? 7.6 : 11.6, .7, .06], 'winband', .01); SHOW['bank__w' + i] = SHOW['bank__m' + i]; }
  const PC = ['#6DB84F', '#24949B', '#FF8A3D', '#A9B4BA'], budget = [...Array(40)].map((_, i) => { const s = Math.floor(i / 4), k = i < LAND ? 0 : i < LAND + BUILD ? 1 : i < LAND + BUILD + EQUIP ? 2 : 3, j = i - [0, LAND, LAND + BUILD, 0][k], q = Math.floor(j / 4);
    const to = [[-8.2, 1.6 - 2.8 * 0 + (q ? 2.7 : 0)], [-3.1 + (q % 3) * 2.75, 1.6 + Math.floor(q / 3) * 2.7], [7.8, 1.6 + q * 2.7], null][k];
    return { o: coin(GOLD[i % 2]), k, from: [bx - 7.2 + (s % 5) * 3.6, (i % 4) * .5, bz + 9.6 + Math.floor(s / 5) * 4], to: to && [bx + to[0], (j % 4) * .5, bz + to[1]], t: [at.c2 + .5, at.d1 + .2, at.e2 + .1, at.e2 + .3][k] + (j * [.07, .055, 0, 0][k]), gold: new T.Color(GOLD[i % 2]), tint: new T.Color(PC[k]) }; });

  // ---- e: an empty building cannot treat anybody
  board('room', ROOM, 24, 32); box('room__floor', [rx, .2, rz], [21, .2, 19], '#E9F1F0', .05); box('room__back', [rx, 2.2, rz - 9.4], [21, 4.2, .25], 'white'); box('room__left', [rx - 10.4, 2.2, rz - 2], [.25, 4.2, 15], 'white'); box('room__trim', [rx, 4.35, rz - 9.4], [21.2, .18, .45], 'teal', .04); for (const x of [-3.5, 3.7]) box('room__div' + x, [rx + x, 1.5, rz - 6.2], [.18, 2.6, 6.2], 'white');
  { const t = new T.TorusGeometry(1.5, .62, 20, 48).translate(rx - 7, 2.3, rz - 5.6); reg('ct__ring', t, paint('white')); reg('ct__rim', new T.TorusGeometry(1.0, .1, 10, 48).translate(rx - 7, 2.3, rz - 5.0), paint('teal')); box('ct__base', [rx - 7, .6, rz - 5.6], [3.2, .6, 1.4], 'steel'); box('ct__table', [rx - 7, 1.75, rz - 2.8], [1.1, .2, 5], 'teal2'); box('ct__leg', [rx - 7, 1.0, rz - 1.8], [.7, 1.4, 1.8], 'white'); }
  bedAt('mon', 0, rx - .6, rz - 5.8, 1.25); cyl('mon__pole', [rx + 1.7, 1.7, rz - 7.4], .07, 2.8, 'steel'); box('mon__screen', [rx + 1.7, 3.0, rz - 7.2], [1.5, 1.0, .16], 'dark'); box('mon__wave', [rx + 1.7, 3.0, rz - 7.1], [1.1, .1, .05], 'teal2', .01); 
  box('ultra__cart', [rx + 7, 1.2, rz - 5.8], [1.7, 1.6, 1.4], 'white'); box('ultra__panel', [rx + 7, 2.1, rz - 5.2], [1.8, .16, 1.1], 'teal'); cyl('ultra__pole', [rx + 7, 2.6, rz - 6.1], .09, 1.0, 'steel'); box('ultra__screen', [rx + 7, 3.4, rz - 6], [1.9, 1.3, .16], 'dark'); 
  const eCoins = lineCoins(EQUIP, PC[2]);

  // ---- f: two real plans side by side, money per bed in front
  board('vs', VS, 25, 36);
  const small = (g, x, z, w, d, n) => { for (let i = 0; i < n; i++) { box(`${g}__f${i}`, [x, 1.0 + i * 1.6, z], [w, 1.5, d], 'white', .08); box(`${g}__w${i}`, [x, 1.05 + i * 1.6, z + d / 2 + .02], [w - 1, .7, .06], 'winband', .01); } box(g + '__r', [x, .35 + n * 1.6, z], [w + .3, .3, d + .3], 'teal', .05); };
  box('vs__lotA', [vx - 6, .15, vz - 5], [9.6, .06, 10.5], '#CFE6A8', .02); box('vs__lotB', [vx + 5.6, .15, vz - 5], [12, .06, 13], '#CFE6A8', .02);
  small('vs', vx - 6, vz - 5.5, 7.4, 4.6, 3); small('vsB', vx + 4.6, vz - 6.5, 7.2, 5, 5); box('vsB__wing', [vx + 8.6, 1.6, vz - 2.6], [4, 2.8, 4.4], 'white', .08); box('vsB__wingw', [vx + 8.6, 1.7, vz - .37], [3, .8, .06], 'winband', .01); box('vsB__wingr', [vx + 8.6, 3.1, vz - 2.6], [4.3, .25, 4.7], 'teal', .05);
  bedAt('vs', 'A', vx - 8, vz + 8.4, 1); bedAt('vs', 'B', vx + 2.6, vz + 8.4, 1); [[-10.6, 2], [-1, 3], [10.8, 4], [-10.8, 14], [0, 14.6], [10.6, 14], [-.6, -14.6], [-10.8, -14]].forEach(([x, z], k) => tree('vs', k, vx + x, vz + z, 1.1));
  const lo = lineCoins(6), hi = lineCoins(11);

  // ---- g: grandma's hospital and its bill
  const bill = lineCoins(36), BX = i => [-1.7 + Math.floor(i / 12) * 2.6, 8.3];

  const pop = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.6 * Math.pow(x - 1, 3) + 1.6 * Math.pow(x - 1, 2), fall = u => (1 - u) * (1 - u) * 5;
  return t => {
    let key = ''; const all = [aCoins, pool, budget.map(b => b.o), eCoins, lo, hi, bill]; for (const g of all) for (const o of g) o.visible = false;
    const grow = (list, x, z, t0, step, r, h, y = .3) => list.forEach((o, i) => { const u = clamp((t - t0 - i * step) / .3); if (u > 0) { put(o, x, y + i * h * 1.04 + fall(u), z, r, h); key += u.toFixed(2); } });
    if (t < at.b2 - .1) grow(aCoins, dx + 3.4, dz + 2.6, .25, .2, 1.05, .4);
    if (t >= at.b2 - .1 && t < C.c) pool.forEach((o, i) => { const b = i % 12, l = Math.floor(i / 12), u = ease(clamp((t - at.b2 - 1.5 - b * .11 - l * .05) / .8)), q = Math.floor(i / 6), fx = sx - 5 + (q % 3) * 5, fz = sz + 11.4 + Math.floor(q / 3) * 2.7;
      put(o, lerp(fx, SB[b][0] + 1.75, u), lerp(.12 + (i % 6) * .42, .3 + l * .42, u) + Math.sin(u * Math.PI) * 3.5, lerp(fz, SB[b][1] + .4, u), lerp(1.15, .85, u), .4); key += u.toFixed(3); });
    if ((t >= C.c && t < at.d2 - .1) || (t >= at.e2 - .1 && t < C.f)) budget.forEach((b, i) => { const a = clamp((t - at.c0 - .2 - Math.floor(i / 4) * .14 - (i % 4) * .05) / .3); if (a <= 0) return; const u = b.to ? ease(clamp((t - b.t) / .8)) : 0, d = b.to || b.from;
      put(b.o, lerp(b.from[0], d[0], u), .14 + lerp(b.from[1], d[1], u) + fall(a) + Math.sin(u * Math.PI) * 3, lerp(b.from[2], d[2], u), 1.22, .47); b.o.userData.m.color.copy(b.gold).lerp(b.tint, b.to ? u : clamp((t - at.e2 - .3) / .5)); key += a.toFixed(2) + u.toFixed(3); });
    if (t >= C.e && t < at.e2 - .1) eCoins.forEach((o, i) => { const u = clamp((t - at.e1 - .3 - i * .16) / .35); if (u > 0) { put(o, rx + 4.4 + Math.floor(i / 4) * 2.8, .32 + (i % 4) * .5 + fall(u), rz + 6.8, 1.2, .47); key += u.toFixed(2); } });
    if (t >= C.f && t < C.g) { grow(lo, vx - 5.2, vz + 8.4, at.f1 + 2.3, .13, 1.1, .4, .14); grow(hi, vx + 5.4, vz + 8.4, at.f1 + 3.5, .12, 1.1, .4, .14); }
    if (t >= C.g) bill.forEach((o, i) => { const u = clamp((t - at.g1 - .3 - (i % 12) * .14 - Math.floor(i / 12) * .1) / .3), gone = t > at.g2 + .5 + (11 - i % 12) * .24 + Math.floor(i / 12) * .04; if (u > 0 && !gone) { const [x, z] = BX(i); put(o, x, .14 + (i % 12) * .37 + fall(u), z, 1.15, .355); key += u.toFixed(2) + i; } });
    return key;
  };
}
