// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Thread of this episode: one builder is not enough (a); each specialist adds one layer to the same room (b, c, d); permit and building (e); one shared drawing, one missing person (f).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
export { TOTAL, at };
const G = .1, never = 1e9;
export const ROOM = [70, 0], XRAY = [70, 90], TABLE = [150, 0];                          // boards of this episode: x, z of their centres
const cut = (a, b) => [a, .01, b, .01], drop = (a, b = never, d = .5) => [a, d, b, .45];
const cE2 = at.e2 - .1, cF1 = at.f1 - .1, cF2 = at.f2 - .1, land = [cut(-1, C.b), cut(cE2, C.f), cut(cF2, never)], up = i => [drop(at.e2 + .8 + i * .28, C.f, .4)];
export const SHOW = {
  village: [], hut: [], nb: [], trip: [], town: [], home: land, site: land, city: land, site__sign: [], site__signpost: [],
  plan: [cut(-1, C.b), cut(cE2, at.e2 + 1.2), cut(cF2, never)], gas: [], access: [], f1: up(0), f2: up(1), f3: up(2), f4: up(3), f5: up(4), f6: up(5), roof: up(6), back: up(7), power: up(7), or: [], air: [], fire: [],
  room: [cut(C.b, C.d), cut(cF1, cF2)], xr: [cut(C.d, C.e)], table: [cut(C.e, cE2), cut(C.f, cF1)],
};
const [rx, rz] = ROOM, [xx, xz] = XRAY, [tx, tz] = TABLE;
export const CAM = [
  [0, 0, 1.6, 5.5, 9, 24, 40], [end.a0, 0, 1.6, 5.5, 4, 24, 38], [at.a1 + .8, 0, 1.6, 5.5, 2, 25, 42], [at.a2 + .6, 0, 1.5, 5, -1, 26, 56], [C.b, 0, 1.5, 5, -5, 26, 54],
  [C.b, rx, 1.2, rz + 2, 8, 35, 75, 1], [end.b1, rx, 1.2, rz + 1, 4, 35, 74], [at.b3, rx, 1.2, rz + 1, 1, 36, 71], [C.c, rx, 1.2, rz + 1, -4, 37, 70], [at.c0 + 2.4, rx, 1.2, rz + .5, 0, 38, 74], [at.c2, rx, 1.6, rz, 3, 36, 77], [C.d, rx, 1.6, rz, -4, 35, 76],
  [C.d, xx, 2, xz + 6, 8, 25, 50, 1], [end.d1, xx, 2, xz + 5, 2, 25, 52], [at.d2 + 1, xx, 1.8, xz + 1.5, -1, 28, 68], [C.e, xx, 1.8, xz + 1.5, -4, 28, 67],
  [C.e, tx, 1, tz + 1, 7, 38, 62, 1], [cE2, tx, 1, tz + 1, 0, 37, 59],
  [cE2, 0, 2.2, 4, 14, 25, 62, 1], [end.e2 + .5, 0, 3.2, 4.5, 6, 23, 66], [at.e3 + 1, 0, 2.8, 5.5, 1, 23, 58], [C.f, 0, 2.8, 5.5, -3, 23, 57],
  [C.f, tx, 1, tz + 1, 6, 38, 68, 1], [cF1, tx, 1, tz + 1, 0, 38, 65],
  [cF1, rx, 1.4, rz, 5, 37, 77, 1], [cF2, rx, 1.4, rz, -4, 37, 76],
  [cF2, 0, 1.4, 5, 7, 27, 56, 1], [at.f4, 0, 1.4, 6, 1, 27, 52], [TOTAL, 0, 1.4, 6, -5, 27, 54],
];
export const SUN = [[-1, 0, 8], [C.b, ...ROOM], [C.d, ...XRAY], [C.e, ...TABLE], [cE2, 0, 8], [C.f, ...TABLE], [cF1, ...ROOM], [cF2, 0, 8]];
const w = (kind, t0, t1, t2, path, more) => ({ kind, t0, t1, t2, path, ...more });
const still = (kind, t0, t2, x, y, z, face = 0, more) => w(kind, t0, t0 + .01, t2, [[x, y, z], [x, y, z]], { face, ...more });
const F = .32, s2 = { scale: 2 };
export const PEOPLE = [
  ...[[-1, C.b], [cE2, C.f], [cF2, at.f4]].flatMap(([a, b]) => [still('granny', a, b, -7.6, G, 11.2, 140, { scale: 1.9 }), still('kid', a, b, -6.2, G, 11.4, 165, { scale: 1.9 })]),
  w('grannyBed', at.b4 + .1, at.b4 + 2.5, at.c0 + 1.6, [[rx + 10, F, rz + 6.2], [rx - 1, F, rz + 6.2], [rx - 1, F, rz - 3]], { scale: 2.2 }),
  still('grannyBed', at.c2, C.d, rx - 1, F, rz - 3, 180, { scale: 2.2 }),
  // the missing people: patients of every kind
  still('granny', at.f4 + .3, never, -5.0, .2, 9.0, 10, s2), still('kid', at.f4 + .5, never, -2.9, .2, 9.4, 0, s2), still('patient', at.f4 + 1.0, never, 2.9, .2, 9.4, 0, s2), still('town', at.f4 + 1.2, never, 5.0, .2, 9.0, -10, s2), w('grannyBed', at.f4 + .7, at.f4 + 1.5, never, [[0, .2, 6.6], [0, .2, 9.4]], { scale: 1.9 }),
];
export const ANCHORS = {
  solo: [0, 2.2, 6.2], all: [0, 2.6, 5.2], owner: [rx - 5.4, 2.4, rz + 3], cure: [rx + 1, 3.0, rz - 3], money: [rx + 6.6, 3.2, rz + 1.6], q: [rx - 1, 1.5, rz - 2], doc: [rx - 4.8, 2.6, rz - 3], nur: [rx + 2.8, 2.6, rz - 3.6], way: [rx - 1, 1.6, rz + 3.4], stand: [rx + 2.8, 2.6, rz - 4.6],
  arch: [rx + 7.6, 2.5, rz + 5.4], hall: [rx + 4, 1.0, rz + 6.2], noair: [rx - 4, 3.0, rz - 7], nofire: [rx + 3, 3.0, rz - 5], eng: [rx - 8.6, 2.6, rz + 5.6], col: [rx + 5, 4.6, rz - 9], pow: [rx - 10.2, 3.2, rz + 1], wat: [rx + 10, 3.8, rz - 7], air: [rx - 5, 5.6, rz - 5],
  mach: [xx, 6.0, xz + 8], plan: [xx - 6.4, 2.7, xz + 9], size: [xx, .9, xz + 11.4], heavy: [xx + 4.8, 3.2, xz + 8], sag: [xx - 6, 6.0, xz - 1], narrow: [xx + 6, 5.4, xz - 3], thick: [xx - 6, .9, xz + 3.6],
  sheet: [tx, 1, tz - 5], gov: [tx + 7.4, 2.7, tz + 1], stamp: [tx + 3.6, 1.6, tz + 2.4], con: [-4.4, 2.5, 8.6], sup: [.8, 2.5, 9.4], one: [tx, 1.0, tz], oroom: [rx + 3.5, 3.4, rz - 6], duct: [rx - 5, 5.6, rz - 5], wire: [rx - 5.4, 1.4, rz + 2.6], door: [rx + 3.5, 3.2, rz + 3], gap: [0, 1.0, 9.2],
};

