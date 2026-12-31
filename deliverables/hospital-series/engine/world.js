// The hospital diorama in 3D. Geometry comes from the series' Blender model (hospital-series/model).
// 'story' is the episode's src/story.js (build.sh points it there); it may export extra(kit) for props of its own.
// draw(t) is a pure function of film time t : camera, what is built, day/night, fire, trucks, people. All times live in story.js.
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import BIN from '../model/hospital-mesh.bin';
import IDX from '../model/hospital-mesh.json';
import BIN2 from '../model/village-mesh.bin';
import IDX2 from '../model/village-mesh.json';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as STORY from 'story';
const never = 1e9, { SHOW, NIGHT = [[never, 1, never, 1, 0]], BLACKOUT = [never, never], FIRE = [never, never], WINDOWS = -1, GHOST = [never, never], CAM, SUN, PEOPLE, TRUCKS = [], ANCHORS, TOTAL } = STORY;
export { TOTAL };
export const at = STORY.at;

const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = x => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const WIDE = !!globalThis.WIDE, [W, H] = WIDE ? [1920, 1080] : [1080, 1920];   // set window.WIDE = 1 before loading for a 16:9 picture
const lerp = (a, b, k) => a + (b - a) * k;

// Tilt-shift + vignette + grain, done after tone mapping so it reads like a miniature photo
const Lens = {
  uniforms: { tDiffuse: { value: null }, focus: { value: .62 }, band: { value: .2 }, amt: { value: 1.0 }, seed: { value: 0 }, res: { value: new T.Vector2(W, H) } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float focus,band,amt,seed;uniform vec2 res;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
  void main(){float d=clamp((abs(vUv.y-focus)-band)/.35,0.,1.);float r=d*d*amt;vec4 c=vec4(0.);float w=0.;
  if(r*6.<.35){c=texture2D(tDiffuse,vUv);w=1.;}else
  for(int i=0;i<22;i++){float a=float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/22.);c+=texture2D(tDiffuse,vUv+o*r*vec2(1.,res.x/res.y)/res.x*6.);w+=1.;}
  c/=w;vec2 q=vUv-.5;c.rgb*=1.-.12*dot(q*vec2(1.1,.8),q*vec2(1.1,.8))*2.;c.rgb+=(h(vUv*res)-.5)*.012;gl_FragColor=vec4(c.rgb,1.);}`,
};

// Ambient occlusion from the depth buffer: darkens corners and contact lines like a soft Cycles render
class AO extends Pass {
  constructor(cam) { super(); this.cam = cam;
    this.m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tC: { value: null }, tD: { value: null }, inv: { value: new T.Matrix4() }, pr: { value: new T.Matrix4() } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D tC,tD;uniform mat4 inv,pr;varying vec2 vUv;
      vec3 P(vec2 u){vec3 n=vec3(u,texture2D(tD,u).x)*2.-1.;float z=-pr[3][2]/(n.z+pr[2][2]);return vec3((n.xy+vec2(pr[2][0],pr[2][1]))*-z/vec2(pr[0][0],pr[1][1]),z);}
      void main(){vec4 c=texture2D(tC,vUv);float d=texture2D(tD,vUv).x;if(d>=.99999){gl_FragColor=c;return;}
      vec3 p=P(vUv);vec2 e=vec2(1./${W}.,1./${H}.);
      vec3 a=P(vUv+vec2(e.x,0.))-p,b=p-P(vUv-vec2(e.x,0.)),g=P(vUv+vec2(0.,e.y))-p,h=p-P(vUv-vec2(0.,e.y));
      vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(g.z)<abs(h.z)?g:h));
      float R=.9,o=0.;float r0=clamp(R*pr[1][1]/-p.z*.5,.004,.12);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
      for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float t=j+float(i)*2.39996;vec2 u=vUv+vec2(cos(t)*${(H / W).toFixed(4)},sin(t))*r0*sqrt(f);
      vec3 v=P(u)-p;float l=length(v);o+=max(dot(n,v)/(l+.0001)-.12,0.)*smoothstep(R*1.6,0.,l);}
      gl_FragColor=vec4(c.rgb*pow(clamp(1.-o/14.*2.6,0.,1.),1.25),c.a);}` });
    this.q = new FullScreenQuad(this.m); }
  render(r, w, rd) { const u = this.m.uniforms; u.tC.value = rd.texture; u.tD.value = rd.depthTexture; u.inv.value.copy(this.cam.projectionMatrixInverse); u.pr.value.copy(this.cam.projectionMatrix);
    r.setRenderTarget(this.renderToScreen ? null : w); this.q.render(r); }
}

