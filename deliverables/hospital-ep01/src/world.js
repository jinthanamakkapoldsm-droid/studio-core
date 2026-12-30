// The hospital diorama in 3D. Geometry comes from the series' Blender model (hospital-series/model).
// draw(t) is a pure function of film time t (0-60 s): camera, what is built, day/night, fire, doors, people.
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import BIN from '../../hospital-series/model/hospital-mesh.bin';
import IDX from '../../hospital-series/model/hospital-mesh.json';
import { BUILD, CAM, PEOPLE, ANCHORS } from './story.js';

const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = x => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

// Tilt-shift + vignette + grain, done after tone mapping so it reads like a miniature photo
const Lens = {
  uniforms: { tDiffuse: { value: null }, focus: { value: .62 }, band: { value: .2 }, amt: { value: 1.0 }, seed: { value: 0 }, res: { value: new T.Vector2(1080, 1920) } },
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
      vec3 p=P(vUv);vec2 e=vec2(1./1080.,1./1920.);
      vec3 a=P(vUv+vec2(e.x,0.))-p,b=p-P(vUv-vec2(e.x,0.)),g=P(vUv+vec2(0.,e.y))-p,h=p-P(vUv-vec2(0.,e.y));
      vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(g.z)<abs(h.z)?g:h));
      float R=.9,o=0.;float r0=clamp(R*pr[1][1]/-p.z*.5,.004,.12);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
      for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float t=j+float(i)*2.39996;vec2 u=vUv+vec2(cos(t)*1.7778,sin(t))*r0*sqrt(f);
      vec3 v=P(u)-p;float l=length(v);o+=max(dot(n,v)/(l+.0001)-.12,0.)*smoothstep(R*1.6,0.,l);}
      gl_FragColor=vec4(c.rgb*pow(clamp(1.-o/14.*2.6,0.,1.),1.25),c.a);}` });
    this.q = new FullScreenQuad(this.m); }
  render(r, w, rd) { const u = this.m.uniforms; u.tC.value = rd.texture; u.tD.value = rd.depthTexture; u.inv.value.copy(this.cam.projectionMatrixInverse); u.pr.value.copy(this.cam.projectionMatrix);
    r.setRenderTarget(this.renderToScreen ? null : w); this.q.render(r); }
}

export function create(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(1080, 1920, false);
  r.shadowMap.enabled = true; r.shadowMap.type = T.VSMShadowMap; r.shadowMap.autoUpdate = false; let shadowKey = '';
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .92;
  const scene = new T.Scene();
  const SKY = new T.Color('#A9DDF0').multiplyScalar(1.9), NIGHT = new T.Color('#16263A');
  scene.background = SKY.clone();
  const cam = new T.PerspectiveCamera(32, 1080 / 1920, 1, 400);
  cam.setViewOffset(1080, 1920, 0, -230, 1080, 1920);              // model sits low, sky above holds the text

  const hemi = new T.HemisphereLight('#EAF6FF', '#A8957A', 1.35); scene.add(hemi);
  const sun = new T.DirectionalLight('#FFE9C8', 2.6); sun.position.set(-26, 40, 22); scene.add(sun); scene.add(sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 9; sun.shadow.blurSamples = 16; sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 10, far: 110 });
  const fireLight = new T.PointLight('#FF6A2A', 0, 9, 1.6); fireLight.position.set(-.6, 4.6, 0); scene.add(fireLight);
  const genLight = new T.PointLight('#FFD27A', 0, 8, 1.5); genLight.position.set(10, 2.2, 3.5); scene.add(genLight);

  // geometry: one BufferGeometry per Blender object, grouped by the name before "__"
  const f32 = new Float32Array(BIN.buffer, BIN.byteOffset, BIN.byteLength / 4);
  const mats = {}, groups = {}, parts = {};
  for (const [name, m] of Object.entries(IDX.materials)) {
    const c = new T.Color().setRGB(...m.c);
    mats[name] = new T.MeshStandardMaterial({ color: c, roughness: m.r, metalness: m.m, transparent: m.a < 1, opacity: m.a, depthWrite: m.a >= 1,
      emissive: m.e ? c : new T.Color(0), emissiveIntensity: m.e ? m.e * .35 : 0 });
  }
  for (const [name, mat, start, n] of IDX.objects) {
    const g = new T.BufferGeometry(), a = f32.subarray(start * 6, (start + n) * 6);
    const ib = new T.InterleavedBuffer(a, 6);
    g.setAttribute('position', new T.InterleavedBufferAttribute(ib, 3, 0)); g.setAttribute('normal', new T.InterleavedBufferAttribute(ib, 3, 3));
    g.computeBoundingBox();
    const mesh = new T.Mesh(g, (mat === 'win' || mat === 'panel' || mat === 'red' || mat === 'orange' || mat === 'yellow' || mat === 'blueline') ? mats[mat].clone() : mats[mat]);
    const inside = /^(f\d__(slab|back|left|right|bed|div|blanket|desk)|or__)/.test(name);   // rooms glow warm when the power is on
    if (inside) { mesh.material = mats[mat].clone(); mesh.material.emissive = mats[mat].color.clone().multiply(new T.Color('#FFE3B8')); mesh.userData.room = true; }
    mesh.castShadow = !(mat === 'glass' || mat === 'panel'); mesh.receiveShadow = true;
    const key = name.split('__')[0];
    if (!groups[key]) { groups[key] = new T.Group(); scene.add(groups[key]); }
    // pivot each part at its own base so it can drop in and settle
    const bb = g.boundingBox, base = new T.Vector3((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2);
    g.translate(-base.x, -base.y, -base.z); mesh.position.copy(base);
    groups[key].add(mesh); parts[name] = mesh; mesh.userData.base = base.clone();
  }

  // little people: capsule body + head, no faces
  const pmat = { patient: new T.MeshStandardMaterial({ color: '#F3F1EC', roughness: .7 }), staff: new T.MeshStandardMaterial({ color: '#1C8C93', roughness: .7 }),
    town: new T.MeshStandardMaterial({ color: '#E69A57', roughness: .7 }), town2: new T.MeshStandardMaterial({ color: '#6E8FD8', roughness: .7 }),
    metal: new T.MeshStandardMaterial({ color: '#7C8A94', roughness: .5 }), skin: new T.MeshStandardMaterial({ color: '#E8B48C', roughness: .8 }) };
  const bodyG = new T.CapsuleGeometry(.17, .34, 4, 12), headG = new T.SphereGeometry(.15, 24, 16), bedG = new T.BoxGeometry(.6, .12, 1.25), blanketG = new T.BoxGeometry(.42, .26, .6), legG = new T.CylinderGeometry(.04, .04, .3, 10);
  const people = PEOPLE.map(p => {
    const o = new T.Group(), add = (g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; o.add(q); return q; };
    if (p.kind === 'bed' || p.kind === 'lying') {                  // travels along +z; a nurse pushes from behind
      const bed = p.kind === 'bed', y = bed ? .5 : .08;
      add(bodyG, pmat.patient, 0, y + .1, 0).rotation.x = Math.PI / 2; add(headG, pmat.skin, 0, y + .14, .46);
      add(blanketG, pmat.staff, 0, y + .12, -.14);
      if (bed) { add(bedG, pmat.patient, 0, .36, 0); for (const [x, z] of [[-.24, -.5], [.24, -.5], [-.24, .5], [.24, .5]]) add(legG, pmat.metal, x, .15, z); add(bodyG, pmat.staff, 0, .34, -.95); add(headG, pmat.skin, 0, .78, -.95); }
    } else { add(bodyG, pmat[p.kind], 0, .34, 0); add(headG, pmat.skin, 0, .78, 0); }
    o.visible = false; scene.add(o); return { ...p, o };
  });

  // post
  const comp = new EffectComposer(r, new T.WebGLRenderTarget(1080, 1920, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(1080, 1920, T.UnsignedIntType) })); comp.setPixelRatio(1); comp.setSize(1080, 1920);
  comp.addPass(new RenderPass(scene, cam)); comp.addPass(new AO(cam));
  const bloom = new UnrealBloomPass(new T.Vector2(540, 960), .22, .4, 1.6); comp.addPass(bloom); bloom.setSize(540, 960);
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
  const shown = (key, t) => {                           // 0..1 how built a group/part is at t
    const b = BUILD[key]; if (!b) return 1;
    let p = clamp((t - b[0]) / (b[1] || .7));
    if (b[2] != null) p *= 1 - clamp((t - b[2]) / (b[3] || .5));
    return p;
  };
  const tmp = new T.Vector3();

  return { draw(t) {
    // what exists: part-level keys win over group keys (e.g. "or" inside floor 2)
    for (const [name, mesh] of Object.entries(parts)) {
      const key = name.split('__')[0];
      let p = t < 1.2 ? 1 : shown(BUILD[name] ? name : key, t);     // the opening flash shows the finished hospital
      if (name.startsWith('site__sign')) p = t >= 1.2 && (t < 17.2 || t > 59.3) ? 1 : 0;
      if (t < 1.2 && key === 'plan') p = 0;
      if (/^f\d$/.test(key) && BUILD.rewind) p *= 1 - clamp((t - BUILD.rewind[0] - (6 - +key.slice(1)) * .08) / .35);
      if (['or', 'air', 'gas', 'roof', 'power', 'back', 'fire', 'access'].includes(key) && BUILD.rewind) p *= 1 - clamp((t - BUILD.rewind[0]) / .3);
      mesh.visible = p > .001;
      if (!mesh.visible) continue;
      const k = back(p), drop = key === 'plan' ? 0 : (1 - k) * 5;
      mesh.position.set(mesh.userData.base.x, mesh.userData.base.y + drop, mesh.userData.base.z);
      mesh.scale.set(1, key === 'plan' ? 1 : Math.max(.02, Math.min(k, 1.15)), 1);
    }
    // day / night
    const night = clamp((t - 25.3) / .7) * (1 - clamp((t - 30.4) / .8));
    const blackout = night * (1 - clamp((t - 26.3) / .25));           // hospital panels off until the generator starts
    scene.background.copy(SKY).lerp(NIGHT, night);
    hemi.intensity = lerp(1.35, .3, night); sun.intensity = lerp(2.6, .12, night);
    for (const [name, mesh] of Object.entries(parts)) {
      const m = mesh.material;
      if (mesh.userData.room) m.emissiveIntensity = lerp(.16, .42, night) * (1 - blackout);
      if (name.startsWith('city__win')) m.emissiveIntensity = .9 * (1 - night) + .05;
      if (name.includes('__light')) m.emissiveIntensity = (.6 + night * 1.4) * (1 - blackout);
    }
    genLight.visible = night > 0;                                    // lights that are off cost nothing
    genLight.intensity = night * clamp((t - 26.3) / .3) * (14 + Math.sin(t * 40) * 1.5);
    // fire on floor 4, left of the smoke barrier
    const fire = clamp((t - 32.2) / .4) * (1 - clamp((t - 36.6) / .4));
    fireLight.visible = fire > 0;
    fireLight.intensity = fire * (26 + 6 * Math.sin(t * 23) + 4 * Math.sin(t * 37.1));
    if (parts['fire__barrier']) parts['fire__barrier'].material.emissiveIntensity = 0;
    // access doors light one by one
    for (let i = 0; i < 4; i++) { const m = parts[`access__door${i}`]; if (m) { const on = clamp((t - (37.6 + i * 1.15)) / .25) * (1 - clamp((t - 43) / .4)); m.material.emissive.copy(m.material.color); m.material.emissiveIntensity = on * .7; } }
    // people
    for (const p of people) {
      const k = clamp((t - p.t0) / (p.t1 - p.t0)); p.o.visible = t >= p.t0 && t < (p.t2 ?? 1e9);
      if (!p.o.visible) continue;
      const path = p.path, f = ease(k) * (path.length - 1), i = Math.min(Math.floor(f), path.length - 2), u = f - i;
      p.o.position.set(lerp(path[i][0], path[i + 1][0], u), lerp(path[i][1], path[i + 1][1], u), lerp(path[i][2], path[i + 1][2], u));
      p.o.position.y += Math.abs(Math.sin(t * 9 + p.t0)) * .05 * (k > 0 && k < 1 && p.kind !== 'bed');
      p.o.rotation.y = p.face != null ? p.face * Math.PI / 180 : Math.atan2(path[i + 1][0] - path[i][0], path[i + 1][2] - path[i][2]);
    }
    // camera
    const c = camAt(t); cam.position.copy(c.pos); cam.lookAt(c.tgt);
    sun.target.position.set(0, 0, 0);
    lens.uniforms.seed.value = Math.floor(t * 30) % 97;
    // the sun never moves, so the shadow map only needs redrawing when something in the scene did
    let key = ''; for (const m of Object.values(parts)) key += m.visible ? m.position.y.toFixed(4) + m.scale.y.toFixed(4) : '-';
    for (const p of people) key += p.o.visible ? p.o.position.toArray().map(v => v.toFixed(4)).join() + p.o.rotation.y.toFixed(3) : '-';
    if (key !== shadowKey) { shadowKey = key; r.shadowMap.needsUpdate = true; }
    comp.render();
    // screen positions for the HTML labels
    const out = {};
    for (const [id, p] of Object.entries(ANCHORS)) {
      tmp.set(p[0], p[1], p[2]).project(cam);
      out[id] = [(tmp.x * .5 + .5) * 1080, (-tmp.y * .5 + .5) * 1920 - 230 * 0, tmp.z < 1];
    }
    return { night, anchors: out };
  } };
}
