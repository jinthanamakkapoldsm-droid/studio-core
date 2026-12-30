// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Thread of this episode: the queue is not the order (a); five levels on five steps (b, c); grandma came first and still waits (d); so the room is built that way (e).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
import { props } from '../../hospital-series/engine/props.js';
export { TOTAL, at };
const never = 1e9, cut = (a, b) => [a, .01, b, .01];
export const ER = [70, 0], STEPS = [150, 0], [hx, hz] = ER, [sx, sz] = STEPS;
const OFF = ['village', 'hut', 'nb', 'trip', 'town', 'home', 'site', 'city', 'plan', 'gas', 'access', 'back', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'roof', 'or', 'air', 'power', 'fire'];
export const SHOW = { ...Object.fromEntries(OFF.map(k => [k, []])), er: [cut(-1, C.b), cut(C.d, never)], steps: [cut(C.b, C.d)] };
export const CAM = [
  [0, hx, 1.2, hz + 5, 8, 34, 62], [end.a0, hx, 1.2, hz + 4, 4, 34, 60], [end.a1, hx, 1.2, hz + 3.5, -2, 34, 60], [at.a2 + 1.4, hx, 1.2, hz + 5, 0, 33, 60], [C.b, hx, 1.2, hz + 4.5, 5, 33, 54],
  [C.b, sx - 5, 2.2, sz, 8, 26, 48, 1], [end.b1, sx - 5, 2.2, sz, 3, 26, 46], [at.b2 + .8, sx - 2.5, 2.0, sz, 0, 27, 50], [end.b3, sx - 2.5, 2.0, sz, -2, 27, 49], [at.b4 + .8, sx, 1.8, sz + .5, -3, 28, 60], [C.c, sx, 1.8, sz + .5, -4, 28, 60],
  [at.c0 + .8, sx + 3, 1.6, sz + 1, -1, 28, 54], [end.c1, sx + 3, 1.6, sz + 1, 2, 28, 53], [at.c2 + 1, sx + 1.5, 1.4, sz + 3.5, 4, 32, 64], [C.d, sx + 1.5, 1.4, sz + 3.5, 6, 32, 63],
  [C.d, hx, 1.2, hz + 3, 7, 34, 62, 1], [at.d1 + .5, hx, 1.2, hz + 2, 3, 35, 60], [end.d2, hx, 1.2, hz, 0, 36, 60], [at.d3 + 1, hx + 1.6, 1.2, hz - 2, -2, 35, 54], [C.e, hx + 1.6, 1.2, hz - 2, -4, 35, 52],
  [C.e, hx, 1.2, hz + 1, 6, 39, 70, 1], [at.e0 + 1.4, hx - 1, 1.2, hz + .5, 2, 38, 60], [at.e1 + .8, hx, 1.2, hz - 2, 0, 41, 66], [end.e1 + .4, hx, 1.2, hz - 2, -2, 41, 66], [at.e2 + 1, hx, 1.2, hz + 4, -3, 35, 68], [C.f, hx, 1.2, hz + 4, -5, 35, 67],
  [C.f, hx, 1.2, hz + 6, 7, 32, 58, 1], [at.f1, hx, 1.2, hz + 6, 2, 33, 60], [TOTAL, hx, 1.2, hz + 5, -5, 35, 66],
];
export const SUN = [[-1, ...ER], [C.b, ...STEPS], [C.d, ...ER]];
export const PEOPLE = [];
const SX = i => sx - 9.2 + i * 4.6, SH = [3.0, 2.4, 1.8, 1.2, .6];                       // five steps: x of their centres, height
export const ANCHORS = {
  first: [hx, 2.8, hz + 1.6], last: [hx, 2.4, hz + 14], over: [hx + 3, 2.4, hz + 3], five: [hx, 2.8, hz + 5.4], tri: [hx - 5.4, 2.9, hz + 1.8],
  ...Object.fromEntries(SH.map((h, i) => ['s' + i, [SX(i), h + 2.9, sz - 1]])), ...Object.fromEntries(SH.map((h, i) => ['t' + i, [SX(i), .5, sz + 4.4]])), clinic: [sx + 6.8, 3.8, sz + 11],
  gran: [hx + 3.4, 2.7, hz - 3.6], heavy: [hx - 4.5, 2.4, hz - 9.6], came: [hx, 2.6, hz + 6], wait: [hx + 5, 2.9, hz - 4.4], nur: [hx + 1.4, 2.9, hz - 3.8], point: [hx - 5.4, 3.2, hz - 3], zoneA: [hx - 6, .6, hz - 12.6], zoneB: [hx + 6.4, .6, hz - 10.6], appt: [hx + 5.6, 2.9, hz + 7], opd: [hx + 9, 3, hz + 2],
};

