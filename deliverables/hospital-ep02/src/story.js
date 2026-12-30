// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
export { TOTAL, at };
const G = .1, V = -60, never = 1e9;
export const MAP = [70, 0], RACE = [70, 90], WARD = [70, -90], MEET = [150, 0];        // boards of this episode: x, z of their centres
const cut = (a, b) => [a, .01, b, .01], drop = (a, b = never, d = .6) => [a, d, b, .45];
const inVillage = [cut(C.b, at.b1 - .1), cut(at.d2 + 1.0, at.d3 - .1)], dream = i => [at.a1 + .1 + i * .2, .5, at.a2 + .75 - i * .1, .4];
const mainOn = [cut(-1, C.b), cut(C.e, C.f), cut(C.g, never)];
const FIT = end.e2 + .7;
export const STAMP = end.f2 + .35;
export const SHOW = {
  village: inVillage, hut: inVillage, nb: inVillage, trip: [], town: [], site: mainOn, city: mainOn, home: [cut(-1, C.b), cut(C.g, never)],
  site__sign: [drop(at.g1 + .55)], site__signpost: [drop(at.g1 + .45)],
  plan: [], plan__clean: [], plan__dirty: [], or: [], air: [], gas: [], power: [], back: [], access: [], fire: [],
  f1: [dream(0), drop(at.e0 + .2, C.f)], f2: [dream(1), drop(at.e0 + .8, at.e1 - .1), drop(at.e2, C.f)],
  f3: [dream(2), drop(at.e0 + 1.4, at.e1 - .2), drop(at.e2 + .25, C.f)], f4: [dream(3), drop(at.e2 + .5, C.f)],
  f5: [dream(4), drop(at.e2 + .75, FIT + .15)], f6: [dream(5), drop(at.e2 + 1.0, FIT)], roof: [dream(6), drop(at.e2 + 1.25, FIT - .1)],
  roof__podium: [dream(2), drop(at.e2 + .3, C.f)],
  map: [cut(at.b1 - .1, at.c1 - .1)], race: [cut(at.c1 - .1, at.d1 - .1)], ward: [cut(at.d1 - .1, at.d2 + 1.0), cut(at.d3 - .1, C.e)],
  clinic: [drop(at.d2 + 2.6, at.d3 - .1)], meet: [cut(C.f, C.g)], coin: [drop(at.e2 + .9, C.f, .3)],
};
export const GHOST = [at.a1, at.a2 + 1.3];                                              // the wished-for building is see-through
export const CAM = [
  [0, .4, 1.6, 20, 20, 15, 30], [end.a0, .4, 1.6, 18, 14, 17, 34], [at.a1 + 1.2, 0, 4, 6, 12, 22, 72], [at.a2 + 1.4, 0, 3, 6, 8, 24, 70], [at.a3 + .6, 0, 1.5, 12, 6, 26, 54], [C.b, 0, 1.5, 12, 2, 26, 51],
  [C.b, V + .1, 1.6, 4, 12, 15, 19, 1], [at.b1 - .1, V + .1, 1.6, 5, 8, 17, 17],
  [at.b1 - .1, MAP[0] - 5, .8, 7, 8, 34, 17, 1], [end.b1, MAP[0] - 5, .8, 7, 4, 38, 20], [at.b2 + 1.3, MAP[0], 0, 1, 2, 52, 74], [end.b2 + .6, MAP[0], 0, 1, -3, 52, 73],
  [at.b3 + 1.4, MAP[0] - 5, 0, 5.5, -2, 44, 34], [at.c0, MAP[0] - 5, 0, 5.5, 2, 44, 33], [at.c0 + 1.8, MAP[0], 0, 0, 4, 50, 66], [at.c1 - .1, MAP[0], 0, 0, 5, 50, 66],
  [at.c1 - .1, RACE[0] + 1.5, .5, RACE[1] + 1, 5, 46, 66, 1], [at.d0, RACE[0] + 1.5, .5, RACE[1] - 1, -3, 44, 64], [at.d1 - .1, RACE[0] + 1, 1.5, RACE[1] - 11, -4, 30, 38],
  [at.d1 - .1, WARD[0], 1, WARD[1] - 1, 14, 44, 56, 1], [at.d2 + 1.0, WARD[0], 1, WARD[1] - 1, 8, 42, 53],
  [at.d2 + 1.0, V + 1, 1.2, 5.5, -10, 24, 42, 1], [at.d3 - .1, V + 1, 1.2, 5.5, 0, 24, 39],
  [at.d3 - .1, WARD[0], .8, WARD[1] + 2, 10, 42, 62, 1], [end.d3, WARD[0], .8, WARD[1] + 4, 4, 40, 58], [at.d4 + .9, WARD[0] + 2.6, .8, WARD[1] + 12.6, 0, 30, 22], [C.e, WARD[0] + 2.6, .8, WARD[1] + 12.6, -4, 30, 21],
  [C.e, 0, 3, 2, 18, 24, 62, 1], [end.e0, 0, 3, 2, 14, 24, 64], [at.e1 + .5, -1, 1.6, 5, 10, 20, 46], [end.e1, -1, 1.6, 5, 8, 20, 45], [at.e2 + 1, .5, 4.2, 2, 10, 20, 62], [C.f, .5, 4.2, 2, 2, 20, 59],
  [C.f, MEET[0], 1, MEET[1], 0, 36, 66, 1], [end.f0, MEET[0], 1, MEET[1], 0, 35, 63], [at.f1 + .7, MEET[0] - 5, 1, MEET[1] - 3, 10, 30, 25], [end.f1, MEET[0] - 5, 1, MEET[1] - 3, 6, 30, 24],
  [at.f2 + .7, MEET[0] + 5, 1, MEET[1] - 3, -8, 30, 25], [at.f2 + 2.2, MEET[0] + 5, 1, MEET[1] - 3, -6, 30, 24.5], [at.f2 + 3.3, MEET[0], 1, MEET[1] + 4.5, 0, 36, 24], [C.g, MEET[0], 1, MEET[1] + 4.5, 0, 36, 22],
  [C.g, 0, 1.5, 12, 14, 24, 58, 1], [end.g0, 0, 1.5, 12, 8, 24, 54], [at.g1 + 1.0, -2.8, 1.4, 10, 40, 16, 24], [at.g2, -2.8, 1.4, 10, 37, 16, 23], [at.g3 + .8, 0, 2, 11, -2, 24, 62], [TOTAL, 0, 2, 11, -8, 24, 64],
];
export const SUN = [[-1, 0, 10], [C.b, V, 0], [at.b1 - .1, ...MAP], [at.c1 - .1, ...RACE], [at.d1 - .1, ...WARD], [at.d2 + 1.0, V, 0], [at.d3 - .1, ...WARD], [C.e, 0, 6], [C.f, ...MEET], [C.g, 0, 10]];
const w = (kind, t0, t1, t2, path, more) => ({ kind, t0, t1, t2, path, ...more });
const still = (kind, t0, t2, x, y, z, face = 0, more) => w(kind, t0, t0 + .01, t2, [[x, y, z], [x, y, z]], { face, ...more });
const lineOf = (n, f) => [...Array(n)].map((_, i) => f(i));
const pair = (t0, t1, t2, path, more) => [w('granny', t0, t1, t2, path, more), w('kid', t0, t1, t2, path.map(([x, y, z]) => [x + .62 * (more?.scale || 1), y, z + .1]), more)];
const [mx, mz] = MEET, [wx, wz] = WARD;
export const BEDS = lineOf(12, i => [wx - 5.4 + (i % 3) * 5.4, wz - 8.4 + Math.floor(i / 3) * 4.3]);
export const fillAt = i => i < 7 ? at.d1 + .6 + i * .32 : at.d3 + .15 + (i - 7) * .28;    // when bed i is taken
const RING = [[-2.1, -.4, 90], [-1.2, -2, 25], [1.2, -2, -25], [2.1, -.4, -90]];
export const PEOPLE = [
  ...pair(-1, end.a0 + 1, C.b, [[1.9, G, 25.6], [2.8, G, 23.6], [2.8, G, 21.9]]),
  ...pair(C.b, end.b0 + .5, at.b1 - .1, [[V - .6, G, 4.4], [V - .1, G, 6.8]]),
  still('granny', at.b1 - .1, at.c1 - .1, MAP[0] - 5, .3, 7, 10, { scale: 1.7 }),
  // the ward: patients, two nurses, then a queue with grandma last
  ...BEDS.flatMap(([x, z], i) => [still(i % 3 ? 'patientLying' : 'patientLying', fillAt(i), i < 7 ? at.d2 + 1.0 : C.e, x, .85, z, 180, { scale: 1.5 }), ...(i < 7 ? [still('patientLying', at.d3 - .1, C.e, x, .85, z, 180, { scale: 1.5 })] : [])]),
  ...[[-2.7, -6.4], [2.7, 2.2]].flatMap(([x, z]) => [[at.d1 - .1, at.d2 + 1], [at.d3 - .1, C.e]].map(([a, b]) => w('staff', a, b, b, [[wx + x, .3, wz + z], [wx + x, .3, wz + z - 3.5]], { scale: 1.5 }))),
  ...lineOf(6, i => w(i % 2 ? 'town' : 'town2', at.d3 + .4 + i * .2, at.d3 + 1.9 + i * .2, C.e, [[wx - 9 + i * 1.6, G, wz + 15], [wx - 7.4 + i * 1.45, G, wz + 11.3]], { scale: 1.5, turn: 180 })),
  ...pair(at.d3 + 1.4, end.d3 + .5, C.e, [[wx + 5, G, wz + 15.4], [wx + 1.4, G, wz + 13.8]], { scale: 1.5 }),
  // too small: people spill onto the lawn; too big: nobody there
  ...lineOf(22, i => w(['town', 'town2', 'patient'][i % 3], at.e1 - .1 + i * .06, at.e1 + 1.3 + i * .06, at.e2 + .3, [[-10 + (i % 8) * 2.6, G, 12.4], [-6.4 + (i % 8) * 1.1, G, 6.6 + Math.floor(i / 8) * 1.15]])),
  // the two tables
  ...lineOf(5, i => { const a = (-160 + i * 35) * Math.PI / 180; return still('officer', C.f, C.g, mx - 5.6 + 3 * Math.cos(a), .3, mz - 3 + 2.7 * Math.sin(a), 90 - (a * 180 / Math.PI + 180) , { scale: 1.6 }); }),
  ...lineOf(3, i => { const a = (-140 + i * 50) * Math.PI / 180; return still('owner', C.f, C.g, mx + 5.6 + 3 * Math.cos(a), .3, mz - 3 + 2.7 * Math.sin(a), 90 - (a * 180 / Math.PI + 180), { scale: 1.6 }); }),
  ...pair(C.g, end.g0 + 1, TOTAL + 1, [[2.8, G, 23], [2.8, G, 14.5], [-1.2, G, 10.4], [-1.9, G, 10.4]]),
];
export const ANCHORS = {
  pin: [MAP[0] - 5, 2.4, 7], near: [RACE[0] - 5.5, .4, RACE[1] + 1], far: [RACE[0] + 7.6, .4, RACE[1] - 1], won: [RACE[0] + 3.4, 2.4, RACE[1] - 11], old: [MAP[0] - 6, 2.6, 2],
  van: [V + 3, 2.2, 9.4], clinic: [V + 6.4, 3.1, 4.6], gap: [wx + 3.9, 1.5, wz + 13.4], empty: [6, 11.5, 2], coin: [4.6, 2.7, 7.6], fit: [2, 9.6, 2],
  state: [mx - 5.6, 3.9, mz - 5.4], priv: [mx + 5.6, 3.9, mz - 5.4], stamp: [mx, 1.0, mz + 7.4], sign: [-4, 2.15, 9.25], crowd: [-1, 1.8, 7.4],
};

