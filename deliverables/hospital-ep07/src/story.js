// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Thread of this episode: four people at one door (a); two may use the front door (b), one cannot wait (c), one is sent over (d); so count first, then draw the doors (e).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
import { props } from '../../hospital-series/engine/props.js';
export { TOTAL, at };
const never = 1e9, cut = (a, b) => [a, .01, b, .01];
export const HALL = [70, 0], LINK = [150, 0], COUNT = [70, 90], [hx, hz] = HALL, [lx, lz] = LINK, [cx, cz] = COUNT;
const cE1 = at.e1 - .1, cE2 = at.e2 - .1, OFF = ['village', 'hut', 'nb', 'trip', 'town', 'home', 'site', 'city', 'plan', 'gas', 'access', 'back', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'roof', 'or', 'air', 'power', 'fire'];
export const SHOW = { ...Object.fromEntries(OFF.map(k => [k, []])), hall: [cut(-1, C.d), cut(C.e, cE1), cut(cE2, never)], link: [cut(C.d, C.e)], count: [cut(cE1, cE2)] };
export const CAM = [
  [0, hx, 1.2, hz + 1, 8, 36, 78], [end.a0, hx - 2, 1.2, hz + 1, 4, 35, 70], [C.b, hx - 3, 1.2, hz + 1.5, -2, 34, 60],
  [C.b, hx - 3, 1.2, hz - 1, 8, 38, 66, 1], [at.b2, hx - 3, 1.2, hz - 1.5, 3, 38, 62], [at.b4, hx - 3, 1.2, hz - 1, 0, 38, 62], [C.c, hx - 3, 1.2, hz, -4, 37, 60],
  [C.c, hx + 4, 1.2, hz + 3, -7, 35, 66, 1], [at.c2, hx + 5, 1.2, hz + 1, -3, 36, 60], [at.c3 + .5, hx + 5, 1.2, hz + 3, 2, 35, 64], [C.d, hx + 5, 1.2, hz + 3, 5, 35, 63],
  [C.d, lx, 1.4, lz - 1, 7, 34, 72, 1], [end.d1, lx, 1.4, lz - 1, 1, 34, 71], [at.d2 + 1, lx + 1.5, 1.4, lz - 1, -2, 35, 67], [C.e, lx + 1.5, 1.4, lz - 1, -5, 35, 66],
  [C.e, hx - 4, 1.2, hz + 1, 6, 33, 52, 1], [cE1, hx - 4, 1.2, hz + 1, 1, 33, 49],
  [cE1, cx, 1, cz, 5, 40, 76, 1], [cE2, cx, 1, cz, 0, 40, 74],
  [cE2, hx, 1.2, hz + 1.5, 5, 37, 80, 1], [C.f, hx, 1.2, hz + 1.5, 0, 37, 79],
  [C.f, hx + 5, 1.2, hz + 2, 6, 34, 58, 1], [TOTAL, hx + 5, 1.2, hz + 2, -5, 34, 54],
];
export const SUN = [[-1, ...HALL], [C.d, ...LINK], [C.e, ...HALL], [cE1, ...COUNT], [cE2, ...HALL]];
export const PEOPLE = [];
const FD = -5, ED = 6.5;                                                                 // front door, emergency door (x)
export const ANCHORS = {
  door1: [hx + FD, 3.6, hz - 1], crowd: [hx + FD, 2.8, hz + 5], gran: [hx - 7.4, 2.7, hz - 8.4], chart: [hx - 8, 2.4, hz - 11.4], docw: [hx - 9.6, 2.9, hz - 12.6], fev: [hx - 1.6, 2.7, hz - 2.4], ask: [hx - 1.4, 2.6, hz - 4.6], dep: [hx - 1.6, 2.0, hz - 11.6],
  amb: [hx + ED, 4, hz + 6], pat: [hx + ED, 2.4, hz + 1.6], er: [hx + ED, 3.6, hz - 1], room: [hx + ED, 2.6, hz - 9], block: [hx + ED + .4, 2.8, hz + 13],
  hosA: [lx - 7, 6.6, lz - 9], hosB: [lx + 6.5, 6.6, lz - 9], call: [lx, 7.4, lz - 8], ready: [lx + 3.6, 2.4, lz - 2.6], bad: [lx + 9.6, 2.2, lz - 3], ok: [lx + 3.4, 2.2, lz - 3],
  k0: [cx - 8.4, 2.3, cz - 7], k1: [cx - 2.8, 2.3, cz - 7], k2: [cx + 2.8, 2.3, cz - 7], k3: [cx + 8.4, 2.3, cz - 7], ass: [cx, 1, cz + 11], park: [hx - 5, 2.6, hz + 12], five: [hx + ED, 2.7, hz + 4.4], gblock: [hx + FD, 2.7, hz - .4], bblock: [hx + FD, 2.2, hz + 4.6],
};

