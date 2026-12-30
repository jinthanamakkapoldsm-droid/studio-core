// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Thread of this episode: a yellow trail follows grandma through six stops and back to the doctor (b, c, d); then the stops move closer together (e).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
import { props } from '../../hospital-series/engine/props.js';
export { TOTAL, at };
const never = 1e9, cut = (a, b) => [a, .01, b, .01];
export const OPD = [70, 0], FLOORS = [150, 0], [hx, hz] = OPD, [fx, fz] = FLOORS;
const cE2 = at.e2 - .1, OFF = ['village', 'hut', 'nb', 'trip', 'town', 'home', 'site', 'city', 'plan', 'gas', 'access', 'back', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'roof', 'or', 'air', 'power', 'fire'];
export const SHOW = { ...Object.fromEntries(OFF.map(k => [k, []])), opd: [cut(-1, C.e), cut(cE2, never)], fl: [cut(C.e, cE2)] };
const ST = [[-7.4, 8], [-7.4, -1], [-7.4, -11.4], [7.4, -11.4], [7.4, -1], [7.4, 8]], COL = ['#2B6FC4', '#24949B', '#1C8C93', '#8A63D2', '#E0A400', '#D9574A'];   // six stops, clockwise from the front left
export const CAM = [
  [0, hx - 5, 1.6, hz - 8, 10, 32, 46], [end.a0, hx - 3, 2, hz - 8, 4, 32, 52], [at.a1 + 1, hx, 1.2, hz, 0, 42, 84], [C.b, hx, 1.2, hz, -3, 42, 84],
  [C.b, hx - 4, 1.2, hz + 9, 8, 34, 54, 1], [end.b0, hx - 5, 1.2, hz + 7, 4, 34, 48], [at.b1 + 1.2, hx - 5, 1.2, hz - 1, 2, 35, 48], [end.b2, hx - 5, 1.2, hz - 1.5, 0, 35, 47], [at.b3 + .8, hx - 5, 1.4, hz - 10, -3, 35, 47], [C.c, hx - 5, 1.4, hz - 10, -5, 35, 47],
  [end.c0, hx - 4, 1.4, hz - 10, -5, 35, 48], [at.c1 + 1.8, hx + 4.6, 1.4, hz - 9.6, 1, 35, 49], [end.c2, hx + 4.6, 1.4, hz - 8.6, 3, 35, 49], [at.c3 + 1.8, hx - 1, 1.4, hz - 9, 0, 37, 64], [C.d, hx - 1, 1.4, hz - 8, -2, 37, 64],
  [at.d0 + 1.2, hx + 4.4, 1.2, hz - 1, -4, 35, 52], [at.d1 + 1.2, hx + 4.6, 1.2, hz + 7, -5, 34, 48], [end.d1, hx + 4.6, 1.2, hz + 7, -6, 34, 47], [at.d2 + 1.2, hx, 1, hz + .5, 0, 46, 86], [C.e, hx, 1, hz + .5, 3, 46, 85],
  [C.e, fx, 5, fz, 9, 20, 66, 1], [end.e0, fx, 5, fz, 3, 20, 65], [at.e1 + 1.6, fx, 1.6, fz + 2, -1, 33, 60], [cE2, fx, 1.6, fz + 2, -4, 33, 59],
  [cE2, hx, 1.4, hz - 1, 6, 30, 46, 1], [end.e2, hx, 1.4, hz - 1, 1, 30, 44], [at.e3 + .9, hx + 5, 1.4, hz - 9.6, -2, 33, 48], [end.e3, hx + 5, 1.4, hz - 9.6, -3, 33, 48], [at.e4 + 1.4, hx - 1, 1.4, hz - 9.6, 1, 36, 62], [C.f, hx - 1, 1.4, hz - 9.6, 2, 36, 61],
  [C.f, hx, 1.2, hz + 9, 7, 32, 62, 1], [at.f1, hx, 1.2, hz + 10, 3, 31, 58], [TOTAL, hx, 1.2, hz + 11, -5, 31, 60],
];
export const SUN = [[-1, ...OPD], [C.e, ...FLOORS], [cE2, ...OPD]];
export const PEOPLE = [];
export const ANCHORS = {
  ...Object.fromEntries(ST.map(([x, z], i) => ['n' + i, [hx + x, 3.2, hz + z - 2.2]])), ...Object.fromEntries(ST.map(([x, z], i) => ['m' + i, [hx + x + 2.6 * (x < 0 ? 1 : -1), 2.3, hz + z + .4]])),
  clock: [hx, 5.6, hz - 16.6], back: [hx - 1, 1.2, hz - 9], bp: [hx - 9.2, 2.6, hz], blood: [hx + 5.6, 2.6, hz - 10.6], ray: [hx + 9.6, 4.8, hz - 12.4], wait: [hx + 5, 2.7, hz - 6.2], wait2: [hx + 1.2, 2.8, hz + 1.6], screen: [hx, 5.4, hz - 4.6], res: [hx - 5.4, 2.8, hz - 10], seven: [hx, 1, hz + 2],
  far: [fx + 4, 12.6, fz - 3], knee: [fx - 8.2, 2.6, fz + 5.4], near: [fx, 3.2, fz + 2], gran: [hx, 2.8, hz + 12], amb: [hx + 2, 4.0, hz + 18.6],
};

