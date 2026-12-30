// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
export { TOTAL, at };
const G = .1, F1 = .28, F4 = 4.03, V = -60, Z = 60, never = 1e9;
// SHOW[group or part] = list of [start, build seconds, end, leave seconds]; a part name wins over its group; anything not listed is always there.
const inVillage = [[-1, .01, at.b1 - .05, .01], [at.b2 - .15, .01, C.c, .01]], onTrip = [[at.b1 - .1, .01, at.b2 - .15, .01]];
const cmp = [C.c, .01, at.c3 - .1, .45], built = (a, d = .7) => [[C.c, .01, at.c3, .5], [a, d, never]];
const rise = i => built(at.d2 + .5 + i * .42);
const main = [[C.c, .01, never]];
export const SHOW = {
  village: inVillage, hut: inVillage, nb: inVillage, trip: onTrip, town: onTrip,
  site: main, city: main, home: [cmp, [C.h, .01, never]],
  site__sign: [[at.c3 + .3, .5, at.d2 + .4, .4]], site__signpost: [[at.c3 + .3, .5, at.d2 + .4, .4]],
  plan: [[at.d0 + .1, .7, at.d2 + .6, .4]], plan__clean: [[at.d0 + .6, .9, at.d2 + .6, .4]], plan__dirty: [[at.d0 + 2.2, .9, at.d2 + .6, .4]],
  f1: rise(0), f2: rise(1), f3: rise(2), f4: rise(3), f5: rise(4), f6: rise(5), roof: rise(6),
  or: [[at.e0 - .1, .5, never]], air: [[at.e2 + .2, .8, never]], gas: [],
  power: [[at.e4 + .1, .6, never]], back: [[C.g, .5, never]], access: [],
  fire: [[at.f2 + .1, .6, C.g + .2, .3]],
};
const openRoof = [[C.c, .01, at.c3, .5], [at.d2 + .92, .7, at.e0 - .3, .3], [at.e4 + 1.2, .4, never]];     // floor 2 loses its lid while we look into the operating room
for (const p of ['roof__podium', 'f2__band', 'f2__light0', 'f2__light1', 'f2__light2']) SHOW[p] = openRoof;
// darkness: [start, fade in, end, fade out, depth]
export const NIGHT = [[C.b, .5, at.b1 + 1.2, 2.2, 1], [at.b2 - .15, .01, at.b3, 1.6, 1], [at.c2 + 1.0, .8, end.c2 - .7, .8, 1], [at.e3 + 1.2, .8, at.f0 - .5, .6, 1]];
export const BLACKOUT = [end.e3 - .55, at.e4 + .75], FIRE = [at.f1 + .35, C.g - .1];
export const WINDOWS = at.b2;                                                         // neighbours' lamps come on one by one from here
// [t, target x, y, z, azimuth deg (0 = from the front), elevation deg, distance, cut]
export const CAM = [
  [0, V + .1, 1.6, 3.4, 20, 13, 17], [end.a1, V + .1, 1.6, 3.2, 10, 14, 19], [at.a2, V + .1, 1.6, 3.2, 9, 14, 19.2], [end.a2 + .4, V, 1.5, 0, 16, 32, 62],
  [C.b, V + .8, 1.1, 7.4, -18, 13, 17, 1], [at.b1 - .1, V + 2.8, 1.1, 8, -12, 14, 19],
  [at.b1 - .1, V - 25.5, 1.4, Z + 1.5, 14, 22, 32, 1], [end.b1 + .4, V + 21.5, 2.8, Z + 1, 6, 22, 44], [at.b2 - .15, V + 22, 3.2, Z, 4, 22, 46],
  [at.b2 - .15, V, 1, 2.5, -14, 30, 52, 1], [end.b3 + .5, V, 1, 1, 6, 36, 62],
  [C.c, 0, 2.6, 13, 20, 20, 74, 1], [end.c0, 0, 2.6, 13, 14, 20, 70], [at.c1 + .5, -1.6, 1.3, 23.5, 12, 14, 25], [end.c1, -1.6, 1.3, 23.5, 8, 14, 24],
  [at.c2 + .9, 1, 4, 0, 14, 20, 48], [end.c2, 1, 4, 0, 6, 20, 46], [at.c3 + .8, 0, 1.2, 3, 12, 34, 62], [end.c3 + .4, 0, 1.2, 3, 14, 34, 60],
  [at.d0 + .6, 0, 0, 1, 4, 62, 60], [end.d1, 0, 0, 1, -4, 60, 57], [at.d2 + .8, 0, 3, 0, 16, 32, 68], [at.e0 - .6, 0, 3.5, 0, 24, 28, 64],
  [at.e0 + 1.0, -3.9, 1.9, .6, 8, 21, 16], [at.e3, -3.9, 1.9, .4, 18, 19, 15], [at.e4 - .1, -3.9, 1.9, .4, 20, 19, 14.6],
  [at.e4 + .9, 5.2, 2.2, 1, -14, 26, 50], [at.f0 - .8, 4.8, 2.4, 1, -18, 26, 50],
  [at.f0 + .7, 1.0, 4.5, .8, 6, 12, 13], [at.f1, .8, 4.5, .8, 3, 12, 13.5], [at.f1 + 1, .3, 4.5, .8, 2, 12, 18], [end.f2 - .4, 1.8, 4.5, .8, 0, 13, 21], [end.f3 + .6, 2.0, 4.5, .8, -4, 14, 22],
  [C.g + .8, 0, 3, 0, 18, 26, 64], [end.g1, 0, 2.6, 2, 14, 22, 52], [at.g2 + .6, -1.5, 1.6, 5, 10, 17, 32], [C.h, -1.5, 1.6, 5, 7, 17, 31],
  [C.h, .3, 1.5, 23, 22, 15, 28, 1], [end.h0, .8, 1.6, 22, 17, 17, 31], [end.h1 + .5, 0, 2.6, 13, 14, 22, 62], [at.h2 + 1, 0, 3, 11, 10, 24, 70], [TOTAL, 0, 3, 11, 2, 25, 72],
];
export const SUN = [[-1, V, 0], [at.b1 - .1, V, Z], [at.b2 - .15, V, 0], [C.c, 0, 10]];       // where the shadow map is centred
// people: path walked between t0 and t1, gone at t2
const w = (kind, t0, t1, t2, path, more) => ({ kind, t0, t1, t2, path, ...more });
const pair = (t0, t1, t2, path, dx = .62, dz = .1) => [w('granny', t0, t1, t2, path), w('kid', t0, t1, t2, path.map(([x, y, z]) => [x + dx, y, z + dz]))];
const lineOf = (n, f) => [...Array(n)].map((_, i) => f(i));
const home = [[-2.7, G, 26.4], [2.8, G, 26.2], [2.8, G, 14], [-4.6, G, 9.4], [-5, F1, 4.6]];
export const PEOPLE = [
  ...pair(-1, end.a2 + 3, C.b, [[V - .6, G, 4.2], [V - .1, G, 6.6]]),
  ...pair(C.b, at.b0 + 1.4, at.b0 + 1.9, [[V - .4, G, 6.4], [V + .4, G, 8.1]]),
  ...lineOf(3, i => w(i % 2 ? 'town' : 'town2', at.c1 - .4, at.c1 + 3, at.c3, [[-1 + i * 1.3, G, 27 - i * .5], [2.2 + i * .5, G, 25.6 + i * .8]])),
  w('granny', at.d0 + 1.2, end.d1 + .6, at.d2 + .5, [[-6, .3, 9.4], [-6, .3, 3], [-2, .3, 3], [-2, .3, -2.4]], { scale: 2.3 }),
  w('cart', at.d0 + 2.6, end.d1 + .6, at.d2 + .5, [[3, .3, 1], [3, .3, -2], [7.5, .3, -2], [7.5, .3, -8.6]], { scale: 2.3 }),
  w('grannyLying', at.e0 - .1, at.e0, at.f0 - .4, [[-4, 1.9, 1.2], [-4, 1.9, 1.2]]),
  ...[[-4.75, 1.2, 90], [-3.25, 1.0, -90], [-3.3, 1.75, -90]].map(([x, z, face]) => w('staff', at.e0 - .1, at.e0, at.f0 - .4, [[x, 1.55, z], [x, 1.55, z]], { face })),
  w('grannyBed', at.f0 - .4, at.f0, at.f2 + .5, [[.4, F4, 1.6], [.41, F4, 1.6]]),
  w('grannyBed', at.f2 + .5, end.f2 + .3, C.g, [[.4, F4, 1.6], [4.6, F4, 1.6]]),
  ...lineOf(9, i => w('staff', at.g1 - .2 + i * .2, end.g2 - .6 + i * .08, C.h, [[-7 + i * .9, G, 12.2], [-2.8 + (i % 5) * .62, G, 7.4], [-2.8 + (i % 5) * .62, G, 6.6 - Math.floor(i / 5) * .7]])),
  ...pair(C.h, end.h1 + 3.2, TOTAL + 1, home),
];
// trucks: x travelled along the road between t0 and t1
export const TRUCKS = [
  { t0: at.b0 + 2.0, t1: at.b1 + 1.2, show: [C.b, at.b1 - .1], from: [V + 1.4, .14, 9.2], to: [V + 14, .14, 9.2] },
  { t0: at.b1 - .1, t1: end.b1 + .4, show: [at.b1 - .1, at.b2 - .15], from: [V - 28, .14, Z + 2.9], to: [V + 21.5, .14, Z + 2.9] },
  ...lineOf(4, i => ({ t0: at.b2 + i * 1.05, t1: at.b2 + 4.4 + i * 1.05, linear: 1, show: [at.b2 - .15 + i * 1.05, at.b2 + 4.4 + i * 1.05], from: [V - 13.4, .14, 9.2], to: [V + 13.4, .14, 9.2], tint: ['#3E7CB1', '#C95D4B', '#E8E4DA', '#5B8C5A'][i] })),
];
export const ANCHORS = {
  granny: [V - .4, 2.0, 5], town: [V + 23.2, 9.0, Z - 2.9], homeRoof: [-2.2, 4.3, 22.9], tower: [2, 8.4, 0], sign: [-4, 2.15, 9.25],
  clean: [-6, .5, 5], dirty: [7.5, .5, -6], or: [-4, 2.2, 1.2], air: [-4, 2.8, 1.2], gen: [10, 1.9, 3.5], barrier: [2, 5.5, 1.5], entrance: [-5, 1.0, 5.6], homeEnd: [-2.2, 4.3, 22.9],
};