export function extra(kit) {
  const { box } = kit, P = props(kit), { board, wall, door, desk, seats, tree, person, bed, van, car, cube, show, actor, trail, ringOf } = P;
  // ---- the hospital's ground floor, open at the top
  board('hall', HALL, 25, 40); box('hall__fl', [hx, .2, hz - 8], [22.6, .2, 14.6], '#E9F1F0', .05); box('hall__er', [hx + 6.4, .32, hz - 8], [9.4, .06, 13.8], '#F6DDD5', .02);
  wall('hall', hx - 11, hz - 15, hx + 11, hz - 15); wall('hall', hx - 11, hz - 15, hx - 11, hz - 1); wall('hall', hx + 11, hz - 15, hx + 11, hz - 1); wall('hall', hx + 1.5, hz - 15, hx + 1.5, hz - 1, 1.6);
  wall('hall', hx - 11, hz - 1, hx + FD - 1.7, hz - 1, 1.1); wall('hall', hx + FD + 1.7, hz - 1, hx + ED - 2, hz - 1, 1.1); wall('hall', hx + ED + 2, hz - 1, hx + 11, hz - 1, 1.1); door('hall', hx + FD, hz - 1, 3.4); door('hall', hx + ED, hz - 1, 4, '#D9574A');
  desk('hall', hx - 9, hz - 11, 3); desk('hall', hx - 1.4, hz - 4.8, 3.2, '#E0A400'); seats('hall', hx - 9.6, hz - 4.4, 3);
  for (const [x, c] of [[-4.6, '#2B6FC4'], [-1.6, '#8A63D2'], [.2, '#3FA35B']]) box(`hall__dep${x}`, [hx + x, 1.5, hz - 14.6], [1.5, 2.4, .3], c, .05);
  box('hall__p1', [hx + FD, .14, hz + 9], [3.6, .08, 19], '#D9C9A3', .02); box('hall__p2', [hx + ED, .14, hz + 9], [5.4, .08, 19], '#7E8A90', .02); for (const s of [-1, 1]) box(`hall__line${s}`, [hx + ED + s * 2.5, .19, hz + 9], [.18, .04, 18.6], '#F2B632', .01);
  for (const [x, z] of [[-11, 3], [1, 3.4], [11, 3], [-11, 18], [1, 18]]) tree('hall', hx + x, hz + z);
  const shut = t => [cube([hx + ED, 1.6, hz - 1], [3.7, 2.6, .34], '#C9D2D4'), ...t]; show(shut([])[0], -1, at.c2, 'cut'); show(shut([])[0], C.e, cE2, 'cut');
  const D = [doc => doc][0], staff = (r, x, z, f, a = -1, b = never) => actor(person(r), [[a, hx + x, .3, hz + z, f]], a, b);
  for (const [a, b] of [[-1, C.d], [C.e, cE1], [cE2, never]]) { staff('doctor', -9.6, -12.6, 20, a, b); staff('nurse', -1.4, -6.2, 0, a, b); staff('doctor', 4.2, -9, 80, a, b); staff('nurse', 8.8, -9, -80, a, b); }

  // ---- a: four people squeeze to one door
  const g = .16; [['granny', -5.6, 2.2, 0], ['fever', -3.9, 2.8, .4]].forEach(([r, x, z, d]) => actor(person(r), [[.1 + d, hx + x, g, hz + 17], [2.4 + d, hx + x, g, hz + z, 180]], .1, C.b));
  actor(bed('sick', { push: 1 }), [[.8, hx - 5.4, g, hz + 19], [3.2, hx - 5.4, g, hz + 6.6, 180]], .8, C.b); actor(bed('refer', { push: 1 }), [[1.1, hx - 2.4, g, hz + 19], [3.6, hx - 2.4, g, hz + 7.0, 190]], 1.1, C.b);
  show(ringOf(hx + FD, .4, hz + 1.4, 2.7, '#C4490E'), at.a1 + .8, C.b, 'pop');
  // ---- b: the appointment, and the walk-in
  actor(person('granny'), [[C.b, hx + FD, g, hz + 9], [at.b0 + 1.6, hx + FD, .3, hz - 1.2], [at.b0 + 2.6, hx + FD - .6, .3, hz - 6], [at.b1 + .6, hx - 7.4, .3, hz - 8.6, 200]], C.b, C.d);
  show(cube([hx - 8.6, 1.9, hz - 10.9], [.8, .06, 1.0], '#FFFFFF'), at.b1 + 1.4, C.d); show(cube([hx - 8.6, 1.97, hz - 11.1], [.55, .05, .12], '#2B6FC4'), at.b1 + 1.6, C.d);
  actor(person('fever'), [[at.b2 - .2, hx - 4.4, g, hz + 10], [at.b2 + 1.9, hx + FD, .3, hz - 1.2], [at.b3 + .7, hx - 1.6, .3, hz - 2.6, 180]], at.b2 - .2, C.d);
  [[-4.6, '#2B6FC4'], [-1.6, '#8A63D2'], [.2, '#3FA35B']].forEach(([x, c], i) => trail([[hx - 3.4, hz - 5], [hx - 3.4, hz - 9.4], [hx + x, hz - 11.4], [hx + x, hz - 13.6]], at.b3 + 1.4 + i * .3, at.b3 + 2.2 + i * .3, c, { until: C.d, r: .16 }));
  show(ringOf(hx + FD, .4, hz - 1, 2.6, '#1C8C93'), at.b4 + 1.2, C.c, 'pop');
  // ---- c: the ambulance backs up to its own door
  actor(van(), [[at.c0 - .3, hx + ED, .18, hz + 20], [at.c0 + 1.8, hx + ED, .18, hz + 6.6]], at.c0 - .3, C.d, { back: true });
  actor(bed('sick', { push: 1 }), [[at.c1 + .1, hx + ED, .2, hz + 2.6, 180], [at.c1 + .9, hx + ED, .2, hz + 1.4, 180], [at.c2 + .4, hx + ED, .2, hz + 1.4, 180], [at.c2 + 2.2, hx + ED, .36, hz - 8.6, 180]], at.c1 + .1, C.d);
  actor(car('#8896A0'), [[at.c3 - .4, hx + 13, .18, hz + 13.4], [at.c3 + .5, hx + ED + .4, .18, hz + 13.4, -90], [at.c3 + 1.5, hx + ED + .4, .18, hz + 13.4, -90], [at.c3 + 2.6, hx - 8, .18, hz + 13.4]], at.c3 - .4, at.c3 + 2.6);
  // ---- d: two hospitals talk first
  board('link', LINK, 25, 34); box('link__road', [lx, .15, lz + 4.6], [24.6, .08, 5], '#5A646B', .02); for (let i = 0; i < 6; i++) box(`link__m${i}`, [lx - 10 + i * 4, .2, lz + 4.6], [1.6, .03, .2], 'white', .01);
  for (const [x, c, k] of [[-7, '#5B7FB8', 'A'], [6.5, 'teal', 'B']]) { for (let i = 0; i < 3; i++) { box(`link__${k}${i}`, [lx + x, 1.0 + i * 1.7, lz - 9], [9, 1.6, 5], 'white', .06); box(`link__${k}w${i}`, [lx + x, 1.1 + i * 1.7, lz - 6.46], [7.8, .7, .08], 'winband', .01); } box(`link__${k}r`, [lx + x, 5.4, lz - 9], [9.3, .3, 5.3], c, .05); }
  door('link', lx + 9.6, lz - 6.3, 2, '#D9574A', 1.5); door('link', lx + 3.4, lz - 6.3, 2, 'teal', 1.5); for (const [x, z] of [[-11, 0], [0, -9], [-11, 13], [11, 13], [0, 13]]) tree('link', lx + x, lz + z);
  actor(bed('refer', { push: 1 }), [[C.d, lx - 7, g, lz - 5], [at.d0 + 1.8, lx - 7, g, lz - .6]], C.d, at.d1 + 1.6);
  for (let i = 0; i <= 14; i++) { const u = i / 14, o = P.group((o, add) => add(new P.T.SphereGeometry(.26, 16, 12), i % 2 ? '#F2B632' : '#C4490E')); P.at(o, lx - 7 + 13.5 * u, 5.8 + Math.sin(u * Math.PI) * 2.6, lz - 8); show(o, at.d1 + .3 + i * .06, C.e, 'pop', .2); }
  actor(person('doctor'), [[at.d1 + 1.9, lx + 2.6, g, lz - 3.4, 20]], at.d1 + 1.9, at.d2, { pop: true }); show(P.at(bed('refer', { empty: true }), lx + 5, g, lz - 3.4), at.d1 + 2.3, at.d2, 'drop');
  actor(van(.95), [[at.d1 + 1.0, lx - 11.6, .2, lz + 4.6], [at.d1 + 1.6, lx - 7, .2, lz + 4.6], [at.d1 + 3.6, lx + 6.4, .2, lz + 4.6]], at.d1 + 1.2, C.e);
  trail([[lx + 6.4, lz + 2.4], [lx + 9.6, lz - .4], [lx + 9.6, lz - 5.6]], at.d2 + .3, at.d2 + 1.1, '#D9574A', { until: C.e, y: .2 }); trail([[lx + 6.4, lz + 2.4], [lx + 3.4, lz - .4], [lx + 3.4, lz - 5.6]], at.d2 + 2.1, at.d2 + 2.9, '#1C8C93', { until: C.e, y: .2 });
  actor(bed('refer', { push: 1, s: 1.8 }), [[at.d2 + .9, lx + 9.6, g, lz - .4], [at.d2 + 2.2, lx + 9.6, g, lz - 5]], at.d2 + .9, C.e); actor(bed('refer', { push: 1, s: 1.8 }), [[at.d2 + 2.8, lx + 3.4, g, lz - .4], [at.d2 + 4.4, lx + 3.4, g, lz - 5]], at.d2 + 2.8, C.e);
  // ---- e: one door goes wrong; count; then draw
  actor(person('granny'), [[C.e, hx + FD, g, hz + 4], [at.e0 + .9, hx + FD, .3, hz - .4, 180]], C.e, cE1); actor(bed('sick', { push: 1 }), [[C.e, hx + FD, g, hz + 14], [at.e0 + 2.2, hx + FD, g, hz + 3.4, 180], [at.e0 + 2.5, hx + FD, g, hz + 3.9, 180]], C.e, cE1); show(ringOf(hx + FD, .4, hz + .2, 2.4, '#C4490E'), at.e0 + 2.2, cE1, 'pop');
  board('count', COUNT, 25, 30, '#CFE6A8'); [['granny', 8], ['fever', 7], ['sick', 3], ['refer', 2]].forEach(([r, n], k) => { const x = cx - 8.4 + k * 5.6; box(`count__l${k}`, [x, .16, cz + .4], [5, .1, 17], '#E9F1F0', .04); for (let i = 0; i < n; i++) { const o = k < 2 ? person(r) : bed(r, { s: 1.7 }), z = k < 2 ? cz - 5.6 + Math.floor(i / 2) * 3.6 : cz - 5.4 + i * 4.4; actor(o, [[0, x + (k < 2 ? (i % 2 - .5) * 2.2 : 0), .22, z, 0]], at.e1 + .5 + k * .5 + i * .1, cE2, { pop: true }); } });
  show(ringOf(hx + FD, .4, hz - 1, 2.6, '#1C8C93'), at.e2 + 1.0, C.f, 'pop'); show(ringOf(hx + ED, .4, hz - 1, 2.9, '#D9574A'), at.e2 + 1.3, C.f, 'pop');
  ['#2B6FC4', '#F2B632', '#FFFFFF'].forEach((c, i) => { const x = hx - 10 + i * 0, z = 0; }); [[-10, 9], [-10, 14.4], [-.4, 9], [-.4, 14.4]].forEach(([x, z], i) => { show(cube([hx + x, .17, hz + z], [2.6, .06, 4.8], '#8D999F'), at.e2 + 1.9 + i * .12, never, 'pop'); if (i < 3) show(P.at(car(['#2B6FC4', '#F2B632', '#F3F1EC'][i]), hx + x, .2, hz + z), at.e2 + 2.3 + i * .15, never); });
  // ---- f: five at once
  [['sick', -1.6], ['guest', -.6], ['granny', .4], ['five', 1.4], ['kid', 2.4]].forEach(([r, x], i) => actor(person(r), [[at.f0 + .2 + i * .15, hx + ED - .8 + x * 1.5, g, hz + 18], [at.f0 + 2.4 + i * .1, hx + ED - .8 + x * 1.15, g, hz + 2.6 + (i % 2) * 1.3, 180]], at.f0 + .2));
  show(ringOf(hx + ED, .3, hz + 3.2, 3.6, '#C4490E'), at.f1 + .1, never, 'pop');
  return P.draw;
}
