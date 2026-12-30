// When every line is spoken. voice.json ({id: seconds}) comes from the cut recording; until it exists the lengths are guessed from the text.
import { LINES } from './lines.mjs';
import VOICE from './voice.json';
export const GAP = .42, CHAPTER_GAP = 1.0, LEAD = .5, TAIL = 4.2;
const HOLD = { b1: 1.2, d2: 1.6, e4: 1.0, f2: .6, f3: .8, g2: 1.0, h1: 1.6 };       // extra seconds after a line, for the picture to finish
export const at = {}, end = {}, chapter = {};
let t = LEAD, prev = '';
for (const [id, text] of LINES) {
  if (prev && prev !== id[0]) t += CHAPTER_GAP - GAP;
  if (prev !== id[0]) chapter[id[0]] = t - .35;
  prev = id[0]; at[id] = t; end[id] = t + (VOICE[id] ?? text.length / 12.5 + .15); t = end[id] + GAP + (HOLD[id] || 0);
}
chapter.a = 0;
export const TOTAL = Math.ceil((t + TAIL) * 30) / 30;
