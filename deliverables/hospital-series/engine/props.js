// Shared toy props for an episode's extra(kit): people by role, beds, vans, walls, dotted trails, and one timeline that moves them.
// const P = props(kit); P.show(obj, t0, t1, how) for things that stand still, P.actor(obj, keys, opts) for things that move; return P.draw from extra().
export const ROLE = { owner: ['#7B5CC4'], doctor: ['#FFFFFF'], nurse: ['#24949B'], clerk: ['#C45A95'], tech: ['#8A63D2'], visitor: ['#7FA88B'], fever: ['#6E8FD8'], rider: ['#FF8A3D'], sick: ['#D9574A'], guest: ['#C98A4B'], granny: ['#E0A21B'], kid: ['#D9574A'], refer: ['#5B7FB8'], five: ['#3FA35B'] };
export function props({ T, scene, box, cyl, paint, clamp, ease, lerp, bodyG, headG }) {
  const items = [], actors = [], hooks = [], unit = new T.BoxGeometry(1, 1, 1), since = (t, t0, d = .3) => clamp((t - t0) / d);
  const mesh = (g, c) => { const m = new T.Mesh(g, typeof c === 'string' ? paint(c) : c); m.castShadow = m.receiveShadow = true; return m; };
  const group = f => { const o = new T.Group(); f?.(o, (g, c, x = 0, y = 0, z = 0) => { const m = mesh(g, c); m.position.set(x, y, z); o.add(m); return m; }, (p, q, c) => { const m = mesh(unit, c); m.position.set(...p); m.scale.set(...q); o.add(m); return m; }); o.visible = false; scene.add(o); return o; };
  const at = (o, x, y, z, face = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = face * Math.PI / 180; o.scale.setScalar(s); return o; };
  const cube = ([x, y, z], [w, h, d], c, face = 0) => { const o = group((_, __, b) => b([0, h / 2, 0], [w, h, d], c)); at(o, x, y - h / 2, z, face); o.userData.w = w; o.userData.d = d; return o; };
  // people: scale 1 is about 0.95 high
  const looks = (o, add, role, y = 0) => {};
  const person = (role, s = 2) => { const o = group((o, add) => {
    const [c] = ROLE[role], old = role === 'granny', kid = role === 'kid', k = kid ? .78 : 1;
    const b = add(bodyG, c, 0, kid ? .26 : old ? .33 : .34, 0); b.scale.setScalar(k); if (old) b.rotation.x = .28;
    add(headG, '#E8B48C', 0, kid ? .6 : old ? .74 : .78, old ? .14 : 0).scale.setScalar(kid ? .92 : 1);
    const h = add(headG, old ? '#F4F4F2' : ['owner', 'refer'].includes(role) ? '#5A5F66' : '#3A2A22', 0, kid ? .635 : old ? .775 : .81, old ? .095 : -.035); h.scale.setScalar(kid ? .95 : 1.04);
    if (old) { add(new T.SphereGeometry(.07, 16, 12), '#F4F4F2', 0, .86, -.05); add(new T.CylinderGeometry(.022, .022, .6, 8), 'steel', -.25, .3, .3).rotation.x = -.12; add(new T.CapsuleGeometry(.045, .22, 4, 8), c, -.2, .5, .2).rotation.x = 1.1; }
    if (role === 'doctor') add(new T.TorusGeometry(.11, .02, 8, 24).rotateX(1.2), '#3E4A52', 0, .58, .08);
    if (role === 'nurse') { const n = add(new T.CylinderGeometry(.1, .12, .08, 20), '#FFFFFF', 0, .95, 0); n.scale.set(1, 1, .8); }
  }); o.scale.setScalar(s); o.userData.s = s; o.userData.walks = true; return o; };
  // a wheeled bed; head end points along +z; pushers walk behind it
  const bed = (role, { s = 2, push = 0, empty = false } = {}) => { const o = group((o, add, b) => {
    b([0, .36, 0], [.62, .12, 1.3], '#FFFFFF'); b([0, .27, 0], [.54, .07, 1.2], 'steel'); b([0, .55, .66], [.62, .4, .05], 'teal'); b([0, .45, .45], [.42, .08, .28], '#DDE8EA'); for (const x of [-.24, .24]) for (const z of [-.5, .5]) b([x, .13, z], [.06, .26, .06], 'steel');
    if (!empty) { const y = .58; add(bodyG, ROLE[role][0], 0, y, 0).rotation.x = Math.PI / 2; add(headG, '#E8B48C', 0, y + .04, .46); add(headG, role === 'granny' ? '#F4F4F2' : '#3A2A22', 0, y + .02, .51).scale.setScalar(1.02); b([0, y + .02, -.22], [.44, .24, .62], 'teal2'); }
    for (let i = 0; i < push; i++) { const x = push > 1 ? (i - .5) * .5 : 0; add(bodyG, ROLE.nurse[0], x, .34, -.95); add(headG, '#E8B48C', x, .78, -.95); add(headG, '#3A2A22', x, .81, -.985).scale.setScalar(1.03); }
  }); o.scale.setScalar(s); o.userData.s = s; return o; };
  // vehicles point along +z
  const lampM = new T.MeshStandardMaterial({ color: '#3E7BFF', emissive: '#3E7BFF', emissiveIntensity: .6 });
  const wheels = (add, W, zs) => { for (const x of [-W, W]) for (const z of zs) add(new T.CylinderGeometry(.42, .42, .3, 24).rotateZ(Math.PI / 2), 'dark', x, .42, z); };
  const van = (s = 1.1) => { const o = group((o, add, b) => { b([0, 1.3, -.2], [2, 2, 4.2], 'white'); b([0, .95, 2.4], [1.9, 1.3, 1.2], 'white'); b([0, 1.3, 2.75], [1.92, .55, .62], 'winband'); b([0, 1.0, -.2], [2.04, .32, 4.24], '#FF8A3D'); const l = add(new T.BoxGeometry(1.2, .28, .5), lampM, 0, 2.45, 1.2); wheels(add, .95, [-1.4, 2.1]); }); o.scale.setScalar(s); o.userData.s = s; o.userData.van = true; return o; };
  const car = (c, s = 1) => { const o = group((o, add, b) => { b([0, .8, 0], [1.8, .8, 3.8], c); b([0, 1.45, -.2], [1.6, .7, 2], 'winband'); b([0, 1.82, -.2], [1.6, .1, 2], c); wheels(add, .88, [-1.2, 1.2]); }); o.scale.setScalar(s); o.userData.s = s; return o; };
  const trail = (pts, t0, t1, c, { r = .22, gap = .85, until = 1e9, y = .36 } = {}) => { const P = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / gap)); for (let k = i ? 1 : 0; k <= n; k++) P.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); }
    const g = new T.CylinderGeometry(r, r, .07, 20); P.forEach(([x, z], i) => { const o = group((o, add) => add(g, c)); at(o, x, y, z); show(o, lerp(t0, t1, i / P.length), until, 'cut'); }); };
  const ringOf = (x, y, z, r, c, w = .12) => { const o = group((o, add) => add(new T.TorusGeometry(r, w, 10, 56).rotateX(Math.PI / 2), c)); return at(o, x, y, z); };
  // static object: appears at t0, leaves at t1. how: drop | rise | pop | x | z | cut
  const show = (o, t0, t1 = 1e9, how = 'drop', d = .4) => { items.push({ o, t0, t1, how, d, p: o.position.clone(), s: o.scale.clone() }); return o; };
  // moving object: keys [[t, x, y, z, face?], ...]; it turns the way it walks and stands with the last face given
  const actor = (o, keys, t0 = keys[0][0], t1 = 1e9, { face = 0, pop = false, back = false } = {}) => { actors.push({ o, keys, t0, t1, face, pop, back, s: o.userData.s || 1 }); return o; };
  const draw = t => {
    let key = ''; for (const { o } of items) o.visible = false; for (const { o } of actors) o.visible = false;
    for (const { o, t0, t1, how, d, p, s } of items) { if (t < t0 || t >= t1) continue; const u = how === 'cut' ? 1 : since(t, t0, d), e = ease(u); if (u <= 0 && how !== 'cut') continue; o.visible = true; o.position.copy(p); o.scale.copy(s);
      if (how === 'drop') o.position.y += (1 - u) * (1 - u) * 5; else if (how === 'rise') o.scale.y = s.y * Math.max(.01, e); else if (how === 'pop') o.scale.multiplyScalar(Math.max(.01, e)); else if (how === 'x') { o.scale.x = s.x * Math.max(.01, e); o.position.x -= o.userData.w / 2 * (1 - e); } else if (how === 'z') { o.scale.z = s.z * Math.max(.01, e); o.position.z += o.userData.d / 2 * (1 - e); }
      key += u.toFixed(3); }
    for (const a of actors) { if (t < a.t0 || t >= a.t1) continue; const K = a.keys; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const p = K[i], q = K[Math.min(i + 1, K.length - 1)], u = q === p ? 1 : clamp((t - p[0]) / Math.max(.001, q[0] - p[0])), e = u * u * (3 - 2 * u), o = a.o; o.visible = true;
      const dx = q[1] - p[1], dz = q[3] - p[3], mv = u > 0 && u < 1 && Math.hypot(dx, dz) > .05; o.position.set(lerp(p[1], q[1], e), lerp(p[2], q[2], e) + (mv && o.userData.walks ? Math.abs(Math.sin(t * 9 + a.t0)) * .1 : 0), lerp(p[3], q[3], e));
      const f = (u >= 1 ? q[4] : p[4]) ?? null; let last = a.face * Math.PI / 180; for (let k = 1; k <= i + (u >= 1 ? 1 : 0) && k < K.length; k++) { const X = K[k][1] - K[k - 1][1], Z = K[k][3] - K[k - 1][3]; if (Math.hypot(X, Z) > .05) last = Math.atan2(X, Z) + (a.back ? Math.PI : 0); }
      o.rotation.y = mv ? Math.atan2(dx, dz) + (a.back ? Math.PI : 0) : f != null ? f * Math.PI / 180 : last; const pp = a.pop ? ease(since(t, a.t0)) : 1; o.scale.setScalar(a.s * Math.max(.01, pp)); if (o.userData.van) lampM.emissiveIntensity = .5 + 1.4 * (Math.sin(t * 14) > 0);
      key += o.position.x.toFixed(3) + o.position.y.toFixed(3) + o.position.z.toFixed(3) + o.rotation.y.toFixed(2) + pp.toFixed(2); }
    for (const h of hooks) key += h(t) ?? ''; return key; };
  // permanent scenery, shown and hidden by SHOW through its group name g
  const board = (g, [x, z], w, d, top = 'grass') => { box(g + '__soil', [x, -.9, z], [w, 1.8, d], 'soil', .25); box(g + '__soilband', [x, -1.55, z], [w + .05, .5, d + .05], 'soil2', .2); box(g + '__top', [x, .06, z], [w - .4, .12, d - .4], top, .04); };
  let n = 0; const wall = (g, x0, z0, x1, z1, h = 2.6, c = 'white', y = .3) => box(`${g}__w${n++}`, [(x0 + x1) / 2, y + h / 2, (z0 + z1) / 2], [Math.abs(x1 - x0) + .28, h, Math.abs(z1 - z0) + .28], c, .03);
  const door = (g, x, z, w, c = 'teal', h = 2.7, y = .3, along = 'x') => { for (const s of [-1, 1]) box(`${g}__d${n++}`, along === 'x' ? [x + s * w / 2, y + h / 2, z] : [x, y + h / 2, z + s * w / 2], [.34, h, .5], c, .04); box(`${g}__d${n++}`, [x, y + h, z], along === 'x' ? [w + .34, .34, .55] : [.55, .34, w + .34], c, .04); };
  const desk = (g, x, z, w = 3, c = 'teal') => { box(`${g}__k${n++}`, [x, .9, z], [w, 1.2, 1.1], 'white', .06); box(`${g}__k${n++}`, [x, 1.55, z], [w + .25, .14, 1.35], c, .04); box(`${g}__k${n++}`, [x + w * .22, 1.95, z - .1], [.85, .6, .1], 'dark', .03); };
  const seats = (g, x, z, k = 3, c = 'teal2') => { for (let i = 0; i < k; i++) { box(`${g}__s${n++}`, [x + i * 1.25, .75, z], [1.05, .18, 1.0], c, .05); box(`${g}__s${n++}`, [x + i * 1.25, 1.25, z - .45], [1.05, .9, .14], c, .05); box(`${g}__s${n++}`, [x + i * 1.25, .5, z], [.14, .4, .8], 'steel', .02); } };
  const tree = (g, x, z, s = 1.1) => { cyl(`${g}__tr${n}`, [x, .1 + .45 * s, z], .12 * s, .9 * s, 'trunk'); cyl(`${g}__tl${n++}`, [x, .1 + 1.35 * s, z], .8 * s, 1.3 * s, n % 2 ? 'leaf' : 'leaf2', .35 * s); };
  return { T, mesh, group, at, cube, person, bed, van, car, trail, ringOf, show, actor, hooks, draw, since, board, wall, door, desk, seats, tree, ease, lerp, clamp };
}
