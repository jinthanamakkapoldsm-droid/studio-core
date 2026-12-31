// Text pictures for a desk clip, as transparent PNGs, plus when each one shows. node src/cards.mjs src/ep01.json <plate.json> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire('/')(path.join(process.env.NODE_PATH, 'playwright')), H = path.dirname(fileURLToPath(import.meta.url)), [cfgF, plateF, dir] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(cfgF)), P = JSON.parse(fs.readFileSync(plateF)), ep = path.join(H, '../..', cfg.ep, 'src'); fs.mkdirSync(dir, { recursive: true });
const { LINES } = await import(path.join(ep, 'lines.mjs')), { at, end, TOTAL } = await import(path.join(ep, 'timing.mjs')), T = e => new Function('at', 'end', 'return ' + e)(at, end);
const F = path.resolve(H, '../../hospital-ep01/assets/fonts'), B = path.resolve(H, '../../brand-thinktobe/v2'), out = [];
const css = `<meta charset="utf-8"><style>@font-face{font-family:K;src:url("file://${F}/kanit-latin-700-normal.woff2")}@font-face{font-family:K;src:url("file://${F}/kanit-thai-700-normal.woff2");unicode-range:U+0E01-0E5B}*{margin:0;box-sizing:border-box}html,body{background:transparent}body{font-family:K;color:#fff;overflow:hidden}#x{position:absolute;white-space:nowrap}</style>`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1920 } });
const card = async (name, html, extra) => { const f = path.resolve(dir, 't.html'); fs.writeFileSync(f, css + html); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.locator('#x').screenshot({ path: `${dir}/${name}.png`, omitBackground: true }); out.push({ name, ...extra }); };
const INK = '#12303A', len = s => s.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '').length, plain = s => s.replace(/<[^>]*>|\*/g, '');
// subtitles: one short row at a time, cut at the script's own spaces, timed by length
let n = 0; for (const [id, text] of LINES) {
  const words = plain(text).split(/\s+/), rows = []; for (const w of words) { const l = rows.at(-1); if (l && len(l + ' ' + w) <= (len(l) < 7 ? 32 : 27)) rows[rows.length - 1] = l + ' ' + w; else rows.push(w); }
  const sum = rows.reduce((s, r) => s + len(r), 0); let t = at[id];
  for (const r of rows) { const d = (end[id] - at[id]) * len(r) / sum, last = r === rows.at(-1); await card('s' + n++, `<div id="x" style="font-size:${len(r) > 27 ? 84 : 96}px;line-height:1.35;background:rgba(18,48,58,.9);padding:2px 44px 14px;border-radius:28px">${r}</div>`, { kind: 'sub', text: r, a: t - .05, b: last ? end[id] + .3 : t + d }); t += d; }
}
for (const [i, [anchor, txt, a, z, c = '#1C8C93']] of cfg.labels.entries()) await card('l' + i, `<div id="x" style="font-size:62px;line-height:1.3;color:${INK};background:#fff;padding:2px 36px 10px;border-radius:60px;border:6px solid ${c}">${txt}</div>`, { kind: 'label', anchor, a: T(a), b: T(z) });
const ck = cfg.checklist, ts = [T(ck.from), ...ck.items.map(i => T(i[1])), T(ck.to)];
for (let k = 0; k < ts.length - 1; k++) await card('c' + k, `<div id="x" style="display:flex;gap:16px">${ck.items.map(([t], i) => `<div style="font-size:46px;line-height:1.3;padding:2px 28px 8px;border-radius:50px;background:${i < k ? '#2F9E5B' : 'rgba(255,255,255,.94)'};color:${i < k ? '#fff' : INK}">${i < k ? '✓ ' : ''}${t}</div>`).join('')}</div>`, { kind: 'check', a: ts[k], b: ts[k + 1] });
for (const [i, [txt, a, z]] of cfg.stamps.entries()) await card('m' + i, `<div id="x" style="padding:30px"><div style="font-size:130px;line-height:1.3;padding:0 60px 20px;border:16px solid #2F9E5B;border-radius:40px;color:#2F9E5B;background:rgba(255,255,255,.96);transform:rotate(-6deg)">${txt}</div></div>`, { kind: 'stamp', a: T(a), b: T(z) });
const E = T(cfg.nextAt);
await card('tag', `<div id="x" style="font-size:54px;line-height:1.3;background:#2F9E5B;padding:2px 34px 8px;border-radius:50px">${cfg.tag}</div>`, { kind: 'tag', a: 0, b: E });
await card('logo', `<div id="x" style="background:#0F5F67;border-radius:24px;padding:12px 20px 8px"><img src="file://${B}/line-white.png" style="width:300px;display:block"></div>`, { kind: 'logo', a: 0, b: E });
await card('end', `<div id="x" style="width:1920px;height:1080px;background:#0F5F67;text-align:center;white-space:normal"><img src="file://${B}/line-white.png" style="width:760px;position:absolute;left:580px;top:50px"><div style="position:absolute;top:400px;width:100%;font-size:80px;color:#F5B52E">${cfg.next[0]}</div><div style="position:absolute;top:510px;width:100%;font-size:170px;line-height:1.35">${cfg.next[1]}</div></div>`, { kind: 'end', a: E, b: TOTAL + 1 });
// title and note sit on the room picture, tilted with the monitor's top edge
await p.setViewportSize({ width: 1080, height: 1920 });
const k = 1080 / 1188, [q0, q1] = P.map(v => [v[0] * k, v[1] * k]), ang = Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) * 180 / Math.PI, w = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
await card('head', `<div id="x" style="width:1080px;height:1920px"><div style="position:absolute;left:${q0[0]}px;top:${q0[1]}px;width:${w}px;transform-origin:0 0;transform:rotate(${ang}deg)"><div style="position:absolute;bottom:40px;width:100%;text-align:center;line-height:1.3;text-shadow:0 2px 10px rgba(40,25,10,.7),0 0 3px rgba(40,25,10,.7)"><div style="font-size:26px;margin-bottom:18px;white-space:nowrap">${cfg.note}</div><div style="font-size:78px">${cfg.head[0]}</div><div style="font-size:44px">${cfg.head[1]}</div></div></div></div>`, { kind: 'head', a: 0, b: 1e9 });
await b.close(); fs.writeFileSync(`${dir}/cards.json`, JSON.stringify({ total: TOTAL, cards: out }, null, 1)); console.log(out.length, 'cards,', TOTAL.toFixed(2), 's'); for (const c of out) if (c.text) console.log(c.a.toFixed(2), c.text);
