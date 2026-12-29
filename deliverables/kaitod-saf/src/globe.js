// Stylised globe drawn from Natural Earth outlines (public domain, via world-atlas). No photos, no network.
import * as THREE from 'three';
import { feature } from 'topojson-client';
import topo from 'world-atlas/countries-50m.json';
const D = Math.PI / 180;
const at = (lon, lat, r = 1) => new THREE.Vector3(r * Math.cos(lat * D) * Math.sin(lon * D), r * Math.sin(lat * D), r * Math.cos(lat * D) * Math.cos(lon * D));
function map() {
  const W = 8192, H = 4096, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.fillStyle = '#0E5A78'; g.fillRect(0, 0, W, H);
  const pal = ['#F6D79B', '#F0C987', '#FAE3B4', '#EBC07A'];
  feature(topo, topo.objects.countries).features.forEach((f, i) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    g.beginPath();
    // follow rings across the 180th meridian without a jump, then draw them one map-width either side too
    for (const p of polys) for (const ring of p) for (const o of [-W, 0, W]) {
      let px = null, w = 0;
      ring.forEach(([lo, la], k) => {
        const x = (lo + 180) / 360 * W, y = (90 - la) / 180 * H;
        if (k && x - px > W / 2) w -= W; else if (k && px - x > W / 2) w += W;
        k ? g.lineTo(x + w + o, y) : g.moveTo(x + w + o, y); px = x;
      });
      g.closePath();
    }
    const n = f.properties.name;
    g.fillStyle = n === 'Thailand' ? '#F2A900' : n === 'Singapore' ? '#E4412B' : pal[i % 4];
    g.fill('evenodd'); g.strokeStyle = n === 'Thailand' ? '#A85A00' : '#C99B55'; g.lineWidth = n === 'Thailand' ? 4 : 1.6; g.stroke();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const BKK = [100.75, 13.69], SIN = [103.99, 1.36];
export function create(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(1080, 1920, false);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1080 / 1920, .01, 50);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96, -Math.PI / 2), new THREE.MeshStandardMaterial({ map: map(), roughness: .85 }));
  sc.add(ball, new THREE.AmbientLight('#FFF1D6', 1.5));
  const sun = new THREE.DirectionalLight('#FFE2A8', 2.6); sc.add(sun);
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(1.09, 96, 64), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec3 n,p;void main(){float a=pow(clamp(dot(n,p)*2.4,0.,1.),2.2);gl_FragColor=vec4(1.,.78,.36,a*.75);}' })));
  const A = at(...BKK), B = at(...SIN), pts = [];
  for (let i = 0; i <= 80; i++) { const u = i / 80; pts.push(A.clone().lerp(B, u).normalize().multiplyScalar(1.004 + .05 * Math.sin(Math.PI * u))); }
  const curve = new THREE.CatmullRomCurve3(pts), geo = new THREE.TubeGeometry(curve, 160, .0022, 10);
  const arc = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#E4412B' })); sc.add(arc);
  for (const [p, col] of [[A, '#E4412B'], [B, '#E4412B']]) { const m = new THREE.Mesh(new THREE.SphereGeometry(.0055, 24, 16), new THREE.MeshBasicMaterial({ color: col })); m.position.copy(p.clone().multiplyScalar(1.002)); sc.add(m); }
  const scr = v => { const q = v.clone().project(cam); return [(q.x + 1) * 540, (1 - q.y) * 960]; };
  return { draw({ lon, lat, dist, p = 0, shift = 0 }) {
    cam.position.copy(at(lon, lat, dist)); cam.lookAt(0, 0, 0); cam.setViewOffset(1080, 1920, 0, shift, 1080, 1920);
    sun.position.copy(at(lon - 45, lat + 35, 5)); geo.setDrawRange(0, Math.floor(160 * p) * 60); arc.visible = p > 0; cam.updateMatrixWorld();
    r.render(sc, cam);
    const u = Math.min(Math.max(p, 0), 1), a = scr(curve.getPoint(u)), b = scr(curve.getPoint(Math.min(u + .01, 1))), c = scr(curve.getPoint(Math.max(u - .01, 0)));
    return { plane: a, ang: Math.atan2(b[1] - c[1], b[0] - c[0]) / D, bkk: scr(A), sin: scr(B) };
  } };
}