export function extra(kit) {
  const { box } = kit, P = props(kit), { T, board, wall, desk, seats, tree, person, van, cube, show, actor, trail, ringOf, hooks, lerp, ease, since } = P, g = .16, F = .32;
  board('opd', OPD, 25, 44); box('opd__fl', [hx, .2, hz - 2.2], [22.8, .2, 30.8], '#E9F1F0', .05); wall('opd', hx - 11.3, hz - 17.4, hx + 11.3, hz - 17.4, 3); wall('opd', hx - 11.3, hz - 17.4, hx - 11.3, hz + 13, 1.2); wall('opd', hx + 11.3, hz - 17.4, hx + 11.3, hz + 13, 1.2);
  wall('opd', hx - 11.3, hz + 13, hx - 2.2, hz + 13, .8); wall('opd', hx + 2.2, hz + 13, hx + 11.3, hz + 13, .8); box('opd__road', [hx, .15, hz + 18.6], [24.6, .08, 4.6], '#5A646B', .02); for (let i = 0; i < 6; i++) box(`opd__rm${i}`, [hx - 10 + i * 4, .2, hz + 18.6], [1.6, .03, .2], 'white', .01);
  const staff = ['clerk', 'nurse', 'doctor', 'tech', 'clerk', 'tech'];
  ST.forEach(([x, z], i) => { box(`opd__pad${i}`, [hx + x, .33, hz + z], [7.2, .06, 6.6], ['#D6E4F5', '#D3ECEA', '#CFE9E6', '#E4DAF3', '#F7EBC4', '#F6D9D4'][i], .02); desk('opd', hx + x, hz + z - 1.2, 3.2, COL[i]); for (const [a, b] of [[-1, C.e], [cE2, never]]) actor(person(staff[i]), [[a, hx + x - .4, F, hz + z - 2.6, 0]], a, b); });
  box('opd__bp', [hx - 9.8, 1.5, hz - .2], [.9, 2.2, .7], '#FFFFFF', .05); box('opd__bpc', [hx - 9.8, 2.3, hz + .18], [.6, .45, .06], 'dark', .02); box('opd__sc', [hx - 4.8, .5, hz - .2], [1.1, .22, 1.1], 'steel', .04);
  box('opd__xr1', [hx + 9.8, 2.2, hz - 13.4], [.5, 3.8, .6], '#FFFFFF', .05); box('opd__xr2', [hx + 9.2, 3.2, hz - 13.2], [1.9, 2.0, .24], 'dark', .05); [0, 1, 2, 3].forEach(i => box(`opd__md${i}`, [hx + 5.4 + i * 1.3, 2.4, hz + 4.2], [.9, .8, .5], ['#FF8A3D', '#2B6FC4', '#3FA35B', '#F2B632'][i], .05)); box('opd__mds', [hx + 7.4, 1.9, hz + 4.2], [5.6, .14, .8], 'wood', .02);
  seats('opd', hx - 2.4, hz - 1.4, 4); seats('opd', hx - 2.4, hz + 2.6, 4); seats('opd', hx + 3.2, hz - 7.6, 4, '#B9A5E0'); for (const [x, z] of [[-9.6, 15.2], [9.6, 15.2]]) tree('opd', hx + x, hz + z, .9);
  // a clock on the back wall; it runs through the morning while grandma walks
  const clock = P.group((o, add) => { add(new T.CylinderGeometry(2.1, 2.1, .25, 56).rotateX(Math.PI / 2), 'teal'); add(new T.CylinderGeometry(1.85, 1.85, .3, 56).rotateX(Math.PI / 2), '#FFFFFF', 0, 0, .02); }), hand = (L, w, c) => { const h = new T.Group(), m = P.mesh(new T.BoxGeometry(w, L, .08).translate(0, L / 2 - .1, 0), c); h.add(m); clock.add(h); return h; }, hM = hand(1.55, .12, '#12303A'), hH = hand(1.05, .18, '#C4490E'); hM.position.z = .22; hH.position.z = .26; clock.position.set(hx, 3.5, hz - 17.0); clock.scale.setScalar(.85);
  hooks.push(t => { clock.visible = (t < C.e) || t >= cE2; const h = t < C.b ? lerp(8, 11.5, ease(since(t, at.a0 + 1.6, 2.2))) : t < C.e ? lerp(8, 11.5, since(t, C.b, C.e - C.b)) : 8.2; hH.rotation.z = -h / 12 * Math.PI * 2; hM.rotation.z = -h * Math.PI * 2; return clock.visible ? h.toFixed(3) : ''; });

  const W = (i, dx = 0) => [hx + ST[i][0] + dx, F, hz + ST[i][1] + 1.3], face = 180, kidOf = keys => keys.map(([t, x, y, z, f]) => [t + .12, x + 1.25, y, z + .5, f]), walk = (keys, a, b) => { actor(person('granny', 2.2), keys, a, b); actor(person('kid', 2.1), kidOf(keys), a, b); };
  const others = (list, a, b) => list.forEach(([r, x, z, f], i) => actor(person(r), [[a, hx + x, F, hz + z, f]], a, b, { pop: a > 0 }));
  // ---- a
  walk([[0, ...W(2), face], [at.a0 + 1.5, ...W(2), face], [at.a0 + 2.4, hx - 1.2, F, hz - .8, 0]], 0, at.a1 - .1); walk([[at.a1 - .1, hx, g, hz + 17], [at.a1 + 1.6, hx, F, hz + 11.6, 180]], at.a1 - .1, C.b);
  // ---- b, c, d: the whole walk
  const k = [[C.b, hx, F, hz + 11.6], [at.b0 + 1.1, ...W(0), face], [at.b1 - .3, ...W(0), face], [at.b1 + 1.0, ...W(1), face], [at.b3 - .2, ...W(1), face], [at.b3 + 1.0, ...W(2), face], [at.c1 - .1, ...W(2), face], [at.c1 + 1.7, ...W(3), face], [at.c2 - .1, ...W(3), face], [at.c2 + .8, hx + 4.4, F, hz - 6.7, 0], [at.c3 + .4, hx + 4.4, F, hz - 6.7, 0], [at.c3 + 2.4, W(2)[0] + .6, F, W(2)[2] + .3, face], [at.d0 - .3, W(2)[0] + .6, F, W(2)[2] + .3, face], [at.d0 + 1.4, ...W(4), face], [at.d1 - .2, ...W(4), face], [at.d1 + 1.0, ...W(5), face], [at.d2 + .2, ...W(5), face]];
  walk(k, C.b, C.e); const Q = (i, dx = 0, dz = 0) => [hx + ST[i][0] + dx, hz + ST[i][1] + 2.3 + dz], tr = (p, a, b, y) => trail(p, a, b, '#F2B632', { until: C.e, y: y ?? .4 });
  tr([[hx, hz + 11.6], Q(0)], C.b, at.b0 + 1.1); tr([Q(0), Q(1)], at.b1 - .3, at.b1 + 1); tr([Q(1), Q(2)], at.b3 - .2, at.b3 + 1); tr([Q(2), Q(3)], at.c1 - .1, at.c1 + 1.7); trail([Q(3, 0, 1.4), [hx + 2, hz - 5.6], Q(2, 0, 1.4)], at.c3 + .4, at.c3 + 2.4, '#C4490E', { until: C.e, y: .4 }); tr([Q(2, .6, 2.0), [hx - 3, hz - 4], [hx + 3, hz - 3], Q(4)], at.d0 - .3, at.d0 + 1.4); tr([Q(4), Q(5)], at.d1 - .2, at.d1 + 1);
  others([['guest', -9.2, 3.0, 180], ['visitor', -9.2, -6.4, 180], ['fever', 9.2, -6.2, 180], ['five', 9.4, 3.6, 180], ['guest', 9.4, 12, 180], ['fever', -.0, -1, 0], ['five', 1.4, 3.2, 0]], at.d3 + .3, C.e);
  // ---- e0, e1: six stops on three floors, then side by side
  board('fl', FLOORS, 25, 30, '#CFE6A8'); const lv = [.3, 4.6, 8.9]; lv.forEach((y, i) => { show(cube([fx, y, fz - 4], [21, .3, 7], '#E9F1F0'), C.e, at.e1 + .9, 'cut'); if (i) for (const x of [-10.2, 10.2]) show(cube([fx + x, y - 2.15, fz - 7], [.4, 4, .4], '#8896A0'), C.e, at.e1 + .9, 'cut'); }); show(cube([fx, 6.6, fz - 6.6], [2, 12.6, 1.6], '#B9C6CB'), C.e, at.e1 + .9, 'cut');
  const HI = [[-7, 0], [7, 1], [-7, 2], [7, 0], [-7, 1], [7, 2]], blocks = COL.map((c, i) => { const o = P.group((o, add, b) => { b([0, 1.0, 0], [3, 2, 2.4], c); b([0, 2.1, 0], [3.2, .22, 2.6], '#FFFFFF'); }); return o; }), NEAR = i => [fx - 7 + (i % 3) * 7, .3, fz - 4 + Math.floor(i / 3) * 6];
  const order = [0, 1, 2, 3, 2, 4, 5], pos = (i, u) => { const [x, l] = HI[i], n = NEAR([0, 1, 2, 5, 4, 3][i]); return [lerp(fx + x, n[0], u), lerp(lv[l] + .15, n[1], u), lerp(fz - 4, n[2], u)]; }, beads = [...Array(66)].map(() => P.group((o, add) => add(new T.SphereGeometry(.2, 12, 10), '#F2B632')));
  hooks.push(t => { const on = t >= C.e && t < cE2; for (const o of blocks) o.visible = on; for (const o of beads) o.visible = false; if (!on) return ''; const u = ease(since(t, at.e1 + .5, 1.3)); blocks.forEach((o, i) => { o.position.set(...pos(i, u)); });
    const n = Math.floor(66 * (t < at.e1 ? since(t, C.e + .3, 2.6) : 1)); for (let i = 0; i < n; i++) { const q = i / 66 * 6, a = Math.floor(q), f = q - a, A = pos(order[a], u), B = pos(order[a + 1], u); let p; if (u < .5) { const mid = [fx, 0, fz - 1.6], s = f * 3; p = s < 1 ? [lerp(A[0], fx, s), A[1] + .7, fz - 1.6] : s < 2 ? [fx, lerp(A[1], B[1], s - 1) + .7, fz - 1.6] : [lerp(fx, B[0], s - 2), B[1] + .7, fz - 1.6]; } else p = [lerp(A[0], B[0], f), .6, lerp(A[2], B[2], f) + 1.9]; beads[i].visible = true; beads[i].position.set(...p); } return u.toFixed(3) + n; });
  actor(person('granny', 2.4), [[C.e, fx - 8.2, .16, fz + 5.4, 200]], C.e, cE2); show(ringOf(fx - 8.2, .2, fz + 5.4, 1.5, '#C4490E'), at.e0 + 2.2, at.e1, 'pop');
  // ---- e2: a seat and a queue you can see
  walk([[cE2, hx - 1.2, F, hz - .6, 0]], cE2, at.e3 - .1); others([['guest', -2.4, -.6, 0], ['fever', 1.4, -.6, 0], ['five', -2.2, 3.4, 0], ['visitor', .2, 3.4, 0]], cE2, at.e3 - .1); show(cube([hx, 3.4, hz - 4.8], [6.4, 2.8, .3], '#12303A'), at.e2 + 1.2, at.e3 - .1); show(cube([hx, 1.2, hz - 4.9], [.4, 2, .3], 'steel'), at.e2 + 1.2, at.e3 - .1); [0, 1, 2].forEach(i => { show(cube([hx - 1.6, 4.2 - i * .8, hz - 4.6], [2, .42, .06], i ? '#5E7C86' : '#F2B632'), at.e2 + 1.6 + i * .15, at.e3 - .1); show(cube([hx + 1.5, 4.2 - i * .8, hz - 4.6], [1.6, .42, .06], i ? '#5E7C86' : '#F2B632'), at.e2 + 1.6 + i * .15, at.e3 - .1); });
  // ---- e3, e4: the blood test comes first, the result is waiting
  walk([[at.e3 - .1, hx + 7.4, F, hz - 4], [at.e3 + 1.2, ...W(3), face], [at.e4 - .1, ...W(3), face]], at.e3 - .1, at.e4 - .1);
  const sheet = P.group((o, add, b) => { b([0, 0, 0], [1.5, .1, 1.9], '#FFFFFF'); b([0, .06, -.5], [1.0, .04, .16], '#D9574A'); b([0, .06, 0], [1.0, .04, .16], '#8A63D2'); b([0, .06, .5], [1.0, .04, .16], '#2B6FC4'); }); actor(sheet, [[at.e4 - .1, hx + 7.4, 2.4, hz - 12.4, 0], [at.e4 + .1, hx + 7.4, 3.4, hz - 11.4, 0], [at.e4 + 1.2, hx - 6.2, 2.4, hz - 11.6, 0]], at.e4 - .1, C.f);
  walk([[at.e4 + .6, hx - 3.4, F, hz - 3], [at.e4 + 1.9, ...W(2), face]], at.e4 + .6, C.f);
  // ---- f: home on her own feet; then a van
  walk([[C.f, hx + 3, F, hz + 9.4], [at.f0 + 2.6, hx, g, hz + 14.6, 0]], C.f, never); trail([[hx + 7.4, hz + 9.4], [hx + 3, hz + 9.4], [hx, hz + 12]], C.f, at.f0 + 1.4, '#F2B632', { y: .4 });
  actor(van(), [[at.f2 + .2, hx - 14, .2, hz + 18.6], [at.f2 + 2.2, hx + 2, .2, hz + 18.6]], at.f2 + .2);
  return P.draw;
}
