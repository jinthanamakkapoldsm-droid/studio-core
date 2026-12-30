// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Thread of this episode: who comes (a-c), what the bill pays for (d), who pays it (e), what is left (f).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
export { TOTAL, at };
const G = .1, never = 1e9;
export const CROWD = [70, 0], CLINIC = [70, 90], WARD = [150, 0], SHARE = [150, 90], MIX = [150, -90], LEFT = [70, -90];     // boards of this episode: x, z of their centres
const cut = (a, b) => [a, .01, b, .01], drop = (a, b = never, d = .5) => [a, d, b, .45];
const cC4 = at.c4 - .1, cD4 = at.d4 - .1, cE2 = at.e2 - .1, main = [cut(C.e, cE2)];
const w2 = [.6, 1.9, 2.75, 3.75, 4.5].map(x => at.c2 + x);                               // operating room, doctors, nurse, medicine, bed: said in this order
export const SHOW = {
  village: [], hut: [], nb: [], trip: [], town: [], home: main, site: main, city: main, site__sign: [], site__signpost: [],
  plan: [], gas: [], access: [], back: main, f1: main, f2: main, f3: main, f4: main, f5: main, f6: main, roof: main,
  or: [], air: [], power: main, fire: [],
  crowd: [cut(-1, C.b), cut(cC4, C.d)], clinic: [cut(C.b, C.c)], ward: [cut(C.c, cC4), cut(cD4, C.e)],
  woper: [drop(w2[0], cC4), cut(cD4, C.e)], wmeds: [drop(w2[3], cC4), cut(cD4, C.e)], wxray: [cut(cD4, C.e)],
  share: [cut(C.d, cD4)], mix: [cut(cE2, C.f)], left: [cut(C.f, never)],
};
const [ax, az] = CROWD, [bx, bz] = CLINIC, [cx, cz] = WARD, [dx, dz] = SHARE, [ex, ez] = MIX, [fx, fz] = LEFT;
export const CAM = [
  [0, ax, .8, az + 2, 7, 40, 80], [end.a0, ax, .8, az + 1.5, 4, 40, 79], [at.a1 + .7, ax + .3, .8, az + 1.5, 3, 40, 78], [at.a2, ax, 1.2, az, 0, 36, 79], [end.a2 + .7, ax, 1.2, az, -3, 36, 78], [at.a3 + .8, ax - 1, 1.4, az + 9, -4, 25, 38], [C.b, ax - 1, 1.4, az + 9, -6, 25, 36],
  [C.b, bx, 1.4, bz + 2, 8, 33, 70, 1], [at.b2 - .2, bx, 1.4, bz + 2, 3, 33, 68], [at.b2 + .6, bx, 1.5, bz - .5, 1, 30, 64], [end.b2 + .2, bx, 1.5, bz - .5, -1, 30, 63], [at.b3 + 1.0, bx, 1.3, bz + 2, -3, 34, 70], [C.c, bx, 1.3, bz + 2, -6, 34, 69],
  [C.c, cx, 1.6, cz + 2, 8, 28, 58, 1], [end.c1, cx, 1.6, cz + 1, 5, 28, 56], [w2[0], cx, 1.7, cz + .5, 4, 29, 66], [end.c2, cx, 1.7, cz + .5, -1, 29, 65], [at.c3 + .8, cx + .5, 2, cz + 2, -3, 27, 64], [cC4, cx + .5, 2, cz + 2, -5, 27, 63],
  [cC4, ax, 1.2, az, 4, 36, 79, 1], [C.d, ax, 1.2, az, -2, 36, 77],
  [C.d, dx, .9, dz + 1, 6, 40, 73, 1], [at.d1 + 1.6, dx, .9, dz + 1, 3, 40, 72], [end.d3, dx, 1.0, dz + .5, -2, 39, 72], [cD4, dx, 1.0, dz + .5, -3, 39, 71],
  [cD4, cx, 1.6, cz + .5, 10, 34, 69, 1], [end.d4, cx, 1.6, cz + .5, -2, 34, 67], [C.e, cx, 1.6, cz + .5, -6, 34, 66],
  [C.e, 0, 3.0, 6, 14, 22, 64, 1], [end.e0, 0, 3.0, 6, 11, 22, 62], [at.e1 + 1, 0, 2.6, 7, 5, 23, 56], [cE2, 0, 2.6, 7, -4, 23, 55],
  [cE2, ex, 2.0, ez, 6, 29, 73, 1], [at.e2 + 2.8, ex, 2.0, ez + .5, 2, 29, 71], [at.e2 + 4.2, ex, 1.8, ez + 2.5, -1, 31, 64], [C.f, ex, 1.8, ez + 2.5, -4, 31, 63],
  [C.f, fx, 1.6, fz + .5, 8, 33, 71, 1], [end.f0, fx, 1.6, fz + .5, 5, 33, 70], [end.f1 + .6, fx, 1.6, fz + .5, 0, 33, 70], [at.f2 + .9, fx + 1, 2.0, fz, -4, 29, 68], [at.f3 + 1, fx + 1, 2.0, fz, -7, 28, 66], [TOTAL, fx + 1, 2.0, fz, -11, 28, 68],
];
export const SUN = [[-1, ...CROWD], [C.b, ...CLINIC], [C.c, ...WARD], [cC4, ...CROWD], [C.d, ...SHARE], [cD4, ...WARD], [C.e, 0, 8], [cE2, ...MIX], [C.f, ...LEFT]];
const w = (kind, t0, t1, t2, path, more) => ({ kind, t0, t1, t2, path, ...more });
const still = (kind, t0, t2, x, y, z, face = 0, more) => w(kind, t0, t0 + .01, t2, [[x, y, z], [x, y, z]], { face, ...more });
const s2 = { scale: 2 }, F = .3;
const home = [bx - 4.4, .14, bz + 13], desk = [bx - 4.6, F, bz - 2.6], K = 1.5;            // grandma's door, the doctor's desk
const visitors = [...Array(10)].map((_, i) => w(i % 3 ? 'town' : 'town2', at.b3 + .2 + i * .3, at.b3 + 2.9 + i * .3, C.c, [[bx - .6, .14, bz + 16], [bx - .6, F, bz - 1.5], [bx + 1.6, F, bz - 1.5], [bx + 1.6, .14, bz + 16]], s2));
const mixTown = ['town', 'town2', 'granny', 'town', 'town2', 'town', 'town2'], MX = i => [ex - 8.4 + i * 2.8, .14, ez + 9.6 + (i % 2) * 1.6], MC = [0, 2, 2, 1, 2, 0, 1];
export const PEOPLE = [
  w('granny', at.a3 - .5, at.a3 + .7, C.b, [[ax - 3, .14, az + 17], [ax - 1.4, .14, az + 12]], { scale: 2.6, turn: 180 }), w('kid', at.a3 - .5, at.a3 + .7, C.b, [[ax - 1.4, .14, az + 17.4], [ax + .4, .14, az + 12.4]], { scale: 2.6, turn: 180 }),
  w('granny', C.b, at.b0 + 1.2, at.b0 + 1.75, [home, desk], s2), w('kid', C.b, at.b0 + 1.2, at.b0 + 1.75, [[home[0] + K, .14, home[2] + .4], [desk[0] + K, F, desk[2] + .4]], s2),
  w('granny', at.b0 + 1.75, at.b1 + .1, C.c, [desk, home], { scale: 2, turn: 0 }), w('kid', at.b0 + 1.75, at.b1 + .1, C.c, [[desk[0] + K, F, desk[2] + .4], [home[0] + K, .14, home[2] + .4]], { scale: 2, turn: 0 }),
  still('staff', C.b, C.c, bx - 7.0, F, bz - 7.6, 20, s2), still('staff', C.b, C.c, bx + 4.2, F, bz - 5.2, 10, s2), ...visitors,
  w('granny', C.c, at.c0 + 1.1, at.c0 + 1.5, [[cx + 4, F, cz + 9], [cx + 1.8, F, cz + 3.2]], s2), still('grannyLying', at.c0 + 1.5, cC4, cx, 1.2, cz + 1.2, 180, s2), still('grannyLying', cD4, C.e, cx, 1.2, cz + 1.2, 180, s2),
  w('kid', C.c, at.c0 + 1.1, cC4, [[cx + 5.4, F, cz + 9.2], [cx - 2.4, F, cz + 3.4]], { scale: 2, turn: 200 }), still('kid', cD4, C.e, cx - 2.4, F, cz + 3.4, 60, s2),
  ...[[-3.0, -5.2], [-1.2, -5.8], [.6, -5.2]].flatMap(([x, z], i) => [still('staff', w2[1] + i * .16, cC4, cx + x, F, cz + z, 0, s2), still('staff', cD4, C.e, cx + x, F, cz + z, 0, s2)]), still('staff', w2[2], cC4, cx + 3.3, F, cz + .4, -90, s2), still('staff', cD4, C.e, cx + 3.3, F, cz + .4, -90, s2),
  still('granny', C.e, cE2, -4.4, G, 10.4, 180, { scale: 1.5 }), still('kid', C.e, cE2, -3.5, G, 10.5, 180, { scale: 1.5 }), still('town', C.e, cE2, .4, G, 10.4, 180, { scale: 1.5 }), still('town2', C.e, cE2, 4.6, G, 10.4, 180, { scale: 1.5 }),
  ...mixTown.map((k, i) => still(k, at.e2 + 2.6 + i * .12, C.f, ...MX(i), 0, s2)),
  still('staff', C.f, never, fx - 2.6, .14, fz + 6.2, 10, s2), still('staff', C.f, never, fx - 1.0, .14, fz + 6.4, -10, s2), still('granny', C.f, never, fx + 5.6, .14, fz + 12.4, 170, { scale: 2.3 }), still('kid', C.f, never, fx + 7.2, .14, fz + 12.6, 185, { scale: 2.3 }),
];
export const PART = { room: 3, meds: 14, treat: 8, lab: 6 };                             // of 40 coins: 8.5 / 35.2 / 20.0 / 13.7 %; the other 22.6 % (9 coins) stays in front
const DX = { room: -9, meds: -3.2, treat: 3.4, lab: 9 };
export const ANCHORS = {
  hundred: [ax - 4, 2.6, az - 3], beds: [ax + 8, 2.6, az - 1.6], outpile: [ax - 4, 6.1, az - 11], inpile: [ax + 7.6, 6.1, az - 11],
  opd: [home[0], 2.4, home[2]], doc: [bx - 7, 2.8, bz - 7.6], test: [bx + .2, 5.0, bz - 7.4], med: [bx + 7, 4.6, bz - 7], sbill: [bx + 7.4, 3.9, bz + 4.5], coins: [bx + 4.4, 5.2, bz + 5],
  ipd: [cx, 2.8, cz - .4], oper: [cx - 7, 4.4, cz - 6.6], team: [cx - 1.2, 2.5, cz - 5.8], nurse: [cx + 3.3, 2.3, cz + .4], wmed: [cx + 7, 4.6, cz - 6.6], wbed: [cx, 1.9, cz + 2.6], big: [cx + 7.0, 7.4, cz + 6.4], small: [cx + 2.9, 3.4, cz + 7.6],
  ten: [dx, 2.7, dz + 8.6], room: [dx + DX.room, 2.4, dz - 2.4], meds: [dx + DX.meds, 2.7, dz - 2.6], treat: [dx + DX.treat, 2.7, dz - 2.4], lab: [dx + DX.lab, 2.7, dz - 2.4], rest: [dx - 3, 2.5, dz + 12.6],
  self: [-4, 1.9, 10.4], ins: [.4, 1.6, 10.4], sso: [4.6, 1.6, 10.4], mixA: [ex - 4, 5.6, ez + 1.6], mixB: [ex + 7.6, 5.6, ez + 1.6], here: [ex, 3.7, ez + 10.4],
  income: [fx - 3, 3.0, fz - 2.6], fmed: [fx - 7.2, 3.6, fz + 5], fppl: [fx - 1.8, 2.2, fz + 6.2], fpow: [fx + 4.6, 4.0, fz + 5], keep: [fx + 3.6, 1.3, fz - 1.4], debt: [fx + 6.8, 5.6, fz - 4],
};

