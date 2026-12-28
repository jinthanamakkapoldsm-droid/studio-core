// Khao Ya in 3D from real elevation data. draw(t) is a pure function of t (scene seconds, 0-20).
import * as T from 'three';
import D from './terrain-data.js';
const U = 0.01, EX = 1.5;                       // 1 unit = 100 m; heights drawn x1.5
const FOG = new T.Color('#DCEBE7'), HOT = '#FF6A3D';
const Y = m => (m - 740) * U * EX;
const R = D.route, DIST = D.dist, STEEP = DIST - 1000;
const at = d => {                               // metres along the climb -> [x, z, elevation]
  const f = Math.min(Math.max(d / DIST, 0), 1) * (R.length - 1), i = Math.min(Math.floor(f), R.length - 2), k = f - i;
  return [0, 1, 2].map(j => R[i][j] + (R[i + 1][j] - R[i][j]) * k);
};
// keyframes: t, look-at distance along route, azimuth (0 = from north), elevation angle, camera distance
const CAM = [[0,2600,-42,38,72],[5,1500,-14,32,46],[8,2000,4,27,30],[11,3500,14,24,27],[13.2,4000,44,17,22],[16.6,4430,66,13,19],[20,3100,24,31,62]];
// t, runner position
const RUN = [[0,0],[5,0],[11,STEEP],[17,DIST],[20,DIST]];
const key = (K, t, c) => {                      // monotone cubic: no overshoot, no stops at inner keys
  const n = K.length; let i = 0; while (i < n - 2 && t > K[i + 1][0]) i++;
  const sl = j => (K[j + 1][c] - K[j][c]) / (K[j + 1][0] - K[j][0]);
  const m = j => { if (j === 0 || j === n - 1) return 0; const a = sl(j - 1), b = sl(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const h = K[i + 1][0] - K[i][0], u = Math.min(Math.max((t - K[i][0]) / h, 0), 1), u2 = u * u, u3 = u2 * u;
  return (2*u3-3*u2+1)*K[i][c] + (u3-2*u2+u)*h*m(i) + (-2*u3+3*u2)*K[i+1][c] + (u3-u2)*h*m(i+1);
};
export function create(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(1080, 1920, false); r.setClearColor(FOG);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1080 / 1920, 0.5, 400);
  cam.setViewOffset(1080, 1920, 90, -210, 1080, 1920);     // subject sits below and left of centre, clear of the text
  const bin = atob(D.dem), b = new Uint8Array(bin.length); for (let i = 0; i < b.length; i++) b[i] = bin.charCodeAt(i);
  const H = new Uint16Array(b.buffer), { w, h } = D, pos = new Float32Array(w * h * 3), idx = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = j * w + i; pos[n*3] = (D.x0 + i * D.dx) * U; pos[n*3+1] = Y(H[n] * D.scale + D.min); pos[n*3+2] = (D.z0 + j * D.dz) * U;
    if (i < w - 1 && j < h - 1) idx.push(n, n + w, n + 1, n + 1, n + w, n + w + 1);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const fogU = { fog: { value: FOG }, near: { value: 30 }, far: { value: 95 } };
  scene.add(new T.Mesh(g, new T.ShaderMaterial({ uniforms: fogU,
    vertexShader: `varying vec3 n; varying float e, d; void main(){ n = normal; e = position.y/${(U*EX).toFixed(4)}+740.; vec4 v = modelViewMatrix*vec4(position,1.); d = -v.z; gl_Position = projectionMatrix*v; }`,
    fragmentShader: `uniform vec3 fog; uniform float near, far; varying vec3 n; varying float e, d;
      void main(){ vec3 N = normalize(n); float l = clamp(dot(N, normalize(vec3(-.75,.62,-.25))),0.,1.);
      vec3 c = mix(vec3(.012,.085,.070), vec3(.085,.27,.21), smoothstep(560.,1250.,e));
      c *= .25 + 1.35*l*l;
      float q = e/50., f = fwidth(q); float line = 1.-smoothstep(f*.6, f*1.6, abs(fract(q-.5)-.5));
      c = mix(c, vec3(.72,.86,.80), line*.34*(1.-smoothstep(.15,.5,f)));
      gl_FragColor = vec4(mix(c, fog, smoothstep(near, far, d)),1.);
#include <colorspace_fragment>
      }` })));
  const pts = R.map(p => new T.Vector3(p[0]*U, Y(p[2]) + .13, p[1]*U));
  const curve = new T.CatmullRomCurve3(pts);
  const mk = (rad, core, op, depth) => {
    const tg = new T.TubeGeometry(curve, 900, rad, 8), m = new T.ShaderMaterial({ transparent: op < 1, depthTest: depth, depthWrite: depth, side: T.DoubleSide,
      uniforms: { p: { value: 0 } }, vertexShader: `varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `uniform float p; varying float u; void main(){ bool done = u <= p; bool steep = u >= ${(STEEP/DIST).toFixed(5)};
        vec3 c = ${core}; gl_FragColor = vec4(c, ${op.toFixed(2)});
#include <colorspace_fragment>
        }` });
    const o = new T.Mesh(tg, m); scene.add(o); return m; };
  const hot = new T.Color(HOT), H3 = `vec3(${hot.r},${hot.g},${hot.b})`;
  const col = `(done ? (steep ? ${H3} : vec3(1.)) : vec3(.42,.58,.53))`;
  const ghost = mk(.09, col, .38, false), solid = mk(.12, col, 1, true); ghost.depthWrite = false;
  const ball = (rad, c, o) => { const m = new T.Mesh(new T.SphereGeometry(rad, 32, 20), new T.MeshBasicMaterial({ color: c, depthTest: false, transparent: true })); m.renderOrder = o; scene.add(m); return m; };
  const rim = ball(.40, '#0F4840', 5), dot = ball(.29, '#FFFFFF', 6);
  const look = new T.Vector3();
  return { draw(t) {
    const d = key(RUN, t, 1), p = at(d), L = at(key(CAM, t, 1)), az = key(CAM, t, 2) * Math.PI / 180, el = key(CAM, t, 3) * Math.PI / 180, q = key(CAM, t, 4);
    look.set(L[0]*U, Y(L[2]), L[1]*U);
    cam.position.set(look.x + Math.sin(az)*Math.cos(el)*q, look.y + Math.sin(el)*q, look.z - Math.cos(az)*Math.cos(el)*q); cam.lookAt(look);
    fogU.near.value = q * 1.1; fogU.far.value = q * 1.3 + 44;
    ghost.uniforms.p.value = solid.uniforms.p.value = d / DIST;
    const k = q / 27; rim.position.set(p[0]*U, Y(p[2]) + .13, p[1]*U); dot.position.copy(rim.position); rim.scale.setScalar(k); dot.scale.setScalar(k);
    dot.material.color.set(d > STEEP + 1 ? HOT : '#FFFFFF'); rim.material.color.set(d > STEEP + 1 ? '#FFFFFF' : '#0F4840');
    r.render(scene, cam); return { d, e: p[2] };
  } };
}