export function extra(kit) {
  const { box } = kit, P = props(kit), { board, wall, door, desk, seats, tree, person, bed, van, cube, show, actor, trail, ringOf } = P, g = .16, F = .3;
  board('er', ER, 25, 42); box('er__fl', [hx, .2, hz - 8], [22.6, .2, 14.6], '#E9F1F0', .05); box('er__path', [hx, .14, hz + 9.6], [5.6, .08, 20], '#7E8A90', .02);
  wall('er', hx - 11, hz - 15, hx + 11, hz - 15); wall('er', hx - 11, hz - 15, hx - 11, hz - 1); wall('er', hx + 11, hz - 15, hx + 11, hz - 1); wall('er', hx - 11, hz - 1, hx - 2.4, hz - 1, 1.0); wall('er', hx + 2.4, hz - 1, hx + 11, hz - 1, 1.0); door('er', hx, hz - 1, 4.8, '#D9574A');
  seats('er', hx + 3.8, hz - 5, 5); for (const [x, z] of [[-11, 4], [11, 4], [-11, 18], [11, 18], [-6, 19]]) tree('er', hx + x, hz + z);
  for (const [x, z] of [[-8, -12], [-4.5, -12]]) box(`er__mon${x}`, [hx + x + 1.3, 1.6, hz + z - 1.6], [.9, .7, .15], 'dark', .03);
  const FIVE = ['granny', 'guest', 'fever', 'five'];
  // ---- a: a queue, and the last one passes everybody
  FIVE.forEach((r, i) => { actor(person(r), [[.1 + i * .1, hx, g, hz + 1.6 + i * 2.5 + 2], [.8 + i * .1, hx, g, hz + 1.6 + i * 2.5, 180]], .1, at.a2 - .1, { pop: true }); actor(person(r), [[at.a2 - .1, hx, g, hz + 1.6 + i * 2.5, 180], [at.a2 + 1.3, hx - 7.2 + i * 3.4 + (i > 1 ? 2.4 : 0), g, hz + 6.4, 0]], at.a2 - .1, C.b); });
  actor(bed('sick', { push: 1 }), [[.6, hx, g, hz + 19], [1.6, hx, g, hz + 13.4, 180], [at.a1 + .5, hx, g, hz + 13.4, 180], [at.a1 + 1.1, hx + 3.4, g, hz + 11], [at.a1 + 2.1, hx + 3.4, g, hz + 3], [at.a1 + 2.8, hx + .4, F, hz - 2]], .6, at.a2 - .1);
  actor(bed('sick', { push: 1 }), [[at.a2 - .1, hx + .1, g, hz + 11], [at.a2 + 1.2, hx + .1, g, hz + 6.4, 0]], at.a2 - .1, C.b);
  actor(person('nurse'), [[at.a3 - .2, hx - 2, F, hz - 3], [at.a3 + .8, hx - 5.4, g, hz + 1.8], [at.a3 + 1.0, hx - 5.4, g, hz + 3.2, 20], [at.a3 + 2.8, hx + 6.6, g, hz + 3.2, 0]], at.a3 - .2, C.b);
  [0, 1, 2, 3, 4].forEach(i => show(ringOf(hx - 7.2 + [0, 3.4, 7.3, 9.2, 12.6][i], .22, hz + 6.4, 1.25, '#C4490E', .1), at.a3 + 1.1 + i * .33, C.b, 'pop'));
  for (const [r, x, z, f] of [['doctor', -6.6, -9.4, 90], ['nurse', -4, -12, 0], ['nurse', 6, -10, -60]]) actor(person(r), [[-1, hx + x, F, hz + z, f]], -1, C.b);
  // ---- b, c: five steps, the tallest cannot wait
  board('steps', STEPS, 25, 34, '#CFE6A8'); const RAMP = ['#B8370A', '#D9673A', '#EBA077', '#F3CDB4', '#F8E6DA'], T0 = [at.b0, at.b2, at.b4, at.c0, at.c1], rest = -9;
  SH.forEach((h, i) => { show(cube([SX(i), .12 + h / 2, sz - 1], [4.3, h, 5], RAMP[i]), C.b + .1 + i * .08, C.d, 'rise'); });
  const y = i => .12 + SH[i], who = [bed('sick'), person('guest', 2.3), bed('fever'), person('granny', 2.3), person('five', 2.3)]; who.forEach((o, i) => actor(o, [[C.b, SX(i), y(i), sz - .6, i === 2 ? 160 : 0]], T0[i] - .1, C.d, { pop: true }));
  actor(person('doctor', 2.1), [[at.b1 - .2, SX(0) - 1.4, y(0), sz + 1, 100]], at.b1 - .1, C.d, { pop: true }); actor(person('nurse', 2.1), [[at.b1, SX(0) + 1.4, y(0), sz + 1, -100]], at.b1 + .2, C.d, { pop: true });
  actor(person('doctor', 2.1), [[at.b3, SX(1) + 1.3, y(1), sz + .8, -70]], at.b3 + .7, C.d, { pop: true }); actor(person('doctor', 2.1), [[at.b5, SX(2) + 1.5, y(2), sz + 1, -90]], at.b5 + 1.2, C.d, { pop: true });
  show(cube([SX(4) + 1.2, y(4) + .4, sz + .8], [.7, .8, .5], '#FFFFFF'), at.c1 + .8, C.d); show(cube([SX(4) + 1.2, y(4) + .4, sz + 1.07], [.4, .2, .04], '#C4490E'), at.c1 + .8, C.d);
  const cl = P.group((o, add, b) => { b([0, 1.2, 0], [5, 2.4, 3.4], '#FFFFFF'); b([0, 2.55, 0], [5.3, .3, 3.7], 'teal'); b([0, .85, 1.72], [1.1, 1.7, .08], 'teal2'); b([-1.6, 1.4, 1.72], [1.2, .8, .06], 'winband'); b([1.6, 1.4, 1.72], [1.2, .8, .06], 'winband'); }); P.at(cl, sx + 6.8, .12, sz + 10.4); show(cl, at.c2 + 1.4, C.d);
  trail([[SX(3), sz + 2.4], [SX(3), sz + 7], [sx + 5.6, sz + 8]], at.c2 + 1.9, at.c2 + 2.7, '#1C8C93', { until: C.d, y: .16 }); trail([[SX(4), sz + 2.4], [SX(4), sz + 7], [sx + 8, sz + 8]], at.c2 + 2.0, at.c2 + 2.8, '#1C8C93', { until: C.d, y: .16 });
  // ---- d: grandma first, then somebody who cannot wait
  const seat = [hx + 3.8, F, hz - 4.6];
  actor(person('granny'), [[C.d, hx - .6, g, hz + 11], [at.d0 + 1.5, hx - .6, g, hz + 1.8, 180], [at.d2 + .3, hx - .6, g, hz + 1.8, 180], [at.d2 + .9, hx + 1.4, g, hz + 1.6, 200], [at.d2 + 2.2, hx + 1.6, F, hz - 2.4], [at.d2 + 3.2, seat[0], F, hz - 3.4, 0]], C.d, at.f0 - .3);
  actor(bed('sick', { push: 1 }), [[at.d1 + .2, hx + .2, g, hz + 19], [at.d1 + 2.2, hx + .2, g, hz + 6], [at.d2 + .6, hx - .8, g, hz + 3.6], [at.d2 + 1.6, hx - .8, F, hz - 3], [at.d2 + 2.8, hx - 4.5, F, hz - 9.6, 180]], at.d1 + .2, never);
  for (const [r, x, z, f] of [['doctor', -6.6, -9.4, 90], ['nurse', -2.6, -9.8, -90], ['doctor', -4.4, -13, 0]]) actor(person(r), [[C.d, hx + x, F, hz + z, f]], C.d, never);
  actor(person('nurse'), [[C.d, hx - 5.4, F, hz - 4.6, 20], [at.d4 + 1.6, hx - 5.4, F, hz - 4.6, 20], [at.d4 + 3.0, hx + 1.6, F, hz - 3.4, 90], [at.e0 - .2, hx + 1.6, F, hz - 3.4, 90], [at.e0 + .8, hx - 5.4, F, hz - 4.6, 20]], C.d, never);
  show(ringOf(seat[0], F + .1, hz - 3.4, 1.3, '#C4490E', .1), at.d4 + 1.0, C.e, 'pop');
  // ---- e: the room that follows
  show(ringOf(hx - 5.4, F + .12, hz - 3.6, 2.6, '#C4490E'), at.e0 + 1.4, at.e2, 'pop'); const tri = [cube([hx - 5.4, .9, hz - 3], [3.2, 1.2, 1.1], '#FFFFFF'), cube([hx - 5.4, 1.56, hz - 3], [3.5, .14, 1.35], '#C4490E')]; tri.forEach(o => show(o, at.e0 + .9, never));
  show(cube([hx - 5, .33, hz - 10.4], [11.4, .06, 8.6], '#F6CFC2'), at.e1 + .8, never, 'x'); show(cube([hx + 6, .33, hz - 8.4], [9.4, .06, 12.8], '#CFE9E6'), at.e1 + 2.2, never, 'x'); show(cube([hx + 1.1, 1.3, hz - 10.4], [.3, 2, 8.8], '#FFFFFF'), at.e1 + 1.4, never, 'rise');
  [['guest', 1], ['five', 2.7], ['fever', 4]].forEach(([r, k]) => actor(person(r), [[at.e1, seat[0] + k * 1.25, F, hz - 3.6, 0]], at.e1 + 2.4, never, { pop: true }));
  actor(van(), [[at.e2 + .9, hx, .18, hz + 21], [at.e2 + 3.6, hx, .18, hz + 6.2]], at.e2 + .9, C.f, { back: true });
  // ---- f: another day, another door
  const pp = person('granny', 2.2); actor(pp, [[C.f, hx - 7, g, hz + 11], [at.f0 + 2.2, hx + 5.6, g, hz + 7, 20]], C.f, never); show(cube([hx + 6.7, 1.4, hz + 7.6], [.7, .95, .06], '#FFFFFF'), at.f0 + 1.3, never, 'pop'); show(cube([hx + 6.7, 1.6, hz + 7.65], [.5, .1, .04], '#1C8C93'), at.f0 + 1.3, never, 'pop');
  trail([[hx + 5.6, hz + 9], [hx + 5.6, hz + 13], [hx - 1, hz + 13], [hx - 1, hz + 9.4], [hx - 7, hz + 9.4], [hx - 7, hz + 16], [hx + 9.4, hz + 16], [hx + 9.4, hz + 4]], at.f1 + .4, at.f1 + 2.6, '#F2B632', { until: never, y: .2, r: .2 });
  return P.draw;
}
