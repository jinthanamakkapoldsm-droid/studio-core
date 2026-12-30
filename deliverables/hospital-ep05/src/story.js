// What happens when, all hung on the narration (timing.mjs). Coordinates are three.js (x right, y up, z toward the viewer).
// Thread of this episode: money leaves on day one (a, b), the cost stays while patients vary (c), the two meet (d), years to pay back (e), not every bed may be full (f).
import { at, end, chapter as C, TOTAL } from './timing.mjs';
export { TOTAL, at };
const G = .1, never = 1e9;
export const BEDS = [70, 0], PAY = [150, 0];                                             // boards of this episode: x, z of their centres
const cut = (a, b) => [a, .01, b, .01], drop = (a, b = never, d = .5) => [a, d, b, .45];
const cF3 = at.f3 - .1, main = [cut(-1, C.c)], end3 = [cut(cF3, never)];
export const SHOW = {
  village: [], hut: [], nb: [], trip: [], town: [], home: [...main, ...end3], site: [...main, ...end3], city: [...main, ...end3], site__sign: end3, site__signpost: end3,
  plan: [cut(cF3, never)], gas: [], access: [], back: main, f1: main, f2: main, f3: main, f4: main, f5: main, f6: main, roof: main, or: [], air: [], power: main, fire: [],
  beds: [cut(C.c, C.e), cut(C.f, cF3)], amb: [], pay: [cut(C.e, C.f)],
};
const [bx, bz] = BEDS, [px, pz] = PAY;
export const CAM = [
  [0, 0, 3.2, 6, 16, 22, 66], [end.a0, 0, 3.0, 6, 11, 22, 62], [at.a2 - .2, -1, 2.6, 7, 6, 22, 56], [C.b, -1, 3.0, 6, 0, 22, 60],
  [C.b, 0, 2.8, 7, -10, 24, 64, 1], [at.b1 + 1, .6, 2.4, 7.5, -4, 26, 60], [C.c, .6, 2.4, 7.5, 1, 26, 59],
  [C.c, bx, 1.6, bz + .5, 7, 38, 84, 1], [end.c0, bx, 1.6, bz, 3, 37, 82], [at.c2, bx, 1.6, bz, 0, 37, 82], [at.c3 + .8, bx, 1.8, bz - 1, -3, 36, 80], [C.d, bx, 1.8, bz - 1, -5, 36, 79],
  [at.d2 + 1, bx, 1.8, bz - .5, 0, 36, 82], [at.d3 + .3, bx, 2.4, bz - 5, 2, 28, 73], [C.e, bx, 2.6, bz - 5, -2, 28, 72],
  [C.e, px, 1.2, pz + 1, 6, 42, 78, 1], [end.e0, px, 1.2, pz + 1, 2, 42, 76], [at.e2, px, 1.2, pz + 1, -2, 41, 76], [C.f, px, 1.4, pz + 1, -5, 40, 77],
  [C.f, bx, 1.6, bz, 5, 38, 82, 1], [at.f1, bx, 1.6, bz + .5, 1, 38, 82], [at.f1 + 2.2, bx + 1.6, 1.4, bz + 5, -2, 36, 70], [at.f2 - .1, bx + 1.6, 1.4, bz + 5, -4, 36, 69], [at.f2 + 1.6, bx, 1.6, bz, -3, 37, 82], [cF3, bx, 1.6, bz, -5, 37, 81],
  [cF3, 0, 1.6, 4, 10, 30, 62, 1], [at.f4, 0, 1.5, 5, 5, 28, 56], [TOTAL, 0, 1.5, 5.5, -4, 26, 54],
];
export const SUN = [[-1, 0, 8], [C.c, ...BEDS], [C.e, ...PAY], [C.f, ...BEDS], [cF3, 0, 8]];
const w = (kind, t0, t1, t2, path, more) => ({ kind, t0, t1, t2, path, ...more });
const still = (kind, t0, t2, x, y, z, face = 0, more) => w(kind, t0, t0 + .01, t2, [[x, y, z], [x, y, z]], { face, ...more });
const s = { scale: 1.6 }, crew = ['owner', 'staff', 'town2', 'officer', 'town', 'staff'];
export const PEOPLE = [
  w('town', at.a1 - .2, at.a1 + 1.9, C.b, [[7, G, 11], [-4.5, G, 10.4], [-4.5, G, 6.2]], s), w('town2', at.a1 + .5, at.a1 + 2.8, C.b, [[8, G, 11.4], [-4.3, G, 11], [-4.5, G, 7.8]], s),
  still('granny', C.b, C.c, -8.4, G, 10.6, 150, { scale: 1.9 }), still('kid', C.b, C.c, -7.0, G, 10.8, 170, { scale: 1.9 }),
  still('granny', cF3, never, -7.4, G, 11.2, 140, { scale: 1.9 }), still('kid', cF3, never, -6.0, G, 11.4, 165, { scale: 1.9 }),
  ...crew.map((k, i) => still(k, at.f4 + .9 + i * .16, never, -4.2 + i * 1.75, .2, 6.2 + (i % 2) * .9, 0, { scale: 2 })),
];
const CX = bx - 6.2, IX = bx + 6.2, PZ = bz - 13.4, H = .42;                             // cost pile, income pile
export const ANCHORS = {
  out: [-4.5, 3.0, 7.5], few: [-4.5, 2.2, 8.6], invest: [3.2, 3.6, 10], tower: [0, 9.5, 0],
  cdoc: [CX, 1.6, PZ], cnur: [CX, 2.9, PZ], cpow: [CX, 4.2, PZ], cair: [CX, 5.6, PZ], cost: [CX, 5.7, PZ], inc: [IX, 1.8, PZ], inc75: [IX, 5.7, PZ], incTop: [IX, 7.6, PZ], even: [bx, 5.8, PZ + 1], one: [bx - 9.9, 1.8, bz - 6.2], half: [bx - 5.5, 1.6, bz + 4], full: [bx, 1.6, bz + 4],
  l1: [px - 6, 2.4, pz - 11.6], l2: [px + 6, 2.4, pz - 11.6], y1: [px - 6, 2.4, pz + 12.6], y2: [px + 6, 2.4, pz + 12.6], int: [px - 6, 3.1, pz + 16.4], loss: [px + 6, 3.1, pz + 16.4],
  amb: [bx + 4, 3.6, bz + 17.8], free: [bx + 9.9, 1.6, bz + 8.5], plan: [0, 1.2, 3], who: [.2, 2.6, 6.6],
};
export const INVEST = 12, OFFX = [2.6, 5.0];