// ---- this episode's own props
export function extra({ T, scene, box, cyl, paint, clamp, ease, lerp, bodyG, headG }) {
  const board = (g, [x, z], w, d, top = 'grass') => { box(g + '__soil', [x, -.9, z], [w, 1.8, d], 'soil', .25); box(g + '__soilband', [x, -1.55, z], [w + .05, .5, d + .05], 'soil2', .2); box(g + '__top', [x, .06, z], [w - .4, .12, d - .4], top, .04); };
  const since = (t, t0, d = .3) => clamp((t - t0) / d), all = [], keep = o => { o.visible = false; scene.add(o); all.push(o); return o; };
  const mesh = (g, c) => { const m = new T.Mesh(g, typeof c === 'string' ? paint(c) : c); m.castShadow = m.receiveShadow = true; return m; }, unit = new T.BoxGeometry(1, 1, 1);
  const B = (p, q, c) => { const m = keep(mesh(unit, c)); m.userData = { p, q }; return m; };                                     // box with centre p, size q
  const setB = (m, u, how = 'drop', dx = 0, stretch = 0) => { const { p, q } = m.userData; if (u <= .001) return ''; m.visible = true; const e = ease(u);
    if (how === 'rise') { m.scale.set(q[0], q[1] * e, q[2]); m.position.set(p[0] + dx, p[1] - q[1] / 2 * (1 - e), p[2]); }
    else if (how === 'x') { m.scale.set(q[0] * e + stretch, q[1], q[2]); m.position.set(p[0] + dx - q[0] / 2 * (1 - e) + stretch / 2, p[1], p[2]); }
    else if (how === 'z') { m.scale.set(q[0], q[1], q[2] * e); m.position.set(p[0] + dx, p[1], p[2] + q[2] / 2 * (1 - e)); }
    else { m.scale.set(...q); m.position.set(p[0] + dx, p[1] + (1 - u) * (1 - u) * 5, p[2]); }
    return u.toFixed(3) + dx.toFixed(3) + stretch.toFixed(3); };
  const YEL = '#F2B632', BLU = '#2B6FC4', AIRC = '#24949B', WAT = '#4FA3E0', LINE = '#2F78D0';

  // ---- the team: one colour each, helmets for the ones who work on site
  const ROLE = { builder: ['#C98A4B', '#FF8A3D'], owner: ['#7B5CC4'], doctor: ['#FFFFFF'], nurse: ['#24949B'], architect: ['#2B6FC4'], engineer: ['#F2B632', '#F2B632'], planner: ['#C45A95'], official: ['#2F4E86'], contractor: ['#C98A4B', '#FF8A3D'], super: ['#3FA35B', '#FFFFFF'] };
  const helmet = new T.SphereGeometry(.185, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), brim = new T.CylinderGeometry(.22, .22, .03, 24), rollG = new T.CylinderGeometry(.05, .05, .6, 12).rotateZ(1.2);
  const person = role => { const [c, hat] = ROLE[role], o = new T.Group(), add = (g, m, x, y, z) => { const q = mesh(g, m); q.position.set(x, y, z); o.add(q); return q; };
    add(bodyG, c, 0, .34, 0); add(headG, '#E8B48C', 0, .78, 0); if (hat) { add(helmet, hat, 0, .8, 0); add(brim, hat, 0, .81, .02); } else add(headG, role === 'owner' ? '#5A5F66' : '#3A2A22', 0, .81, -.035).scale.setScalar(1.03);
    if (role === 'architect' || role === 'super') add(rollG, '#FFFFFF', .1, .42, .2); if (role === 'official') add(new T.BoxGeometry(.26, .32, .04), '#E9D9A8', .08, .42, .2); if (role === 'doctor') add(new T.TorusGeometry(.11, .02, 8, 24).rotateX(1.2), '#3E4A52', 0, .58, .08); return keep(o); };
  const cast = [], put = (role, t0, t2, from, to = from, d = 1.1, face = 0, s = 2.1) => cast.push({ o: person(role), t0, t2, from, to, d, face, s });
  const crew = ['owner', 'doctor', 'nurse', 'architect', 'engineer', 'planner', 'official', 'contractor', 'super'];
  // a: one builder, then the whole team
  put('builder', -1, at.a2 + .1, [0, .2, 6.4]); crew.forEach((r, i) => { put(r, at.a2 + .3 + i * .17, C.b, [-6 + i * 1.5, .2, 5.6 + (i % 2) * 1.5], undefined, .01, 0, 1.9); put(r, cF2, never, [-6 + i * 1.5, .2, 3.6 + (i % 2) * 1.4], undefined, .01, 0, 1.9); });
  // b, c: on the same empty floor
  put('owner', C.b, at.c0 - .1, [rx - 9, .14, rz + 10], [rx - 5.4, F, rz + 3], 1.2, 20);
  put('doctor', at.b3 + .1, C.d, [rx - 9, .14, rz + 9], [rx - 4.8, F, rz - 3], 1.6, 60); put('nurse', at.b3 + .4, C.d, [rx + 8, .14, rz + 9.4], [rx + 2.8, F, rz - 3.6], 1.7, -60); put('doctor', at.b4 + 2.9, C.d, [rx - 1, F, rz - 6.6], undefined, .01, 0);
  put('architect', at.c0 - .1, C.d, [rx + 11, .14, rz + 11], [rx + 7.6, F, rz + 5.4], 1.1, -30); put('engineer', at.c2 - .1, C.d, [rx - 11, .14, rz + 11], [rx - 8.6, F, rz + 5.6], 1.0, 30);
  // d
  put('planner', C.d + .2, C.e, [xx - 9, .14, xz + 13], [xx - 6.4, .14, xz + 9], 1.2, 40);
  // e
  put('architect', C.e, cE2, [tx - 7.4, .14, tz + 1], undefined, .01, 70, 2.3); put('official', at.e1 - .3, cE2, [tx + 11, .14, tz + 5], [tx + 7.4, .14, tz + 1], .8, -60, 2.3);
  put('contractor', cE2, C.f, [-6.4, .2, 11], [-4.4, .2, 8.6], .9, 20, 2); put('contractor', cE2 + .1, C.f, [-3.6, .2, 11], [-2.4, .2, 8.9], .9, 10, 2); put('super', at.e3 - .2, C.f, [7, .2, 11], [.8, .2, 9.4], 1.0, 150, 2.1);
  // f0: everybody around one drawing
  crew.forEach((r, i) => { const a = (i / 9) * Math.PI * 2 + Math.PI, X = Math.sin(a) * 9.4, Z = Math.cos(a) * 7.6; put(r, C.f + .1 + i * .1, cF1, [tx + X, .14, tz + .6 + Z], undefined, .01, Math.atan2(-X, -Z) * 180 / Math.PI, 2.2); });

  // ---- the room that grows layer by layer
  board('room', ROOM, 25, 34); box('room__pad', [rx, .2, rz - .6], [23.4, .2, 20], '#E9F1F0', .05);
  const coins = [...Array(15)].map((_, i) => { const m = keep(mesh(new T.CylinderGeometry(1, 1, .42, 40), i % 2 ? '#E09E1C' : YEL)); m.userData = { x: rx + 5.4 + (i % 3) * 2.2, y: .5 + Math.floor(i / 3) * .44, z: rz + 1.6 + (i % 3 === 1 ? .8 : 0), t: at.b1 + 1.95 + i * .05 }; return m; });
  const cureB = [B([rx + 1, .95, rz - 2.4], [1.9, .3, 3.4], '#FFFFFF'), B([rx + 1, 1.3, rz - 4], [1.9, 1.1, .16], 'teal'), B([rx + 1, 1.2, rz - 3.6], [1.2, .22, .7], '#DDE8EA'), B([rx + 1, .6, rz - 2.4], [1.6, .3, 3], 'steel')];
  const dots = [...Array(14)].map((_, i) => { const m = keep(mesh(new T.CylinderGeometry(.24, .24, .06, 20), '#E0A21B')); m.userData = i < 8 ? [rx + 8.4 - i * 1.35, .34, rz + 6.2] : [rx - 1, .34, rz + 6.2 - (i - 7) * 1.35]; return m; });
  const spots = [[-4.8, -3], [2.8, -3.6], [-1, -6.6]].map(([x, z]) => { const m = keep(mesh(new T.TorusGeometry(.95, .1, 10, 40).rotateX(Math.PI / 2), '#C4490E')); m.position.set(rx + x, .36, rz + z); return m; });
  const X0 = -7, X1 = 5, Z0 = -9, Z1 = 3, D0 = -2.8, D1 = .8, SH = 4.5, y = .34;                    // room, door gap, how far the room moves in f1
  const line = (a, b, z) => B([rx + (a + b) / 2, y, rz + z], [b - a, .06, .22], LINE), vert = (x, a, b) => B([rx + x, y, rz + (a + b) / 2], [.22, .06, b - a], LINE);
  const lines = [line(X0, X1, Z0), vert(X0, Z0, Z1), vert(X1, Z0, Z1), line(X0, D0, Z1), line(D1, X1, Z1)], hall = [line(-11.4, 11.4, 4.2), line(-11.4, 11.4, 8.2)];
  const WH = 2.8, wall = (p, q) => B([rx + p[0], .3 + q[1] / 2, rz + p[1]], q, 'white'), walls = [wall([-1, Z0], [12.3, WH, .3]), wall([X0, -3], [.3, WH, 12]), wall([X1, -3], [.3, WH, 12]), wall([(X0 + D0) / 2, Z1], [D0 - X0, 1.1, .3]), wall([(D1 + X1) / 2, Z1], [X1 - D1, 1.1, .3])];
  const door = [B([rx + D0, 1.55, rz + Z1], [.35, 2.5, .5], 'teal'), B([rx + D1, 1.55, rz + Z1], [.35, 2.5, .5], 'teal'), B([rx + (D0 + D1) / 2, 2.85, rz + Z1], [D1 - D0 + .5, .35, .5], 'teal')];
  const cols = [[X0, Z0], [X1, Z0], [X0, Z1], [X1, Z1]].map(([x, z]) => B([rx + x, 2.2, rz + z], [.75, 3.8, .75], '#8896A0'));
  const pbox = B([rx - 10.4, 1.5, rz + 1], [1.3, 2.4, 1.4], YEL), wire = [B([rx - 8.4, .5, rz + 1], [3.0, .22, .22], YEL), B([rx - 4.2, 3.2, rz - 8.7], [5.6, .2, .2], YEL)], wireUp = B([rx - 6.8, 1.8, rz + 1], [.2, 2.8, .2], YEL), wireBack = B([rx - 6.8, 3.2, rz - 3.9], [.2, .2, 9.8], YEL);
  const lampM = new T.MeshStandardMaterial({ color: '#FFF3C4', emissive: '#FFD27A', emissiveIntensity: .1 }), lamp = keep(mesh(new T.CylinderGeometry(1.0, 1.0, .22, 40), lampM)), lampPole = B([rx + 1.2, 3.4, rz - 8.2], [4.6, .16, .16], 'steel');
  const tank = keep(mesh(new T.CylinderGeometry(1.1, 1.1, 3, 40), WAT)), pipe = [B([rx + 7.3, .55, rz - 7], [4.2, .3, .3], WAT)], sink = B([rx + 4.2, 1.1, rz - 7], [1.1, 1.4, 1.6], '#CFE3EE');
  const ahu = B([rx - 10.2, 1.5, rz - 7], [2.2, 2.4, 2.6], AIRC), duct = [B([rx - 10.2, 3.6, rz - 7], [.9, 2.2, .9], AIRC), B([rx - 6, 4.7, rz - 7], [9.2, .85, .9], AIRC)], ductZ = B([rx - 1.4, 4.7, rz - 5], [.9, .85, 4.8], AIRC), vent = B([rx - 1.4, 4.1, rz - 3.2], [1.9, .4, 1.9], '#DDF3F2');

  // ---- d: the big machine
  board('xr', XRAY, 25, 34); box('xr__pad', [xx, .16, xz + 8], [14, .1, 7.6], '#CFE6A8', .04);
  const machine = () => { const o = new T.Group(), b = (p, q, c) => { const m = mesh(unit, c); m.position.set(...p); m.scale.set(...q); o.add(m); }; b([0, .2, 0], [5.2, .4, 2.6], 'steel'); b([.5, 1.35, .3], [3.8, .3, 1.7], '#FFFFFF'); b([.5, .8, .3], [1.2, .9, 1.1], 'teal2'); b([-2.0, 2.5, -.6], [.7, 4.6, .8], '#FFFFFF'); b([-.6, 4.3, -.2], [3.2, .5, .6], '#FFFFFF'); b([.8, 3.7, .1], [1.2, 1.1, 1.2], 'teal'); const q = mesh(new T.CylinderGeometry(.34, .5, .5, 24), 'dark'); q.position.set(.8, 2.95, .1); o.add(q); return keep(o); };
  const m1 = machine(), m2 = machine(), bars = [B([xx, .35, xz + 11.4], [5.4, .12, .16], '#C4490E'), B([xx - 2.7, .5, xz + 11.4], [.14, .6, .5], '#C4490E'), B([xx + 2.7, .5, xz + 11.4], [.14, .6, .5], '#C4490E')], wt = keep(new T.Group());
  { const a = mesh(new T.CylinderGeometry(.62, .95, 1.4, 32), 'dark'); a.position.y = .7; const h = mesh(new T.TorusGeometry(.34, .1, 10, 24), 'dark'); h.position.y = 1.55; wt.add(a, h); wt.position.set(xx + 4.8, .14, xz + 8); }
  const sup = [B([xx - 10.6, 1.0, xz - 1], [.9, 1.8, 6], '#8896A0'), B([xx - 1.4, 1.0, xz - 1], [.9, 1.8, 6], '#8896A0')], half = [-1, 1].map(() => keep(mesh(unit, '#D9DEDF'))), thick = B([xx - 6, 1.75, xz - 1], [10, .95, 6], '#C9D2D4');
  const dw = [-1, 1].map(() => keep(mesh(unit, 'white'))), dt = keep(mesh(unit, 'teal')), dj = [-1, 1].map(() => keep(mesh(unit, 'teal')));

  // ---- e, f0: the one shared drawing
  board('table', TABLE, 25, 30, '#CFE6A8'); box('table__sheet', [tx, .24, tz + .6], [14, .16, 10.4], '#FFFFFF', .04); box('table__edge', [tx, .2, tz + .6], [14.5, .12, 10.9], LINE, .04);
  const L = (n, x, z, w, d, c = LINE) => box('table__' + n, [tx + x, .35, tz + .6 + z], [w, .06, d], c, .02); [['a', 0, -4.2, 12, .2], ['b', 0, 4.2, 12, .2], ['c', -6, 0, .2, 8.4], ['d', 6, 0, .2, 8.4], ['e', -1, .9, 9.8, .2], ['f', -2, -1.6, .2, 5], ['g', 2, -1.6, .2, 5], ['h', 2, 2.5, .2, 3.2]].forEach(a => L(...a)); L('i', -4, -2.6, 2.6, .28, AIRC); L('j', 4, -2.6, 2.6, .28, YEL); L('k', 0, -2.6, 2.4, .28, WAT); L('m', -2.6, 2.6, 5, .28, '#E0A21B');
  const stamp = keep(new T.Group()), mark = keep(mesh(new T.TorusGeometry(1.25, .16, 10, 48).rotateX(Math.PI / 2), '#22804A')), tickM = [B([tx + 3.2, .44, tz + 3.2], [.75, .08, .2], '#22804A'), B([tx + 3.95, .44, tz + 2.95], [1.35, .08, .2], '#22804A')]; tickM[0].rotation.y = -.75; tickM[1].rotation.y = .85; mark.position.set(tx + 3.7, .42, tz + 3.0);
  { const a = mesh(new T.CylinderGeometry(1.35, 1.35, .5, 40), '#22804A'), b = mesh(new T.CylinderGeometry(.35, .5, 1.7, 24), 'wood2'), c = mesh(new T.SphereGeometry(.6, 24, 16), 'wood2'); a.position.y = .25; b.position.y = 1.3; c.position.y = 2.3; stamp.add(a, b, c); }
  // e3: the drawing held up beside the building; f3: an empty ring on the ground
  const easel = [B([3.20, 1.9, 8.6], [3.4, 2.5, .14], '#FFFFFF'), B([3.20, 2.75, 8.7], [2.6, .1, .06], LINE), B([3.20, 1.15, 8.7], [2.6, .1, .06], LINE), B([1.90, 1.95, 8.7], [.1, 1.7, .06], LINE), B([4.50, 1.95, 8.7], [.1, 1.7, .06], LINE), B([3.20, 1.95, 8.7], [.1, 1.7, .06], LINE), B([2.20, .4, 8.5], [.14, .8, .14], 'wood2'), B([4.20, .4, 8.5], [.14, .8, .14], 'wood2')];
  const ring = keep(mesh(new T.TorusGeometry(1, .035, 10, 80).rotateX(Math.PI / 2), '#C4490E'));

  const fixT = end.d2 + .45;
  return t => {
    let key = ''; for (const o of all) o.visible = false;
    for (const p of cast) { if (t < p.t0 || t >= p.t2) continue; const u = since(t, p.t0, p.d), e = u * u * (3 - 2 * u), pop = p.d < .1 ? ease(since(t, p.t0, .3)) : 1, mv = u > 0 && u < 1 && p.d > .1; p.o.visible = true; p.o.scale.setScalar(p.s * Math.max(.01, pop));
      p.o.position.set(lerp(p.from[0], p.to[0], e), lerp(p.from[1], p.to[1], e) + (mv ? Math.abs(Math.sin(t * 9)) * .12 : 0), lerp(p.from[2], p.to[2], e)); p.o.rotation.y = mv ? Math.atan2(p.to[0] - p.from[0], p.to[2] - p.from[2]) : p.face * Math.PI / 180; key += e.toFixed(3) + pop.toFixed(2); }
    if (t >= C.b && t < C.d) {
      if (t < at.b3 + .4) { coins.forEach(o => { const u = since(t, o.userData.t); if (u > 0) { o.visible = true; o.position.set(o.userData.x, o.userData.y + (1 - u) ** 2 * 5, o.userData.z); key += u.toFixed(2); } }); if (t < at.b2) cureB.forEach(m => { key += setB(m, since(t, at.b1 + 1.0)); }); }
      if (t >= at.b4 && t < at.c0 + 1.8) { dots.forEach((m, i) => { if (t > at.b4 + .3 + i * .15) { m.visible = true; m.position.set(...m.userData); key += i; } }); spots.forEach((m, i) => { const u = ease(since(t, at.b4 + 2.85 + i * .25)); if (u > 0) { m.visible = true; m.scale.setScalar(u); key += u.toFixed(2); } }); }
    }
    const moved = t >= cF1 && t < cF2;
    if ((t >= at.c0 && t < C.d) || moved) {
      const k = d => moved ? 1 : d, S = d => moved ? SH * ease(since(t, d, .8)) : 0, sr = S(at.f1 + 1.0), sd = S(at.f1 + 2.3), sw = S(at.f1 + 2.95), sg = S(at.f1 + 3.5);
      lines.forEach((m, i) => { key += setB(m, k(since(t, at.c0 + .9 + i * .16, .4)), i === 1 || i === 2 ? 'z' : 'x', sr); }); hall.forEach((m, i) => { key += setB(m, k(since(t, at.c0 + 2.5 + i * .2, .6)), 'x'); });
      walls.forEach((m, i) => { key += setB(m, k(since(t, at.c0 + 2.0 + i * .1, .6)), 'rise', sr); }); door.forEach(m => { key += setB(m, k(since(t, at.c0 + 2.9, .5)), 'rise', sg); });
      cols.forEach((m, i) => { key += setB(m, k(since(t, at.c2 + 1.0 + i * .12, .4)), 'drop', sr); });
      const p = at.c2 + 2.16; key += setB(pbox, k(since(t, p))) + setB(wire[0], k(since(t, p + .15, .25)), 'x', 0, sw) + setB(wireUp, k(since(t, p + .3, .25)), 'rise', sw) + setB(wireBack, k(since(t, p + .45, .25)), 'z', sw) + setB(wire[1], k(since(t, p + .6, .25)), 'x', sw) + setB(lampPole, k(since(t, p + .3)), 'drop', sr);
      const lu = k(since(t, p + .3)), on = moved ? (t > at.f1 + 1.0 && t < at.f1 + 3.75 ? 0 : 1) : since(t, p + .85, .2); if (lu > 0) { lamp.visible = true; lamp.position.set(rx + 1.2 + sr, 3.2 + (1 - lu) * 4, rz - 6.4); lampM.emissiveIntensity = .05 + 1.1 * on; key += lu.toFixed(2); }
      const q = at.c2 + 3.1, tu = k(since(t, q)); if (tu > 0) { tank.visible = true; tank.position.set(rx + 10.6 + (moved ? .4 : 0), 1.8 + (1 - tu) ** 2 * 5, rz - 7); key += tu.toFixed(2); } if (!moved) key += setB(pipe[0], since(t, q + .2, .3), 'x'); key += setB(sink, k(since(t, q + .3)), 'drop', sr);
      const a = at.c2 + 3.75; key += setB(ahu, k(since(t, a))) + setB(duct[0], k(since(t, a + .2)), 'rise') + setB(duct[1], k(since(t, a + .35, .4)), 'x', 0, sd) + setB(ductZ, k(since(t, a + .7, .3)), 'drop', sd) + setB(vent, k(since(t, a + .8)), 'drop', sd);
    }
    if (t >= C.d && t < C.e) {
      const g = ease(since(t, at.d2 + 1.9, 1.0)), u = since(t, at.d0 + .2, .35), bump = since(t, at.d2 + 2.9, .25), wid = ease(since(t, fixT + .4, .5)), thru = ease(since(t, fixT + .9, .8));
      if (u > 0) { m1.visible = true; const s = lerp(1.15, .85, g); m1.scale.setScalar(s); m1.position.set(lerp(xx, xx + 6, g), .14 + (1 - u) ** 2 * 6, lerp(xz + 8, xz + 2.6, g) - Math.sin(bump * Math.PI) * .5 - thru * 6.6); key += u.toFixed(2) + g.toFixed(3) + bump.toFixed(3) + thru.toFixed(3); }
      if (t < at.d2 + 1.6) { bars.forEach(m => { key += setB(m, since(t, at.d1 + 1.8, .4), 'x'); }); wt.visible = t > at.d1 + 2.5; key += wt.visible; }
      if (t >= at.d2 + .5) {
        const a = since(t, at.d2 + .6, .35), sag = ease(since(t, at.d2 + 1.5, .7)), fix = ease(since(t, fixT, .4)); sup.forEach(m => { key += setB(m, a); }); const an = .2 * sag * (1 - fix);
        half.forEach((m, i) => { const d = i ? 1 : -1; if (fix > .5) return; m.visible = true; m.scale.set(4.6, .3, 6); m.rotation.z = d * an; m.position.set(xx - 6 + d * (4.6 - 2.3 * Math.cos(an)), 2.05 - 2.3 * Math.sin(an) + (1 - a) * 5, xz - 1); }); if (fix > .5) key += setB(thick, 1, 'rise');
        const b = since(t, at.d2 + 1.1, .4); if (b > 0) { m2.visible = true; m2.scale.setScalar(.85); m2.position.set(xx - 6, lerp(2.2 - 4.4 * Math.sin(an), 2.24, fix) + (1 - b) ** 2 * 6, xz - 1); }
        const D = lerp(1.5, 3.1, wid), H = 4.6, r = .3 + ease(a) * .7; dw.forEach((m, i) => { const d = i ? 1 : -1, wd = 5.4 - D; m.visible = true; m.scale.set(wd, H * r, .4); m.position.set(xx + 6 + d * (D + wd / 2), .14 + H * r / 2, xz - 1); }); dj.forEach((m, i) => { const d = i ? 1 : -1; m.visible = true; m.scale.set(.3, H * r + .1, .7); m.position.set(xx + 6 + d * D, .14 + H * r / 2, xz - 1); }); dt.visible = true; dt.scale.set(2 * D + .3, .35, .7); dt.position.set(xx + 6, .14 + H * r, xz - 1);
        key += [a, sag, fix, b, wid].map(v => v.toFixed(3)).join();
      }
    }
    if ((t >= at.e1 && t < cE2) || (t >= C.f && t < cF1)) { const h = at.e1 + 1.45, hit = t >= C.f || t >= h; if (t < C.f) { const u = ease(since(t, h - .45, .45)), v = ease(since(t, h + .3, .5)); stamp.visible = v < 1; stamp.position.set(tx + 3.7, .34 + (1 - u) * 5 + v * 7, tz + 3.0); key += u.toFixed(3) + v.toFixed(3); } if (hit) { mark.visible = true; tickM.forEach(m => { m.visible = true; m.scale.set(...m.userData.q); m.position.set(...m.userData.p); }); key += 'm'; } }
    if (t >= at.e3 - .3 && t < C.f) easel.forEach(m => { key += setB(m, since(t, at.e3 + .3)); });
    if (t >= at.f2 + 1.2) { const u = ease(since(t, at.f2 + 1.2, .5)); ring.visible = true; ring.scale.set(6.6 * u + .01, 2 * u + .01, 1.9 * u + .01); ring.position.set(0, .22, 9.2); key += u.toFixed(3); }
    return key;
  };
}