// ---- this episode's own props
export function extra({ T, scene, box, cyl, reg, paint, clamp, ease, lerp, bodyG, headG, truck }) {
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const board = (g, [x, z], w, d, top = 'grass') => { box(g + '__soil', [x, -.9, z], [w, 1.8, d], 'soil', .25); box(g + '__soilband', [x, -1.55, z], [w + .05, .5, d + .05], 'soil2', .2); box(g + '__top', [x, .06, z], [w - .4, .12, d - .4], top, .04); };
  const ribbon = (name, pts, width, y, color) => {
    const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, y, z)), false, 'catmullrom', .4), n = 90, v = [], ix = [];
    for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), q = c.getTangentAt(i / n); for (const s of [1, -1]) v.push(p.x + q.z * s * width / 2, y, p.z - q.x * s * width / 2); if (i < n) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
    const m = paint(color).clone(); m.side = T.DoubleSide; reg(name, g, m); return c;
  };
  const hut = (g, k, x, z, s = 1) => { box(`${g}__h${k}`, [x, .12 + .45 * s, z], [1.3 * s, .9 * s, 1.1 * s], 'house'); const r = new T.ConeGeometry(1.05 * s, .75 * s, 4); r.rotateY(Math.PI / 4); r.translate(x, .12 + 1.27 * s, z); reg(`${g}__r${k}`, r, paint('thatch')); };
  const tree = (g, k, x, z, s = 1) => { cyl(`${g}__t${k}`, [x, .1 + .45 * s, z], .12 * s, .9 * s, 'trunk'); reg(`${g}__l${k}`, new T.SphereGeometry(.75 * s, 20, 14).translate(x, .1 + 1.35 * s, z), paint(k % 2 ? 'leaf' : 'leaf2')); };

  // ---- district map: hamlets, a river, and one pawn per person
  const [ax, az] = MAP; board('map', MAP, 26, 36, '#CFE6A8');
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) box(`map__q${i}_${j}`, [ax - 10.6 + i * 4.25, .125, az - 15.4 + j * 4.4], [4.15, .03, 4.3], '#BFDD92', .01);
  ribbon('map__river', [[ax + 12.6, az - 12], [ax + 6, az - 8], [ax + 7, az], [ax + 1, az + 5], [ax + 3, az + 12], [ax - 1, az + 17.6]], 1.5, .16, 'water');
  ribbon('map__road1', [[ax - 12.6, az - 6], [ax - 4, az - 4], [ax + 3, az - 11], [ax + 8, az - 17.6]], .7, .17, 'dirt'); ribbon('map__road2', [[ax - 5, az - 4.4], [ax - 4, az + 3], [ax - 7, az + 10], [ax - 6, az + 17.6]], .7, .175, 'dirt');
  const HAM = [[-7, 3, 15, .85], [-3.2, 8.2, 11, .8], [-8.5, -10, 9, .3], [0, -9, 9, .25], [9.5, -12, 7, .2], [10, 4, 9, .3], [8, 12, 9, .2], [-9, 13, 8, .7], [2.5, 0, 6, .3]];
  HAM.forEach(([x, z], i) => { for (let k = 0; k < 3; k++) hut('map', i * 3 + k, ax + x + [-1.3, .3, 1.5][k], az + z + [-1.6, -2.1, -1.4][k], .8); });
  const pawns = []; const pm = { old: paint('#E0A21B'), adult: paint('#5C86D6'), child: paint('#5BB58A') };
  HAM.forEach(([x, z, n, old], i) => { for (let k = 0; k < n; k++) {
    const kind = rnd() < old ? 'old' : rnd() < .7 ? 'adult' : 'child', a = k * 2.4, r = .55 * Math.sqrt(k + .6), o = new T.Group();
    const px = ax + x + r * Math.cos(a) * 1.15, pz = az + z + .8 + r * Math.sin(a); if (Math.hypot(px - ax + 5, pz - az - 7) < 1.1) continue;
    const b = new T.Mesh(bodyG, pm[kind]), h = new T.Mesh(headG, pm[kind]); b.position.y = .34; h.position.y = .8; for (const m of [b, h]) { m.castShadow = true; o.add(m); }
    o.position.set(px, .14, pz); scene.add(o); pawns.push({ o, kind, t: at.b2 + .9 + rnd() * 2.0 + Math.hypot(x + 5, z - 7) * .035 }); } });

  // ---- two ways to the hospital
  const [rx, rz] = RACE; board('race', RACE, 25, 36); hut('race', 0, rx - 1.5, rz + 15.4, 1.5);
  const nearC = ribbon('race__near', [[rx - 1.6, rz + 13], [rx - 3, rz + 8], [rx - 2.2, rz + 1], [rx - 3, rz - 6], [rx - 1.4, rz - 10.6]], 2.0, .15, 'dirt');
  const farC = ribbon('race__far', [[rx - 1.2, rz + 13], [rx + 5, rz + 13.2], [rx + 9.6, rz + 9], [rx + 9.8, rz], [rx + 9.4, rz - 8], [rx + 5, rz - 10.8], [rx + 1.2, rz - 10.8]], 2.2, .16, 'road');
  for (let i = 1; i < 26; i++) { const p = farC.getPointAt(i / 26), q = farC.getTangentAt(i / 26), g = new T.BoxGeometry(.13, .02, .7); g.rotateY(Math.atan2(q.x, q.z)); g.translate(p.x, .18, p.z); reg('race__dash' + i, g, paint('line')); }
  for (let i = 0; i < 11; i++) { const p = nearC.getPointAt(.12 + i * .075); const g = new T.CylinderGeometry(1, 1, .03, 24); g.scale(.45 + rnd() * .25, 1, .32 + rnd() * .2); g.translate(p.x + (rnd() - .5) * 1.0, .165, p.z); reg('race__hole' + i, g, paint(i % 3 ? '#7A5636' : 'water')); }
  box('race__hosp', [rx, 2.1, rz - 14.6], [7, 4, 3], 'white', .08); for (let j = 0; j < 3; j++) box('race__band' + j, [rx, 1.1 + j * 1.15, rz - 13.08], [6, .5, .05], 'winband', .01); box('race__crown', [rx, 4.05, rz - 13.05], [7.05, .4, .08], 'teal', .01); box('race__canopy', [rx, 1.0, rz - 12.6], [2.6, .12, 1.1], 'teal', .04);
  [[-9, 12], [-10, 5], [-8.4, -3], [-10, -10], [3.5, 9], [4.6, 3.6], [3.4, -3], [5.6, -6], [-6.4, -13], [8.6, -14.4], [6, 16], [-7, 16]].forEach(([x, z], k) => tree('race', k, rx + x, rz + z, 1.1));
  const RT0 = at.c1 + .5, FAR = at.c2 + 1.9, NEAR = at.d0 + 2.4, cars = [[truck('#3E7CB1'), farC, FAR], [truck('#C95D4B'), nearC, NEAR]];

  // ---- the old hospital's ward, roof off
  const [hx, hz] = WARD; board('ward', [hx, hz + 2], 23, 32); box('ward__floor', [hx, .2, hz - 1.6], [18.4, .2, 19], '#E9F1F0', .04);
  box('ward__back', [hx, 1.3, hz - 11], [18.4, 2.4, .25], 'white'); box('ward__left', [hx - 9.1, 1.3, hz - 1.6], [.25, 2.4, 19], 'white'); box('ward__right', [hx + 9.1, .55, hz - 1.6], [.25, .9, 19], 'white'); box('ward__trim', [hx, 2.55, hz - 11], [18.6, .16, .4], 'teal', .04);
  BEDS.forEach(([x, z], i) => { box('ward__bed' + i, [x, .72, z], [1.7, .26, 3], '#FFFFFF', .08); box('ward__frame' + i, [x, .48, z], [1.5, .2, 2.7], 'steel'); box('ward__head' + i, [x, .95, z - 1.5], [1.7, .9, .14], 'teal', .05); box('ward__pillow' + i, [x, .92, z - 1.05], [1.1, .18, .6], '#DDE8EA', .08); });
  const gapO = new T.Group(); { const m = new T.MeshStandardMaterial({ color: '#FF8A3D', emissive: '#FF8A3D', emissiveIntensity: .35 }), W = 2.1, D = 3.1; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const a = new T.Mesh(new T.BoxGeometry(.26, .08, .1), m), b = new T.Mesh(new T.BoxGeometry(.1, .08, .36), m); a.position.set(-W / 2 + (i + .5) * W / 5, 0, s * D / 2); b.position.set(s * W / 2, 0, -D / 2 + (i + .5) * D / 5); gapO.add(a, b); } gapO.position.set(hx + 3.9, .2, hz + 13.4); scene.add(gapO); }

  // ---- the cheaper answers: a shuttle van and a clinic, in grandma's village
  const van = new T.Group(); { const add = (g, c, x, y, z, ry = 0, rx = 0) => { const m = new T.Mesh(g, paint(c)); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.castShadow = true; van.add(m); }; add(new T.BoxGeometry(3.1, 1.25, 1.2), '#FFFFFF', 0, .98, 0); add(new T.BoxGeometry(3.14, .22, 1.24), 'teal', 0, .75, 0); add(new T.BoxGeometry(2.4, .42, 1.23), 'winband', .1, 1.2, 0); for (const [x, z] of [[1, .55], [1, -.55], [-1, .55], [-1, -.55]]) add(new T.CylinderGeometry(.3, .3, .2, 24), 'tyre', x, .32, z, 0, Math.PI / 2); scene.add(van); }
  const cx = V + 6.4, cz = 4.6; box('clinic__floor', [cx, .2, cz], [4.2, .2, 3], '#E9F1F0'); box('clinic__walls', [cx, 1.15, cz - .2], [3.8, 1.8, 2.4], 'white', .06); box('clinic__roof', [cx, 2.15, cz - .1], [4.3, .22, 3.1], 'teal', .06); box('clinic__door', [cx - .7, .95, cz + 1.02], [.8, 1.4, .06], 'winband', .01); box('clinic__pane', [cx + .8, 1.2, cz + 1.02], [1.3, .8, .06], 'win', .01);

  // ---- running costs: a pile of coins that keeps shrinking
  const coins = [...Array(18)].map((_, i) => { const m = cyl('coin__c' + i, [4.6 + (i % 2) * .1, .24 + i * .13, 7.6], .75, .12, i % 2 ? '#F2B632' : '#E09E1C'); return m; });

  // ---- who decides
  const [ex, ez] = MEET; board('meet', MEET, 27, 25, '#D9E6E4'); box('meet__rugA', [ex - 5.6, .15, ez - 3], [9.4, .06, 8.6], '#C6D3EA', .02); box('meet__rugB', [ex + 5.6, .15, ez - 3], [9.4, .06, 8.6], '#DCD0EC', .02);
  for (const [k, x] of [['A', -5.6], ['B', 5.6]]) { cyl('meet__leg' + k, [ex + x, .55, ez - 3], .4, .9, 'steel'); cyl('meet__table' + k, [ex + x, 1.05, ez - 3], 1.9, .16, 'wood'); box('meet__mb' + k, [ex + x, 1.35, ez - 3], [1.3, .42, .9], 'white', .03); box('meet__mt' + k, [ex + x + .2, 1.95, ez - 3.1], [.75, .85, .6], 'white', .03); box('meet__ml' + k, [ex + x, 1.58, ez - 3], [1.34, .06, .94], 'teal', .01); }
  box('meet__desk', [ex, .5, ez + 7], [5.2, .8, 3.8], 'wood', .08);
  const paper = new T.Group(); { const q = new T.Mesh(new T.BoxGeometry(2.2, .05, 2.9), paint('#FFFFFF')); q.castShadow = q.receiveShadow = true; paper.add(q); for (const [x, z, w, d] of [[0, -1, 1.7, .08], [-.4, -.2, .9, .06], [-.4, .25, .9, .06], [.55, 0, .06, 1.1], [-.85, 0, .06, 1.1], [-.15, -.55, 1.45, .06], [-.15, .55, 1.45, .06]]) { const l = new T.Mesh(new T.BoxGeometry(w, .02, d), paint('blueline')); l.position.set(x, .035, z); paper.add(l); } scene.add(paper); }
  const ink = new T.Mesh(new T.RingGeometry(.42, .56, 40), new T.MeshStandardMaterial({ color: '#2E9E5B', roughness: .6 })); ink.rotation.x = -Math.PI / 2; scene.add(ink);
  const tick = new T.Group(); for (const [x, z, l, r] of [[-.135, .085, .27, Math.PI / 4], [.1, -.015, .5, 2.46]]) { const m = new T.Mesh(new T.BoxGeometry(.09, .02, l), ink.material); m.position.set(x, 0, z); m.rotation.y = r; tick.add(m); } scene.add(tick);
  const stamp = new T.Group(); { const a = new T.Mesh(new T.CylinderGeometry(.62, .62, .3, 40), paint('wood2')), b = new T.Mesh(new T.CylinderGeometry(.16, .24, .8, 24), paint('wood')), c = new T.Mesh(new T.SphereGeometry(.32, 24, 16), paint('wood')); a.position.y = .15; b.position.y = .7; c.position.y = 1.2; for (const m of [a, b, c]) { m.castShadow = true; stamp.add(m); } scene.add(stamp); }
  const HIT = STAMP;

  const pop = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.6 * Math.pow(x - 1, 3) + 1.6 * Math.pow(x - 1, 2);
  return t => {
    let key = '';
    const onMap = t >= at.b1 - .1 && t < at.c1 - .1, f = ease(clamp((t - at.b3 - .4) / .8)) * (1 - ease(clamp((t - at.c0 - .3) / .8)));
    for (const p of pawns) { const s = pop(clamp((t - p.t) / .3)) * (p.kind === 'child' ? .8 : 1.05) * lerp(1, p.kind === 'old' ? 1.45 : .6, f); p.o.visible = onMap && s > .01; if (p.o.visible) { p.o.scale.setScalar(s); key += s.toFixed(2); } }
    const onRace = t >= at.c1 - .1 && t < at.d1 - .1;
    cars.forEach(([o, c, T1], i) => { o.visible = onRace; if (!onRace) return; const u = clamp((t - RT0) / (T1 - RT0)), k = i ? clamp(u + .018 * Math.sin(u * 40)) * .97 : u < .06 ? u * u / .12 : u - .03 * (1 - u), s = clamp(k * (i ? 1 : 1 / .97 * .97), 0, .985), p = c.getPointAt(s), q = c.getTangentAt(s), mv = u > 0 && u < 1;
      o.position.set(p.x, .16 + (mv ? Math.abs(Math.sin(t * (i ? 11 : 17))) * (i ? .22 : .03) : 0), p.z); o.rotation.set(0, Math.atan2(-q.z, q.x), i && mv ? Math.sin(t * 11) * .07 : 0); o.scale.setScalar(1.05); key += o.position.x.toFixed(3) + o.position.y.toFixed(3) + o.position.z.toFixed(3); });
    gapO.visible = t >= at.d4 - .1 && t < C.e; if (gapO.visible) { const s = pop(clamp((t - at.d4 + .1) / .4)); gapO.scale.setScalar(Math.max(.01, s * (1 + .03 * Math.sin(t * 5)))); }
    van.visible = t >= at.d2 + 1.0 && t < at.d3 - .1; if (van.visible) { const u = ease(clamp((t - at.d2 - 1.0) / 1.7)); van.position.set(lerp(V - 11, V + 1.2, u), .14, 9.5); key += u; }
    coins.forEach((m, i) => { if (m.visible && t > at.e2 + 1.7 + (17 - i) * .22) { m.visible = false; } key += m.visible ? 1 : 0; });
    const onMeet = t >= C.f && t < C.g; for (const o of [paper, ink, tick, stamp]) o.visible = onMeet;
    if (onMeet) { const u = ease(clamp((t - at.f2 - 2.3) / 1.1)); paper.position.set(lerp(ex + 5.6, ex, u), lerp(1.3, .95, u) + Math.sin(u * Math.PI) * 1.6, lerp(ez - 1.6, ez + 6.9, u)); paper.scale.setScalar(lerp(.45, 1, u));
      const d = clamp((t - HIT + .28) / .28), b = clamp((t - HIT - .18) / .4); stamp.position.set(ex + .35 + b * 2.1, 1.0 + (1 - d * d) * 2.4 + Math.sin(b * Math.PI) * 1.1 - b * .1, ez + 7.5); stamp.visible = t > at.f2 + 3.45;
      ink.visible = tick.visible = t >= HIT; ink.position.set(ex + .35, 1.0, ez + 7.5); tick.position.set(ex + .35, 1.0, ez + 7.5); key += paper.position.x.toFixed(3) + stamp.position.y.toFixed(3) + stamp.position.x.toFixed(3); }
    return key;
  };
}