// ---- this episode's own props
export function extra({ T, scene, box, cyl, reg, paint, clamp, ease, lerp, bodyG, headG }) {
  const board = (g, [x, z], w, d, top = 'grass') => { box(g + '__soil', [x, -.9, z], [w, 1.8, d], 'soil', .25); box(g + '__soilband', [x, -1.55, z], [w + .05, .5, d + .05], 'soil2', .2); box(g + '__top', [x, .06, z], [w - .4, .12, d - .4], top, .04); };
  const coin = c => { const m = new T.MeshStandardMaterial({ color: c, roughness: .42, metalness: .25 }), o = new T.Group(), a = new T.Mesh(coin.g ??= new T.CylinderGeometry(1, 1, 1, 40), m), b = new T.Mesh(coin.e ??= new T.TorusGeometry(.86, .06, 8, 40).rotateX(Math.PI / 2).translate(0, .5, 0), m); for (const q of [a, b]) { q.castShadow = q.receiveShadow = true; o.add(q); } o.visible = false; scene.add(o); return o; };
  const GOLD = ['#F2B632', '#E09E1C'], all = [], coins = (n, c) => [...Array(n)].map((_, i) => { const o = coin(c || GOLD[i % 2]); all.push(o); return o; }), put = (o, x, y, z, r, h) => { o.visible = true; o.position.set(x, y + h / 2, z); o.scale.set(r, h, r); };
  const since = (t, t0, d = .3) => clamp((t - t0) / d), fall = u => (1 - u) * (1 - u) * 5;

  // ---- a, b: money pours out of the door; then the investment, 12 stacks of 100 million each
  const flow = coins(16), heap = coins(16), inv = coins(48);

  // ---- c, d, f: 150 beds, a cost pile that never moves and an income pile that follows the patients
  board('beds', BEDS, 25, 43); box('beds__floor', [bx, .2, bz + 4.2], [23.4, .2, 24.4], '#E9F1F0', .05); box('beds__pads', [bx, .14, PZ], [20, .1, 5.4], '#CFE6A8', .04);
  const N = 150, M4 = new T.Matrix4(), Q = new T.Quaternion(), QL = new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, Math.PI / 2, 'YXZ')), pv = new T.Vector3(), sv = new T.Vector3(), col = new T.Color();
  const inst = (g, c) => { const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: c, roughness: .7 }), N); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
  const at0 = i => { const c = Math.floor(i / 15), r = i % 15; return [bx - 9.9 + c * 2.2, bz - 6.2 + r * 1.5]; };         // bed i: columns fill from the left, so 75 beds are exactly the left half
  const frame = inst(new T.BoxGeometry(1.8, .3, 1.0), '#FFFFFF'), hd = inst(new T.BoxGeometry(.12, .62, 1.05), '#2BA3A8'), body = inst(bodyG.clone().rotateZ(Math.PI / 2), '#1C8C93'), head = inst(headG, '#E8B48C');
  for (let i = 0; i < N; i++) { const [x, z] = at0(i); frame.setMatrixAt(i, M4.makeTranslation(x, .5, z)); hd.setMatrixAt(i, M4.makeTranslation(x - .92, .62, z)); }
  const costC = ['#2B6FC4', '#D9574A', '#8A63D2', '#24949B'], cost = costC.flatMap(c => coins(3, c)), income = coins(24), reserve = coins(12, '#4FA3E0');
  const bar = new T.Mesh(new T.BoxGeometry(17.5, .14, .5), new T.MeshStandardMaterial({ color: '#C4490E', emissive: '#C4490E', emissiveIntensity: .3 })); bar.castShadow = true; scene.add(bar);
  const wordsC0 = [.82, 1.76, 2.73, 3.25].map(x => at.c0 + x), fillAll = at.c1 + .95, back1 = at.c1 + 3.0, few = at.c3 + .1, grow = at.d0 + 1.2, even = at.d2 + 2.3, more = at.d4 + .9;
  const occ = t => {                                                                     // patients in beds at film time t
    if (t >= C.f) return lerp(100, 150, ease(since(t, at.f0 + 1.2, 1.4))) - (t >= at.f1 + 1.6 ? 25 * ease(since(t, at.f1 + 1.6, .9)) : 0);
    if (t < fillAll) return t < at.c1 - .1 ? 0 : 1;
    if (t < few) return t < back1 ? lerp(1, 150, ease(since(t, fillAll, .9))) : lerp(150, 12, ease(since(t, back1, .8)));
    return lerp(12, 75, ease(since(t, grow, even - grow))) + 25 * ease(since(t, more, 1.4)); };
  // ambulance: a white box van with an orange stripe, no cross
  const van = new T.Group(), vb = (p, q, c) => { const m = new T.Mesh(new T.BoxGeometry(...q), paint(c)); m.position.set(...p); m.castShadow = m.receiveShadow = true; van.add(m); return m; };
  vb([0, 1.25, 0], [4.2, 1.9, 2.0], 'white'); vb([2.6, .95, 0], [1.3, 1.3, 1.9], 'white'); vb([2.95, 1.3, 0], [.7, .55, 1.92], 'winband'); vb([0, 1.0, 0], [4.24, .32, 2.04], '#FF8A3D'); const lampM = new T.MeshStandardMaterial({ color: '#3E7BFF', emissive: '#3E7BFF', emissiveIntensity: .6 }), lamp = new T.Mesh(new T.BoxGeometry(.5, .28, 1.2), lampM); lamp.position.set(1.4, 2.35, 0); van.add(lamp);
  for (const x of [-1.3, 2.3]) for (const z of [-.95, .95]) { const m = new T.Mesh(new T.CylinderGeometry(.42, .42, .3, 24).rotateX(Math.PI / 2), paint('dark')); m.position.set(x, .42, z); van.add(m); } van.scale.setScalar(1.15); scene.add(van);

  // ---- e: pay the 1,200 million back, 100 or 200 million a year
  board('pay', PAY, 25, 42, '#CFE6A8'); const slot = (l, i) => [px + (l ? 6 : -6) + (i % 2 ? 1.9 : -1.9), pz - 8 + Math.floor(i / 2) * 3.4];
  for (const l of [0, 1]) { box(`pay__pad${l}`, [px + (l ? 6 : -6), .16, pz + .5], [9.4, .14, 21.6], '#E9F1F0', .05); for (let i = 0; i < 12; i++) { const [x, z] = slot(l, i); cyl(`pay__s${l}_${i}`, [x, .25, z], 1.5, .1, '#A9BCC2'); } }
  const lane = [0, 1].map(() => coins(12)), extraC = [coins(4, '#D9574A'), coins(4, '#D9574A')];
  return t => {
    let key = ''; for (const o of all) o.visible = false; bar.visible = van.visible = false;
    const show = (o, x, y, z, r, h, u) => { if (u > 0) { put(o, x, y + fall(Math.min(u, 1)), z, r, h); key += Math.min(u, 1).toFixed(2); } };
    const ward = (t >= C.c && t < C.e) || (t >= C.f && t < cF3); for (const m of [frame, hd, body, head]) m.visible = ward;
    if (t < C.b) {
      flow.forEach((o, i) => { const k = at.a0 + 1.6 + i * .24, u = since(t, k, .9), a = i % 4, X = 0 + a * 2.6, Z = 10 + (a % 2) * 1.3; if (u > 0 && u < 1) { put(o, lerp(-4.5, X, u), lerp(1.4, .3, u) + Math.sin(u * Math.PI) * 3.2, lerp(6, Z, u), .85, .3); key += u.toFixed(3); } if (u >= 1) { put(heap[i], X, .12 + Math.floor(i / 4) * .32, Z, .85, .3); key += 'h' + i; } });
    } else if (t < C.c) inv.forEach((o, i) => { const st = Math.floor(i / 4), x = -3 + (st % 6) * 2.3, z = 9.2 + Math.floor(st / 6) * 2.5; show(o, x, .12 + (i % 4) * .4, z, 1.02, .38, since(t, at.b1 + 1.6 + st * .09 + (i % 4) * .04)); });
    if (ward) {
      const n = occ(t); key += n.toFixed(2);
      for (let i = 0; i < N; i++) { const [x, z] = at0(i), u = clamp(n - i), S = 1.25 * Math.max(.001, u); body.setMatrixAt(i, M4.compose(pv.set(x + .1, .82 + (1 - u) * 1.2, z), Q, sv.setScalar(S))); head.setMatrixAt(i, M4.compose(pv.set(x - .58, .86 + (1 - u) * 1.2, z), Q, sv.setScalar(S * 1.05)));
        const spare = t >= at.f1 + 1.6 && i >= 125; frame.setColorAt(i, col.set(spare ? '#FFD65A' : '#FFFFFF')); }
      frame.instanceColor.needsUpdate = body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;
      const late = t >= C.f; cost.forEach((o, i) => show(o, CX, .2 + i * H, PZ, 2.1, H - .02, late ? 1 : since(t, wordsC0[Math.floor(i / 3)] + (i % 3) * .07)));
      const paid = t >= few - .6 || late ? n * 12 / 75 : 0, L = Math.floor(paid + .001); income.forEach((o, i) => { const u = clamp(paid - i); if (u > .02) { put(o, IX, .2 + i * H, PZ, 2.1, (H - .02) * u); } }); key += paid.toFixed(3);
      if (!late && t >= at.c4 + .6) { let y = .2 + paid * H; const top = .2 + 12 * H; reserve.forEach((o, i) => { const u = since(t, at.c4 + .8 + i * .08), h = Math.min(H, top - y); if (u > 0 && h > .02) { put(o, IX, y + fall(u), PZ, 2.0, h - .015); key += u.toFixed(2) + h.toFixed(3); } y += h; }); }
      if (!late && t >= at.d3) { const u = ease(since(t, at.d3, .6)); bar.visible = u > .01; bar.scale.x = Math.max(.01, u); bar.position.set(bx, .2 + 12 * H + .05, PZ + 2.1); key += u.toFixed(3); }
      if (late && t >= at.f1 - .2 && t < cF3) { const u = ease(since(t, at.f1 - .2, 1.9)); van.visible = true; van.position.set(lerp(bx - 9, bx + 4, u), .12, bz + 18.6); lampM.emissiveIntensity = .5 + 1.4 * (Math.sin(t * 14) > 0); key += u.toFixed(3); }
    }
    if (t >= C.e && t < C.f) {
      lane[0].forEach((o, i) => { const [x, z] = slot(0, i); show(o, x, .3, z, 1.4, .5, since(t, Y1(i))); });
      lane[1].forEach((o, i) => { const [x, z] = slot(1, i); show(o, x, .3, z, 1.4, .5, since(t, Y2(Math.floor(i / 2)))); });
      extraC.forEach((q, l) => q.forEach((o, i) => show(o, px + (l ? 6 : -6), .14 + i * .5, pz + 15.6, 1.5, .48, since(t, at.e2 + (l ? 1.5 : .5) + i * .08))));
    }
    return key;
  };
}
export const Y1 = i => at.e0 + 1.0 + i * .2, Y2 = i => at.e1 + .75 + i * .2;                 // the moment each year's money lands