// ---- this episode's own props
export function extra({ T, scene, box, cyl, reg, paint, clamp, ease, lerp, bodyG, headG }) {
  const board = (g, [x, z], w, d, top = 'grass') => { box(g + '__soil', [x, -.9, z], [w, 1.8, d], 'soil', .25); box(g + '__soilband', [x, -1.55, z], [w + .05, .5, d + .05], 'soil2', .2); box(g + '__top', [x, .06, z], [w - .4, .12, d - .4], top, .04); };
  const tree = (g, k, x, z, s = 1) => { cyl(`${g}__t${k}`, [x, .1 + .45 * s, z], .12 * s, .9 * s, 'trunk'); reg(`${g}__l${k}`, new T.SphereGeometry(.75 * s, 20, 14).translate(x, .1 + 1.35 * s, z), paint(k % 2 ? 'leaf' : 'leaf2')); };
  const bedAt = (g, k, x, z, s = 1) => { box(`${g}__bed${k}`, [x, .3 + .55 * s, z], [1.7 * s, .26 * s, 3 * s], '#FFFFFF', .08); box(`${g}__frame${k}`, [x, .3 + .3 * s, z], [1.5 * s, .2 * s, 2.7 * s], 'steel'); for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(`${g}__leg${k}_${a}_${b}`, [x + a * .65 * s, .3 + .12 * s, z + b * 1.2 * s], .07 * s, .26 * s, 'steel'); box(`${g}__head${k}`, [x, .3 + .75 * s, z - 1.5 * s], [1.7 * s, .9 * s, .14 * s], 'teal', .05); box(`${g}__pillow${k}`, [x, .3 + .75 * s, z - 1.05 * s], [1.1 * s, .18 * s, .6 * s], '#DDE8EA', .08); };
  const floor = (g, x, z, w, d) => { box(g + '__floor', [x, .2, z], [w, .2, d], '#E9F1F0', .05); };
  const walls = (g, x, z, w, d) => { box(g + '__back', [x, 2.2, z - d / 2], [w, 4.2, .25], 'white'); box(g + '__left', [x - w / 2, 2.2, z - d * .22], [.25, 4.2, d * .56], 'white'); box(g + '__trim', [x, 4.35, z - d / 2], [w + .2, .18, .45], 'teal', .04); };
  const BOT = ['#FF8A3D', '#2B6FC4', '#F2B632', '#D9574A', '#FFFFFF', '#24949B'];
  const meds = (g, x, z, s = 1) => { box(g + '__mback', [x, .3 + 1.7 * s, z - .5 * s], [3.8 * s, 3.4 * s, .16], 'white'); for (let r = 0; r < 3; r++) { box(`${g}__mshelf${r}`, [x, .4 + r * 1.1 * s, z], [3.8 * s, .14, 1.1 * s], 'wood'); for (let i = 0; i < 5; i++) { const q = x + (i - 2) * .7 * s; cyl(`${g}__mb${r}_${i}`, [q, .47 + r * 1.1 * s + .3 * s, z + .1], .24 * s, .6 * s, BOT[(i + r * 2) % 6]); cyl(`${g}__mc${r}_${i}`, [q, .47 + r * 1.1 * s + .68 * s, z + .1], .17 * s, .16 * s, 'white'); } } };
  const oper = (g, x, z, s = 1) => { box(g + '__otable', [x, .3 + 1.0 * s, z + .4], [1.3 * s, .22 * s, 3.1 * s], 'teal2'); cyl(g + '__oleg', [x, .3 + .45 * s, z + .4], .28 * s, .9 * s, 'steel'); cyl(g + '__opole', [x + 1.5 * s, .3 + 1.8 * s, z - .8], .08, 3.6 * s, 'steel'); box(g + '__oarm', [x + .75 * s, .3 + 3.5 * s, z - .8], [1.7 * s, .12, .12], 'steel'); cyl(g + '__olamp', [x, .3 + 3.3 * s, z - .7], .85 * s, .2, 'white'); };
  const xray = (g, x, z, s = 1) => { box(g + '__xbase', [x, .45, z], [2.6 * s, .3, 1.8 * s], 'steel'); box(g + '__xcol', [x - .9 * s, .3 + 2 * s, z], [.4 * s, 4 * s, .5 * s], 'white'); box(g + '__xpanel', [x + .2 * s, .3 + 2.6 * s, z], [1.9 * s, 2.4 * s, .25], 'dark'); box(g + '__xb1', [x + .2 * s, .3 + 3.1 * s, z + .15], [.3 * s, 1.0 * s, .08], '#DDE8EA', .03); box(g + '__xb2', [x + .2 * s, .3 + 2.05 * s, z + .15], [.26 * s, .9 * s, .08], '#DDE8EA', .03); reg(g + '__xknee', new T.SphereGeometry(.27 * s, 16, 12).scale(1, .8, .4).translate(x + .2 * s, .3 + 2.58 * s, z + .16), paint('#FF8A3D')); };
  const small = (g, x, z, w, d, n) => { for (let i = 0; i < n; i++) { box(`${g}__f${x}_${i}`, [x, 1.0 + i * 1.6, z], [w, 1.5, d], 'white', .08); box(`${g}__w${x}_${i}`, [x, 1.05 + i * 1.6, z + d / 2 + .02], [w - 1, .7, .06], 'winband', .01); } box(`${g}__r${x}`, [x, .35 + n * 1.6, z], [w + .3, .3, d + .3], 'teal', .05); };
  const coin = c => { const m = new T.MeshStandardMaterial({ color: c, roughness: .42, metalness: .25 }), o = new T.Group(), a = new T.Mesh(coin.g ??= new T.CylinderGeometry(1, 1, 1, 40), m), b = new T.Mesh(coin.e ??= new T.TorusGeometry(.86, .06, 8, 40).rotateX(Math.PI / 2).translate(0, .5, 0), m); for (const q of [a, b]) { q.castShadow = q.receiveShadow = true; o.add(q); } o.userData.m = m; o.visible = false; scene.add(o); return o; };
  const GOLD = ['#F2B632', '#E09E1C'], coins = (n, c) => [...Array(n)].map((_, i) => coin(c || GOLD[i % 2])), put = (o, x, y, z, r, h) => { o.visible = true; o.position.set(x, y + h / 2, z); o.scale.set(r, h, r); };
  const PC = { room: '#2B6FC4', meds: '#FF8A3D', treat: '#24949B', lab: '#8A63D2' }, PAY = ['#F2B632', '#2B6FC4', '#3FA35B'];

  // ---- a, c4: a hundred visits; four of them stay the night
  board('crowd', CROWD, 25, 36); box('crowd__padA', [ax - 4, .13, az + 2.6], [14.6, .06, 15.8], '#CFE6A8', .02); box('crowd__padB', [ax + 7.6, .2, az + 2.6], [7.2, .2, 15.8], '#E9F1F0', .05);
  const BEDS = [[5.9, -1], [9.4, -1], [5.9, 5.6], [9.4, 5.6]].map(([x, z]) => [ax + x, az + z]); BEDS.forEach(([x, z], i) => bedAt('crowd', i, x, z, 1.25));
  const N = 100, inst = (g, c) => { const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: c, roughness: .7 }), N); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
  const body = inst(bodyG.clone().translate(0, .34, 0), '#FFFFFF'), head = inst(headG.clone().translate(0, .78, 0), '#E8B48C'), hair = inst(headG.clone().scale(1.03, 1.0, 1.03).translate(0, .81, -.035), '#3A2A22');
  const TINT = ['#7FA88B', '#6E8FD8', '#9DB8A5', '#8FA6C8'].map(c => new T.Color(c)), INC = new T.Color('#1C8C93'), STAY = { 39: 0, 49: 1, 59: 2, 69: 3 }, mt = new T.Matrix4(), q = new T.Quaternion(), X = new T.Vector3(1, 0, 0), pv = new T.Vector3(), sv = new T.Vector3(), col = new T.Color();
  const aOut = coins(10), aIn = coins(10), thin = coins(24), thick = coins(4);

  // ---- b: a day visit
  board('clinic', CLINIC, 25, 36); floor('clinic', bx, bz - 3.5, 21, 14); walls('clinic', bx, bz - 3.5, 21, 14);
  box('clinic__desk', [bx - 6.4, 1.2, bz - 5.6], [3.2, .18, 1.5], 'wood'); box('clinic__deskleg', [bx - 6.4, .75, bz - 5.6], [2.7, .8, 1.1], 'wood2'); box('clinic__screen', [bx - 5.6, 1.85, bz - 5.8], [1.2, .85, .12], 'dark');
  xray('clinic', bx, bz - 7.6, 1.05); meds('clinic', bx + 7, bz - 7.6, 1.05);
  box('clinic__hut', [bx - 8, 1.3, bz + 11], [4.2, 2.4, 4], 'wood'); reg('clinic__hroof', new T.ConeGeometry(3.9, 1.9, 4).rotateY(Math.PI / 4).translate(bx - 8, 3.45, bz + 11), paint('#C4543C')); box('clinic__hdoor', [bx - 5.88, 1.0, bz + 11], [.1, 1.7, 1.1], 'wood2'); tree('clinic', 0, bx - 11, bz + 15.4, 1.1); tree('clinic', 1, bx + 10.4, bz + 13, 1.3); tree('clinic', 2, bx + 10.8, bz + 9.4, 1);
  const dayCoins = coins(10);
  // a bill: a sheet of paper that gets taller with every row
  const bill = (x, z, w, colours) => { const g = new T.Group(), M = (geo, c) => { const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: c, roughness: .8 })); m.castShadow = m.receiveShadow = true; g.add(m); return m; }, B = new T.BoxGeometry(1, 1, 1); g.position.set(x, .2, z); g.rotation.y = -.12; scene.add(g);
    const paper = M(B, '#FFFFFF'), top = M(B, '#1C8C93'), rows = colours.map(c => [M(new T.SphereGeometry(.24, 16, 12), c), M(B, '#9DB0B6')]);
    return (t, times, s = 1) => { const u = times.map(k => ease(clamp((t - k) / .35))), H = 1.35 + u.reduce((a, b) => a + b, 0) * .85; g.visible = true; g.scale.setScalar(s); paper.scale.set(w, H, .16); paper.position.set(0, H / 2, 0); top.scale.set(w - .5, .42, .1); top.position.set(0, H - .5, .08); let y = H - 1.35; rows.forEach(([a, b], i) => { a.visible = b.visible = u[i] > .02; a.scale.setScalar(Math.max(.01, u[i])); a.position.set(-w / 2 + .5, y, .1); b.scale.set((w - 1.5) * Math.max(.01, u[i]), .2, .08); b.position.set(.35 - (w - 1.5) * (1 - u[i]) / 2, y, .1); y -= .85 * u[i]; }); return H.toFixed(3) + s.toFixed(3); }; };
  const dayBill = bill(bx + 7.6, bz + 4.4, 3, ['#2B6FC4', '#8A63D2', '#FF8A3D']), dayBill2 = bill(cx + 2.9, cz + 7.6, 2.1, ['#2B6FC4', '#8A63D2', '#FF8A3D']), stayBill = bill(cx + 7, cz + 6.2, 3.4, ['#24949B', '#1C8C93', '#D9574A', '#FF8A3D', '#2B6FC4']);

  // ---- c, d4: a night stay
  board('ward', WARD, 25, 34); floor('ward', cx, cz - .5, 21, 20); walls('ward', cx, cz - .5, 21, 20); bedAt('ward', 0, cx, cz + 1.4, 1.35); box('ward__quilt', [cx, 1.36, cz + 2.6], [2.36, .3, 2.0], 'teal2', .08);
  oper('woper', cx - 7, cz - 6.6, 1.1); meds('wmeds', cx + 7, cz - 7.6, 1.1); xray('wxray', cx - 7.4, cz + 3.6, 1);
  const round = [['room', 3, 3, 2.5, 4.6], ['treat', 8, 4, -6.4, -2.4], ['meds', 14, 5, 5.2, -4], ['lab', 6, 3, -7.6, 7.4]].flatMap(([k, n, per, x, z], j) => coins(n, PC[k]).map((o, i) => ({ o, x: cx + x + Math.floor(i / per) * 2.3, z: cz + z, y: .3 + (i % per) * .42, t: cD4 + (k === 'room' ? .5 + i * .1 : 1.75 + j * .12 + i * .06) })));

  // ---- d: the income of a hospital in ten parts
  board('share', SHARE, 25, 38, '#CFE6A8'); box('share__floor', [dx, .2, dz - 8], [22.6, .2, 9], '#E9F1F0', .05); bedAt('share', 0, dx + DX.room, dz - 8, 1.25); meds('share', dx + DX.meds, dz - 9, .95); oper('share', dx + DX.treat, dz - 8.4, .95); xray('share', dx + DX.lab, dz - 9, .95);
  const go = { room: at.d1 + 1.9, meds: at.d2 + .5, treat: at.d3 + .3, lab: at.d3 + 2.0 }, keys = Object.keys(PART), owner = keys.flatMap(k => Array(PART[k]).fill(k));
  const ten = [...Array(40)].map((_, i) => { const s = Math.floor(i / 4), from = [dx - 7.2 + (s % 5) * 3.6, (i % 4) * .48, dz + (s < 5 ? 12.6 : 8.6)], src = 39 - i, k = owner[src], j = src - owner.indexOf(k);     // the back row leaves first; nine coins at the front stay
    const st = Math.floor(j / 4), n = k && Math.ceil(PART[k] / 4), to = k && [dx + DX[k] + (n === 1 ? 0 : (st % 2 - .5) * 2.35), (j % 4) * .48, dz - 1.6 + Math.floor(st / 2) * 2.4];
    return { o: coin(GOLD[i % 2]), from, to, t: k ? go[k] + j * .07 : never, gold: new T.Color(GOLD[i % 2]), tint: new T.Color(PC[k] || '#F2B632') }; });

  // ---- e1: three ways to pay, into grandma's hospital
  const lanes = [[-4, at.e1 + .1], [.4, at.e1 + 1.25], [4.6, at.e1 + 2.7]].flatMap(([x, t0], k) => [...Array(7)].map((_, i) => ({ o: coin(PAY[k]), x, t: t0 + i * .3 })));
  // ---- e2: two hospitals, two mixes, and the people who live here
  board('mix', MIX, 25, 36); small('mix', ex - 6, ez - 7, 8, 5, 3); small('mix', ex + 5.6, ez - 7, 8, 5, 3); [[-11, 2], [11, 3], [-.2, -4], [-11, 14.6], [11, 14.6], [0, -13]].forEach(([x, z], k) => tree('mix', k, ex + x, ez + z, 1.1));
  const mixes = [[-6, [5, 4, 1]], [5.6, [3, 2, 5]]].flatMap(([x, n], h) => n.flatMap((c, k) => coins(c, PAY[k]).map((o, i) => ({ o, x: ex + x + (k - 1) * 2.5, z: ez + 1.6, y: .14 + i * .46, t: at.e2 + .4 + h * .5 + k * .25 + i * .07 })))), over = MC.map(k => coin(PAY[k]));

  // ---- f: money in, money out, what is left
  board('left', LEFT, 25, 36); small('left', fx - 3, fz - 10.5, 12, 5, 4); meds('left', fx - 7.2, fz + 5, .8); box('left__tr', [fx + 4.6, 1.1, fz + 5], [2.6, 1.9, 1.8], 'steel'); cyl('left__tp', [fx + 4.6, 2.5, fz + 5], .1, 1.0, 'steel'); reg('left__bulb', new T.SphereGeometry(.62, 24, 16).translate(fx + 4.6, 3.3, fz + 5), new T.MeshStandardMaterial({ color: '#FFD65A', emissive: '#FFC23D', emissiveIntensity: .5 })); [[-11, -14], [10.8, -14], [-11, 12], [11, 8.6], [-6, 15]].forEach(([x, z], k) => tree('left', k, fx + x, fz + z, 1.1));
  const pay = [[-7.2, 7.6, at.f1 + 1.1], [-1.8, 8.6, at.f1 + 2.6], [4.6, 7.6, at.f1 + 3.6]], income = coins(20).map((o, i) => { const p = i < 18 ? pay[Math.floor(i / 6)] : null; return { o, s: Math.floor(i / 5), l: i % 5, i, p, j: i % 6 }; }), debt = coins(36);

  const fall = u => (1 - u) * (1 - u) * 5, everything = [aOut, aIn, thin, thick, dayCoins, round.map(b => b.o), ten.map(b => b.o), lanes.map(b => b.o), mixes.map(b => b.o), over, income.map(b => b.o), debt].flat();
  const bills = [dayBill, dayBill2, stayBill], groups = scene.children.filter(o => o.isGroup && o.rotation.y === -.12);
  return t => {
    let key = ''; for (const o of everything) o.visible = false; for (const g of groups) g.visible = false;
    const show = (o, x, y, z, r, h, u) => { if (u > 0) { put(o, x, y + fall(Math.min(u, 1)), z, r, h); key += Math.min(u, 1).toFixed(2); } }, since = (t0, d = .3) => clamp((t - t0) / d);
    const inA = t < C.b || (t >= cC4 && t < C.d); body.visible = head.visible = hair.visible = inA;
    if (inA) {
      for (let i = 0; i < N; i++) { const c = i % 10, r = Math.floor(i / 10), b = STAY[i], late = t >= cC4, u = late ? 1 : clamp((t - .1 - i * .016) / .3), m = b == null ? 0 : late ? 1 : ease(clamp((t - at.a1 - 1.0 - b * .12) / .8)), S = 1.9 * Math.max(.01, Math.min(1, u * 1.2));
        const x0 = ax - 10.1 + c * 1.36, z0 = az - 4 + r * 1.46, [X1, Z1] = b == null ? [0, 0] : BEDS[b]; pv.set(lerp(x0, X1, m), lerp(.16, 1.42, m) + Math.sin(m * Math.PI) * 2 + (1 - u) * 1.5, lerp(z0, Z1 + .75, m)); q.setFromAxisAngle(X, -Math.PI / 2 * m); mt.compose(pv, q, sv.setScalar(S));
        for (const k of [body, head, hair]) k.setMatrixAt(i, mt); col.copy(TINT[(i * 7 + r) % 4]); if (b != null) col.lerp(INC, late ? 1 : since(at.a1 + .3)); body.setColorAt(i, col); key += (u + m).toFixed(2); }
      for (const k of [body, head, hair]) k.instanceMatrix.needsUpdate = true; body.instanceColor.needsUpdate = true;
      if (t < C.b) { aOut.forEach((o, i) => show(o, ax - 4, .14 + i * .5, az - 11, 1.9, .48, since(at.a2 + .5 + i * .07))); aIn.forEach((o, i) => show(o, ax + 7.6, .14 + i * .5, az - 11, 1.9, .48, since(at.a2 + 1.5 + i * .09))); }
      else { thin.forEach((o, i) => { const u = ease(since(at.c4 + .1 + i * .035, .6)); if (u > 0) { put(o, lerp(ax - 10 + (i * 5 % 10) * 1.36, ax - 4, u), lerp(2, .14 + i * .2, u) + Math.sin(u * Math.PI) * 3, lerp(az - 3 + (i * 7 % 10) * 1.4, az - 11, u), 1.9, .18); key += u.toFixed(3); } });
        thick.forEach((o, i) => { const u = ease(since(at.c4 + 1.0 + i * .16, .6)); if (u > 0) { put(o, lerp(BEDS[i][0], ax + 7.6, u), lerp(2, .14 + i * 1.2, u) + Math.sin(u * Math.PI) * 3, lerp(BEDS[i][1], az - 11, u), 1.9, 1.16); key += u.toFixed(3); } }); }
    }
    if (t >= at.b2 - .3 && t < C.c) { key += dayBill(t, [at.b2 + .3, at.b2 + 1.3, at.b2 + 2.1], .4 + .6 * ease(since(at.b2 - .3))); dayCoins.forEach((o, i) => show(o, bx + 4.3, .3 + i * .42, bz + 5, 1.05, .4, since(at.b3 + .7 + i * .3))); }
    if (t >= C.c && t < cC4) { if (t >= at.c2 + .3) key += stayBill(t, w2, (.4 + .6 * ease(since(at.c2 + .3))) * (1 + .22 * ease(since(at.c3 + .2, .8)))); if (t >= at.c3 + .3) key += dayBill2(t, [0, 0, 0], .1 + .9 * ease(since(at.c3 + .3))) + 'd'; }
    if (t >= C.d && t < cD4) ten.forEach((b, i) => { const a = since(C.d + .3 + Math.floor(i / 4) * .12 + (i % 4) * .04); if (a <= 0) return; const u = ease(since(b.t, .75)), d = b.to || b.from; put(b.o, lerp(b.from[0], d[0], u), .16 + lerp(b.from[1], d[1], u) + fall(a) + Math.sin(u * Math.PI) * 3, lerp(b.from[2], d[2], u), 1.12, .45); b.o.userData.m.color.copy(b.gold).lerp(b.tint, u); key += a.toFixed(2) + u.toFixed(3); });
    if (t >= cD4 && t < C.e) round.forEach(b => show(b.o, b.x, b.y, b.z, 1.05, .4, since(b.t)));
    if (t >= C.e && t < cE2) lanes.forEach(b => { const u = since(b.t, 1.1); if (u > 0 && u < 1) { const e = u * u * (3 - 2 * u); put(b.o, lerp(b.x, -4.5, e), lerp(1.7, 1.2, e) + Math.sin(e * Math.PI) * 2.2, lerp(10, 5.6, e), .55, .18); key += u.toFixed(3); } });
    if (t >= cE2 && t < C.f) { mixes.forEach(b => show(b.o, b.x, b.y, b.z, 1.1, .44, since(b.t))); over.forEach((o, i) => { const [x, y, z] = MX(i); show(o, x, 2.15, z, .62, .22, since(at.e2 + 4.0 + i * .12)); }); }
    if (t >= C.f) { income.forEach(b => { const a = since(C.f + .3 + b.i * .05); if (a <= 0) return; const x0 = fx - 6.6 + b.s * 2.4, u = b.p ? ease(since(b.p[2] + b.j * .06, .7)) : ease(since(at.f2 + 1.0 + (b.i - 18) * .12, .8)), to = b.p ? [fx + b.p[0] + (b.j < 3 ? -1.05 : 1.05), (b.j % 3) * .45, fz + b.p[1]] : [fx + 3.6, (b.i - 18) * .45, fz - 1.4]; const y0 = b.p ? b.l * .45 : (b.i - 18) * .45 + (t < at.f1 + 3.6 ? .45 * 3 : 0) * 0 + 3 * .45 * (1 - ease(since(at.f1 + 4.1, .4)));
      put(b.o, lerp(x0, to[0], u), .14 + lerp(y0, to[1], u) + fall(a) + Math.sin(u * Math.PI) * 3, lerp(fz - 2.6, to[2], u), 1.08, .43); key += a.toFixed(2) + u.toFixed(3) + y0.toFixed(2); });
      debt.forEach((o, i) => { const s = Math.floor(i / 12); show(o, fx + 6.6 + [0, 2.5, 1.2][s], .14 + (i % 12) * .4, fz - 3.6 - [0, 0, 2.3][s], 1.18, .385, since(at.f2 + .1 + (i % 12) * .05 + s * .08)); }); }
    return key;
  };
}