export function create(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(W, H, false);
  r.shadowMap.enabled = true; r.shadowMap.type = T.VSMShadowMap; r.shadowMap.autoUpdate = false; let shadowKey = '';
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .92;
  const scene = new T.Scene();
  const SKY = new T.Color('#A9DDF0').multiplyScalar(1.9), NIGHT_SKY = new T.Color('#1B2E46');
  scene.background = SKY.clone();
  const cam = new T.PerspectiveCamera(32, 1080 / 1920, 1, 400);
  if (WIDE) cam.setViewOffset(1080, 1920, -562, 330, 2204, 1240); else cam.setViewOffset(1080, 1920, 0, -230, 1080, 1920);              // model sits low, sky above holds the text

  const hemi = new T.HemisphereLight('#EAF6FF', '#A8957A', 1.35); scene.add(hemi);
  const sun = new T.DirectionalLight('#FFE9C8', 2.6); sun.position.set(-26, 40, 22); scene.add(sun); scene.add(sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 9; sun.shadow.blurSamples = 16; sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 10, far: 130 });
  const fireLight = new T.PointLight('#FF6A2A', 0, 9, 1.6); fireLight.position.set(-1.3, 4.7, .6); scene.add(fireLight);
  const genLight = new T.PointLight('#FFD27A', 0, 8, 1.5); genLight.position.set(10, 2.2, 3.5); scene.add(genLight);

  // geometry: one BufferGeometry per Blender object, grouped by the name before "__"
  const mats = {}, groups = {}, parts = {};
  const reg = (name, g, material, mat = '') => {
    g.computeBoundingBox();
    const mesh = new T.Mesh(g, material);
    const inside = /^(f\d__(slab|back|left|right|bed|div|blanket|desk)|or__)/.test(name);   // rooms glow warm when the power is on
    if (inside) { mesh.material = material.clone(); mesh.material.emissive = material.color.clone().multiply(new T.Color('#FFE3B8')); mesh.userData.room = true; }
    mesh.castShadow = !(mat === 'glass' || mat === 'panel'); mesh.receiveShadow = true;
    const key = name.split('__')[0];
    if (!groups[key]) { groups[key] = new T.Group(); scene.add(groups[key]); }
    // pivot each part at its own base so it can drop in and settle
    const bb = g.boundingBox, base = new T.Vector3((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2);
    g.translate(-base.x, -base.y, -base.z); mesh.position.copy(base);
    mesh.name = name; groups[key].add(mesh); parts[name] = mesh; mesh.userData.base = base.clone();
    return mesh;
  };
  for (const [bin, idx] of [[BIN, IDX], [BIN2, IDX2]]) {
  const f32 = new Float32Array(bin.buffer, bin.byteOffset, bin.byteLength / 4);
  for (const [name, m] of Object.entries(idx.materials)) {
    const c = new T.Color().setRGB(...m.c);
    mats[name] = new T.MeshStandardMaterial({ color: c, roughness: m.r, metalness: m.m, transparent: m.a < 1, opacity: m.a, depthWrite: m.a >= 1,
      emissive: m.e ? c : new T.Color(0), emissiveIntensity: m.e ? m.e * .35 : 0 });
  }
  for (const [name, mat, start, n] of idx.objects) {
    const g = new T.BufferGeometry(), a = f32.subarray(start * 6, (start + n) * 6);
    const ib = new T.InterleavedBuffer(a, 6);
    g.setAttribute('position', new T.InterleavedBufferAttribute(ib, 3, 0)); g.setAttribute('normal', new T.InterleavedBufferAttribute(ib, 3, 3));
    reg(name, g, (mat === 'win' || mat === 'truck' || mat === 'lampw' || mat === 'panel' || mat === 'red' || mat === 'orange' || mat === 'yellow' || mat === 'blueline' || (STORY.GHOST && /^(f\d|roof)__/.test(name))) ? mats[mat].clone() : mats[mat], mat);
  }
  }

  // little people: capsule body + head, no faces
  const pmat = { patient: new T.MeshStandardMaterial({ color: '#F3F1EC', roughness: .7 }), staff: new T.MeshStandardMaterial({ color: '#1C8C93', roughness: .7 }), officer: new T.MeshStandardMaterial({ color: '#2F4E86', roughness: .7 }), owner: new T.MeshStandardMaterial({ color: '#7B5CC4', roughness: .7 }),
    town: new T.MeshStandardMaterial({ color: '#7FA88B', roughness: .7 }), town2: new T.MeshStandardMaterial({ color: '#6E8FD8', roughness: .7 }),
    metal: new T.MeshStandardMaterial({ color: '#7C8A94', roughness: .5 }), skin: new T.MeshStandardMaterial({ color: '#E8B48C', roughness: .8 }),
    granny: new T.MeshStandardMaterial({ color: '#E0A21B', roughness: .7 }), kid: new T.MeshStandardMaterial({ color: '#D9574A', roughness: .7 }), hair: new T.MeshStandardMaterial({ color: '#F4F4F2', roughness: .9 }), darkhair: new T.MeshStandardMaterial({ color: '#3A2A22', roughness: .9 }), bin: new T.MeshStandardMaterial({ color: '#FF8A3D', roughness: .6 }) };
  const bodyG = new T.CapsuleGeometry(.17, .34, 4, 12), headG = new T.SphereGeometry(.15, 24, 16), bedG = new T.BoxGeometry(.6, .12, 1.25), blanketG = new T.BoxGeometry(.42, .26, .6), legG = new T.CylinderGeometry(.04, .04, .3, 10);
  const people = PEOPLE.map(p => {
    const o = new T.Group(), add = (g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; o.add(q); return q; };
    const gr = p.kind.startsWith('granny'), hair = (x, y, z) => { add(headG, pmat.hair, x, y, z).scale.setScalar(1.06); };
    if (/Bed$|Lying$/.test(p.kind)) {                              // travels along +z; a nurse pushes from behind
      const bed = p.kind.endsWith('Bed'), y = bed ? .5 : .08;
      add(bodyG, gr ? pmat.granny : pmat.patient, 0, y + .1, 0).rotation.x = Math.PI / 2; add(headG, pmat.skin, 0, y + .16, .46); if (gr) hair(0, y + .13, .52);
      add(blanketG, pmat.staff, 0, y + .12, -.2);
      if (bed) { add(bedG, pmat.patient, 0, .36, 0); for (const [x, z] of [[-.24, -.5], [.24, -.5], [-.24, .5], [.24, .5]]) add(legG, pmat.metal, x, .15, z); add(bodyG, pmat.staff, 0, .34, -.95); add(headG, pmat.skin, 0, .78, -.95); }
    } else if (p.kind === 'cart') {                                // orange waste bin on wheels, pushed by staff
      add(new T.BoxGeometry(.6, .6, .7), pmat.bin, 0, .45, .3); add(new T.BoxGeometry(.66, .08, .76), pmat.metal, 0, .78, .3); add(bodyG, pmat.staff, 0, .34, -.45); add(headG, pmat.skin, 0, .78, -.45);
    } else if (gr) {                                               // leans forward on a stick; white hair in a bun
      add(bodyG, pmat.granny, 0, .33, 0).rotation.x = .28; add(headG, pmat.skin, 0, .74, .14); hair(0, .775, .095); add(new T.SphereGeometry(.07, 16, 12), pmat.hair, 0, .86, -.05);
      const c = add(new T.CylinderGeometry(.022, .022, .6, 8), pmat.metal, -.25, .3, .3); c.rotation.x = -.12; const h = add(new T.CapsuleGeometry(.045, .22, 4, 8), pmat.granny, -.2, .5, .2); h.rotation.x = 1.1;
    } else if (p.kind === 'kid') {
      add(bodyG, pmat.kid, 0, .26, 0).scale.setScalar(.78); add(headG, pmat.skin, 0, .6, 0).scale.setScalar(.92); add(headG, pmat.darkhair, 0, .635, -.03).scale.setScalar(.95);
    } else { add(bodyG, pmat[p.kind], 0, .34, 0); add(headG, pmat.skin, 0, .78, 0); }
    if (p.scale) o.scale.setScalar(p.scale); o.visible = false; scene.add(o); return { ...p, o };
  });

  // the episode's own props. box/cyl take the centre and full size; parts obey SHOW by name like everything else
  const cmat = {}, paint = c => cmat[c] ??= mats[c] || new T.MeshStandardMaterial({ color: c, roughness: .7 });
  const kit = { T, scene, reg, paint, mats, parts, groups, clamp, ease, lerp, bodyG, headG,
    box: (n, [x, y, z], [w, h, d], c, r = .05) => reg(n, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)).translate(x, y, z), paint(c)),
    cyl: (n, [x, y, z], rad, h, c, top = rad) => reg(n, new T.CylinderGeometry(top, rad, h, 32).translate(x, y, z), paint(c)),
    truck: tint => { const o = groups.truck.clone(); o.traverse(m => { if (m.isMesh && /body|cab|bed/.test(m.name)) { m.material = m.material.clone(); m.material.color.set(tint); } }); scene.add(o); return o; } };
  const extra = STORY.extra ? STORY.extra(kit) : null;

  // pickups: copies of the truck group
  const trucks = TRUCKS.map(k => { const o = groups.truck.clone(); o.traverse(m => { if (m.isMesh && k.tint && /body|cab|bed/.test(m.name)) { m.material = m.material.clone(); m.material.color.set(k.tint); } }); scene.add(o); return { ...k, o }; });
  scene.remove(groups.truck); for (const n of Object.keys(parts)) if (n.startsWith('truck__')) delete parts[n];
  const headlamp = new T.SpotLight('#FFE9B0', 0, 14, .5, .6, 1.2); scene.add(headlamp, headlamp.target);
  // flames
  const flameM = ['#FF7A1F', '#FFC23D'].map(c => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .45 }));
  const flames = [...Array(7)].map((_, i) => { const m = new T.Mesh(new T.ConeGeometry(.2 - (i % 2) * .06, .8, 14), flameM[i % 2]); m.geometry.translate(0, .4, 0); m.position.set(-1.9 + (i % 4) * .36, 4.05, .2 + Math.floor(i / 4) * .55 + (i % 2) * .15); scene.add(m); return m; });

  // post
  const comp = new EffectComposer(r, new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(W, H, T.UnsignedIntType) })); comp.setPixelRatio(1); comp.setSize(W, H);
  comp.addPass(new RenderPass(scene, cam)); comp.addPass(new AO(cam));
  const bloom = new UnrealBloomPass(new T.Vector2(W / 2, H / 2), .22, .4, 1.6); comp.addPass(bloom); bloom.setSize(W / 2, H / 2);
  comp.addPass(new OutputPass());
  const lens = new ShaderPass(Lens); comp.addPass(lens);

  const camAt = t => {                                  // keyframes: [t, tx,ty,tz, azimuth deg, elevation deg, distance, cut?]
    let i = 0; while (i < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
    const a = CAM[i], b = CAM[Math.min(i + 1, CAM.length - 1)];
    const k = b === a || b[7] ? 0 : ease(clamp((t - a[0]) / (b[0] - a[0])));
    const v = [1, 2, 3, 4, 5, 6].map(j => lerp(a[j], b[j], k));
    const az = v[3] * Math.PI / 180, el = v[4] * Math.PI / 180;
    return { tgt: new T.Vector3(v[0], v[1], v[2]), pos: new T.Vector3(v[0] + v[5] * Math.sin(az) * Math.cos(el), v[1] + v[5] * Math.sin(el), v[2] + v[5] * Math.cos(az) * Math.cos(el)) };
  };
  const win = (w, t) => clamp((t - w[0]) / w[1]) * (1 - clamp((t - w[2]) / (w[3] || .5)));
  const shown = (name, key, t) => { const l = SHOW[name] || SHOW[key]; return l ? Math.max(0, ...l.map(w => win(w, t))) : 1; };
  const tmp = new T.Vector3();

  return { draw(t) {
    for (const [name, mesh] of Object.entries(parts)) {
      const key = name.split('__')[0], p = shown(name, key, t), flat = key === 'plan' || key === 'site';
      mesh.visible = p > .001;
      if (!mesh.visible) continue;
      const k = back(p), drop = flat ? 0 : (1 - k) * 5;
      mesh.position.set(mesh.userData.base.x, mesh.userData.base.y + drop, mesh.userData.base.z);
      mesh.scale.set(1, flat ? 1 : Math.max(.02, Math.min(k, 1.15)), 1);
    }
    const ghost = t >= GHOST[0] && t < GHOST[1];
    if (STORY.GHOST) for (const [name, mesh] of Object.entries(parts)) if (/^(f\d|roof)__/.test(name)) { const m = mesh.material; if (m.transparent !== (ghost || m.userData.a0 < 1)) m.needsUpdate = true; m.userData.a0 ??= m.opacity; m.transparent = ghost || m.userData.a0 < 1; m.opacity = ghost ? .3 : m.userData.a0; mesh.castShadow = !ghost; }
    // day / night
    const night = Math.max(...NIGHT.map(n => win(n, t) * n[4])), blackout = t >= BLACKOUT[0] && t < BLACKOUT[1] ? 1 : 0;
    scene.background.copy(SKY).lerp(NIGHT_SKY, night);
    hemi.intensity = lerp(1.35, .8, night) * (blackout ? .75 : 1); sun.intensity = lerp(2.6, .5, night);
    for (const [name, mesh] of Object.entries(parts)) {
      const m = mesh.material;
      if (mesh.userData.room) m.emissiveIntensity = lerp(.16, .42, night) * (1 - blackout);
      if (/__win\d/.test(name) && m.emissive && !name.startsWith('f')) { const n = name.startsWith('nb__win') && t >= WINDOWS - .2 ? clamp((t - WINDOWS - .25 * +name[7]) / .2) : 1; m.emissiveIntensity = (.25 + night * 1.3) * n; }
      if (name.includes('__light')) m.emissiveIntensity = (.6 + night * 1.4) * (1 - blackout);
    }
    genLight.visible = night > 0 && t >= BLACKOUT[1]; genLight.intensity = night * (14 + Math.sin(t * 40) * 1.5);
    // fire on floor 4, left of the smoke barrier
    const fire = clamp((t - FIRE[0]) / .5) * (1 - clamp((t - FIRE[1]) / .3));
    fireLight.visible = fire > 0; fireLight.intensity = fire * (22 + 5 * Math.sin(t * 23) + 3 * Math.sin(t * 37.1));
    flames.forEach((m, i) => { m.visible = fire > .01; m.scale.set(1, fire * (.75 + .3 * Math.sin(t * 13 + i * 2.1) + .12 * Math.sin(t * 29 + i)), 1); });
    // trucks
    let lit = null;
    for (const k of trucks) {
      k.o.visible = t >= k.show[0] && t < k.show[1]; if (!k.o.visible) continue;
      const u = clamp((t - k.t0) / (k.t1 - k.t0)), f = k.linear ? u : u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
      k.o.position.set(...[0, 1, 2].map(j => lerp(k.from[j], k.to[j], f))); k.o.position.y += u > 0 && u < 1 ? Math.abs(Math.sin(t * 17)) * .03 : 0; lit = k.o;
    }
    headlamp.visible = !!lit && night > .05;
    if (headlamp.visible) { headlamp.intensity = 60 * night; headlamp.position.set(lit.position.x + 1.4, .9, lit.position.z); headlamp.target.position.set(lit.position.x + 8, 0, lit.position.z); headlamp.target.updateMatrixWorld(); }
    // people
    for (const p of people) {
      const k = clamp((t - p.t0) / (p.t1 - p.t0)); p.o.visible = t >= p.t0 && t < p.t2;
      if (!p.o.visible) continue;
      const path = p.path; p.len ??= path.slice(1).map((b, i) => Math.hypot(b[0] - path[i][0], b[1] - path[i][1], b[2] - path[i][2]) + 1e-6);
      let d = (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)) * .5 + k * .5; d *= p.len.reduce((a, b) => a + b);
      let i = 0; while (i < p.len.length - 1 && d > p.len[i]) d -= p.len[i++];
      const u = clamp(d / p.len[i]);
      p.o.position.set(...[0, 1, 2].map(j => lerp(path[i][j], path[i + 1][j], u)));
      p.o.position.y += Math.abs(Math.sin(t * (p.kind === 'granny' ? 5 : 9) + p.t0)) * .05 * (k > 0 && k < 1 && !/Bed|Lying|cart/.test(p.kind));
      p.o.rotation.y = p.face != null ? p.face * Math.PI / 180 : Math.atan2(path[i + 1][0] - path[i][0], path[i + 1][2] - path[i][2]) + (k >= 1 && p.turn ? p.turn * Math.PI / 180 : 0);
    }
    const xkey = extra ? extra(t) : '';
    // camera
    const c = camAt(t); cam.position.copy(c.pos); cam.lookAt(c.tgt);
    const sc = SUN.filter(q => q[0] <= t).pop() || SUN[0]; sun.target.position.set(sc[1], 0, sc[2]); sun.position.set(sc[1] - 26, 40, sc[2] + 22);
    lens.uniforms.seed.value = Math.floor(t * 30) % 97;
    // the sun never moves, so the shadow map only needs redrawing when something in the scene did
    let key = sc.join() + xkey + ghost; for (const m of Object.values(parts)) key += m.visible ? m.position.y.toFixed(4) + m.scale.y.toFixed(4) : '-';
    for (const p of people) key += p.o.visible ? p.o.position.toArray().map(v => v.toFixed(4)).join() + p.o.rotation.y.toFixed(3) : '-';
    for (const k of trucks) key += k.o.visible ? k.o.position.x.toFixed(4) : '-';
    if (key !== shadowKey) { shadowKey = key; r.shadowMap.needsUpdate = true; }
    comp.render();
    // screen positions for the HTML labels
    const out = {};
    for (const [id, p] of Object.entries(ANCHORS)) {
      tmp.set(p[0], p[1], p[2]).project(cam);
      out[id] = [(tmp.x * .5 + .5) * W, (-tmp.y * .5 + .5) * H, tmp.z < 1];
    }
    return { night, anchors: out };
  } };
}
